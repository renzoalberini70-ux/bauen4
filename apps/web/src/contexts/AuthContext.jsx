import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import supabase from '@/lib/supabaseClient';

const AuthContext = createContext(null);

/**
 * CAUSA RAÍZ DEL BUG DE SESIÓN QUE SE PERDÍA AL NAVEGAR
 * ----------------------------------------------------------------------------
 * La versión anterior hacía `await supabase.from('usuarios')...` DENTRO del
 * callback de `onAuthStateChange`. supabase-js v2 ejecuta ese callback mientras
 * mantiene tomado el lock interno de Auth (navigator.locks): cualquier consulta
 * disparada ahí adentro necesita ese mismo lock para resolver el token y queda
 * esperando a que el callback termine. Deadlock.
 *
 * Como el callback se re-dispara al volver el foco a la pestaña y en cada
 * refresh de token, el resultado era una promesa que no resolvía, un catch que
 * dejaba `currentUser = null`, y el Header mostrando "Iniciar sesión" con una
 * sesión perfectamente válida guardada en localStorage.
 *
 * ARQUITECTURA CORREGIDA
 *   1. El callback de onAuthStateChange sólo hace trabajo SÍNCRONO: guarda la
 *      sesión en el estado. Nada de await, nada de consultas.
 *   2. La carga del perfil vive en su propio efecto, disparado por el cambio de
 *      user.id, fuera del lock.
 *   3. `isAuthenticated` depende de la SESIÓN, no del perfil. Mientras el
 *      perfil carga, el usuario sigue autenticado y el Header no parpadea.
 *   4. Un error de red al traer el perfil ya no desloguea: se reintenta y se
 *      conserva el perfil anterior. El único cierre de sesión automático es
 *      cuando la cuenta está desactivada.
 *   5. El perfil se cachea en sessionStorage para que un refresh de página no
 *      muestre el header vacío durante el primer fetch.
 *
 * La API pública no cambia: currentUser, isAuthenticated, login, logout,
 * signup y updateProfile siguen igual para los 11 archivos que las consumen.
 */

const CACHE_KEY = 'bauen_perfil';

const CAMPOS_EDITABLES = [
  'nombre', 'apellido', 'empresa', 'telefono', 'direccion', 'ciudad', 'provincia',
];

const soloCamposEditables = (data = {}) =>
  Object.fromEntries(Object.entries(data).filter(([k]) => CAMPOS_EDITABLES.includes(k)));

const leerCache = () => {
  try {
    const crudo = sessionStorage.getItem(CACHE_KEY);
    return crudo ? JSON.parse(crudo) : null;
  } catch {
    return null;
  }
};

const guardarCache = (perfil) => {
  try {
    if (perfil) sessionStorage.setItem(CACHE_KEY, JSON.stringify(perfil));
    else sessionStorage.removeItem(CACHE_KEY);
  } catch {
    /* modo privado o storage lleno: no es crítico */
  }
};

const traerPerfil = async (userId) => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [perfil, setPerfil] = useState(() => leerCache());
  const [initialLoading, setInitialLoading] = useState(true);
  const [cuentaDesactivada, setCuentaDesactivada] = useState(false);

  const perfilPedidoPara = useRef(null);
  const montado = useRef(true);

  useEffect(() => {
    montado.current = true;
    return () => {
      montado.current = false;
    };
  }, []);

  // ── 1. Sesión ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let activo = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!activo) return;
      setSession(data.session ?? null);
      if (!data.session) {
        setPerfil(null);
        guardarCache(null);
      }
      setInitialLoading(false);
    });

    // OJO: este callback es SÍNCRONO a propósito. No agregar await acá.
    const { data: sub } = supabase.auth.onAuthStateChange((evento, nuevaSesion) => {
      if (!activo) return;
      setSession(nuevaSesion ?? null);

      if (evento === 'SIGNED_OUT') {
        setPerfil(null);
        guardarCache(null);
        perfilPedidoPara.current = null;
      }
    });

    return () => {
      activo = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  // ── 2. Perfil (fuera del lock de Auth) ────────────────────────────────────
  const cargarPerfil = useCallback(async (userId, { forzar = false } = {}) => {
    if (!userId) return null;
    if (!forzar && perfilPedidoPara.current === userId) return null;

    perfilPedidoPara.current = userId;

    for (let intento = 0; intento < 3; intento += 1) {
      try {
        const datos = await traerPerfil(userId);

        if (!datos) {
          // Cuenta sin perfil: con el trigger de la migración 01 esto sólo pasa
          // en el instante entre el signup y la replicación. Se reintenta.
          await new Promise((r) => setTimeout(r, 400 * (intento + 1)));
          continue;
        }

        if (datos.estado === false) {
          setCuentaDesactivada(true);
          guardarCache(null);
          await supabase.auth.signOut();
          return null;
        }

        if (montado.current) {
          setPerfil(datos);
          guardarCache(datos);
          setCuentaDesactivada(false);
        }
        return datos;
      } catch {
        // Error de red o RLS transitorio: NO se cierra la sesión.
        await new Promise((r) => setTimeout(r, 500 * (intento + 1)));
      }
    }
    return null;
  }, []);

  const userId = session?.user?.id ?? null;

  useEffect(() => {
    if (!userId) return;
    if (perfil?.id === userId) {
      perfilPedidoPara.current = userId; // ya está cargado: navegar no recarga
      return;
    }
    cargarPerfil(userId, { forzar: true });
  }, [userId, perfil?.id, cargarPerfil]);

  // ── 3. Revalidación al volver a la pestaña ────────────────────────────────
  // Detecta que el admin desactivó la cuenta o cambió el rol, sin recargar.
  useEffect(() => {
    const alVolver = () => {
      if (document.visibilityState !== 'visible') return;
      if (userId) cargarPerfil(userId, { forzar: true });
    };
    document.addEventListener('visibilitychange', alVolver);
    return () => document.removeEventListener('visibilitychange', alVolver);
  }, [userId, cargarPerfil]);

  // ── 4. Acciones ───────────────────────────────────────────────────────────
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const datos = await traerPerfil(data.user.id);

    if (!datos) {
      await supabase.auth.signOut();
      throw new Error('No se encontró el perfil de esta cuenta. Contactá al administrador.');
    }
    if (datos.estado === false) {
      await supabase.auth.signOut();
      setCuentaDesactivada(true);
      throw new Error('Tu cuenta está desactivada. Contactá al administrador.');
    }

    setSession(data.session);
    setPerfil(datos);
    guardarCache(datos);
    perfilPedidoPara.current = data.user.id;
    setCuentaDesactivada(false);

    // El builder de supabase-js no es una Promise real: no tiene .catch().
    // .then(ok, error) sí existe y hace lo mismo. Registrar el acceso es
    // secundario: si falla, el login sigue igual.
    supabase.rpc('rpc_registrar_acceso').then(() => {}, () => {});
    return datos;
  };

  /**
   * Registro público: SIEMPRE crea un cliente. El rol lo decide el trigger
   * fn_crear_perfil_usuario en la base; mandarlo desde acá no tiene efecto.
   */
  const signup = async (userData) => {
    const { email, password, nombre, apellido, empresa, telefono } = userData;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre: nombre || '',
          apellido: apellido || '',
          empresa: empresa || '',
          telefono: telefono || '',
        },
      },
    });

    if (error) throw error;
    if (!data.user) throw new Error('No se pudo crear la cuenta. Probá de nuevo en unos segundos.');

    // Email de bienvenida: la Edge Function valida todo del lado del servidor.
    // Si falla, el registro sigue siendo válido, así que no se propaga el error.
    supabase.functions
      .invoke('email-bienvenida', { body: { user_id: data.user.id } })
      .catch(() => {});

    if (!data.session) {
      return { id: data.user.id, email, rol: 'cliente', requiereConfirmacion: true };
    }

    const creado = await cargarPerfil(data.user.id, { forzar: true });
    return creado || { id: data.user.id, email, rol: 'cliente' };
  };

  const logout = async () => {
    guardarCache(null);
    setPerfil(null);
    setSession(null);
    perfilPedidoPara.current = null;
    setCuentaDesactivada(false);
    await supabase.auth.signOut();
  };

  const updateProfile = async (userIdObjetivo, data) => {
    if (perfil && userIdObjetivo !== perfil.id) {
      throw new Error('Sólo podés modificar tu propio perfil.');
    }

    const payload = soloCamposEditables(data);
    if (Object.keys(payload).length === 0) return perfil;

    const { data: actualizado, error } = await supabase
      .from('usuarios')
      .update(payload)
      .eq('id', userIdObjetivo)
      .select()
      .single();

    if (error) throw error;
    setPerfil(actualizado);
    guardarCache(actualizado);
    return actualizado;
  };

  // El usuario que ve la app: el perfil real, o un placeholder mínimo mientras
  // carga, para que la sesión nunca se "vea" cerrada durante la navegación.
  const currentUser = perfil
    ? { ...perfil, email: session?.user?.email ?? perfil.email }
    : session?.user
      ? { id: session.user.id, email: session.user.email, rol: null, cargando: true }
      : null;

  const value = {
    currentUser,
    session,
    login,
    logout,
    signup,
    updateProfile,
    recargarPerfil: () => cargarPerfil(userId, { forzar: true }),
    isAuthenticated: !!session,
    perfilListo: !!perfil,
    loading: initialLoading,
    cuentaDesactivada,
    esAdmin: perfil?.rol === 'admin',
    esEmpleado: perfil?.rol === 'empleado',
    esCliente: perfil?.rol === 'cliente',
    esStaff: perfil?.rol === 'admin' || perfil?.rol === 'empleado',
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

import React from 'react';
import { Card } from '@/components/ui/card';

/** Skeleton con la misma silueta que ProductCard, para que la grilla no salte. */
const ProductoSkeleton = ({ cantidad = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: cantidad }).map((_, i) => (
      <Card key={i} className="overflow-hidden">
        <div className="aspect-square bg-muted animate-pulse" />
        <div className="p-4 space-y-3">
          <div className="h-4 bg-muted rounded animate-pulse w-4/5" />
          <div className="h-3 bg-muted rounded animate-pulse w-2/5" />
          <div className="h-7 bg-muted rounded animate-pulse w-1/2" />
          <div className="h-9 bg-muted rounded animate-pulse w-full" />
        </div>
      </Card>
    ))}
  </div>
);

export default ProductoSkeleton;

export const ProductSkeleton = () => (
  <div className="space-y-4">
    <div className="aspect-[3/4] bg-neutral-300 rounded-2xl animate-pulse" />
    <div className="space-y-2 px-2">
      <div className="h-3 bg-neutral-200 rounded w-2/3 animate-pulse" />
      <div className="h-3 bg-neutral-200 rounded w-1/2 animate-pulse" />
    </div>
  </div>
);

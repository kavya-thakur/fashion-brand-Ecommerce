export const CheckoutSkeleton = () => (
  <div className="animate-pulse space-y-12 w-full">
    <div className="space-y-4">
      <div className="h-4 w-32 bg-neutral-200 rounded" />
      <div className="h-12 w-full bg-neutral-100 rounded" />
      <div className="h-12 w-full bg-neutral-100 rounded" />
    </div>
    <div className="space-y-4">
      <div className="h-4 w-32 bg-neutral-200 rounded" />
      <div className="grid grid-cols-2 gap-8">
        <div className="h-12 w-full bg-neutral-100 rounded" />
        <div className="h-12 w-full bg-neutral-100 rounded" />
      </div>
    </div>
  </div>
);

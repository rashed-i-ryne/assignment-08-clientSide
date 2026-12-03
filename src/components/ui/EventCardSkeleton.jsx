export const EventCardSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-card"
        >
          <div className="aspect-[16/10] w-full animate-pulse bg-surface-alt" />
          <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
            <div className="space-y-2.5">
              <div className="h-5 w-24 animate-pulse rounded-full bg-surface-alt" />
              <div className="h-6 w-3/4 animate-pulse rounded-lg bg-surface-alt" />
              <div className="h-4 w-1/2 animate-pulse rounded-lg bg-surface-alt" />
              <div className="h-4 w-2/3 animate-pulse rounded-lg bg-surface-alt" />
            </div>
            <div className="h-10 w-full animate-pulse rounded-xl bg-surface-alt" />
          </div>
        </div>
      ))}
    </div>
  );
};
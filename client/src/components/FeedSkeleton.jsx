export default function FeedSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[1.75rem] bg-white shadow-card"
        >
          <div className="h-44 animate-pulse bg-slate-200" />
          <div className="space-y-4 p-6">
            <div className="h-4 w-24 animate-pulse rounded-full bg-slate-200" />
            <div className="h-8 w-3/4 animate-pulse rounded-full bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-200" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-x py-10" role="status" aria-label="Memuat halaman">
      <div className="space-y-6">
        {/* Hero skeleton */}
        <Skeleton className="h-72 w-full rounded-3xl sm:h-96" />
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
        {/* Heading + grid */}
        <Skeleton className="mx-auto h-8 w-72 rounded-xl" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

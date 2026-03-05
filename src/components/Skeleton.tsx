import { Card, CardContent, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export default function SkeletonCard() {
  const repeatSkeleton = (size: number) => {
    const repeat = [...Array(size)];
    return repeat;
  };

  return (
    <>
      {repeatSkeleton(16).map(() => (
        <Card 
        key={1}
        className="w-full max-w-xs">
      <CardHeader>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
    </Card>
      ))}
    </>
  );
}

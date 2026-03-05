import SkeletonCard from "@/components/Skeleton";

export default function LoadingProduct() {

    return(
        <>
        <div className="container mx-auto max-w-screen-2xl grid grid-cols-4 gap-x-5 gap-y-10 mt-20">
            <SkeletonCard />
        </div>
            
        </>
    )
}
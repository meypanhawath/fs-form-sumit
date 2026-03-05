import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProductType } from "@/type/productType"
import { Badge } from "./ui/badge"
import Link from "next/link"
import Image from "next/image"

export function ProductCard({
    id,
    title,
    price,
    description,
    images
}: ProductType) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 overflow-hidden">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <Image
        src={images[0] ?? "/placeholder.png"}
        alt={title}
        className="relative z-20 aspect-video w-full object-cover"
        width={600}
        height={600}
        />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{id}</Badge>
        </CardAction>
        <CardTitle className="line-clamp-1 leading-7">{title}</CardTitle>
        <p className="text-3xl font-bold">{price} $</p>
        <CardDescription className="line-clamp-4">
         {description}
        </CardDescription>
      </CardHeader>
      <Link href={`/product/${id}`}>
      <CardFooter>
        
           <Button className="w-full cursor-pointer">view more Info</Button>
       
      </CardFooter>
       </Link>
    </Card>
  )
}

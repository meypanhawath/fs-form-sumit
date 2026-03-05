import { ProductType } from "@/type/productType";
import Image from "next/image";

const getProductById = async (id: number) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`);
  const data = await res.json();
  return data;
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const product: ProductType = await getProductById(id);
  return (
    <>
      <h1 className="text-center">Product Detail Page</h1>
      <p>Product ID: {product.id}</p>
      <Image
        src={product.images?.[0] ?? "/placeholder.png"}
        alt={product.title}
        className="relative z-20 aspect-video w-full object-cover"
        width={600}
        height={600}
        unoptimized
      />
      <p>Product Title: {product.title}</p>
      <p>Product Description: {product.description}</p>
      <p>Product Price: {product.price}</p>
    </>
  );
}

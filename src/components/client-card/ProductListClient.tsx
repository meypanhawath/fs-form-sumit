import { ProductType } from "@/type/productType";
import { use } from "react";
import { ProductCard } from "../ProductCard";

export default function ProductListClient({
  fetchProducts,
}: {
  fetchProducts: Promise<ProductType[]>;
}) {
  const products = use(fetchProducts);

  return (
    <>
      {products.map((item) => (
        <ProductCard
          key={item.id}
          id={item.id}
          title={item.title}
          price={item.price}
          description={item.description}
          images={item.images}
        />
      ))}
    </>
  );
}

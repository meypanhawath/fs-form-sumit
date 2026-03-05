import ProductListClient from "@/components/client-card/ProductListClient";
import { fetchAllProducts } from "@/lib/data/product";

export default function Home() {
  return (
    <>
      <div className="max-w-screen-xl container mx-auto mt-10 grid grid-cols-5 gap-y-5 gap-x-10 justify-center">
        <ProductListClient fetchProducts={fetchAllProducts()}/>
      </div>
    </>
  );
}

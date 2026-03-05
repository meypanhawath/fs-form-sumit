import { ProductCard } from "@/components/ProductCard";
import { ProductType } from "@/type/productType";
import Link from "next/link";


const BASE_URL = process.env.NEXT_PUBLIC_API_URL

    const fetchData = async (): Promise<ProductType[]> => {
        const response = await fetch(`${BASE_URL}/products`)
        const data = response.json()
        console.log(data);
        return data
    }

export default async function ProductCardList() {

    const products = await fetchData()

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
    )
}
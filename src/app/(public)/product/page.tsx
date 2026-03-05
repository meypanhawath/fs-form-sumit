import ProductCardList from "../../../components/ProductCardList";

export default function ProductPage() {

    return (
        <>
            <div className="max-w-screen-xl container mx-auto mt-10 grid grid-cols-4 gap-y-5 gap-x-10 justify-center">
            <ProductCardList />
        </div>
        </>
    )
}``
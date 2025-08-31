"use client";
import Pagination from "@/components/Pagination";
import Topbar from "@/components/Topbar";
import { selectUpdatedProducts } from "@/store/features/productListSlice";
import { useSelector } from "react-redux";

export default function Home() {
  const { itemsPerPage, currentPage } = useSelector(
    (state: RootState) => state.productList
  );

  const products = useSelector(selectUpdatedProducts);

  const startItem = (currentPage - 1) * itemsPerPage;

  return (
    <div className="flex flex-col items-center my-12">
      <Topbar />
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products
          ?.map((item: Product) => (
            <div
              key={item.id}
              className="border border-gray-300 rounded-xl p-4 m-2 bg-amber-50 hover:bg-amber-100 cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-4">{item.title}</h2>
              <p className="mb-1">{item.description}</p>
              <div className="mb-4 bg-purple-400 w-fit px-3 py-1. rounded-full text-white">
                {item.category}
              </div>
              <p className="font-semibold">
                ₹{item.discountedPrice ? item.discountedPrice : item.price}
              </p>
            </div>
          ))
          .slice(startItem, startItem + itemsPerPage)}
      </div>
      <Pagination />
    </div>
  );
}

import { productListSlice } from "@/store/features/productListSlice";
import { useDispatch, useSelector } from "react-redux";

function Topbar() {
  const dispatch = useDispatch();
  const { discount, searchQuery, selectedCategory } = useSelector(
    (state: RootState) => state.productList
  );

  return (
    <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-4xl mb-6 px-4">
      <div className="flex flex-col justify-between w-full max-w-4xl mb-6 px-4">
        <label htmlFor="search">Search</label>
        <input
          type="text"
          id="search"
          value={searchQuery}
          placeholder="Search..."
          onChange={(e) => {
            dispatch(productListSlice.actions.setSearchQuery(e.target.value));
          }}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </div>
      <div className="flex flex-col justify-between w-full max-w-4xl mb-6 px-4">
        <label htmlFor="filter">Filter</label>
        <select
          name="fliter"
          id="filter"
          onChange={(e) => {
            dispatch(
              productListSlice.actions.setSelectedCategory(e.target.value)
            );
          }}
          value={selectedCategory}
          className="border border-gray-300 rounded-lg p-2 w-64 focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option defaultValue={"All"}>All</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Fashion">Fashion</option>
        </select>
      </div>
      <div className="flex flex-col justify-between w-full max-w-4xl mb-6 px-4">
        <label htmlFor="discount">Discount</label>
        <input
          type="number"
          id="discount"
          placeholder="Discount (%)"
          min={0}
          max={100}
          value={discount}
          onChange={(e) => {
            const val = Math.max(0, Math.min(100, Number(e.target.value)));
            dispatch(productListSlice.actions.setDiscount(val));
          }}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </div>
    </div>
  );
}

export default Topbar;

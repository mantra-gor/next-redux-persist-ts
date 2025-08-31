import { setCurrentPage } from "@/store/features/productListSlice";
import { useDispatch, useSelector } from "react-redux";

function Pagination() {
  const { currentPage, totalPages } = useSelector(
    (state: RootState) => state.productList
  );

  const dispatch = useDispatch();

  return (
    <div>
      <div className="flex justify-center items-center space-x-4 mt-4">
        <button
          onClick={() => dispatch(setCurrentPage(currentPage - 1))}
          disabled={currentPage === 1}
          className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <span>{currentPage}</span>

        <button
          onClick={() => dispatch(setCurrentPage(currentPage + 1))}
          disabled={currentPage === totalPages}
          className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;

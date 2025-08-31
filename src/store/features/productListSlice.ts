import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import productsData from "@/data/productsData.json";
import { createSelector } from "@reduxjs/toolkit";

export const productListSlice = createSlice({
  name: "productList",
  initialState: {
    products: productsData as Product[],
    discount: 0,
    searchQuery: "",
    selectedCategory: "All",
    currentPage: 1,
    itemsPerPage: 5, //default,
    totalPages: Math.ceil(productsData.length / 5),
  },
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setDiscount: (state, action: PayloadAction<number>) => {
      state.discount = action.payload;
    },
  },
});

// Selector to get products after filtering
export const selectUpdatedProducts = createSelector(
  [
    (state) => state.productList.products,
    (state) => state.productList.searchQuery,
    (state) => state.productList.selectedCategory,
    (state) => state.productList.discount,
  ],
  (products, searchQuery, selectedCategory, discount) => {
    let filteredProducts = products;

    // Apply discount
    if (discount > 0) {
      filteredProducts = filteredProducts.map((p: Product) => ({
        ...p,
        discountedPrice: ((p.price * (100 - discount)) / 100).toFixed(2),
      }));
    }

    // Filter by search
    if (searchQuery) {
      filteredProducts = filteredProducts.filter((p: Product) =>
        p.title.includes(searchQuery)
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      filteredProducts = filteredProducts.filter(
        (p: Product) => p.category === selectedCategory
      );
    }

    return filteredProducts;
  }
);

export const {
  setProducts,
  setSearchQuery,
  setSelectedCategory,
  setCurrentPage,
  setDiscount,
} = productListSlice.actions;

export default productListSlice.reducer;

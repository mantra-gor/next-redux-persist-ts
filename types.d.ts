type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  discountedPrice?: number;
  price: number;
};

type ProductsListState = {
  products: Product[];
  discount: number;
  searchQuery: string;
  selectedCategory: string;
  currentPage: number;
  itemsPerPage: 5;
};

type RootState = {
  productList: ProductsList;
};

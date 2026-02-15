import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  loading: false,
  error: null,
  filteredItems: [],
  selectedCategory: "All",
  categories: [],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.filteredItems = action.payload;

      const categoriesMap = new Map();
      action.payload.forEach((product) => {
        if (typeof product.category === "object" && product.category.id) {
          categoriesMap.set(product.category.id, product.category);
        }
      });
      state.categories = Array.from(categoriesMap.values()).sort(
        (a, b) => (a.name || "").localeCompare(b.name || "")
      );
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      if (action.payload === "All" || action.payload === null) {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter((item) => {
          return (
            typeof item.category === "object" &&
            item.category.id === action.payload
          );
        });
      }
    },
    searchProducts: (state, action) => {
      const query = action.payload.toLowerCase();
      state.filteredItems = state.items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
    clearProducts: (state) => {
      state.items = [];
      state.filteredItems = [];
      state.error = null;
      state.loading = false;
    },
  },
});

export const {
  setProducts,
  setLoading,
  setError,
  filterByCategory,
  searchProducts,
  setCategories,
  clearProducts,
} = productsSlice.actions;

export default productsSlice.reducer;

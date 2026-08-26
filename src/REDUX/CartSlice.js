import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  wishlist: [],
};

const cartSlice = createSlice({
  name: "shopping",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.cart.find(
        (item) =>
          String(item.id) === String(product.id) &&
          item.selectedSize === product.selectedSize,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({
          ...product,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;

      const item = state.cart.find(
        (item) =>
          String(item.id) === String(id) && item.selectedSize === selectedSize,
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;

      const item = state.cart.find(
        (item) =>
          String(item.id) === String(id) && item.selectedSize === selectedSize,
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      const { id, selectedSize } = action.payload;

      state.cart = state.cart.filter(
        (item) =>
          !(
            String(item.id) === String(id) && item.selectedSize === selectedSize
          ),
      );
    },

    addToWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.wishlist.some(
        (item) => String(item.id) === String(product.id),
      );

      if (!exists) {
        state.wishlist.push(product);
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(
        (item) => String(item.id) !== String(action.payload),
      );
    },

    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  addToWishlist,
  removeFromWishlist,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

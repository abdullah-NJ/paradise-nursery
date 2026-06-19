import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = state.cartItems.find(i => i.id === action.payload.id);

      if (item) {
        item.quantity += 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
    },

    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        i => i.id !== action.payload
      );
    },

    updateQuantity: (state, action) => {
      const { id, type } = action.payload;
      const item = state.cartItems.find(i => i.id === id);

      if (!item) return;

      if (type === "increase") item.quantity += 1;

      if (type === "decrease") {
        if (item.quantity === 1) {
          state.cartItems = state.cartItems.filter(i => i.id !== id);
        } else {
          item.quantity -= 1;
        }
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
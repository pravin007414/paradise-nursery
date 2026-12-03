import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      const product = action.payload;
      const found = state.items.find(item => item.id === product.id);
      if (found) found.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const found = state.items.find(item => item.id === id);
      if (!found) return;
      if (quantity <= 0) state.items = state.items.filter(item => item.id !== id);
      else found.quantity = quantity;
    }
  }
});
export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;

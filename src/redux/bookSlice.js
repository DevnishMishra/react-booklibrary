import { createSlice } from "@reduxjs/toolkit";
import { dummyBooks } from "../data/dummyBooks";

const booksSlice = createSlice({
  name: "books",
  initialState: { books: dummyBooks },
  reducers: {
    addBook: (state, action) => {
      state.books.unshift(action.payload);
    }
  }
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
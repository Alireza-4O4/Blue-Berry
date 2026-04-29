import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./Slices/ThemeSlice";

const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

export default store;

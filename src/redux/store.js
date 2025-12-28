import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/couterslice.js";

export const store = configureStore({
 reducer: {
  counter:counterReducer
 },
})
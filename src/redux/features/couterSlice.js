import { createSlice } from "@reduxjs/toolkit";

export  const counterSlice = createSlice({
 name: "counter",
initialState: {count:0},
reducers: {
 increment: (state)=>{
   state.count += 1;
 },
 decrement: (state)=>{
   state.count -= 1;
 } ,
 increasebyAmount:(state)=>{
  state.count +=500000000000000000000000000000000000000000000000000000;
 },
 decrementbyAmount:(state)=>{
  state.count -=50000000000000000000000000000000000000000;
}, 
increasebyAmountOnly:(state, action)=>{
 state.count += action.payload;
}

}});

export const {increment, decrement , increasebyAmount, decrementbyAmount , increasebyAmountOnly} = counterSlice.actions; 
export default counterSlice.reducer;
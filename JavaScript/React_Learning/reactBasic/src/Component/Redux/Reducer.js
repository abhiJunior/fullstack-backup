import { createSlice } from "@reduxjs/toolkit";


let initialStage = {
  count: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState: initialStage, // ✅ FIXED: use correct key
  reducers: {
    increment: (state,action) => {
        if (state.count >= 8){
            return state
        }
        console.log(action)
        state.count += action.payload; // ✅ FIXED: mutate state correctly
        
    },
    decrement: (state,action) => {
        if (state.count <= 0){
            return state
        }
        console.log(action)
        state.count -= action.payload;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer; // ✅ FIXED: correct export

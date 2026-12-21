import { configureStore } from "@reduxjs/toolkit";
import reducers from "./createslice"
const store=configureStore({

    reducer:{
        mywislist:reducers
   }
})
export default store
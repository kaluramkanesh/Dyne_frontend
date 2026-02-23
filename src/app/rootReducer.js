import { combineReducers } from "@reduxjs/toolkit";
import analyticsReducer from "../features/analytics/analyticsSlice";

export default combineReducers({
    analytics: analyticsReducer,
});

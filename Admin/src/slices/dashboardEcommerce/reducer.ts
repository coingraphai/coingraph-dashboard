import { createSlice } from "@reduxjs/toolkit";
import { getTrafficChart, getRealChart } from './thunk';


export const initialState : any = {
  trafficData: [],
  realData: [],
  error: {}
};

const DashboardEcommerceSlice:any = createSlice({
  name: 'DashboardEcommerce',
  initialState,
  reducers :{},


  extraReducers: (builder: any) => {
    builder.addCase(getTrafficChart.fulfilled, (state:any, action:any) => {
      state.trafficData = action.payload;
    });
    builder.addCase(getTrafficChart.rejected, (state:any, action:any) => {
      state.error = action.payload?.error || null;
    });

    builder.addCase(getRealChart.fulfilled, (state:any, action:any) => {
      state.realData = action.payload;
    });
    builder.addCase(getRealChart.rejected, (state:any, action:any) => {
      state.error = action.payload?.error || null;
    });
  }
});



export default DashboardEcommerceSlice.reducer;
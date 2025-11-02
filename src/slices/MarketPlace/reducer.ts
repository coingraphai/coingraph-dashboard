import { createSlice } from "@reduxjs/toolkit";
import { addNewCrypto, updateCrypto, deleteCrypto, getCrypto } from "./thunk";

export const initialState = {
    cryptoList: [],
    loading: true
};

const CryptoSlice = createSlice({
    name: "crypto",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        //crypto
        builder.addCase(getCrypto.fulfilled, (state: any, action: any) => {
            state.cryptoList = action.payload;
            state.loading = true;
        });
        builder.addCase(getCrypto.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
        builder.addCase(addNewCrypto.fulfilled, (state: any, action: any) => {
            state.cryptoList.unshift(action.payload);
        });
        builder.addCase(addNewCrypto.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
        builder.addCase(updateCrypto.fulfilled, (state: any, action: any) => {
            state.cryptoList = state.cryptoList.map((crypto: any) =>
                crypto.id === action.payload.id
                    ? { ...crypto, ...action.payload }
                    : crypto
            )
        });
        builder.addCase(updateCrypto.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
        builder.addCase(deleteCrypto.fulfilled, (state: any, action: any) => {
            state.cryptoList = state.cryptoList.filter(
                (crypto: any) => crypto.id.toString() !== action.payload.toString()
            );
        });
        builder.addCase(deleteCrypto.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

    }
})

export default CryptoSlice.reducer

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as service from "./applicationService";

export const createApplication = createAsyncThunk(
  "application/create",
  async (formData, thunkAPI) => {
    try {
      const res = await service.submitApplication(formData);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  },
);

const applicationSlice = createSlice({
  name: "application",
  initialState: {
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetApplication(state) {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createApplication.pending, (state) => {
        state.loading = true;
      })
      .addCase(createApplication.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetApplication } = applicationSlice.actions;
export default applicationSlice.reducer;

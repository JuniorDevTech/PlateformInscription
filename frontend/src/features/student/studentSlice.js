import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as studentService from "./studentService";

/* ================= GET ALL STUDENTS ================= */
export const fetchStudents = createAsyncThunk(
  "student/fetchAll",
  async (_, thunkAPI) => {
    try {
      const response = await studentService.getStudents();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Erreur récupération étudiants",
      );
    }
  },
);

const studentSlice = createSlice({
  name: "student",
  initialState: {
    students: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default studentSlice.reducer;

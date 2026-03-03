import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  fetchWorkoutsSuccess,
  fetchWorkoutsError,
  searchWorkoutsSuccess,
} from "./workoutsEpic";
import { Workout } from "./types";

interface WorkoutsState {
  list: Workout[];
  allList: Workout[];
  loading: boolean;
  error: string | null;
}

const initialState: WorkoutsState = {
  list: [],
  allList: [],
  loading: false,
  error: null,
};

const workoutsSlice = createSlice({
  name: "workouts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        fetchWorkoutsSuccess,
        (state, action: PayloadAction<Workout[]>) => {
          state.allList = action.payload;
          state.list = action.payload;
          state.loading = false;
          state.error = null;
        },
      )
      .addCase(fetchWorkoutsError, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(
        searchWorkoutsSuccess,
        (state, action: PayloadAction<Workout[]>) => {
          state.list = action.payload;
          state.loading = false;
          state.error = null;
        },
      );
  },
});

export const workoutsReducer = workoutsSlice.reducer;

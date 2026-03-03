/* eslint-disable @typescript-eslint/no-explicit-any */
import { configureStore } from "@reduxjs/toolkit";
import { workoutsReducer } from "./workoutsSlice";
import { combineEpics, createEpicMiddleware } from "redux-observable";
import {
  fetchWorkoutsEpic,
  searchWorkoutsEpic,
  WorkoutsAction,
} from "./workoutsEpic";
import { RootStateType } from "./types";

const epicMiddleware = createEpicMiddleware<any, any, RootStateType>();

export const rootEpic = combineEpics(fetchWorkoutsEpic, searchWorkoutsEpic);

export const store = configureStore({
  reducer: {
    workouts: workoutsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(epicMiddleware),
});

// запускаем Epic
epicMiddleware.run(rootEpic);

// Типы store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

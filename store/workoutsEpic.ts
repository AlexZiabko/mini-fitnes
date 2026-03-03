import { ofType, Epic } from "redux-observable";
import {
  map,
  mergeMap,
  catchError,
  debounceTime,
  distinctUntilChanged,
} from "rxjs/operators";
import { ajax } from "rxjs/ajax";
import { of } from "rxjs";
import { createAction } from "@reduxjs/toolkit";
import { Workout } from "./types";
import { RootStateType } from "./types";
// Actions
export const fetchWorkouts = createAction("workouts/fetch");
export const fetchWorkoutsSuccess = createAction<Workout[]>(
  "workouts/fetchSuccess",
);
export const fetchWorkoutsError = createAction<string>("workouts/fetchError");

export const searchWorkouts = createAction<string>("workouts/search");
export const searchWorkoutsSuccess = createAction<Workout[]>(
  "workouts/searchSuccess",
);

export type WorkoutsAction =
  | ReturnType<typeof fetchWorkouts>
  | ReturnType<typeof fetchWorkoutsSuccess>
  | ReturnType<typeof fetchWorkoutsError>
  | ReturnType<typeof searchWorkouts>
  | ReturnType<typeof searchWorkoutsSuccess>;

// Epic
export const fetchWorkoutsEpic: Epic<
  WorkoutsAction,
  WorkoutsAction,
  RootStateType
> = (action$) =>
  action$.pipe(
    ofType(fetchWorkouts.type),
    mergeMap(() =>
      ajax.getJSON<Workout[]>("/api/workouts").pipe(
        map((response) => fetchWorkoutsSuccess(response)),
        catchError((error) => of(fetchWorkoutsError(error.message))),
      ),
    ),
  );

export const searchWorkoutsEpic: Epic<
  ReturnType<typeof searchWorkouts>, // входящий action
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  any, // исходящий action
  RootStateType
> = (action$, state$) =>
  action$.pipe(
    ofType(searchWorkouts.type), // TS знает payload = string
    map((action) => action.payload.trim()), // безопасно
    debounceTime(300),
    distinctUntilChanged(),
    map((query) => {
      const workouts = state$.value.workouts.list;
      console.log(workouts);
      const allWorkouts = state$.value.workouts.allList; // берем полный список
      const filtered = query
        ? allWorkouts.filter((w) =>
            w.name.toLowerCase().includes(query.toLowerCase()),
          )
        : allWorkouts; // если пустой запрос, возвращаем все
      return searchWorkoutsSuccess(filtered);
    }),
  );

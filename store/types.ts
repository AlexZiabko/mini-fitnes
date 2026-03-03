export interface Workout {
  id: number;
  name: string;
  duration: number;
}

export type RootStateType = {
  workouts: {
    allList: Workout[];
    list: Workout[];
    loading: boolean;
    error: string | null;
  };
};

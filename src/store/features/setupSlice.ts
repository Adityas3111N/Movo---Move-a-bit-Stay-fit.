import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Workout } from '../../types/workout';
import { WORKOUT_MIN, WORKOUT_MAX } from '../../config/constants';

type SetupState = {
  selectedWorkouts: Workout[];
  selectedMeals: string[]; // will replace with Meal type later
};

const initialState: SetupState = {
  selectedWorkouts: [],
  selectedMeals: [],
};

const slice = createSlice({
  name: 'setup',
  initialState,
  reducers: {
    toggleWorkout(state, action: PayloadAction<Workout>) {
      const exists = state.selectedWorkouts.find(w => w.exerciseId === action.payload.exerciseId);
      if (exists) {
        state.selectedWorkouts = state.selectedWorkouts.filter(w => w.exerciseId !== action.payload.exerciseId);
      } else {
        if (state.selectedWorkouts.length >= WORKOUT_MAX) return; // silently ignore > max
        state.selectedWorkouts.push(action.payload);
      }
    },
    addMeal(state, action: PayloadAction<string>) {
      if (!state.selectedMeals.includes(action.payload)) state.selectedMeals.push(action.payload);
    },
    removeMeal(state, action: PayloadAction<string>) {
      state.selectedMeals = state.selectedMeals.filter(m => m !== action.payload);
    },
    resetSetup: () => initialState,
  }
});

export const { toggleWorkout, addMeal, removeMeal, resetSetup } = slice.actions;
export default slice.reducer;

// helpers
export const hasMinWorkouts = (len: number) => len >= WORKOUT_MIN;
export const canProceedWorkouts = (len: number) => len >= WORKOUT_MIN && len <= WORKOUT_MAX;

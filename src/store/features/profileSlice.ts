import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type PersonalInfo = { name: string; age: number; gender: 'male'|'female'|'other'; weightKg: number; heightCm: number; };
type Goal = 'bulking' | 'cutting' | 'wellbeing';

type ProfileState = {
  personal?: PersonalInfo;
  goal?: Goal;
};

const initialState: ProfileState = {};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setPersonal(state, action: PayloadAction<PersonalInfo>) { state.personal = action.payload; },
    setGoal(state, action: PayloadAction<Goal>) { state.goal = action.payload; },
    resetProfile: () => initialState,
  }
});

export const { setPersonal, setGoal, resetProfile } = profileSlice.actions;
export default profileSlice.reducer;
export type { PersonalInfo, Goal };

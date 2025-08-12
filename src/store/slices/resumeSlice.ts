// src/store/slices/resumeSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PersonalInfo {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  summary?: string;
}

interface ResumeState {
  personal: PersonalInfo;
  skills: string[];
  newSkill: string;
}

const initialState: ResumeState = {
  personal: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  },
  skills: [],
  newSkill: "",
};

const resumeSlice = createSlice({
  name: "resume",
  initialState,
  reducers: {
    setPersonal(state, action: PayloadAction<Partial<PersonalInfo>>) {
      state.personal = { ...state.personal, ...action.payload };
    },
    setNewSkill(state, action: PayloadAction<string>) {
      state.newSkill = action.payload;
    },
    addSkill(state, action: PayloadAction<string>) {
      const skill = action.payload.trim();
      if (skill && !state.skills.includes(skill)) {
        state.skills.push(skill);
      }
    },
    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills.filter((skill) => skill !== action.payload);
    },
    resetResume() {
      return initialState;
    },
  },
});

export const {
  setPersonal,
  setNewSkill,
  addSkill,
  removeSkill,
  resetResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;

// src/store/slices/jobsSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  posted: string;
};

export type JobsState = {
  jobs: Job[];
  searchTerm: string;
  appliedJobs: number[];
};

const initialState: JobsState = {
  jobs: [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$80,000 - $120,000",
      description: "We're looking for a skilled Frontend Developer to join our team...",
      requirements: ["React", "TypeScript", "CSS", "Git"],
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Design Studio",
      location: "New York, NY",
      type: "Contract",
      salary: "$70,000 - $90,000",
      description: "Join our creative team as a UI/UX Designer...",
      requirements: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "Remote",
      type: "Full-time",
      salary: "$90,000 - $130,000",
      description: "Help us build the next generation of web applications...",
      requirements: ["React", "Node.js", "MongoDB", "AWS"],
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "DataFlow Analytics",
      location: "Boston, MA",
      type: "Full-time",
      salary: "$100,000 - $140,000",
      description: "Analyze complex datasets to drive business insights...",
      requirements: ["Python", "Machine Learning", "SQL", "Tableau"],
      posted: "5 days ago"
    }
  ],
  searchTerm: "",
  appliedJobs: []
};

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
    applyForJob(state, action: PayloadAction<number>) {
      if (!state.appliedJobs.includes(action.payload)) {
        state.appliedJobs.push(action.payload);
      }
    }
  }
});

export const { setSearchTerm, applyForJob } = jobsSlice.actions;
export default jobsSlice.reducer;

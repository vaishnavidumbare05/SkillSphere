import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Resource = {
  title: string;
  type: "video" | "project";
  duration: string;
  url: string;
};

export type LearningPath = {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
  lessons: number;
  enrolled: number;
  rating: number;
  skills: string[];
  resources: Resource[];
};

export type LearningState = {
  learningPaths: LearningPath[];
  enrolledCourses: number[];
};

const initialState: LearningState = {
  learningPaths: [
    {
      id: 1,
      title: "Frontend Development Mastery",
      description:
        "Complete guide to modern frontend development with React, TypeScript, and more",
      level: "Beginner to Advanced",
      duration: "12 weeks",
      lessons: 45,
      enrolled: 1250,
      rating: 4.8,
      skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
      resources: [
        { title: "Introduction to HTML & CSS", type: "video", duration: "2h 30m", url: "#" },
        { title: "JavaScript Fundamentals", type: "video", duration: "4h 15m", url: "#" },
        { title: "React Basics", type: "video", duration: "3h 45m", url: "#" },
        { title: "Building Your First App", type: "project", duration: "1 week", url: "#" },
      ],
    },
    {
      id: 2,
      title: "Data Science & Analytics",
      description:
        "Learn Python, machine learning, and data visualization from scratch",
      level: "Beginner",
      duration: "16 weeks",
      lessons: 60,
      enrolled: 890,
      rating: 4.9,
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Machine Learning"],
      resources: [
        { title: "Python for Data Science", type: "video", duration: "5h 20m", url: "#" },
        { title: "Data Manipulation with Pandas", type: "video", duration: "3h 10m", url: "#" },
        { title: "Machine Learning Basics", type: "video", duration: "6h 30m", url: "#" },
        { title: "Capstone Project", type: "project", duration: "2 weeks", url: "#" },
      ],
    },
    {
      id: 3,
      title: "UI/UX Design Fundamentals",
      description:
        "Master design principles, user research, and prototyping tools",
      level: "Beginner to Intermediate",
      duration: "10 weeks",
      lessons: 35,
      enrolled: 670,
      rating: 4.7,
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
      resources: [
        { title: "Design Principles", type: "video", duration: "2h 45m", url: "#" },
        { title: "User Research Methods", type: "video", duration: "3h 20m", url: "#" },
        { title: "Figma Masterclass", type: "video", duration: "4h 10m", url: "#" },
        { title: "Portfolio Project", type: "project", duration: "1 week", url: "#" },
      ],
    },
    {
      id: 4,
      title: "Full Stack Development",
      description: "Build complete web applications with modern technologies",
      level: "Intermediate",
      duration: "20 weeks",
      lessons: 75,
      enrolled: 950,
      rating: 4.8,
      skills: ["React", "Node.js", "Express", "MongoDB", "AWS"],
      resources: [
        { title: "Backend Development with Node.js", type: "video", duration: "6h 15m", url: "#" },
        { title: "Database Design & MongoDB", type: "video", duration: "4h 30m", url: "#" },
        { title: "API Development", type: "video", duration: "5h 45m", url: "#" },
        { title: "Deploy to Production", type: "project", duration: "1 week", url: "#" },
      ],
    },
  ],
  enrolledCourses: [],
};

const learningSlice = createSlice({
  name: "learning",
  initialState,
  reducers: {
    enrollCourse(state, action: PayloadAction<number>) {
      if (!state.enrolledCourses.includes(action.payload)) {
        state.enrolledCourses.push(action.payload);
      }
    },
    unenrollCourse(state, action: PayloadAction<number>) {
      state.enrolledCourses = state.enrolledCourses.filter(
        (id) => id !== action.payload
      );
    },
  },
});

export const { enrollCourse, unenrollCourse } = learningSlice.actions;
export default learningSlice.reducer;

// src/pages/Dashboard.tsx
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "@/components/Navbar";
import DashboardStats from "@/components/DashboardStats";
import SkillProgress from "@/components/SkillProgress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  Star,
  ArrowRight,
  Briefcase,
  FileText,
  BookOpen,
} from "lucide-react";
import { RootState } from "@/store";

const Dashboard = () => {
  const navigate = useNavigate();

  // Pulling from actual slices in store
  const userName = useSelector(
    (state: RootState) => state.auth.user?.username || "User"
  );
const skills = useSelector(
  (state: RootState) => state.learning.courses ?? []
);
const recentApplications = useSelector(
  (state: RootState) => state.jobs.applications ?? []
);
const weeklyGoals = useSelector(
  (state: RootState) => state.resume.weeklyGoals ?? []
);
const todaysTip = useSelector(
  (state: RootState) => state.resume.tipOfTheDay ?? { title: "", content: "", category: "" }
);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Welcome back, {userName}! 👋
                </h1>
                <p className="text-muted-foreground">
                  Here's what's happening with your career journey today.
                </p>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mb-8">
            <DashboardStats />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Skills Progress */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold text-foreground">
                    Skill Progress
                  </h2>
                  <Button variant="outline" size="sm">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {skills.map((skill, index) => (
                    <SkillProgress
                      key={index}
                      title={skill.title}
                      completed={skill.completedLectures}
                      total={skill.totalLectures}
                    />
                  ))}
                </div>
              </div>

              {/* Recent Applications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Recent Applications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentApplications.map((app, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
                      >
                        <div>
                          <h3 className="font-medium text-foreground">
                            {app.position}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {app.company}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              app.status === "Interview"
                                ? "bg-success/10 text-success"
                                : app.status === "Reviewed"
                                ? "bg-warning/10 text-warning"
                                : "bg-info/10 text-info"
                            }`}
                          >
                            {app.status}
                          </span>
                          <p className="text-xs text-muted-foreground mt-1">
                            {app.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Today's Tip */}
              <Card className="bg-gradient-primary text-white">
                <CardHeader>
                  <CardTitle className="flex items-center text-white">
                    <Star className="h-5 w-5 mr-2" />
                    Tip of the Day
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-medium mb-2">{todaysTip.title}</h3>
                  <p className="text-white/90 text-sm mb-3">
                    {todaysTip.content}
                  </p>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    {todaysTip.category}
                  </span>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() => navigate("/resume-builder")}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Update Resume
                  </Button>
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() => navigate("/jobs")}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Browse Jobs
                  </Button>
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() => navigate("/learning")}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Start Learning
                  </Button>
                </CardContent>
              </Card>

              {/* Weekly Goals */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    This Week's Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {weeklyGoals.map((goal, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">{goal.task}</span>
                          <span className="text-muted-foreground">
                            {goal.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary rounded-full h-2 transition-all duration-300"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

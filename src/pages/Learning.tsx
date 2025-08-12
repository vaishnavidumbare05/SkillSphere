import { useDispatch, useSelector } from "react-redux";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookOpen, Play, Clock, Award, ExternalLink } from "lucide-react";
import { RootState } from "@/store";
import { enrollCourse } from "@/store/slices/learningSlice";

const Learning = () => {
  const dispatch = useDispatch();
  const { learningPaths, enrolledCourses } = useSelector(
    (state: RootState) => state.learning
  );

  const handleEnroll = (courseId: number) => {
    dispatch(enrollCourse(courseId));
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      <div className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Learning Resources
          </h1>
          <p className="text-muted-foreground text-lg">
            Curated learning paths to advance your career
          </p>
        </div>

        {enrolledCourses.length > 0 && (
          <Card className="mb-8 shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                My Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {learningPaths
                  .filter((path) => enrolledCourses.includes(path.id))
                  .map((path) => (
                    <div
                      key={path.id}
                      className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium">{path.title}</h4>
                        <div className="flex items-center gap-4 mt-2">
                          <Progress
                            value={Math.floor(Math.random() * 60) + 20}
                            className="flex-1 max-w-xs"
                          />
                          <span className="text-sm text-muted-foreground">
                            {Math.floor(Math.random() * 30) + 10} /{" "}
                            {path.lessons} lessons completed
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Continue Learning
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {learningPaths.map((path) => (
            <Card
              key={path.id}
              className="shadow-elegant hover:shadow-glow transition-shadow"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{path.title}</CardTitle>
                    <p className="text-muted-foreground text-sm mb-4">
                      {path.description}
                    </p>
                  </div>
                  <div className="ml-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Award className="h-4 w-4" />
                      {path.rating}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {path.lessons} lessons
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {path.duration}
                  </div>
                  <Badge variant="outline">{path.level}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Skills you'll learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {path.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {path.enrolled} students enrolled
                    </span>

                    {enrolledCourses.includes(path.id) ? (
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              View Resources
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>
                                {path.title} - Learning Resources
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              {path.resources.map((resource, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between p-3 border rounded-lg"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                      {resource.type === "video" ? (
                                        <Play className="h-4 w-4 text-primary" />
                                      ) : (
                                        <BookOpen className="h-4 w-4 text-primary" />
                                      )}
                                    </div>
                                    <div>
                                      <h5 className="font-medium">
                                        {resource.title}
                                      </h5>
                                      <p className="text-sm text-muted-foreground">
                                        {resource.duration}
                                      </p>
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm">
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" disabled>
                          Enrolled ✓
                        </Button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              Preview
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>
                                {path.title} - Course Preview
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <p>{path.description}</p>
                              <div>
                                <h4 className="font-medium mb-2">
                                  What you'll learn:
                                </h4>
                                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                  <li>
                                    Build modern, responsive web applications
                                  </li>
                                  <li>
                                    Master industry-standard tools and frameworks
                                  </li>
                                  <li>
                                    Develop portfolio-worthy projects
                                  </li>
                                  <li>
                                    Learn best practices and coding standards
                                  </li>
                                </ul>
                              </div>
                              <Button
                                onClick={() => handleEnroll(path.id)}
                                className="w-full bg-gradient-primary"
                              >
                                Enroll Now - Free
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          onClick={() => handleEnroll(path.id)}
                          className="bg-gradient-primary"
                          size="sm"
                        >
                          Start Learning
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Learning;

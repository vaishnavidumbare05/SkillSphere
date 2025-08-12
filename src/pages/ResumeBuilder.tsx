import Navbar from "@/components/Navbar"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Download, Plus, X, FileText } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import {
  setPersonal,
  addSkill,
  removeSkill,
  setNewSkill,
} from "@/store/slices/resumeSlice";

const ResumeBuilder = () => {
  const dispatch = useDispatch();
  const { personal, skills, newSkill } = useSelector(
    (state: RootState) => state.resume
  );

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      <div className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Resume Builder
          </h1>
          <p className="text-muted-foreground text-lg">
            Create a professional resume that stands out
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
              </TabsList>

              {/* Personal Tab */}
              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          placeholder="John Doe"
                          value={personal.fullName || ""}
                          onChange={(e) =>
                            dispatch(setPersonal({ fullName: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={personal.email || ""}
                          onChange={(e) =>
                            dispatch(setPersonal({ email: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          placeholder="+1 (555) 123-4567"
                          value={personal.phone || ""}
                          onChange={(e) =>
                            dispatch(setPersonal({ phone: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          placeholder="New York, NY"
                          value={personal.location || ""}
                          onChange={(e) =>
                            dispatch(setPersonal({ location: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="summary">Professional Summary</Label>
                      <Textarea
                        id="summary"
                        placeholder="Brief summary of your professional background..."
                        value={personal.summary || ""}
                        onChange={(e) =>
                          dispatch(setPersonal({ summary: e.target.value }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Skills Tab */}
              <TabsContent value="skills">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a skill"
                        value={newSkill}
                        onChange={(e) => dispatch(setNewSkill(e.target.value))}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && newSkill.trim()) {
                            dispatch(addSkill(newSkill.trim()));
                            dispatch(setNewSkill(""));
                          }
                        }}
                      />
                      <Button
                        onClick={() => {
                          if (newSkill.trim()) {
                            dispatch(addSkill(newSkill.trim()));
                            dispatch(setNewSkill(""));
                          }
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          {skill}
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => dispatch(removeSkill(skill))}
                          />
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-24">
            <Card className="shadow-elegant">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Live Preview
                </CardTitle>
                <Button className="bg-gradient-primary">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardHeader>
              <CardContent>
                <div className="bg-white p-6 rounded-lg border min-h-[600px]">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {personal.fullName || "Your Name"}
                    </h2>
                    <div className="text-gray-600 text-sm space-y-1">
                      <div>{personal.email}</div>
                      <div>{personal.phone}</div>
                      <div>{personal.location}</div>
                    </div>
                  </div>

                  {personal.summary && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold border-b border-gray-300 mb-2">
                        Professional Summary
                      </h3>
                      <p className="text-gray-700 text-sm">
                        {personal.summary}
                      </p>
                    </div>
                  )}

                  {skills.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold border-b border-gray-300 mb-2">
                        Skills
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {skills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 px-2 py-1 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;

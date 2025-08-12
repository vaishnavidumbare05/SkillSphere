// src/pages/Jobs.tsx
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Search, MapPin, Clock, DollarSign, Building } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { setSearchTerm, applyForJob } from "@/store/slices/jobsSlice";

const Jobs = () => {
  const dispatch = useDispatch();

  const { jobs, searchTerm, appliedJobs } = useSelector((state: RootState) => state.jobs);

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      <div className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Find Your Dream Job
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover opportunities that match your skills and aspirations
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8 shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search jobs, companies, or locations..."
                  value={searchTerm}
                  onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                  className="pl-10"
                />
              </div>
              <Button className="bg-gradient-primary">
                Search Jobs
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Job Listings */}
        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="shadow-elegant hover:shadow-glow transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                    <div className="flex items-center gap-4 text-muted-foreground text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" /> {job.company}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" /> {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" /> {job.salary}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.requirements.map((req, index) => (
                        <Badge key={index} variant="secondary">{req}</Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">Posted {job.posted}</p>
                  </div>

                  <div className="ml-4">
                    {appliedJobs.includes(job.id) ? (
                      <Button disabled variant="outline">Applied ✓</Button>
                    ) : (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="bg-gradient-primary">Apply Now</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Apply for {job.title}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="coverLetter">Cover Letter</Label>
                              <Textarea
                                id="coverLetter"
                                placeholder="Tell us why you're interested in this position..."
                                rows={6}
                              />
                            </div>
                            <div>
                              <Label htmlFor="resume">Resume</Label>
                              <Input id="resume" type="file" accept=".pdf,.doc,.docx" />
                            </div>
                            <Button
                              onClick={() => dispatch(applyForJob(job.id))}
                              className="w-full bg-gradient-primary"
                            >
                              Submit Application
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No jobs found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;

import FeatureCard from "./FeatureCard";
import skillsIcon from "@/assets/skills-icon.jpg";
import resumeIcon from "@/assets/resume-icon.jpg";
import jobsIcon from "@/assets/jobs-icon.jpg";

const FeaturesSection = () => {
  const features = [
    {
      title: "Smart Skill Tracking",
      description: "Visualize your professional growth with interactive progress charts and comprehensive skill assessments.",
      image: skillsIcon,
      features: [
        "Interactive progress visualization",
        "Skill gap analysis and recommendations",
        "Industry benchmarking",
        "Personalized learning paths"
      ],
      ctaText: "Track Skills",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "AI-Powered Resume Builder",
      description: "Create stunning, ATS-optimized resumes with real-time preview and industry-specific templates.",
      image: resumeIcon,
      features: [
        "ATS-optimized templates",
        "Real-time live preview",
        "Multi-format export options",
        "Industry-specific suggestions"
      ],
      ctaText: "Build Resume",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Intelligent Job Matching",
      description: "Discover opportunities tailored to your skills with our advanced job matching algorithm.",
      image: jobsIcon,
      features: [
        "AI-powered job recommendations",
        "Salary insights and trends",
        "Application tracking system",
        "Interview preparation tools"
      ],
      ctaText: "Find Jobs",
      gradient: "from-green-500 to-blue-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            ✨ Powerful Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Succeed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with intuitive design 
            to accelerate your career growth and professional development.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { metric: "99%", label: "Uptime" },
            { metric: "4.9/5", label: "User Rating" },
            { metric: "24/7", label: "Support" },
            { metric: "500+", label: "Companies" }
          ].map((stat, index) => (
            <div key={index} className="fade-in-up" style={{ animationDelay: `${index * 0.1 + 1}s` }}>
              <div className="text-3xl font-bold text-primary mb-2">{stat.metric}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
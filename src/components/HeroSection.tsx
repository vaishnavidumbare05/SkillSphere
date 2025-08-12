import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Your Career. Your Skills. Your Future.";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 hero-gradient">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full blur-sm float-animation" />
        <div className="absolute top-40 right-20 w-12 h-12 bg-accent/20 rounded-full blur-sm float-animation" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-primary/10 rounded-full blur-sm float-animation" style={{animationDelay: '4s'}} />
        <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-white/15 rounded-full blur-sm float-animation" style={{animationDelay: '1s'}} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="fade-in-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4 mr-2" />
            Empowering 50,000+ professionals worldwide
          </div>
        </div>

        <div className="fade-in-up-delay">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="block">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </h1>
        </div>

        <div className="fade-in-up-delay" style={{animationDelay: '0.4s'}}>
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your career journey with our comprehensive platform. Track skills, 
            build stunning resumes, discover opportunities, and accelerate your professional growth.
          </p>
        </div>

        <div className="fade-in-up-delay flex flex-col sm:flex-row gap-4 justify-center items-center" style={{animationDelay: '0.6s'}}>
          <Link to="/register">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 btn-glow px-8 py-6 text-lg font-semibold"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          
          <Link to="/signin">
            <Button 
              size="lg" 
              variant="outline" 
              className="btn-hero px-8 py-6 text-lg font-semibold"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 fade-in-up-delay" style={{animationDelay: '0.8s'}}>
          {[
            { number: "50K+", label: "Active Users" },
            { number: "25K+", label: "Resumes Built" },
            { number: "15K+", label: "Jobs Found" },
            { number: "98%", label: "Success Rate" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.number}
              </div>
              <div className="text-white/70 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  ctaText: string;
  gradient?: string;
}

const FeatureCard = ({ 
  title, 
  description, 
  image, 
  features, 
  ctaText,
  gradient = "from-primary to-accent"
}: FeatureCardProps) => {
  return (
    <div className="group card-hover bg-white rounded-2xl p-8 border border-border/50">
      <div className="flex flex-col h-full">
        {/* Image */}
        <div className="relative mb-6 overflow-hidden rounded-xl">
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute inset-0 bg-gradient-to-tr ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {description}
          </p>

          {/* Features List */}
          <ul className="space-y-2 mb-6">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <Button 
          variant="outline" 
          className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300"
        >
          {ctaText}
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};

export default FeatureCard;
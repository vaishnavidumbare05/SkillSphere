import { Progress } from "@/components/ui/progress";

interface SkillProgressProps {
  skill: string;
  level: number;
  progress: number;
  category: string;
}

const SkillProgress = ({ skill, level, progress, category }: SkillProgressProps) => {
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-success";
    if (progress >= 60) return "bg-warning";
    return "bg-info";
  };

  const getLevelText = (level: number) => {
    if (level >= 4) return "Expert";
    if (level >= 3) return "Advanced";
    if (level >= 2) return "Intermediate";
    return "Beginner";
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-border/50 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground">{skill}</h3>
          <p className="text-sm text-muted-foreground">{category}</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-primary">{getLevelText(level)}</div>
          <div className="text-xs text-muted-foreground">{progress}%</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Beginner</span>
          <span>Expert</span>
        </div>
      </div>
    </div>
  );
};

export default SkillProgress;
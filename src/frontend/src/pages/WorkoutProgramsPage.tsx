import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useGetAllWorkoutPrograms } from "@/hooks/useQueries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Dumbbell, Target, ArrowRight, Clock, TrendingUp } from "lucide-react";
import { DifficultyLevel } from "@/backend";
import type { WorkoutProgram } from "@/backend";

const DIFFICULTY_COLORS = {
  beginner: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  intermediate: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  advanced: "bg-chart-1/20 text-chart-1 border-chart-1/30",
};

export default function WorkoutProgramsPage() {
  const { data: programs, isLoading } = useGetAllWorkoutPrograms();
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");

  const filteredPrograms = programs?.filter((program) => {
    if (difficultyFilter === "all") return true;
    return program.difficulty === difficultyFilter;
  });

  return (
    <div className="container py-8 md:py-12">
      {/* Header */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Dumbbell className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Workout Programs</h1>
            <p className="text-muted-foreground">Structured training plans for all experience levels</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <Tabs value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Programs Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredPrograms && filteredPrograms.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <Dumbbell className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <h3 className="font-display text-xl font-bold mb-2">No programs found</h3>
              <p className="text-muted-foreground">
                {difficultyFilter === "all"
                  ? "No workout programs available yet."
                  : `No ${difficultyFilter} programs available yet.`}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function ProgramCard({ program }: { program: WorkoutProgram }) {
  return (
    <Link to="/programs/$programId" params={{ programId: program.id.toString() }}>
      <Card className="group h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
        <CardHeader className="space-y-4">
          <div className="flex items-start justify-between gap-2">
            <Badge className={DIFFICULTY_COLORS[program.difficulty]} variant="outline">
              {program.difficulty}
            </Badge>
            <Target className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <CardTitle className="text-2xl group-hover:text-primary transition-colors line-clamp-2">
            {program.name}
          </CardTitle>

          <CardDescription className="line-clamp-3 text-base">
            {program.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {program.duration_weeks.toString()} weeks
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {program.days_per_week.toString()}x/week
              </span>
            </div>
          </div>

          {/* Target Muscles */}
          {program.target_muscle_groups.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {program.target_muscle_groups.slice(0, 3).map((muscle) => (
                <Badge key={muscle} variant="secondary" className="text-xs">
                  {muscle}
                </Badge>
              ))}
              {program.target_muscle_groups.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{program.target_muscle_groups.length - 3}
                </Badge>
              )}
            </div>
          )}

          <Button className="w-full gap-2 group-hover:gap-3 transition-all" variant="outline">
            View Program
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}

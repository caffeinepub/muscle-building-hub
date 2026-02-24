import { useParams, Link } from "@tanstack/react-router";
import { useGetWorkoutProgram } from "@/hooks/useQueries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, Clock, Target, Dumbbell } from "lucide-react";

const DIFFICULTY_COLORS = {
  beginner: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  intermediate: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  advanced: "bg-chart-1/20 text-chart-1 border-chart-1/30",
};

export default function ProgramDetailsPage() {
  const { programId } = useParams({ strict: false });
  const id = programId ? parseInt(programId) : 0;
  const { data: program, isLoading } = useGetWorkoutProgram(id);

  if (isLoading) {
    return (
      <div className="container py-8 md:py-12 max-w-4xl">
        <Skeleton className="h-10 w-32 mb-6" />
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-6 w-5/6 mb-8" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="container py-8 md:py-12 max-w-4xl">
        <Link to="/programs">
          <Button variant="ghost" className="gap-2 mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Programs
          </Button>
        </Link>
        <Card className="p-12">
          <div className="text-center space-y-4">
            <Dumbbell className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <h3 className="font-display text-xl font-bold mb-2">Program not found</h3>
              <p className="text-muted-foreground">The workout program you're looking for doesn't exist.</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <Link to="/programs">
        <Button variant="ghost" className="gap-2 mb-6 hover:gap-3 transition-all">
          <ArrowLeft className="h-4 w-4" />
          Back to Programs
        </Button>
      </Link>

      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Badge className={DIFFICULTY_COLORS[program.difficulty]} variant="outline">
              {program.difficulty}
            </Badge>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{program.name}</h1>
          <p className="text-lg text-muted-foreground">{program.description}</p>
        </div>

        {/* Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Program Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Clock className="h-8 w-8 text-primary" />
                <div>
                  <div className="text-2xl font-display font-bold">{program.duration_weeks.toString()}</div>
                  <div className="text-sm text-muted-foreground">Weeks</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Calendar className="h-8 w-8 text-accent" />
                <div>
                  <div className="text-2xl font-display font-bold">{program.days_per_week.toString()}</div>
                  <div className="text-sm text-muted-foreground">Days/Week</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Dumbbell className="h-8 w-8 text-secondary" />
                <div>
                  <div className="text-2xl font-display font-bold">{program.sessions.length}</div>
                  <div className="text-sm text-muted-foreground">Sessions</div>
                </div>
              </div>
            </div>

            {program.target_muscle_groups.length > 0 && (
              <>
                <Separator />
                <div>
                  <h4 className="text-sm font-semibold mb-3">Target Muscle Groups</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.target_muscle_groups.map((muscle) => (
                      <Badge key={muscle} variant="secondary">
                        {muscle}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Workout Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Workout Sessions</CardTitle>
            <CardDescription>
              {program.sessions.length} training sessions per week
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {program.sessions.map((session, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h4 className="font-display font-semibold text-lg">{session.day}</h4>
                    <div className="text-sm text-muted-foreground">
                      {session.exercises.length} exercise{session.exercises.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <Badge variant="outline">Day {index + 1}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardHeader className="text-center space-y-4 py-8">
            <CardTitle className="text-2xl">Ready to Start This Program?</CardTitle>
            <CardDescription className="text-base">
              Track your progress and complete every workout with our progress tracker
            </CardDescription>
            <Link to="/progress">
              <Button size="lg" className="gap-2">
                <Dumbbell className="h-5 w-5" />
                Start Training
              </Button>
            </Link>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

import { useParams, Link } from "@tanstack/react-router";
import { useGetExercise } from "@/hooks/useQueries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Target, Wrench, AlertCircle, Video, TrendingUp } from "lucide-react";

const DIFFICULTY_COLORS = {
  beginner: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  intermediate: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  advanced: "bg-chart-1/20 text-chart-1 border-chart-1/30",
};

export default function ExerciseDetailsPage() {
  const { exerciseId } = useParams({ strict: false });
  const id = exerciseId ? parseInt(exerciseId) : 0;
  const { data: exercise, isLoading } = useGetExercise(id);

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

  if (!exercise) {
    return (
      <div className="container py-8 md:py-12 max-w-4xl">
        <Link to="/exercises">
          <Button variant="ghost" className="gap-2 mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Exercises
          </Button>
        </Link>
        <Card className="p-12">
          <div className="text-center space-y-4">
            <Target className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <h3 className="font-display text-xl font-bold mb-2">Exercise not found</h3>
              <p className="text-muted-foreground">The exercise you're looking for doesn't exist.</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <Link to="/exercises">
        <Button variant="ghost" className="gap-2 mb-6 hover:gap-3 transition-all">
          <ArrowLeft className="h-4 w-4" />
          Back to Exercises
        </Button>
      </Link>

      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Badge className={DIFFICULTY_COLORS[exercise.difficulty]} variant="outline">
              {exercise.difficulty}
            </Badge>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{exercise.name}</h1>
          <p className="text-lg text-muted-foreground">{exercise.description}</p>
        </div>

        {exercise.video_url && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5 text-primary" />
                Exercise Video
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={exercise.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline flex items-center gap-2"
              >
                Watch demonstration video
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </a>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Target Muscles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold mb-3">Primary Muscles</h4>
              <div className="flex flex-wrap gap-2">
                {exercise.primary_muscles.map((muscle) => (
                  <Badge key={muscle} className="bg-primary/20 text-primary border-primary/30" variant="outline">
                    {muscle}
                  </Badge>
                ))}
              </div>
            </div>

            {exercise.secondary_muscles.length > 0 && (
              <>
                <Separator />
                <div>
                  <h4 className="text-sm font-semibold mb-3">Secondary Muscles</h4>
                  <div className="flex flex-wrap gap-2">
                    {exercise.secondary_muscles.map((muscle) => (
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

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-accent" />
              Equipment Needed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {exercise.equipment.map((equip) => (
                <Badge key={equip} variant="outline">
                  {equip}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Form &amp; Safety Tips
            </CardTitle>
            <CardDescription>
              Follow these guidelines for proper form and injury prevention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="whitespace-pre-wrap text-foreground">{exercise.form_tips}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardHeader className="text-center space-y-4 py-8">
            <CardTitle className="text-2xl">Ready to Track This Exercise?</CardTitle>
            <CardDescription className="text-base">
              Log your sets, reps, and weight to track your strength progress
            </CardDescription>
            <Link to="/progress">
              <Button size="lg" className="gap-2">
                <TrendingUp className="h-5 w-5" />
                Track Progress
              </Button>
            </Link>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

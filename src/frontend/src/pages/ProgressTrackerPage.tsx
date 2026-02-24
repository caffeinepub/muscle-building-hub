import { useState } from "react";
import { useGetAllExercises, useLogProgress } from "@/hooks/useQueries";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, Plus, Trash2, Dumbbell } from "lucide-react";
import { toast } from "sonner";
import type { SetEntry } from "@/backend";

export default function ProgressTrackerPage() {
  const { identity, login, isLoggingIn, isLoginSuccess } = useInternetIdentity();
  const { data: exercises } = useGetAllExercises();
  const { mutate: logProgress, isPending } = useLogProgress();

  const [selectedExerciseId, setSelectedExerciseId] = useState<string>("");
  const [sets, setSets] = useState<SetEntry[]>([{ reps: 10n, weight: 0 }]);
  const [notes, setNotes] = useState("");

  const addSet = () => {
    setSets([...sets, { reps: 10n, weight: 0 }]);
  };

  const removeSet = (index: number) => {
    if (sets.length > 1) {
      setSets(sets.filter((_, i) => i !== index));
    }
  };

  const updateSet = (index: number, field: "reps" | "weight", value: string) => {
    const newSets = [...sets];
    if (field === "reps") {
      newSets[index].reps = BigInt(parseInt(value) || 0);
    } else {
      newSets[index].weight = parseFloat(value) || 0;
    }
    setSets(newSets);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!identity) {
      toast.error("Please log in to track your progress");
      return;
    }

    if (!selectedExerciseId) {
      toast.error("Please select an exercise");
      return;
    }

    const userId = identity.getPrincipal().toString();

    logProgress(
      {
        userId,
        exerciseId: parseInt(selectedExerciseId),
        sets,
        notes,
      },
      {
        onSuccess: () => {
          toast.success("Progress logged successfully!");
          setSelectedExerciseId("");
          setSets([{ reps: 10n, weight: 0 }]);
          setNotes("");
        },
        onError: (error) => {
          toast.error(`Failed to log progress: ${error.message}`);
        },
      }
    );
  };

  if (!isLoginSuccess) {
    return (
      <div className="container py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="p-12">
            <div className="text-center space-y-6">
              <div className="h-16 w-16 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-2">Track Your Progress</h3>
                <p className="text-muted-foreground">
                  Log in to track your workouts and monitor your strength gains over time
                </p>
              </div>
              <Button size="lg" onClick={login} disabled={isLoggingIn} className="gap-2">
                {isLoggingIn ? "Logging in..." : "Log In to Track Progress"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Progress Tracker</h1>
            <p className="text-muted-foreground">Log your workouts and track your strength gains</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-6xl">
        <Card>
          <CardHeader>
            <CardTitle>Log Workout</CardTitle>
            <CardDescription>Record your sets, reps, and weight for today's session</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="exercise">Exercise</Label>
                <Select value={selectedExerciseId} onValueChange={setSelectedExerciseId}>
                  <SelectTrigger id="exercise">
                    <SelectValue placeholder="Select an exercise" />
                  </SelectTrigger>
                  <SelectContent>
                    {exercises?.map((exercise) => (
                      <SelectItem key={exercise.id} value={exercise.id.toString()}>
                        {exercise.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Sets</Label>
                  <Button type="button" size="sm" variant="outline" onClick={addSet} className="gap-2">
                    <Plus className="h-3 w-3" />
                    Add Set
                  </Button>
                </div>

                <div className="space-y-3">
                  {sets.map((set, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex-1 grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label htmlFor={`reps-${index}`} className="text-xs text-muted-foreground">
                            Reps
                          </Label>
                          <Input
                            id={`reps-${index}`}
                            type="number"
                            min="1"
                            value={set.reps.toString()}
                            onChange={(e) => updateSet(index, "reps", e.target.value)}
                            placeholder="10"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor={`weight-${index}`} className="text-xs text-muted-foreground">
                            Weight (lbs)
                          </Label>
                          <Input
                            id={`weight-${index}`}
                            type="number"
                            min="0"
                            step="0.5"
                            value={set.weight}
                            onChange={(e) => updateSet(index, "weight", e.target.value)}
                            placeholder="135"
                          />
                        </div>
                      </div>
                      {sets.length > 1 && (
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={() => removeSet(index)}
                          className="text-destructive hover:text-destructive mt-5"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="How did the workout feel? Any observations..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full gap-2" disabled={isPending}>
                {isPending ? "Logging..." : "Log Workout"}
                <Dumbbell className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
          <CardHeader>
            <CardTitle>Progress Insights</CardTitle>
            <CardDescription>Track your strength gains over time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-12">
              <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Your progress history will appear here as you log workouts
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useGetAllExercises } from "@/hooks/useQueries";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Library, Search, Dumbbell, ArrowRight } from "lucide-react";
import type { Exercise } from "@/backend";

const DIFFICULTY_COLORS = {
  beginner: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  intermediate: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  advanced: "bg-chart-1/20 text-chart-1 border-chart-1/30",
};

export default function ExerciseLibraryPage() {
  const { data: exercises, isLoading } = useGetAllExercises();
  const [searchQuery, setSearchQuery] = useState("");
  const [muscleFilter, setMuscleFilter] = useState<string>("all");
  const [equipmentFilter, setEquipmentFilter] = useState<string>("all");

  // Get unique muscle groups and equipment
  const allMuscles = Array.from(
    new Set(exercises?.flatMap((ex) => ex.primary_muscles) || [])
  ).sort();
  
  const allEquipment = Array.from(
    new Set(exercises?.flatMap((ex) => ex.equipment) || [])
  ).sort();

  const filteredExercises = exercises?.filter((exercise) => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesMuscle = muscleFilter === "all" ||
      exercise.primary_muscles.includes(muscleFilter);
    
    const matchesEquipment = equipmentFilter === "all" ||
      exercise.equipment.includes(equipmentFilter);
    
    return matchesSearch && matchesMuscle && matchesEquipment;
  });

  return (
    <div className="container py-8 md:py-12">
      {/* Header */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
            <Library className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">Exercise Library</h1>
            <p className="text-muted-foreground">
              {exercises?.length || 0} exercises with detailed instructions
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={muscleFilter} onValueChange={setMuscleFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by muscle" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Muscles</SelectItem>
            {allMuscles.map((muscle) => (
              <SelectItem key={muscle} value={muscle}>
                {muscle}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by equipment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Equipment</SelectItem>
            {allEquipment.map((equipment) => (
              <SelectItem key={equipment} value={equipment}>
                {equipment}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Exercises Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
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
      ) : filteredExercises && filteredExercises.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <Dumbbell className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <h3 className="font-display text-xl font-bold mb-2">No exercises found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setMuscleFilter("all");
                setEquipmentFilter("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <Link to="/exercises/$exerciseId" params={{ exerciseId: exercise.id.toString() }}>
      <Card className="group h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <Badge className={DIFFICULTY_COLORS[exercise.difficulty]} variant="outline">
              {exercise.difficulty}
            </Badge>
          </div>

          <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
            {exercise.name}
          </CardTitle>

          <CardDescription className="line-clamp-2">
            {exercise.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Primary Muscles */}
          {exercise.primary_muscles.length > 0 && (
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-medium">Primary Muscles</div>
              <div className="flex flex-wrap gap-1">
                {exercise.primary_muscles.slice(0, 2).map((muscle) => (
                  <Badge key={muscle} variant="secondary" className="text-xs">
                    {muscle}
                  </Badge>
                ))}
                {exercise.primary_muscles.length > 2 && (
                  <Badge variant="secondary" className="text-xs">
                    +{exercise.primary_muscles.length - 2}
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Equipment */}
          {exercise.equipment.length > 0 && (
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-medium">Equipment</div>
              <div className="flex flex-wrap gap-1">
                {exercise.equipment.slice(0, 2).map((equip) => (
                  <Badge key={equip} variant="outline" className="text-xs">
                    {equip}
                  </Badge>
                ))}
                {exercise.equipment.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{exercise.equipment.length - 2}
                  </Badge>
                )}
              </div>
            </div>
          )}

          <Button className="w-full gap-2 group-hover:gap-3 transition-all" variant="outline" size="sm">
            View Details
            <ArrowRight className="h-3 w-3" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}

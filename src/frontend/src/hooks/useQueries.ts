import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type {
  Exercise,
  WorkoutProgram,
  ProgressLog,
  BodyMeasurement,
  NutritionArticle,
  DifficultyLevel,
  SetEntry,
} from "@/backend";

// Workout Programs
export function useGetAllWorkoutPrograms() {
  const { actor, isFetching } = useActor();
  return useQuery<WorkoutProgram[]>({
    queryKey: ["workoutPrograms"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWorkoutPrograms();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWorkoutProgram(id: number) {
  const { actor, isFetching } = useActor();
  return useQuery<WorkoutProgram>({
    queryKey: ["workoutProgram", id],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getWorkoutProgram(id);
    },
    enabled: !!actor && !isFetching && id > 0,
  });
}

// Exercises
export function useGetAllExercises() {
  const { actor, isFetching } = useActor();
  return useQuery<Exercise[]>({
    queryKey: ["exercises"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllExercises();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetExercise(id: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Exercise>({
    queryKey: ["exercise", id],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getExercise(id);
    },
    enabled: !!actor && !isFetching && id > 0,
  });
}

export function useGetExercisesByMuscleGroup(muscleGroup: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Exercise[]>({
    queryKey: ["exercises", "muscleGroup", muscleGroup],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getExercisesByMuscleGroup(muscleGroup);
    },
    enabled: !!actor && !isFetching && !!muscleGroup,
  });
}

// Mutations
export function useLogProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      exerciseId,
      sets,
      notes,
    }: {
      userId: string;
      exerciseId: number;
      sets: SetEntry[];
      notes: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.logProgress(userId, exerciseId, sets, notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progressLogs"] });
    },
  });
}

export function useAddBodyMeasurement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      weight,
      bodyFat,
      chest,
      waist,
      arms,
      thighs,
      photoUrl,
    }: {
      userId: string;
      weight: number;
      bodyFat: number | null;
      chest: number | null;
      waist: number | null;
      arms: number | null;
      thighs: number | null;
      photoUrl: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addBodyMeasurement(
        userId,
        weight,
        bodyFat,
        chest,
        waist,
        arms,
        thighs,
        photoUrl
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bodyMeasurements"] });
    },
  });
}

export function useCreateExercise() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      description,
      primaryMuscles,
      secondaryMuscles,
      equipment,
      difficulty,
      formTips,
      videoUrl,
    }: {
      name: string;
      description: string;
      primaryMuscles: string[];
      secondaryMuscles: string[];
      equipment: string[];
      difficulty: DifficultyLevel;
      formTips: string;
      videoUrl: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createExercise(
        name,
        description,
        primaryMuscles,
        secondaryMuscles,
        equipment,
        difficulty,
        formTips,
        videoUrl
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exercises"] });
    },
  });
}

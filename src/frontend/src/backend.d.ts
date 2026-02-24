import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Exercise {
    id: ExerciseId;
    equipment: Array<string>;
    difficulty: DifficultyLevel;
    name: string;
    description: string;
    secondary_muscles: Array<string>;
    video_url?: string;
    primary_muscles: Array<string>;
    form_tips: string;
}
export type Time = bigint;
export interface WorkoutSession {
    day: string;
    exercises: Uint32Array;
}
export type NutritionArticleId = number;
export interface ProgressLog {
    id: ProgressLogId;
    exercise_id: ExerciseId;
    sets: Array<SetEntry>;
    user_id: UserId;
    notes: string;
    timestamp: Time;
}
export type WorkoutProgramId = number;
export interface BodyMeasurement {
    id: BodyMeasurementId;
    weight: number;
    photo_url?: string;
    arms?: number;
    chest?: number;
    user_id: UserId;
    thighs?: number;
    timestamp: Time;
    waist?: number;
    body_fat?: number;
}
export type UserId = string;
export type BodyMeasurementId = number;
export type ProgressLogId = number;
export interface SetEntry {
    weight: number;
    reps: bigint;
}
export type ExerciseId = number;
export interface WorkoutProgram {
    id: WorkoutProgramId;
    duration_weeks: bigint;
    difficulty: DifficultyLevel;
    name: string;
    description: string;
    sessions: Array<WorkoutSession>;
    target_muscle_groups: Array<string>;
    days_per_week: bigint;
}
export interface NutritionArticle {
    id: NutritionArticleId;
    title: string;
    content: string;
    author?: string;
    category: string;
    publication_date: Time;
}
export enum DifficultyLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export interface backendInterface {
    addBodyMeasurement(user_id: UserId, weight: number, body_fat: number | null, chest: number | null, waist: number | null, arms: number | null, thighs: number | null, photo_url: string | null): Promise<BodyMeasurementId>;
    createExercise(name: string, description: string, primary_muscles: Array<string>, secondary_muscles: Array<string>, equipment: Array<string>, difficulty: DifficultyLevel, form_tips: string, video_url: string | null): Promise<ExerciseId>;
    createNutritionArticle(title: string, content: string, category: string, author: string | null): Promise<NutritionArticleId>;
    createWorkoutProgram(name: string, description: string, difficulty: DifficultyLevel, duration_weeks: bigint, days_per_week: bigint, target_muscle_groups: Array<string>, sessions: Array<WorkoutSession>): Promise<WorkoutProgramId>;
    getAllExercises(): Promise<Array<Exercise>>;
    getAllWorkoutPrograms(): Promise<Array<WorkoutProgram>>;
    getBodyMeasurement(id: BodyMeasurementId): Promise<BodyMeasurement>;
    getExercise(id: ExerciseId): Promise<Exercise>;
    getExercisesByMuscleGroup(muscle_group: string): Promise<Array<Exercise>>;
    getNutritionArticle(id: NutritionArticleId): Promise<NutritionArticle>;
    getProgressLog(id: ProgressLogId): Promise<ProgressLog>;
    getWorkoutProgram(id: WorkoutProgramId): Promise<WorkoutProgram>;
    logProgress(user_id: UserId, exercise_id: ExerciseId, sets: Array<SetEntry>, notes: string): Promise<ProgressLogId>;
}

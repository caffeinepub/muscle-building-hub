import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat32 "mo:core/Nat32";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";

actor {
  // Type Definitions
  type WorkoutProgramId = Nat32;
  type ExerciseId = Nat32;
  type ProgressLogId = Nat32;
  type BodyMeasurementId = Nat32;
  type NutritionArticleId = Nat32;
  type UserId = Text;

  type DifficultyLevel = {
    #beginner;
    #intermediate;
    #advanced;
  };

  type Gender = {
    #male;
    #female;
    #other;
  };

  type ActivityLevel = {
    #sedentary;
    #lightly_active;
    #moderately_active;
    #very_active;
    #extra_active;
  };

  type WorkoutSession = {
    day : Text;
    exercises : [ExerciseId];
  };

  type WorkoutProgram = {
    id : WorkoutProgramId;
    name : Text;
    description : Text;
    difficulty : DifficultyLevel;
    duration_weeks : Nat;
    days_per_week : Nat;
    target_muscle_groups : [Text];
    sessions : [WorkoutSession];
  };

  type Exercise = {
    id : ExerciseId;
    name : Text;
    description : Text;
    primary_muscles : [Text];
    secondary_muscles : [Text];
    equipment : [Text];
    difficulty : DifficultyLevel;
    form_tips : Text;
    video_url : ?Text;
  };

  type SetEntry = {
    reps : Nat;
    weight : Float;
  };

  type ProgressLog = {
    id : ProgressLogId;
    user_id : UserId;
    timestamp : Time.Time;
    exercise_id : ExerciseId;
    sets : [SetEntry];
    notes : Text;
  };

  type BodyMeasurement = {
    id : BodyMeasurementId;
    user_id : UserId;
    timestamp : Time.Time;
    weight : Float;
    body_fat : ?Float;
    chest : ?Float;
    waist : ?Float;
    arms : ?Float;
    thighs : ?Float;
    photo_url : ?Text;
  };

  type NutritionArticle = {
    id : NutritionArticleId;
    title : Text;
    content : Text;
    category : Text;
    publication_date : Time.Time;
    author : ?Text;
  };

  // Data Stores
  var nextWorkoutProgramId = 1;
  var nextExerciseId = 1;
  var nextProgressLogId = 1;
  var nextBodyMeasurementId = 1;
  var nextNutritionArticleId = 1;

  let workoutPrograms = Map.empty<WorkoutProgramId, WorkoutProgram>();
  let exercises = Map.empty<ExerciseId, Exercise>();
  let progressLogs = Map.empty<ProgressLogId, ProgressLog>();
  let bodyMeasurements = Map.empty<BodyMeasurementId, BodyMeasurement>();
  let nutritionArticles = Map.empty<NutritionArticleId, NutritionArticle>();

  // Workout Program Functions
  public shared ({ caller }) func createWorkoutProgram(name : Text, description : Text, difficulty : DifficultyLevel, duration_weeks : Nat, days_per_week : Nat, target_muscle_groups : [Text], sessions : [WorkoutSession]) : async WorkoutProgramId {
    if (name == "") { Runtime.trap("Workout program name cannot be empty") };
    let program : WorkoutProgram = {
      id = Nat32.fromNat(nextWorkoutProgramId);
      name;
      description;
      difficulty;
      duration_weeks;
      days_per_week;
      target_muscle_groups;
      sessions;
    };
    workoutPrograms.add(program.id, program);
    nextWorkoutProgramId += 1;
    program.id;
  };

  public query ({ caller }) func getWorkoutProgram(id : WorkoutProgramId) : async WorkoutProgram {
    switch (workoutPrograms.get(id)) {
      case (null) { Runtime.trap("Workout program not found") };
      case (?program) { program };
    };
  };

  // Exercise Functions
  public shared ({ caller }) func createExercise(name : Text, description : Text, primary_muscles : [Text], secondary_muscles : [Text], equipment : [Text], difficulty : DifficultyLevel, form_tips : Text, video_url : ?Text) : async ExerciseId {
    if (name == "") { Runtime.trap("Exercise name cannot be empty") };
    let exercise : Exercise = {
      id = Nat32.fromNat(nextExerciseId);
      name;
      description;
      primary_muscles;
      secondary_muscles;
      equipment;
      difficulty;
      form_tips;
      video_url;
    };
    exercises.add(exercise.id, exercise);
    nextExerciseId += 1;
    exercise.id;
  };

  public query ({ caller }) func getExercise(id : ExerciseId) : async Exercise {
    switch (exercises.get(id)) {
      case (null) { Runtime.trap("Exercise not found") };
      case (?exercise) { exercise };
    };
  };

  // Progress Log Functions
  public shared ({ caller }) func logProgress(user_id : UserId, exercise_id : ExerciseId, sets : [SetEntry], notes : Text) : async ProgressLogId {
    if (user_id == "") { Runtime.trap("User ID cannot be empty") };
    let log : ProgressLog = {
      id = Nat32.fromNat(nextProgressLogId);
      user_id;
      timestamp = Time.now();
      exercise_id;
      sets;
      notes;
    };
    progressLogs.add(log.id, log);
    nextProgressLogId += 1;
    log.id;
  };

  public query ({ caller }) func getProgressLog(id : ProgressLogId) : async ProgressLog {
    switch (progressLogs.get(id)) {
      case (null) { Runtime.trap("Progress log not found") };
      case (?log) { log };
    };
  };

  // Body Measurement Functions
  public shared ({ caller }) func addBodyMeasurement(user_id : UserId, weight : Float, body_fat : ?Float, chest : ?Float, waist : ?Float, arms : ?Float, thighs : ?Float, photo_url : ?Text) : async BodyMeasurementId {
    if (user_id == "") { Runtime.trap("User ID cannot be empty") };
    let measurement : BodyMeasurement = {
      id = Nat32.fromNat(nextBodyMeasurementId);
      user_id;
      timestamp = Time.now();
      weight;
      body_fat;
      chest;
      waist;
      arms;
      thighs;
      photo_url;
    };
    bodyMeasurements.add(measurement.id, measurement);
    nextBodyMeasurementId += 1;
    measurement.id;
  };

  public query ({ caller }) func getBodyMeasurement(id : BodyMeasurementId) : async BodyMeasurement {
    switch (bodyMeasurements.get(id)) {
      case (null) { Runtime.trap("Body measurement not found") };
      case (?measurement) { measurement };
    };
  };

  // Nutrition Article Functions
  public shared ({ caller }) func createNutritionArticle(title : Text, content : Text, category : Text, author : ?Text) : async NutritionArticleId {
    if (title == "") { Runtime.trap("Article title cannot be empty") };
    let article : NutritionArticle = {
      id = Nat32.fromNat(nextNutritionArticleId);
      title;
      content;
      category;
      publication_date = Time.now();
      author;
    };
    nutritionArticles.add(article.id, article);
    nextNutritionArticleId += 1;
    article.id;
  };

  public query ({ caller }) func getNutritionArticle(id : NutritionArticleId) : async NutritionArticle {
    switch (nutritionArticles.get(id)) {
      case (null) { Runtime.trap("Nutrition article not found") };
      case (?article) { article };
    };
  };

  // Helper Functions
  public query ({ caller }) func getAllWorkoutPrograms() : async [WorkoutProgram] {
    workoutPrograms.values().toArray();
  };

  public query ({ caller }) func getAllExercises() : async [Exercise] {
    exercises.values().toArray();
  };

  public query ({ caller }) func getExercisesByMuscleGroup(muscle_group : Text) : async [Exercise] {
    let filteredList = List.empty<Exercise>();
    for (exercise in exercises.values()) {
      for (muscle in exercise.primary_muscles.values()) {
        if (muscle == muscle_group) {
          filteredList.add(exercise);
        };
      };
    };
    filteredList.toArray();
  };
};

export type Workout = {
  exerciseId: string;
  name: string;
  imageUrl?: string;
  equipments?: string[];
  bodyParts?: string[];
  exerciseType?: string;
  targetMuscles?: string[];
  secondaryMuscles?: string[];
  videoUrl?: string;
  keywords?: string[];
  overview?: string;
  instructions?: string[];
  exerciseTips?: string[];
  variations?: string[];
  relatedExerciseIds?: string[];
};

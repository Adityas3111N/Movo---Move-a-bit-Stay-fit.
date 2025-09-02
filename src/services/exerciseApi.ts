import { Workout } from '../types/workout';

// later: fetch from ExerciseDB
export async function fetchWorkoutsMock(): Promise<Workout[]> {
  return [
    { exerciseId: 'pushup', name: 'Push-Up', bodyParts: ['chest'], targetMuscles: ['pectoralis major'], instructions: ['Keep body straight', 'Lower chest to floor', 'Push back up'] },
    { exerciseId: 'squat', name: 'Bodyweight Squat', bodyParts: ['legs'], targetMuscles: ['quadriceps'] },
    { exerciseId: 'plank', name: 'Plank', bodyParts: ['core'], targetMuscles: ['rectus abdominis'] },
    { exerciseId: 'lunge', name: 'Forward Lunge', bodyParts: ['legs'], targetMuscles: ['glutes','quadriceps'] },
    { exerciseId: 'burpee', name: 'Burpee', bodyParts: ['full body'] },
    { exerciseId: 'mountain', name: 'Mountain Climbers', bodyParts: ['core'] },
    { exerciseId: 'jumpingjack', name: 'Jumping Jacks' },
    { exerciseId: 'hip-bridge', name: 'Glute Bridge' },
    { exerciseId: 'dip', name: 'Bench Dips' },
    { exerciseId: 'superman', name: 'Superman Hold' },
    { exerciseId: 'highknees', name: 'High Knees' },
  ];
}

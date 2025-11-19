export interface UserData {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  fitnessGoal: 'weight-loss' | 'muscle-gain' | 'maintenance' | 'endurance' | 'strength';
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  workoutLocation: 'home' | 'gym' | 'outdoor';
  dietPreference: 'vegetarian' | 'non-vegetarian' | 'vegan' | 'keto' | 'paleo';
  medicalIssues?: string;
  workoutFrequency: number; // days per week
  workoutDuration: number; // minutes per session
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  restDuration: string;
  instructions: string;
  targetMuscles: string[];
  imageUrl?: string;
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
  totalDuration: number;
  warmup: string;
  cooldown: string;
}

export interface WorkoutPlan {
  title: string;
  description: string;
  duration: string; // e.g., "4 weeks"
  frequency: string;
  days: WorkoutDay[];
  tips: string[];
}

export interface Meal {
  name: string;
  ingredients: string[];
  instructions: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  imageUrl?: string;
}

export interface DayMealPlan {
  day: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface DietPlan {
  title: string;
  description: string;
  dailyCalories: number;
  macroRatio: {
    protein: number;
    carbs: number;
    fat: number;
  };
  days: DayMealPlan[];
  tips: string[];
}

export interface LifestyleTips {
  hydration: string[];
  sleep: string[];
  recovery: string[];
  motivation: string[];
  general: string[];
}

export interface FitnessPlan {
  workoutPlan: WorkoutPlan;
  dietPlan: DietPlan;
  lifestyleTips: LifestyleTips;
  createdAt: Date;
  userData: UserData;
}
import { UserData, FitnessPlan } from '@/types';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function generateFitnessPlan(userData: UserData): Promise<FitnessPlan> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  const prompt = createFitnessPlanPrompt(userData);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a professional fitness trainer and nutritionist. Create detailed, personalized workout and diet plans in valid JSON format only. Do not include any text outside the JSON response.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No response content from OpenAI');
    }

    try {
      const plan = JSON.parse(content);
      return {
        ...plan,
        createdAt: new Date(),
        userData
      };
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', content);
      throw new Error('Invalid JSON response from AI');
    }
  } catch (error) {
    console.error('Error generating fitness plan:', error);
    throw error;
  }
}

function createFitnessPlanPrompt(userData: UserData): string {
  const bmi = userData.weight / Math.pow(userData.height / 100, 2);
  
  return `Create a comprehensive fitness plan for the following user profile:

User Details:
- Name: ${userData.name}
- Age: ${userData.age}
- Gender: ${userData.gender}
- Height: ${userData.height}cm
- Weight: ${userData.weight}kg
- BMI: ${bmi.toFixed(1)}
- Fitness Goal: ${userData.fitnessGoal}
- Fitness Level: ${userData.fitnessLevel}
- Workout Location: ${userData.workoutLocation}
- Diet Preference: ${userData.dietPreference}
- Workout Frequency: ${userData.workoutFrequency} days/week
- Workout Duration: ${userData.workoutDuration} minutes/session
- Medical Issues: ${userData.medicalIssues || 'None'}

Please generate a detailed fitness plan in the following JSON structure:
{
  "workoutPlan": {
    "title": "string",
    "description": "string",
    "duration": "string (e.g., '4 weeks')",
    "frequency": "string",
    "days": [
      {
        "day": "string (e.g., 'Day 1', 'Monday')",
        "focus": "string (e.g., 'Upper Body', 'Cardio')",
        "exercises": [
          {
            "name": "string",
            "sets": number,
            "reps": "string",
            "restDuration": "string",
            "instructions": "string",
            "targetMuscles": ["string"]
          }
        ],
        "totalDuration": number,
        "warmup": "string",
        "cooldown": "string"
      }
    ],
    "tips": ["string"]
  },
  "dietPlan": {
    "title": "string",
    "description": "string",
    "dailyCalories": number,
    "macroRatio": {
      "protein": number,
      "carbs": number,
      "fat": number
    },
    "days": [
      {
        "day": "string",
        "breakfast": {
          "name": "string",
          "ingredients": ["string"],
          "instructions": "string",
          "calories": number,
          "protein": number,
          "carbs": number,
          "fat": number
        },
        "lunch": {
          "name": "string",
          "ingredients": ["string"],
          "instructions": "string",
          "calories": number,
          "protein": number,
          "carbs": number,
          "fat": number
        },
        "dinner": {
          "name": "string",
          "ingredients": ["string"],
          "instructions": "string",
          "calories": number,
          "protein": number,
          "carbs": number,
          "fat": number
        },
        "snacks": [
          {
            "name": "string",
            "ingredients": ["string"],
            "instructions": "string",
            "calories": number,
            "protein": number,
            "carbs": number,
            "fat": number
          }
        ],
        "totalCalories": number,
        "totalProtein": number,
        "totalCarbs": number,
        "totalFat": number
      }
    ],
    "tips": ["string"]
  },
  "lifestyleTips": {
    "hydration": ["string"],
    "sleep": ["string"],
    "recovery": ["string"],
    "motivation": ["string"],
    "general": ["string"]
  }
}

Provide a plan for at least 7 days. Make it specific to their fitness level, goals, and preferences. Include proper calorie calculations and realistic workout routines.`;
}

export async function generateImage(prompt: string): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024',
        quality: 'standard',
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI Image API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data[0]?.url || '';
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  }
}
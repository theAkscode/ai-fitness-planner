import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { UserData, FitnessPlan } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(request: NextRequest) {
  try {
    const userData: UserData = await request.json()

    // Check if OpenAI API key is available and valid
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      console.log('Using demo mode - no valid OpenAI API key provided')
      return NextResponse.json(createMockFitnessPlan(userData))
    }

    try {
      const prompt = createFitnessPrompt(userData)

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a certified personal trainer and nutritionist with 15+ years of experience. Create personalized, safe, and effective fitness and nutrition plans. Always provide detailed, actionable advice tailored to the user's specific needs, goals, and limitations. Return ONLY valid JSON format without any markdown or additional text.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      })

      const responseText = completion.choices[0]?.message?.content
      if (!responseText) {
        throw new Error('No response from OpenAI')
      }

      // Parse the JSON response
      let parsedPlan: any
      try {
        // Remove any potential markdown formatting
        const cleanedResponse = responseText.replace(/```json\n?|\n?```/g, '').trim()
        parsedPlan = JSON.parse(cleanedResponse)
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError)
        throw new Error('Invalid response format from AI')
      }

      const fitnessPlan: FitnessPlan = {
        workoutPlan: parsedPlan.workoutPlan,
        dietPlan: parsedPlan.dietPlan,
        lifestyleTips: parsedPlan.lifestyleTips,
        createdAt: new Date(),
        userData: userData,
      }

      return NextResponse.json(fitnessPlan)
    } catch (apiError: any) {
      console.log('OpenAI API error, falling back to demo mode:', apiError.message)
      return NextResponse.json(createMockFitnessPlan(userData))
    }
  } catch (error) {
    console.error('Error generating fitness plan:', error)
    return NextResponse.json(
      { error: 'Failed to generate fitness plan' },
      { status: 500 }
    )
  }
}

function createMockFitnessPlan(userData: UserData): FitnessPlan {
  return {
    workoutPlan: {
      title: `${userData.fitnessGoal.charAt(0).toUpperCase() + userData.fitnessGoal.slice(1).replace('-', ' ')} Program for ${userData.name}`,
      description: `A personalized ${userData.fitnessLevel} level program designed for ${userData.fitnessGoal.replace('-', ' ')} using ${userData.workoutLocation} workouts. This program focuses on progressive overload and sustainable habits.`,
      duration: "4 weeks",
      frequency: `${userData.workoutFrequency} days per week`,
      days: Array.from({ length: userData.workoutFrequency }, (_, i) => ({
        day: `Day ${i + 1}`,
        focus: i % 3 === 0 ? "Upper Body" : i % 3 === 1 ? "Lower Body" : "Full Body",
        exercises: [
          {
            name: userData.workoutLocation === 'home' ? 'Push-ups' : 'Bench Press',
            sets: userData.fitnessLevel === 'beginner' ? 2 : userData.fitnessLevel === 'intermediate' ? 3 : 4,
            reps: userData.fitnessLevel === 'beginner' ? '8-10' : userData.fitnessLevel === 'intermediate' ? '10-12' : '12-15',
            restDuration: '60-90 seconds',
            instructions: 'Maintain proper form throughout the movement. Focus on controlled motion.',
            targetMuscles: ['chest', 'shoulders', 'triceps']
          },
          {
            name: userData.workoutLocation === 'home' ? 'Squats' : 'Barbell Squats',
            sets: userData.fitnessLevel === 'beginner' ? 2 : userData.fitnessLevel === 'intermediate' ? 3 : 4,
            reps: userData.fitnessLevel === 'beginner' ? '10-12' : userData.fitnessLevel === 'intermediate' ? '12-15' : '15-20',
            restDuration: '90-120 seconds',
            instructions: 'Keep your chest up and knees tracking over your toes.',
            targetMuscles: ['quadriceps', 'glutes', 'hamstrings']
          },
          {
            name: 'Plank',
            sets: 3,
            reps: userData.fitnessLevel === 'beginner' ? '30 seconds' : userData.fitnessLevel === 'intermediate' ? '45 seconds' : '60 seconds',
            restDuration: '60 seconds',
            instructions: 'Maintain a straight line from head to heels.',
            targetMuscles: ['core', 'shoulders']
          }
        ],
        totalDuration: userData.workoutDuration,
        warmup: '5-10 minutes of light cardio and dynamic stretching',
        cooldown: '5-10 minutes of static stretching and deep breathing'
      })),
      tips: [
        'Start with weights that challenge you while maintaining proper form',
        'Progress gradually by increasing weight or reps each week',
        'Listen to your body and take rest days when needed',
        'Stay hydrated throughout your workouts'
      ]
    },
    dietPlan: {
      title: `${userData.dietPreference.charAt(0).toUpperCase() + userData.dietPreference.slice(1).replace('-', ' ')} Nutrition Plan`,
      description: `A balanced ${userData.dietPreference} meal plan designed to support your ${userData.fitnessGoal.replace('-', ' ')} goals with proper macro distribution.`,
      dailyCalories: userData.fitnessGoal === 'weight-loss' ? 1800 : userData.fitnessGoal === 'muscle-gain' ? 2500 : 2200,
      macroRatio: {
        protein: userData.fitnessGoal === 'muscle-gain' ? 35 : 30,
        carbs: userData.fitnessGoal === 'weight-loss' ? 35 : 40,
        fat: userData.fitnessGoal === 'muscle-gain' ? 25 : 30
      },
      days: [
        {
          day: "Day 1",
          breakfast: {
            name: userData.dietPreference === 'vegan' ? 'Oatmeal with Fruits' : 'Greek Yogurt Parfait',
            ingredients: userData.dietPreference === 'vegan' 
              ? ['1 cup rolled oats', '1 banana', '1/2 cup blueberries', '2 tbsp almond butter', '1 cup almond milk']
              : ['1 cup Greek yogurt', '1/2 cup granola', '1/2 cup mixed berries', '1 tbsp honey', '1 tbsp nuts'],
            instructions: userData.dietPreference === 'vegan'
              ? 'Cook oats with almond milk, top with sliced banana, berries, and almond butter'
              : 'Layer yogurt with granola and berries, drizzle with honey and add nuts',
            calories: 400,
            protein: 15,
            carbs: 60,
            fat: 12
          },
          lunch: {
            name: userData.dietPreference === 'vegetarian' ? 'Quinoa Buddha Bowl' : 'Grilled Chicken Salad',
            ingredients: userData.dietPreference === 'vegetarian'
              ? ['1 cup cooked quinoa', '1/2 cup chickpeas', 'Mixed vegetables', '2 tbsp tahini', 'Leafy greens']
              : ['6 oz grilled chicken breast', '2 cups mixed salad greens', '1/2 avocado', '1 tbsp olive oil', 'Cherry tomatoes'],
            instructions: userData.dietPreference === 'vegetarian'
              ? 'Combine quinoa with roasted vegetables and chickpeas, drizzle with tahini dressing'
              : 'Grill chicken and serve over mixed greens with avocado and light vinaigrette',
            calories: 550,
            protein: 30,
            carbs: 45,
            fat: 18
          },
          dinner: {
            name: userData.dietPreference === 'non-vegetarian' ? 'Salmon with Sweet Potato' : 'Lentil Curry with Brown Rice',
            ingredients: userData.dietPreference === 'non-vegetarian'
              ? ['6 oz salmon fillet', '1 medium roasted sweet potato', 'Steamed broccoli', '1 tbsp olive oil']
              : ['1 cup cooked lentils', '1/2 cup brown rice', 'Coconut milk', 'Curry spices', 'Vegetables'],
            instructions: userData.dietPreference === 'non-vegetarian'
              ? 'Season and bake salmon, roast sweet potato, steam broccoli'
              : 'Simmer lentils in coconut curry sauce, serve over brown rice',
            calories: 600,
            protein: 35,
            carbs: 40,
            fat: 20
          },
          snacks: [
            {
              name: 'Apple with Almond Butter',
              ingredients: ['1 medium apple', '2 tbsp almond butter'],
              instructions: 'Slice apple and serve with almond butter',
              calories: 250,
              protein: 8,
              carbs: 25,
              fat: 15
            }
          ],
          totalCalories: 1800,
          totalProtein: 88,
          totalCarbs: 170,
          totalFat: 65
        }
      ],
      tips: [
        'Drink at least 8-10 glasses of water daily',
        'Eat protein with every meal to support muscle recovery',
        'Include a variety of colorful vegetables for optimal nutrition',
        'Plan and prep meals ahead of time for consistency'
      ]
    },
    lifestyleTips: {
      hydration: [
        'Drink a glass of water as soon as you wake up',
        'Carry a water bottle throughout the day',
        'Add lemon or cucumber for flavor variety',
        'Monitor your urine color as a hydration indicator'
      ],
      sleep: [
        'Aim for 7-9 hours of quality sleep per night',
        'Establish a consistent bedtime routine',
        'Avoid screens 1 hour before bedtime',
        'Keep your bedroom cool, dark, and quiet'
      ],
      recovery: [
        'Include at least one full rest day per week',
        'Practice deep breathing or meditation',
        'Consider light activities like walking on rest days',
        'Listen to your body and adjust intensity as needed'
      ],
      motivation: [
        'Set specific, measurable, achievable goals',
        'Track your progress with photos and measurements',
        'Find a workout buddy or join a fitness community',
        'Celebrate small wins along your fitness journey',
        'Remember that consistency beats perfection'
      ],
      general: [
        'Focus on progress, not perfection',
        'Make sustainable lifestyle changes rather than quick fixes',
        'Prioritize whole foods over processed options',
        'Stay active throughout the day, not just during workouts',
        'Be patient - meaningful results take time'
      ]
    },
    createdAt: new Date(),
    userData: userData
  }
}

function createFitnessPrompt(userData: UserData): string {
  const bmi = userData.weight / Math.pow(userData.height / 100, 2)
  
  return `Create a comprehensive fitness plan for the following person:

Personal Information:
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
- Workout Frequency: ${userData.workoutFrequency} days per week
- Workout Duration: ${userData.workoutDuration} minutes per session
${userData.medicalIssues ? `- Medical Issues: ${userData.medicalIssues}` : ''}

Please create a detailed, personalized plan with the following JSON structure:

{
  "workoutPlan": {
    "title": "Personalized workout plan title",
    "description": "Brief description of the workout approach",
    "duration": "Plan duration (e.g., '4 weeks')",
    "frequency": "Workout frequency description",
    "days": [
      {
        "day": "Day name (e.g., 'Day 1 - Monday')",
        "focus": "Workout focus (e.g., 'Upper Body Strength')",
        "exercises": [
          {
            "name": "Exercise name",
            "sets": 3,
            "reps": "8-12 or time",
            "restDuration": "Rest time",
            "instructions": "Detailed exercise instructions",
            "targetMuscles": ["muscle1", "muscle2"]
          }
        ],
        "totalDuration": 60,
        "warmup": "Warmup routine description",
        "cooldown": "Cooldown routine description"
      }
    ],
    "tips": ["Workout tip 1", "Workout tip 2"]
  },
  "dietPlan": {
    "title": "Personalized diet plan title",
    "description": "Brief description of the nutrition approach",
    "dailyCalories": 2000,
    "macroRatio": {
      "protein": 30,
      "carbs": 40,
      "fat": 30
    },
    "days": [
      {
        "day": "Day 1",
        "breakfast": {
          "name": "Meal name",
          "ingredients": ["ingredient1", "ingredient2"],
          "instructions": "Preparation instructions",
          "calories": 400,
          "protein": 20,
          "carbs": 40,
          "fat": 15
        },
        "lunch": { /* same structure as breakfast */ },
        "dinner": { /* same structure as breakfast */ },
        "snacks": [{ /* same structure as breakfast */ }],
        "totalCalories": 2000,
        "totalProtein": 150,
        "totalCarbs": 200,
        "totalFat": 67
      }
    ],
    "tips": ["Nutrition tip 1", "Nutrition tip 2"]
  },
  "lifestyleTips": {
    "hydration": ["hydration tip 1", "hydration tip 2"],
    "sleep": ["sleep tip 1", "sleep tip 2"],
    "recovery": ["recovery tip 1", "recovery tip 2"],
    "motivation": ["motivation tip 1", "motivation tip 2"],
    "general": ["general tip 1", "general tip 2"]
  }
}

Requirements:
1. Create ${userData.workoutFrequency} workout days
2. Include 3-5 days of meal plans
3. Adapt exercises for ${userData.workoutLocation} setting
4. Consider ${userData.fitnessLevel} fitness level
5. Focus on ${userData.fitnessGoal} goal
6. Respect ${userData.dietPreference} dietary preferences
7. Each workout should be approximately ${userData.workoutDuration} minutes
8. Include proper warmup and cooldown for each day
9. Provide 3-5 exercises per workout day with proper sets/reps
10. Calculate appropriate calories and macros for the goal
${userData.medicalIssues ? '11. Consider mentioned medical issues and provide safe alternatives' : ''}

Return ONLY the JSON object, no additional text or formatting.`
}
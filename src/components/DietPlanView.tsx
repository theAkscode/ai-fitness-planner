'use client'

import { DietPlan } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { UtensilsCrossed, Flame, Target } from 'lucide-react'

interface DietPlanViewProps {
  plan: DietPlan
}

export function DietPlanView({ plan }: DietPlanViewProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UtensilsCrossed className="h-5 w-5" />
            {plan.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Flame className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-medium">Daily Calories</span>
              </div>
              <p className="text-2xl font-bold text-orange-600">{plan.dailyCalories}</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-blue-600 mb-1">Protein</p>
              <p className="text-lg font-bold">{plan.macroRatio.protein}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-green-600 mb-1">Carbs</p>
              <p className="text-lg font-bold">{plan.macroRatio.carbs}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-purple-600 mb-1">Fat</p>
              <p className="text-lg font-bold">{plan.macroRatio.fat}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {plan.days.map((day, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{day.day}</CardTitle>
                <Badge variant="secondary">
                  {day.totalCalories} calories
                </Badge>
              </div>
              <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>Protein: {day.totalProtein}g</span>
                <span>Carbs: {day.totalCarbs}g</span>
                <span>Fat: {day.totalFat}g</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Breakfast */}
                <MealSection title="Breakfast" meal={day.breakfast} />
                
                {/* Lunch */}
                <MealSection title="Lunch" meal={day.lunch} />
                
                {/* Dinner */}
                <MealSection title="Dinner" meal={day.dinner} />
                
                {/* Snacks */}
                {day.snacks.length > 0 && (
                  <div>
                    <h4 className="font-medium text-orange-600 mb-3">Snacks</h4>
                    <div className="space-y-3">
                      {day.snacks.map((snack, snackIndex) => (
                        <MealCard key={snackIndex} meal={snack} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips */}
      {plan.tips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Nutrition Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span className="text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

interface MealSectionProps {
  title: string
  meal: any
}

function MealSection({ title, meal }: MealSectionProps) {
  const getColorClass = (title: string) => {
    switch (title) {
      case 'Breakfast': return 'text-yellow-600'
      case 'Lunch': return 'text-blue-600'
      case 'Dinner': return 'text-purple-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div>
      <h4 className={`font-medium mb-3 ${getColorClass(title)}`}>{title}</h4>
      <MealCard meal={meal} />
    </div>
  )
}

interface MealCardProps {
  meal: any
}

function MealCard({ meal }: MealCardProps) {
  return (
    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex items-start justify-between mb-3">
        <h5 className="font-medium text-lg">{meal.name}</h5>
        <Badge variant="outline">{meal.calories} cal</Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h6 className="font-medium text-sm mb-2">Ingredients:</h6>
          <ul className="text-sm space-y-1">
            {meal.ingredients.map((ingredient: string, index: number) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h6 className="font-medium text-sm mb-2">Instructions:</h6>
          <p className="text-sm text-gray-600 dark:text-gray-300">{meal.instructions}</p>
          
          <div className="flex gap-4 mt-3 text-xs">
            <span className="text-blue-600">P: {meal.protein}g</span>
            <span className="text-green-600">C: {meal.carbs}g</span>
            <span className="text-purple-600">F: {meal.fat}g</span>
          </div>
        </div>
      </div>
    </div>
  )
}
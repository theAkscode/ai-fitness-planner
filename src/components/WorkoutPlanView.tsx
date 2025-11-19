'use client'

import { WorkoutPlan } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Target, Repeat } from 'lucide-react'

interface WorkoutPlanViewProps {
  plan: WorkoutPlan
}

export function WorkoutPlanView({ plan }: WorkoutPlanViewProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            {plan.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <span>Duration: {plan.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Repeat className="h-4 w-4 text-green-600" />
              <span>Frequency: {plan.frequency}</span>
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
                <Badge variant="secondary">{day.focus}</Badge>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Duration: {day.totalDuration} minutes
              </p>
            </CardHeader>
            <CardContent>
              {/* Warmup */}
              <div className="mb-4">
                <h4 className="font-medium text-orange-600 mb-2">Warmup</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{day.warmup}</p>
              </div>

              {/* Exercises */}
              <div className="mb-4">
                <h4 className="font-medium text-blue-600 mb-3">Exercises</h4>
                <div className="space-y-3">
                  {day.exercises.map((exercise, exerciseIndex) => (
                    <div key={exerciseIndex} className="border rounded-lg p-3 bg-gray-50 dark:bg-gray-800">
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="font-medium">{exercise.name}</h5>
                        <Badge variant="outline" className="ml-2">
                          {exercise.sets} sets × {exercise.reps}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400 mb-1">
                            <strong>Rest:</strong> {exercise.restDuration}
                          </p>
                          <p className="text-gray-600 dark:text-gray-400">
                            <strong>Targets:</strong> {exercise.targetMuscles.join(', ')}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">
                            <strong>Instructions:</strong> {exercise.instructions}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cooldown */}
              <div>
                <h4 className="font-medium text-green-600 mb-2">Cooldown</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{day.cooldown}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips */}
      {plan.tips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Workout Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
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
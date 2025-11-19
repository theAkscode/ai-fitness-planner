'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UserData } from '@/types'

const userDataSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(13).max(120),
  gender: z.enum(['male', 'female', 'other']),
  height: z.number().min(100).max(250), // cm
  weight: z.number().min(30).max(300), // kg
  fitnessGoal: z.enum(['weight-loss', 'muscle-gain', 'maintenance', 'endurance', 'strength']),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  workoutLocation: z.enum(['home', 'gym', 'outdoor']),
  dietPreference: z.enum(['vegetarian', 'non-vegetarian', 'vegan', 'keto', 'paleo']),
  medicalIssues: z.string().optional(),
  workoutFrequency: z.number().min(1).max(7),
  workoutDuration: z.number().min(15).max(180),
})

interface FitnessFormProps {
  onSubmit: (data: UserData) => void
  isLoading: boolean
}

export function FitnessForm({ onSubmit, isLoading }: FitnessFormProps) {
  const [workoutFrequency, setWorkoutFrequency] = useState(3)
  const [workoutDuration, setWorkoutDuration] = useState(60)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UserData>({
    resolver: zodResolver(userDataSchema),
    defaultValues: {
      workoutFrequency: 3,
      workoutDuration: 60,
    },
  })

  const handleFormSubmit = (data: UserData) => {
    onSubmit({
      ...data,
      workoutFrequency,
      workoutDuration,
    })
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Personal Information</CardTitle>
        <CardDescription>
          Tell us about yourself to get a personalized fitness and diet plan
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder="Enter your full name"
                  className="mt-1"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  {...register('age', { valueAsNumber: true })}
                  placeholder="Enter your age"
                  className="mt-1"
                />
                {errors.age && (
                  <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select onValueChange={(value) => setValue('gender', value as any)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  {...register('height', { valueAsNumber: true })}
                  placeholder="Enter height in cm"
                  className="mt-1"
                />
                {errors.height && (
                  <p className="text-red-500 text-sm mt-1">{errors.height.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  {...register('weight', { valueAsNumber: true })}
                  placeholder="Enter weight in kg"
                  className="mt-1"
                />
                {errors.weight && (
                  <p className="text-red-500 text-sm mt-1">{errors.weight.message}</p>
                )}
              </div>
            </div>

            {/* Fitness Preferences */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="fitnessGoal">Fitness Goal</Label>
                <Select onValueChange={(value) => setValue('fitnessGoal', value as any)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weight-loss">Weight Loss</SelectItem>
                    <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="endurance">Endurance</SelectItem>
                    <SelectItem value="strength">Strength</SelectItem>
                  </SelectContent>
                </Select>
                {errors.fitnessGoal && (
                  <p className="text-red-500 text-sm mt-1">{errors.fitnessGoal.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="fitnessLevel">Fitness Level</Label>
                <Select onValueChange={(value) => setValue('fitnessLevel', value as any)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                {errors.fitnessLevel && (
                  <p className="text-red-500 text-sm mt-1">{errors.fitnessLevel.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="workoutLocation">Workout Location</Label>
                <Select onValueChange={(value) => setValue('workoutLocation', value as any)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home</SelectItem>
                    <SelectItem value="gym">Gym</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                  </SelectContent>
                </Select>
                {errors.workoutLocation && (
                  <p className="text-red-500 text-sm mt-1">{errors.workoutLocation.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="dietPreference">Diet Preference</Label>
                <Select onValueChange={(value) => setValue('dietPreference', value as any)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select diet type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                    <SelectItem value="keto">Keto</SelectItem>
                    <SelectItem value="paleo">Paleo</SelectItem>
                  </SelectContent>
                </Select>
                {errors.dietPreference && (
                  <p className="text-red-500 text-sm mt-1">{errors.dietPreference.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Workout Frequency & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label>Workout Frequency: {workoutFrequency} days/week</Label>
              <Slider
                value={[workoutFrequency]}
                onValueChange={([value]) => {
                  setWorkoutFrequency(value)
                  setValue('workoutFrequency', value)
                }}
                min={1}
                max={7}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <Label>Workout Duration: {workoutDuration} minutes</Label>
              <Slider
                value={[workoutDuration]}
                onValueChange={([value]) => {
                  setWorkoutDuration(value)
                  setValue('workoutDuration', value)
                }}
                min={15}
                max={180}
                step={15}
                className="mt-2"
              />
            </div>
          </div>

          {/* Medical Issues */}
          <div>
            <Label htmlFor="medicalIssues">Medical Issues (Optional)</Label>
            <Textarea
              id="medicalIssues"
              {...register('medicalIssues')}
              placeholder="Any injuries, conditions, or limitations we should know about?"
              className="mt-1"
              rows={3}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Generating Your Plan...' : 'Generate My Fitness Plan'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
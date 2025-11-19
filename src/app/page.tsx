'use client'

import React, { useState } from 'react'
import { FitnessForm } from '@/components/FitnessForm'
import { FitnessResults } from '@/components/FitnessResults'
import { ThemeToggle } from '@/components/ThemeToggle'
import { UserData, FitnessPlan } from '@/types'

export default function Home() {
  const [userPlan, setUserPlan] = useState<FitnessPlan | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Load saved plan on component mount
  React.useEffect(() => {
    const savedPlan = localStorage.getItem('fitness-plan')
    if (savedPlan) {
      try {
        const plan = JSON.parse(savedPlan)
        setUserPlan(plan)
      } catch (error) {
        console.error('Error loading saved plan:', error)
        localStorage.removeItem('fitness-plan')
      }
    }
  }, [])

  const handleFormSubmit = async (userData: UserData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate plan')
      }

      const plan = await response.json()
      setUserPlan(plan)
      
      // Save to local storage
      localStorage.setItem('fitness-plan', JSON.stringify(plan))
      localStorage.setItem('user-data', JSON.stringify(userData))
    } catch (error) {
      console.error('Error generating plan:', error)
      alert('Failed to generate fitness plan. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setUserPlan(null)
    localStorage.removeItem('fitness-plan')
    localStorage.removeItem('user-data')
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
              AI Fitness Planner
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Get your personalized workout & diet plan powered by AI
            </p>
          </div>
          <ThemeToggle />
        </header>

        <main>
          {!userPlan ? (
            <FitnessForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          ) : (
            <FitnessResults plan={userPlan} onReset={handleReset} />
          )}
        </main>
      </div>
    </div>
  )
}

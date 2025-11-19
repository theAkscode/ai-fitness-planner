'use client'

import { useState } from 'react'
import { FitnessPlan } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Download, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Dumbbell, 
  UtensilsCrossed, 
  Heart,
  Calendar,
  Clock,
  Target
} from 'lucide-react'
import { WorkoutPlanView } from '@/components/WorkoutPlanView'
import { DietPlanView } from '@/components/DietPlanView'
import { LifestyleTipsView } from '@/components/LifestyleTipsView'

interface FitnessResultsProps {
  plan: FitnessPlan
  onReset: () => void
}

export function FitnessResults({ plan, onReset }: FitnessResultsProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  const exportToPDF = async () => {
    try {
      const { jsPDF } = await import('jspdf')
      
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      let y = 20
      
      // Header
      pdf.setFontSize(24)
      pdf.setFont('helvetica', 'bold')
      pdf.text('AI Fitness Planner', pageWidth / 2, y, { align: 'center' })
      y += 15
      
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'normal')
      pdf.text(`Personalized Plan for ${plan.userData.name}`, pageWidth / 2, y, { align: 'center' })
      y += 10
      
      pdf.setFontSize(12)
      pdf.text(`Generated on ${new Date(plan.createdAt).toLocaleDateString()}`, pageWidth / 2, y, { align: 'center' })
      y += 20
      
      // User Info
      pdf.setFontSize(14)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Personal Information:', 20, y)
      y += 8
      
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      const userInfo = [
        `Age: ${plan.userData.age} years`,
        `Height: ${plan.userData.height} cm`,
        `Weight: ${plan.userData.weight} kg`,
        `Goal: ${plan.userData.fitnessGoal.replace('-', ' ')}`,
        `Fitness Level: ${plan.userData.fitnessLevel}`,
        `Workout Frequency: ${plan.userData.workoutFrequency}x per week`,
        `Diet Preference: ${plan.userData.dietPreference}`
      ]
      
      userInfo.forEach(info => {
        pdf.text(info, 20, y)
        y += 6
      })
      y += 10
      
      // Workout Plan Summary
      if (y > pageHeight - 30) {
        pdf.addPage()
        y = 20
      }
      
      pdf.setFontSize(14)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Workout Plan:', 20, y)
      y += 8
      
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      const workoutText = pdf.splitTextToSize(plan.workoutPlan.description, pageWidth - 40)
      pdf.text(workoutText, 20, y)
      y += workoutText.length * 6 + 10
      
      // Diet Plan Summary
      if (y > pageHeight - 30) {
        pdf.addPage()
        y = 20
      }
      
      pdf.setFontSize(14)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Diet Plan:', 20, y)
      y += 8
      
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      const dietText = pdf.splitTextToSize(plan.dietPlan.description, pageWidth - 40)
      pdf.text(dietText, 20, y)
      y += dietText.length * 6 + 10
      
      pdf.text(`Daily Calories: ${plan.dietPlan.dailyCalories}`, 20, y)
      y += 6
      pdf.text(`Macros - Protein: ${plan.dietPlan.macroRatio.protein}%, Carbs: ${plan.dietPlan.macroRatio.carbs}%, Fat: ${plan.dietPlan.macroRatio.fat}%`, 20, y)
      y += 15
      
      // Lifestyle Tips
      if (y > pageHeight - 30) {
        pdf.addPage()
        y = 20
      }
      
      pdf.setFontSize(14)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Key Lifestyle Tips:', 20, y)
      y += 8
      
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      
      const allTips = [
        ...plan.lifestyleTips.general,
        ...plan.lifestyleTips.hydration.slice(0, 2),
        ...plan.lifestyleTips.sleep.slice(0, 2)
      ]
      
      allTips.forEach(tip => {
        if (y > pageHeight - 20) {
          pdf.addPage()
          y = 20
        }
        const tipText = pdf.splitTextToSize(`• ${tip}`, pageWidth - 40)
        pdf.text(tipText, 20, y)
        y += tipText.length * 6 + 4
      })
      
      pdf.save(`${plan.userData.name.replace(/\s+/g, '-')}-fitness-plan.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  const speakPlan = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }

    const textToSpeak = `
      Here is your personalized fitness plan, ${plan.userData.name}.
      
      Workout Plan: ${plan.workoutPlan.description}
      
      Diet Plan: ${plan.dietPlan.description}
      
      Key Lifestyle Tips: ${plan.lifestyleTips.general.join('. ')}
    `

    const utterance = new SpeechSynthesisUtterance(textToSpeak)
    utterance.rate = 0.8
    utterance.pitch = 1
    
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Your Personalized Fitness Plan
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Created for {plan.userData.name} • {new Date(plan.createdAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={speakPlan}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {isSpeaking ? 'Stop Reading' : 'Read Plan'}
          </Button>
          
          <Button
            onClick={exportToPDF}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          
          <Button
            onClick={onReset}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            New Plan
          </Button>
        </div>
      </div>

      {/* User Info Summary */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Goal</p>
                <p className="font-medium capitalize">{plan.userData.fitnessGoal.replace('-', ' ')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Frequency</p>
                <p className="font-medium">{plan.userData.workoutFrequency}x/week</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                <p className="font-medium">{plan.userData.workoutDuration} min</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Diet</p>
                <p className="font-medium capitalize">{plan.userData.dietPreference.replace('-', ' ')}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div id="fitness-plan-content">
        <Tabs defaultValue="workout" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="workout" className="flex items-center gap-2">
              <Dumbbell className="h-4 w-4" />
              Workout Plan
            </TabsTrigger>
            <TabsTrigger value="diet" className="flex items-center gap-2">
              <UtensilsCrossed className="h-4 w-4" />
              Diet Plan
            </TabsTrigger>
            <TabsTrigger value="lifestyle" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Lifestyle Tips
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="workout">
            <WorkoutPlanView plan={plan.workoutPlan} />
          </TabsContent>
          
          <TabsContent value="diet">
            <DietPlanView plan={plan.dietPlan} />
          </TabsContent>
          
          <TabsContent value="lifestyle">
            <LifestyleTipsView tips={plan.lifestyleTips} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
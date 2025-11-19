'use client'

import { LifestyleTips } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Droplets, Moon, Heart, Zap, Lightbulb } from 'lucide-react'

interface LifestyleTipsViewProps {
  tips: LifestyleTips
}

export function LifestyleTipsView({ tips }: LifestyleTipsViewProps) {
  const sections = [
    {
      title: 'Hydration',
      icon: Droplets,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      tips: tips.hydration
    },
    {
      title: 'Sleep',
      icon: Moon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      tips: tips.sleep
    },
    {
      title: 'Recovery',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      tips: tips.recovery
    },
    {
      title: 'Motivation',
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      tips: tips.motivation
    },
    {
      title: 'General Tips',
      icon: Lightbulb,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      tips: tips.general
    }
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Lifestyle Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-300">
            These lifestyle tips will help you maximize your fitness results and maintain a healthy, balanced life.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {sections.map((section, index) => {
          const IconComponent = section.icon
          
          if (section.tips.length === 0) return null
          
          return (
            <Card key={index} className={section.bgColor}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${section.color}`}>
                  <IconComponent className="h-5 w-5" />
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.tips.map((tip, tipIndex) => (
                    <div key={tipIndex} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${section.color.replace('text-', 'bg-')}`} />
                      <p className="text-sm leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Reference Card */}
      <Card className="bg-linear-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-dashed">
        <CardHeader>
          <CardTitle className="text-center">Quick Daily Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-blue-600">Morning Routine</h4>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Drink 1-2 glasses of water</span>
                </li>
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Light stretching or mobility work</span>
                </li>
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Plan meals for the day</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-purple-600">Evening Routine</h4>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Reflect on daily achievements</span>
                </li>
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Prepare for tomorrow's workout</span>
                </li>
                <li className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Wind down 1 hour before bed</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
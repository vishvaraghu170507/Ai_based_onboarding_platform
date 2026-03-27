'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowRight } from 'lucide-react';

const PREDEFINED_GOALS = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    description: 'Master React, JavaScript, and modern web design',
  },
  {
    id: 'fullstack',
    label: 'Full Stack Development',
    description: 'Learn both frontend and backend technologies',
  },
  {
    id: 'backend',
    label: 'Backend Development',
    description: 'Build robust servers and APIs with Node.js or Python',
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    description: 'Docker, Kubernetes, AWS, and deployment strategies',
  },
  {
    id: 'datascience',
    label: 'Data Science',
    description: 'Python, machine learning, and data analysis',
  },
  {
    id: 'custom',
    label: 'Custom Goal',
    description: 'Define your own learning objectives',
  },
];

export interface GoalSelectionStepProps {
  onNext: (goal: string) => void;
  onBack: () => void;
}

export function GoalSelectionStep({ onNext, onBack }: GoalSelectionStepProps) {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [customGoal, setCustomGoal] = useState('');

  const handleSubmit = () => {
    const goal =
      selectedGoal === 'custom' ? customGoal : selectedGoal;

    if (!goal) {
      alert('Please select or enter a goal');
      return;
    }

    onNext(goal);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 px-4">
      <Card className="w-full max-w-2xl p-8 shadow-lg">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              What's your learning goal?
            </h2>
            <p className="text-muted-foreground">
              Select a goal that resonates with your career aspirations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PREDEFINED_GOALS.map((goal) => (
              <button
                key={goal.id}
                onClick={() => {
                  setSelectedGoal(goal.id);
                  if (goal.id !== 'custom') {
                    setCustomGoal('');
                  }
                }}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedGoal === goal.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-border bg-card hover:border-blue-300'
                }`}
              >
                <div className="font-semibold text-foreground">
                  {goal.label}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {goal.description}
                </div>
              </button>
            ))}
          </div>

          {selectedGoal === 'custom' && (
            <div className="space-y-2">
              <Label htmlFor="custom-goal">Describe your goal</Label>
              <Textarea
                id="custom-goal"
                placeholder="e.g., Learn to build mobile apps with React Native..."
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                className="min-h-24"
              />
            </div>
          )}

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="flex-1"
            >
              Back
            </Button>
            <Button onClick={handleSubmit} className="flex-1 gap-2">
              Continue <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

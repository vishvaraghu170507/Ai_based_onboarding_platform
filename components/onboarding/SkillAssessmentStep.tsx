'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowRight, Loader } from 'lucide-react';

const ASSESSMENT_QUESTIONS = [
  'What programming languages do you have experience with?',
  'Describe your most recent project or work experience',
  'What tools and frameworks have you used?',
  'What areas do you want to improve in?',
  'How would you describe your current skill level overall?',
];

export interface SkillAssessmentStepProps {
  onNext: (responses: string[]) => void;
  onBack: () => void;
  isLoading?: boolean;
}

export function SkillAssessmentStep({ onNext, onBack, isLoading = false }: SkillAssessmentStepProps) {
  const [responses, setResponses] = useState<string[]>(
    ASSESSMENT_QUESTIONS.map(() => '')
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleResponseChange = (index: number, value: string) => {
    const newResponses = [...responses];
    newResponses[index] = value;
    setResponses(newResponses);
  };

  const handleSubmit = async () => {
    if (responses.some((r) => !r.trim())) {
      alert('Please answer all questions');
      return;
    }

    setIsSubmitting(true);
    // Simulate a brief delay before submitting
    setTimeout(() => {
      onNext(responses);
    }, 500);
  };

  const filledCount = responses.filter((r) => r.trim()).length;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 px-4 py-8">
      <Card className="w-full max-w-2xl p-8 shadow-lg">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Skill Assessment
            </h2>
            <p className="text-muted-foreground">
              Answer these questions so we can understand your current skills
            </p>
            <div className="mt-3 h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{
                  width: `${(filledCount / ASSESSMENT_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {filledCount} of {ASSESSMENT_QUESTIONS.length} questions answered
            </p>
          </div>

          <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
            {ASSESSMENT_QUESTIONS.map((question, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`q-${index}`} className="text-base font-semibold">
                  {index + 1}. {question}
                </Label>
                <Textarea
                  id={`q-${index}`}
                  placeholder="Your answer..."
                  value={responses[index]}
                  onChange={(e) => handleResponseChange(index, e.target.value)}
                  className="min-h-20 resize-none"
                />
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              disabled={isSubmitting || isLoading}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || isLoading || filledCount !== ASSESSMENT_QUESTIONS.length}
              className="flex-1 gap-2"
            >
              {isSubmitting || isLoading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  Analyze Skills <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

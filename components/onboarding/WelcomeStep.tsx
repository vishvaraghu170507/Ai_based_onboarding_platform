'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export interface WelcomeStepProps {
  onNext: (email: string, name: string) => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 px-4">
      <Card className="w-full max-w-lg p-8 shadow-lg">
        <div className="space-y-6 text-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Welcome to SkillDNA
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover your unique skill profile and chart your personalized learning path
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <p className="font-semibold text-foreground">What you'll get:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>✓ Personalized skill assessment</li>
              <li>✓ Visual skill profile (Skill DNA)</li>
              <li>✓ AI-powered learning paths</li>
              <li>✓ Course recommendations</li>
            </ul>
          </div>

          <Button
            onClick={() => onNext('', '')}
            size="lg"
            className="w-full gap-2"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-xs text-muted-foreground">
            Takes about 10 minutes to complete
          </p>
        </div>
      </Card>
    </div>
  );
}

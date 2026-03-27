'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WelcomeStep } from './WelcomeStep';
import { UserInfoStep } from './UserInfoStep';
import { GoalSelectionStep } from './GoalSelectionStep';
import { SkillAssessmentStep } from './SkillAssessmentStep';
import { ResumeAndJDStep } from './ResumeAndJDStep';

type Step = 'welcome' | 'resumeAndJD' | 'userInfo' | 'goal' | 'assessment' | 'complete';

export interface OnboardingFlowProps {
  onComplete?: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>('welcome');
  const [userData, setUserData] = useState({
    email: '',
    name: '',
    goal: '',
    resumeText: '',
    jobDescriptionText: '',
    targetDate: '',
    assessmentResponses: [] as string[],
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleWelcomeNext = () => {
    setCurrentStep('resumeAndJD');
  };

  const handleResumeAndJDNext = (resumeText: string, jobDescriptionText: string, targetDate: string) => {
    setUserData({ ...userData, resumeText, jobDescriptionText, targetDate });
    setCurrentStep('userInfo');
  };

  const handleUserInfoNext = (email: string, name: string) => {
    setUserData({ ...userData, email, name });
    setCurrentStep('goal');
  };

  const handleGoalNext = (goal: string) => {
    setUserData({ ...userData, goal });
    setCurrentStep('assessment');
  };

  const handleAssessmentNext = async (responses: string[]) => {
    const updatedData = { ...userData, assessmentResponses: responses };
    setUserData(updatedData);
    setError(null);
    setIsLoading(true);

    try {
      console.log('[v0] Submitting assessment...');
      // Submit to the API
      const response = await fetch('/api/onboarding/complete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: updatedData.email,
          name: updatedData.name,
          goal: updatedData.goal,
          resumeText: updatedData.resumeText,
          jobDescriptionText: updatedData.jobDescriptionText,
          targetDate: updatedData.targetDate,
          assessmentResponses: responses,
        }),
      });

      const result = await response.json();
      console.log('[v0] Server response:', result);

      if (!response.ok) {
        throw new Error(result.error || 'Failed to complete onboarding');
      }

      console.log('[v0] Onboarding successful, storing user ID:', result.userId);
      
      // Store user ID in session/local storage for later use
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('userId', result.userId);
      }

      setCurrentStep('complete');
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          router.push('/dashboard');
        }
      }, 2000);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'An unexpected error occurred';
      console.error('[v0] Error completing onboarding:', error);
      setError(errorMsg);
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (currentStep === 'userInfo') {
      setCurrentStep('welcome');
    } else if (currentStep === 'goal') {
      setCurrentStep('userInfo');
    } else if (currentStep === 'assessment') {
      setCurrentStep('goal');
    }
  };

  return (
    <>
      {error && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-red-50 border-b border-red-200 px-4 py-3">
          <div className="max-w-2xl mx-auto">
            <p className="text-sm text-red-800">
              <strong>Error:</strong> {error}
              <button
                onClick={() => setError(null)}
                className="ml-2 text-red-600 hover:text-red-800 underline"
              >
                Dismiss
              </button>
            </p>
          </div>
        </div>
      )}
      {currentStep === 'welcome' && (
        <WelcomeStep onNext={handleWelcomeNext} />
      )}
      {currentStep === 'resumeAndJD' && (
        <ResumeAndJDStep onNext={handleResumeAndJDNext} onBack={handleBack} isLoading={isLoading} />
      )}
      {currentStep === 'userInfo' && (
        <UserInfoStep onNext={handleUserInfoNext} onBack={handleBack} />
      )}
      {currentStep === 'goal' && (
        <GoalSelectionStep onNext={handleGoalNext} onBack={handleBack} />
      )}
      {currentStep === 'assessment' && (
        <SkillAssessmentStep 
          onNext={handleAssessmentNext} 
          onBack={handleBack}
          isLoading={isLoading}
        />
      )}
      {currentStep === 'complete' && (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground">
              Welcome to SkillDNA!
            </h1>
            <p className="text-lg text-muted-foreground">
              Analyzing your skills and generating your personalized learning path...
            </p>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto" />
          </div>
        </div>
      )}
    </>
  );
}

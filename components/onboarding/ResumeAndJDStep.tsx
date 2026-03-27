'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, Upload, X } from 'lucide-react';

export interface ResumeAndJDStepProps {
  onNext: (resumeText: string, jobDescriptionText: string, targetDate: string) => void;
  onBack: () => void;
  isLoading?: boolean;
}

export function ResumeAndJDStep({ onNext, onBack, isLoading = false }: ResumeAndJDStepProps) {
  const [resumeText, setResumeText] = useState('');
  const [jobDescriptionText, setJobDescriptionText] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Debug: Log state changes
  console.log('[v0] ResumeAndJDStep state - resume length:', resumeText.length, 'jd length:', jobDescriptionText.length, 'date:', targetDate);

  const handleResumeFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log('[v0] Resume file selected:', file.name);
    setResumeFile(file);

    // For demo purposes, if it's a PDF, show a message
    if (file.type === 'application/pdf') {
      const text = '[PDF uploaded: ' + file.name + '] - In production, we would extract text from the PDF';
      console.log('[v0] Setting resume text from PDF');
      setResumeText(text);
    } else if (file.type === 'text/plain') {
      const text = await file.text();
      console.log('[v0] Setting resume text from file, length:', text.length);
      setResumeText(text);
    }
  };

  const handleRemoveResumeFile = () => {
    setResumeFile(null);
    setResumeText('');
  };

  const handleSubmit = () => {
    console.log('[v0] Submit clicked - Resume length:', resumeText.trim().length, 'JD length:', jobDescriptionText.trim().length);
    
    if (!resumeText.trim() || !jobDescriptionText.trim()) {
      console.log('[v0] Form incomplete - showing alert');
      alert('Please provide both resume and job description');
      return;
    }

    console.log('[v0] Form submitted with all data');
    onNext(resumeText, jobDescriptionText, targetDate);
  };

  const isFormComplete = resumeText.trim().length > 0 && jobDescriptionText.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Let's Analyze Your Profile</h1>
          <p className="text-lg text-muted-foreground">
            Upload your resume and job description to get personalized skill recommendations
          </p>
        </div>

        <Card className="p-6 space-y-6">
          {/* Resume Upload */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Your Resume</Label>
            <p className="text-sm text-muted-foreground">
              Upload a PDF or paste your resume text. We'll extract your skills and experience.
            </p>

            {!resumeFile ? (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer group">
                <label className="cursor-pointer block">
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-8 h-8 text-gray-400 group-hover:text-blue-400 transition-colors" />
                    <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PDF files up to 5MB</p>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.txt"
                    onChange={handleResumeFileChange}
                    className="hidden"
                    disabled={isLoading || isProcessing}
                  />
                </label>
              </div>
            ) : (
              <div className="border border-green-200 bg-green-50 rounded-lg p-4 flex items-center justify-between">
                <span className="text-sm font-medium text-green-900">{resumeFile.name}</span>
                <button
                  onClick={handleRemoveResumeFile}
                  className="text-green-600 hover:text-green-700"
                  type="button"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-muted-foreground">or paste text</span>
              </div>
            </div>

            <Textarea
              placeholder="Paste your resume text here..."
              value={resumeText}
              onChange={(e) => {
                console.log('[v0] Resume text input change:', e.target.value.length);
                setResumeText(e.target.value);
              }}
              className="min-h-32 p-3"
              disabled={isLoading || isProcessing}
            />
          </div>

          {/* Job Description */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Target Job Description</Label>
            <p className="text-sm text-muted-foreground">
              Paste the job description for the role you're targeting. We'll match your skills and identify gaps.
            </p>

            <Textarea
              placeholder="Paste the job description here..."
              value={jobDescriptionText}
              onChange={(e) => {
                console.log('[v0] Job description input change:', e.target.value.length);
                setJobDescriptionText(e.target.value);
              }}
              className="min-h-32 p-3"
              disabled={isLoading || isProcessing}
            />
          </div>

          {/* Target Date */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Target Completion Date (Optional)</Label>
            <p className="text-sm text-muted-foreground">
              Set a deadline for your learning goals. This helps create a timeline-aware learning path.
            </p>

            <Input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="p-2"
              disabled={isLoading || isProcessing}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              disabled={isLoading || isProcessing}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!isFormComplete || isLoading || isProcessing}
              className="flex-1 gap-2"
            >
              {isLoading || isProcessing ? (
                <>
                  <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Profile <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Optional Assessment Fallback Note */}
        <p className="text-center text-xs text-muted-foreground">
          Can't upload? You'll have the option to use a manual assessment form as a fallback.
        </p>
      </div>
    </div>
  );
}

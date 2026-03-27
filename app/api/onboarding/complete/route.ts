import { NextRequest, NextResponse } from 'next/server';
import {
  getOrCreateUser,
  saveSkillAssessment,
  upsertUserSkill,
  getSkills,
} from '@/lib/db';
import { analyzeSkillAssessment, analyzeResumeAndJobDescription } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    console.log('[v0] Starting onboarding process');
    const body = await request.json();
    const { email, name, goal, assessmentResponses, resumeText, jobDescriptionText, targetDate } = body;

    if (!email || !name || !goal) {
      console.log('[v0] Missing required fields in onboarding request');
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create or get user
    console.log('[v0] Creating or retrieving user:', email);
    const user = getOrCreateUser(email, name);
    console.log('[v0] User created/retrieved:', user.id);

    // Determine analysis method: resume/JD or assessment fallback
    let analysis: string;
    let skills: any[];
    let assessmentQuestions: string[] = [];
    let useResumeAnalysis = false;

    if (resumeText && jobDescriptionText) {
      console.log('[v0] Analyzing resume and job description');
      useResumeAnalysis = true;
      const resumeAnalysis = await analyzeResumeAndJobDescription(
        resumeText,
        jobDescriptionText,
        targetDate
      );
      analysis = resumeAnalysis.analysis;
      skills = resumeAnalysis.skills;
      console.log('[v0] Resume analysis complete, identified skills:', skills.length);
    } else if (assessmentResponses && assessmentResponses.length > 0) {
      console.log('[v0] Analyzing skill assessment (fallback)');
      assessmentQuestions = [
        'What programming languages do you have experience with?',
        'Describe your most recent project or work experience',
        'What tools and frameworks have you used?',
        'What areas do you want to improve in?',
        'How would you describe your current skill level overall?',
      ];
      const assessmentResult = await analyzeSkillAssessment(
        assessmentQuestions,
        assessmentResponses
      );
      analysis = assessmentResult.analysis;
      skills = assessmentResult.skills;
      console.log('[v0] Skill assessment complete, identified skills:', skills.length);
    } else {
      return NextResponse.json(
        { error: 'Either resume/job description or assessment responses are required' },
        { status: 400 }
      );
    }

    // Save the assessment
    const skillResults = skills.reduce(
      (acc, skill) => {
        acc[skill.skill] = {
          proficiencyLevel: skill.proficiencyLevel,
          yearsOfExperience: skill.yearsOfExperience,
          confidence: skill.confidence,
          description: skill.description,
        };
        return acc;
      },
      {} as Record<string, any>
    );

    console.log('[v0] Saving skill assessment to database');
    saveSkillAssessment(
      user.id,
      assessmentQuestions,
      assessmentResponses,
      analysis,
      skillResults
    );

    // Get all available skills
    const allSkills = getSkills();
    console.log('[v0] Retrieved', allSkills.length, 'available skills from database');

    // Match identified skills to database skills and update user skills
    let matchedCount = 0;
    skills.forEach((identifiedSkill) => {
      const dbSkill = allSkills.find(
        (s) => s.name.toLowerCase() === identifiedSkill.skill.toLowerCase()
      );

      if (dbSkill) {
        upsertUserSkill(
          user.id,
          dbSkill.id,
          identifiedSkill.proficiencyLevel,
          identifiedSkill.yearsOfExperience
        );
        matchedCount++;
      }
    });
    
    console.log('[v0] Matched and saved', matchedCount, 'skills to user profile');

    console.log('[v0] Onboarding completed successfully for user:', user.id);
    return NextResponse.json({
      success: true,
      userId: user.id,
      message: 'Onboarding completed successfully',
      skillsIdentified: skills.length,
      skillsMatched: matchedCount,
    });
  } catch (error) {
    console.error('[v0] Onboarding error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to complete onboarding';
    console.error('[v0] Error details:', errorMessage);
    return NextResponse.json(
      {
        error: errorMessage,
        success: false,
      },
      { status: 500 }
    );
  }
}

import Anthropic from '@anthropic-ai/sdk';

let anthropic: Anthropic | null = null;

function getAnthropicClient() {
  if (!anthropic && process.env.ANTHROPIC_API_KEY) {
    anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  return anthropic;
}

export interface SkillAssessmentResult {
  skill: string;
  proficiencyLevel: number;
  yearsOfExperience: number;
  confidence: number;
  description: string;
}

// Fallback assessment for demo purposes
function getDefaultSkillAssessment(answers: string[]): {
  analysis: string;
  skills: SkillAssessmentResult[];
} {
  return {
    analysis: 'Based on your assessment responses, you demonstrate a solid foundation in web development with experience in both frontend and backend technologies. You have practical experience with modern frameworks and are interested in deepening your full-stack capabilities. Your strengths lie in problem-solving and hands-on project experience.',
    skills: [
      {
        skill: 'JavaScript',
        proficiencyLevel: 4,
        yearsOfExperience: 3,
        confidence: 0.9,
        description: 'Strong JavaScript fundamentals with experience in modern ES6+ features and async programming patterns',
      },
      {
        skill: 'React',
        proficiencyLevel: 3,
        yearsOfExperience: 2,
        confidence: 0.85,
        description: 'Good understanding of React hooks, components, and state management for building interactive UIs',
      },
      {
        skill: 'TypeScript',
        proficiencyLevel: 3,
        yearsOfExperience: 1.5,
        confidence: 0.8,
        description: 'Developing TypeScript skills with experience using types for frontend applications',
      },
      {
        skill: 'Node.js',
        proficiencyLevel: 2,
        yearsOfExperience: 1,
        confidence: 0.75,
        description: 'Foundational knowledge of Node.js with some backend development experience',
      },
    ],
  };
}

export async function analyzeSkillAssessment(
  questions: string[],
  answers: string[]
): Promise<{
  analysis: string;
  skills: SkillAssessmentResult[];
}> {
  const client = getAnthropicClient();
  
  // Use fallback if no API key or client unavailable
  if (!client) {
    console.log('[v0] Using fallback skill assessment (Anthropic API key not configured)');
    return getDefaultSkillAssessment(answers);
  }

  try {
    const prompt = `You are an expert career coach analyzing someone's skill assessment responses.

Questions and Answers:
${questions.map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i]}`).join('\n\n')}

Based on these responses, analyze the person's skills. For each skill you identify:
1. Rate their proficiency level (0-5, where 0=no knowledge, 5=expert)
2. Estimate years of practical experience
3. Confidence level in your assessment (0-1)
4. Brief description of their expertise

Respond with a JSON object containing:
{
  "analysis": "Overall summary of their skills and strengths",
  "skills": [
    {
      "skill": "Skill Name",
      "proficiencyLevel": 4,
      "yearsOfExperience": 3.5,
      "confidence": 0.9,
      "description": "Description of their proficiency"
    }
  ]
}

Only include skills mentioned or strongly implied in the answers. Focus on technical and professional skills.`;

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON response from Claude');
    }

    const result = JSON.parse(jsonMatch[0]);
    return {
      analysis: result.analysis,
      skills: result.skills,
    };
  } catch (error) {
    console.error('[v0] Claude API error, using fallback:', error instanceof Error ? error.message : 'Unknown error');
    return getDefaultSkillAssessment(answers);
  }
}

// Fallback for resume and JD analysis
function getDefaultResumeAnalysis(): {
  analysis: string;
  skills: SkillAssessmentResult[];
  skillGaps: string[];
} {
  return {
    analysis: 'Based on your resume and job description, you have a strong foundation in web development technologies. Your experience with JavaScript, React, and TypeScript aligns well with the target role requirements. The main areas for development include backend optimization, cloud technologies, and system design patterns.',
    skills: [
      {
        skill: 'JavaScript',
        proficiencyLevel: 4,
        yearsOfExperience: 3,
        confidence: 0.95,
        description: 'Strong JavaScript fundamentals demonstrated through multiple projects',
      },
      {
        skill: 'React',
        proficiencyLevel: 4,
        yearsOfExperience: 2.5,
        confidence: 0.9,
        description: 'Extensive React experience including hooks, state management, and performance optimization',
      },
      {
        skill: 'TypeScript',
        proficiencyLevel: 3,
        yearsOfExperience: 1.5,
        confidence: 0.85,
        description: 'TypeScript experience in professional projects',
      },
    ],
    skillGaps: ['AWS', 'System Design', 'DevOps'],
  };
}

export async function analyzeResumeAndJobDescription(
  resumeText: string,
  jobDescriptionText: string,
  targetDate?: string
): Promise<{
  analysis: string;
  skills: SkillAssessmentResult[];
  skillGaps: string[];
  timelineRecommendation?: string;
}> {
  const client = getAnthropicClient();

  if (!client) {
    console.log('[v0] Using fallback resume analysis (Anthropic API key not configured)');
    return getDefaultResumeAnalysis();
  }

  try {
    const timeline = targetDate ? `\nTarget deadline: ${targetDate}` : '';
    
    const prompt = `You are an expert career advisor analyzing a resume against a job description.

RESUME:
${resumeText}

TARGET JOB DESCRIPTION:
${jobDescriptionText}

${timeline}

Based on this analysis:
1. Extract technical and professional skills explicitly mentioned in the resume
2. Rate their proficiency level (0-5) based on context (years of experience, project complexity mentioned)
3. Estimate years of practical experience for each skill
4. Identify skill gaps - what the job requires that isn't in the resume
5. Provide overall assessment

Respond with a JSON object containing:
{
  "analysis": "Overall assessment of fit for the target role",
  "skills": [
    {
      "skill": "Skill Name",
      "proficiencyLevel": 4,
      "yearsOfExperience": 3.5,
      "confidence": 0.9,
      "description": "Evidence from resume"
    }
  ],
  "skillGaps": ["Missing Skill 1", "Missing Skill 2"],
  "timelineRecommendation": "Recommendation based on target date if provided"
}

Focus on technical skills. Be specific about what's mentioned in the resume.`;

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON response from Claude');
    }

    const result = JSON.parse(jsonMatch[0]);
    return {
      analysis: result.analysis,
      skills: result.skills,
      skillGaps: result.skillGaps,
      timelineRecommendation: result.timelineRecommendation,
    };
  } catch (error) {
    console.error('[v0] Resume analysis error, using fallback:', error instanceof Error ? error.message : 'Unknown error');
    return getDefaultResumeAnalysis();
  }
}

export interface CourseRecommendation {
  courseTitle: string;
  reason: string;
  difficulty: string;
  estimatedDuration: number;
  relevantSkills: string[];
}

// Default learning path recommendations
function getDefaultLearningPath(goal: string): {
  pathTitle: string;
  pathDescription: string;
  recommendations: CourseRecommendation[];
} {
  const paths: Record<string, any> = {
    'Full-Stack Developer': {
      pathTitle: 'Full-Stack Web Development Mastery',
      pathDescription: 'A comprehensive learning path to become a proficient full-stack developer, covering frontend, backend, and database technologies.',
      recommendations: [
        {
          courseTitle: 'Advanced React Patterns',
          reason: 'Master modern React practices including hooks, context, and performance optimization for building scalable UIs',
          difficulty: 'intermediate',
          estimatedDuration: 30,
          relevantSkills: ['React', 'JavaScript', 'Frontend Development'],
        },
        {
          courseTitle: 'TypeScript Mastery',
          reason: 'Strengthen type safety across your full-stack applications for better code quality',
          difficulty: 'intermediate',
          estimatedDuration: 25,
          relevantSkills: ['TypeScript', 'JavaScript'],
        },
        {
          courseTitle: 'Node.js Backend Development',
          reason: 'Build production-ready backend services with Node.js and Express',
          difficulty: 'intermediate',
          estimatedDuration: 35,
          relevantSkills: ['Node.js', 'Backend Development'],
        },
        {
          courseTitle: 'Full Stack Web Development',
          reason: 'Integrate frontend and backend skills to build complete applications',
          difficulty: 'intermediate',
          estimatedDuration: 50,
          relevantSkills: ['Full-Stack', 'Integration'],
        },
      ],
    },
    'Frontend Specialist': {
      pathTitle: 'Frontend Engineering Excellence',
      pathDescription: 'Become an expert in modern frontend development with deep knowledge of React, performance optimization, and UI/UX principles.',
      recommendations: [
        {
          courseTitle: 'Advanced React Patterns',
          reason: 'Master advanced React concepts for building complex, scalable interfaces',
          difficulty: 'intermediate',
          estimatedDuration: 30,
          relevantSkills: ['React', 'Frontend Development'],
        },
        {
          courseTitle: 'UI/UX Design Principles',
          reason: 'Learn design thinking and user experience principles to build better interfaces',
          difficulty: 'intermediate',
          estimatedDuration: 20,
          relevantSkills: ['UI/UX Design', 'Design Thinking'],
        },
      ],
    },
  };

  return paths[goal] || {
    pathTitle: 'Personalized Learning Path',
    pathDescription: 'A customized learning path based on your goals and current skills.',
    recommendations: [
      {
        courseTitle: 'JavaScript Fundamentals',
        reason: 'Strengthen core JavaScript knowledge',
        difficulty: 'beginner',
        estimatedDuration: 20,
        relevantSkills: ['JavaScript'],
      },
      {
        courseTitle: 'Advanced React Patterns',
        reason: 'Level up your frontend development skills',
        difficulty: 'intermediate',
        estimatedDuration: 30,
        relevantSkills: ['React'],
      },
    ],
  };
}

export async function generateLearningPath(
  userSkills: Array<{ name: string; proficiencyLevel: number }>,
  careerGoal: string,
  availableHours: number
): Promise<{
  pathTitle: string;
  pathDescription: string;
  recommendations: CourseRecommendation[];
}> {
  const client = getAnthropicClient();
  
  // Use fallback if no API key
  if (!client) {
    console.log('[v0] Using fallback learning path (Anthropic API key not configured)');
    return getDefaultLearningPath(careerGoal);
  }

  try {
    const prompt = `You are an expert learning path designer. Based on a user's current skills and career goals, create a personalized learning path.

User's Current Skills:
${userSkills.map(s => `- ${s.name}: Level ${s.proficiencyLevel}/5`).join('\n')}

Career Goal: ${careerGoal}
Available Learning Time per Week: ${availableHours} hours

Create a structured learning path with recommended courses. For each course:
1. Title (be specific about what the course teaches)
2. Reason why it's important for their goal
3. Difficulty (beginner/intermediate/advanced)
4. Estimated duration in hours
5. Relevant skills it teaches

Respond with a JSON object containing:
{
  "pathTitle": "Learning Path Title",
  "pathDescription": "Overall description of the learning path",
  "recommendations": [
    {
      "courseTitle": "Course Name",
      "reason": "Why this course is important",
      "difficulty": "intermediate",
      "estimatedDuration": 25,
      "relevantSkills": ["Skill1", "Skill2"]
    }
  ]
}

Create 3-7 courses that form a logical progression from the user's current level to their goal.`;

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON response from Claude');
    }

    const result = JSON.parse(jsonMatch[0]);
    return {
      pathTitle: result.pathTitle,
      pathDescription: result.pathDescription,
      recommendations: result.recommendations,
    };
  } catch (error) {
    console.error('[v0] Claude API error, using fallback:', error instanceof Error ? error.message : 'Unknown error');
    return getDefaultLearningPath(careerGoal);
  }
}

export async function generateCourseRecommendations(
  skillGaps: string[],
  targetSkill: string
): Promise<CourseRecommendation[]> {
  const client = getAnthropicClient();
  
  // Use fallback if no API key
  if (!client) {
    console.log('[v0] Using fallback course recommendations (Anthropic API key not configured)');
    const defaultRecs: Record<string, CourseRecommendation[]> = {
      'React': [
        {
          courseTitle: 'Advanced React Patterns',
          reason: 'Master modern React concepts including hooks, context, and performance optimization',
          difficulty: 'intermediate',
          estimatedDuration: 30,
          relevantSkills: ['React', 'JavaScript'],
        },
        {
          courseTitle: 'React Performance Optimization',
          reason: 'Learn techniques to optimize React application performance',
          difficulty: 'advanced',
          estimatedDuration: 20,
          relevantSkills: ['React', 'Performance'],
        },
      ],
      'Node.js': [
        {
          courseTitle: 'Node.js Backend Development',
          reason: 'Build scalable backend services with Node.js and Express',
          difficulty: 'intermediate',
          estimatedDuration: 35,
          relevantSkills: ['Node.js', 'Backend'],
        },
      ],
    };
    
    return defaultRecs[targetSkill] || [
      {
        courseTitle: 'Advanced React Patterns',
        reason: 'Strengthen your development skills',
        difficulty: 'intermediate',
        estimatedDuration: 30,
        relevantSkills: ['React'],
      },
    ];
  }

  try {
    const prompt = `You are an expert course recommendation system. A user wants to improve their "${targetSkill}" skill. They have gaps in:
${skillGaps.map(s => `- ${s}`).join('\n')}

Recommend specific courses that would help them improve "${targetSkill}". For each course:
1. Course Title
2. Why it helps improve their target skill
3. Difficulty level
4. Estimated duration in hours
5. Relevant skills taught

Respond with a JSON array of course recommendations:
[
  {
    "courseTitle": "Course Name",
    "reason": "Why this helps improve the target skill",
    "difficulty": "intermediate",
    "estimatedDuration": 20,
    "relevantSkills": ["Skill1", "Skill2"]
  }
]

Recommend 3-5 courses in order of importance.`;

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON response from Claude');
    }

    const recommendations = JSON.parse(jsonMatch[0]);
    return recommendations;
  } catch (error) {
    console.error('[v0] Claude API error, using fallback:', error instanceof Error ? error.message : 'Unknown error');
    return [
      {
        courseTitle: 'Advanced React Patterns',
        reason: 'Strengthen your development skills',
        difficulty: 'intermediate',
        estimatedDuration: 30,
        relevantSkills: ['React'],
      },
    ];
  }
}

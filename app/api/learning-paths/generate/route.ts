import { NextRequest, NextResponse } from 'next/server';
import {
  getUserSkills,
  getCourses,
  saveLearningPath,
  getUserById,
} from '@/lib/db';
import { generateLearningPath } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    console.log('[v0] Starting learning path generation');
    const { userId, careerGoal, availableHours } = await request.json();

    if (!userId || !careerGoal) {
      console.log('[v0] Missing userId or careerGoal');
      return NextResponse.json(
        { error: 'User ID and career goal are required' },
        { status: 400 }
      );
    }

    const user = getUserById(userId);
    if (!user) {
      console.log('[v0] User not found:', userId);
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    console.log('[v0] Generating learning path for user:', userId, 'Goal:', careerGoal);

    // Get user's current skills
    const userSkills = getUserSkills(userId);
    const skillsForClaude = userSkills.map((s) => ({
      name: s.skill.name,
      proficiencyLevel: s.proficiency_level,
    }));
    console.log('[v0] User has', userSkills.length, 'assessed skills');

    // Get Claude's recommendations
    const { pathTitle, pathDescription, recommendations } =
      await generateLearningPath(
        skillsForClaude,
        careerGoal,
        availableHours || 10
      );
    console.log('[v0] Generated path with', recommendations.length, 'course recommendations');

    // Get all available courses
    const allCourses = getCourses();
    console.log('[v0] Found', allCourses.length, 'available courses in database');

    // Map course recommendations to actual course IDs
    const recommendedCourseIds = recommendations
      .map((rec) => {
        // Try to find exact match first, then partial match
        let course = allCourses.find(
          (c) => c.title.toLowerCase() === rec.courseTitle.toLowerCase()
        );

        if (!course) {
          // Partial match on key words
          course = allCourses.find((c) =>
            rec.courseTitle
              .toLowerCase()
              .split(' ')
              .some((word) =>
                c.title.toLowerCase().includes(word)
              )
          );
        }

        return course?.id || null;
      })
      .filter((id) => id !== null) as number[];

    console.log('[v0] Matched', recommendedCourseIds.length, 'recommendations to database courses');

    // Save the learning path
    const learningPath = saveLearningPath(
      userId,
      pathTitle,
      pathDescription,
      recommendedCourseIds
    );
    console.log('[v0] Learning path saved with ID:', learningPath.id);

    return NextResponse.json({
      success: true,
      learningPath: {
        ...learningPath,
        courseIds: recommendedCourseIds,
      },
      recommendations: recommendations.map((rec, index) => ({
        ...rec,
        courseId: recommendedCourseIds[index] || null,
      })),
    });
  } catch (error) {
    console.error('[v0] Learning path generation error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate learning path';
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

import { NextRequest, NextResponse } from 'next/server';
import { updateUserProgress } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { userId, courseId } = await request.json();

    if (!userId || !courseId) {
      return NextResponse.json(
        { error: 'User ID and Course ID are required' },
        { status: 400 }
      );
    }

    // Update user progress - mark as in_progress
    const progress = updateUserProgress(userId, courseId, 'in_progress', 0);

    return NextResponse.json({
      success: true,
      progress,
      message: 'Successfully enrolled in course',
    });
  } catch (error) {
    console.error('Enrollment error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to enroll',
      },
      { status: 500 }
    );
  }
}

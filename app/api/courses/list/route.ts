import { NextRequest, NextResponse } from 'next/server';
import { getCourses, getUserProgress } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    const category = request.nextUrl.searchParams.get('category');

    const courses = getCourses();

    // Filter by category if provided
    let filtered = courses;
    if (category && category !== 'all') {
      filtered = filtered.filter(
        (c) => c.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Get user progress if userId is provided
    let userProgress: Record<number, any> = {};
    if (userId) {
      const progress = getUserProgress(parseInt(userId));
      userProgress = progress.reduce(
        (acc, p) => {
          acc[p.course_id] = p;
          return acc;
        },
        {} as Record<number, any>
      );
    }

    // Enrich courses with progress data
    const enrichedCourses = filtered.map((course) => ({
      ...course,
      progress: userProgress[course.id]?.progress_percentage || 0,
    }));

    return NextResponse.json({
      courses: enrichedCourses,
      total: enrichedCourses.length,
      categories: [...new Set(courses.map((c) => c.category))],
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to fetch courses',
      },
      { status: 500 }
    );
  }
}

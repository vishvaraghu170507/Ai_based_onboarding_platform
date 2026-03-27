'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Clock, BookOpen, Loader, CheckCircle2, BookMarked } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

interface Course {
  id: number;
  title: string;
  description: string | null;
  category: string;
  difficulty: string;
  duration_hours: number | null;
  topics?: string[];
  prerequisites?: number[];
  created_at: string;
  updated_at: string;
}

const difficultyColors: Record<string, { bg: string; text: string }> = {
  beginner: { bg: 'bg-green-100', text: 'text-green-800' },
  intermediate: { bg: 'bg-blue-100', text: 'text-blue-800' },
  advanced: { bg: 'bg-red-100', text: 'text-red-800' },
};

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<Course | null>(null);
  const [prerequisiteCourses, setPrerequisiteCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        console.log('[v0] Fetching course:', courseId);
        const response = await fetch(`/api/courses/${courseId}`);
        console.log('[v0] Course fetch response status:', response.status);
        
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to fetch course');
        }
        
        const data: Course = await response.json();
        console.log('[v0] Course data received:', data.title);
        setCourse(data);

        // Fetch prerequisite courses if any
        if (data.prerequisites && data.prerequisites.length > 0) {
          const prereqResponse = await fetch(
            `/api/courses/list?ids=${data.prerequisites.join(',')}`
          );
          if (prereqResponse.ok) {
            const prereqData = await prereqResponse.json();
            setPrerequisiteCourses(prereqData.courses || []);
          }
        }
      } catch (error) {
        console.error('[v0] Error fetching course:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  const handleMarkComplete = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!userId || !course) {
      alert('Please complete onboarding first');
      return;
    }

    setIsCompleted(true);
    try {
      console.log('[v0] Marking course as complete:', course.id);
      // Could integrate with progress tracking API here
      alert(`Great job! You've completed "${course.title}"`);
    } catch (error) {
      console.error('[v0] Error marking course complete:', error);
      setIsCompleted(false);
      alert('Failed to mark course as complete. Please try again.');
    }
  };

  const handleEnroll = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!userId || !course) {
      alert('Please complete onboarding first');
      return;
    }

    setIsEnrolling(true);
    try {
      console.log('[v0] Enrolling in course:', course.id);
      const response = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: parseInt(userId),
          courseId: parseInt(courseId),
        }),
      });

      if (!response.ok) throw new Error('Failed to enroll');

      alert('Successfully enrolled in course!');
    } catch (error) {
      console.error('[v0] Error enrolling:', error);
      alert('Failed to enroll. Please try again.');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-muted-foreground">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <Link href="/courses">
            <Button variant="outline" className="gap-2 mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Courses
            </Button>
          </Link>
          <Card className="p-8 text-center">
            <p className="text-lg text-muted-foreground">Course not found</p>
          </Card>
        </div>
      </div>
    );
  }

  const colors = difficultyColors[course.difficulty.toLowerCase()] || difficultyColors.beginner;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header with Back Button */}
        <Link href="/courses">
          <Button variant="outline" className="gap-2 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Learning Path
          </Button>
        </Link>

        {/* Course Title Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{course.title}</h1>
              <p className="text-lg text-muted-foreground">{course.category}</p>
            </div>
            <Badge className={`${colors.bg} ${colors.text} text-sm px-3 py-1`}>
              {course.difficulty}
            </Badge>
          </div>
        </div>

        {/* Course Info Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Duration Card */}
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold text-lg">{course.duration_hours || '0'} hours</p>
              </div>
            </div>
          </Card>

          {/* Difficulty Card */}
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Level</p>
                <p className="font-semibold text-lg capitalize">{course.difficulty}</p>
              </div>
            </div>
          </Card>

          {/* Status Card */}
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BookMarked className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-semibold text-lg">{isCompleted ? 'Completed' : 'Available'}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Description and Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Description */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-3">About This Course</h2>
              <p className="text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </Card>

            {/* Topics/Curriculum */}
            {course.topics && course.topics.length > 0 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Topics Covered</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{topic}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Prerequisites */}
            {course.prerequisites && course.prerequisites.length > 0 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Prerequisites</h2>
                {prerequisiteCourses.length > 0 ? (
                  <div className="space-y-2">
                    {prerequisiteCourses.map((prereq) => (
                      <div
                        key={prereq.id}
                        className="p-3 bg-blue-50 rounded-lg border border-blue-200"
                      >
                        <Link
                          href={`/courses/${prereq.id}`}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          {prereq.title}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          {prereq.duration_hours} hours • {prereq.difficulty}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    {course.prerequisites.length} prerequisite course(s) required
                  </p>
                )}
              </Card>
            )}

            {!course.prerequisites || course.prerequisites.length === 0 ? (
              <Card className="p-6 bg-green-50 border border-green-200">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900">No prerequisites</p>
                    <p className="text-sm text-green-800 mt-1">
                      You can start this course anytime
                    </p>
                  </div>
                </div>
              </Card>
            ) : null}
          </div>

          {/* Right Column - Actions */}
          <div className="md:col-span-1">
            <Card className="p-6 sticky top-8 space-y-4">
              <h3 className="font-semibold text-lg">Ready to start?</h3>

              <div className="space-y-3">
                <Button
                  onClick={handleMarkComplete}
                  disabled={isCompleted}
                  className="w-full gap-2 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCompleted ? 'Course Completed!' : 'Mark as Complete'}
                </Button>

                <Button
                  onClick={handleEnroll}
                  disabled={isEnrolling}
                  className="w-full gap-2"
                  variant="outline"
                >
                  {isEnrolling ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Enrolling...
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      Enroll in Course
                    </>
                  )}
                </Button>
              </div>

              <div className="pt-4 border-t">
                <p className="text-xs text-muted-foreground mb-3">
                  Estimated completion time: <strong>{course.duration_hours} hours</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Take this course at your own pace. You can revisit any topic anytime.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

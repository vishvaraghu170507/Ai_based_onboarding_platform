'use client';

import { useEffect, useState } from 'react';
import { CoursesBrowser } from '@/components/courses/CoursesBrowser';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CoursesPage() {
  const [userId, setUserId] = useState<number | undefined>();

  useEffect(() => {
    // Get user ID from session storage
    const stored = sessionStorage.getItem('userId');
    if (stored) {
      setUserId(parseInt(stored));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-foreground">
            Course Catalog
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Explore and enroll in courses to advance your skills
          </p>
        </div>

        <CoursesBrowser userId={userId} />
      </div>
    </div>
  );
}

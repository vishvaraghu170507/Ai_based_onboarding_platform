'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CourseCardProps {
  id: number;
  title: string;
  description: string | null;
  category: string;
  difficulty: string;
  durationHours: number | null;
  progress?: number;
}

const difficultyColors: Record<string, string> = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-blue-100 text-blue-800',
  advanced: 'bg-red-100 text-red-800',
};

export function CourseCard({
  id,
  title,
  description,
  category,
  difficulty,
  durationHours,
  progress = 0,
}: CourseCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-bold text-lg leading-tight text-foreground">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{category}</p>
          </div>
          <Badge className={difficultyColors[difficulty]}>
            {difficulty}
          </Badge>
        </div>

        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {durationHours && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{durationHours}h</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>Course</span>
          </div>
        </div>

        {progress > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">{progress}%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <Link href={`/courses/${id}`} className="block">
          <Button variant="outline" className="w-full gap-2" asChild>
            <span>
              View Course <ArrowRight className="w-4 h-4" />
            </span>
          </Button>
        </Link>
      </div>
    </Card>
  );
}

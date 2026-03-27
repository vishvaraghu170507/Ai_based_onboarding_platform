'use client';

import { Card } from '@/components/ui/card';

interface Prerequisite {
  course: string;
  prerequisites: string[];
}

export interface SkillDependencyGraphProps {
  prerequisites: Prerequisite[];
}

export function SkillDependencyGraph({
  prerequisites,
}: SkillDependencyGraphProps) {
  if (prerequisites.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Course Prerequisites</h3>
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          No prerequisite information available
        </div>
      </Card>
    );
  }

  // Calculate layout
  const allCourses = new Set<string>();
  prerequisites.forEach((item) => {
    allCourses.add(item.course);
    item.prerequisites.forEach((p) => allCourses.add(p));
  });

  const courses = Array.from(allCourses);
  const courseCount = courses.length;
  
  // Determine columns based on number of courses
  const cols = Math.min(3, Math.ceil(Math.sqrt(courseCount)));
  const rows = Math.ceil(courseCount / cols);
  
  // Create position map for courses
  const positionMap = new Map<string, { x: number; y: number }>();
  courses.forEach((course, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    positionMap.set(course, {
      x: col * 300 + 100,
      y: row * 150 + 100,
    });
  });

  const svgWidth = cols * 300 + 100;
  const svgHeight = rows * 150 + 150;

  // Generate edges
  const edges: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    fromCourse: string;
    toCourse: string;
  }> = [];

  prerequisites.forEach((item) => {
    item.prerequisites.forEach((prereq) => {
      const fromPos = positionMap.get(prereq);
      const toPos = positionMap.get(item.course);
      if (fromPos && toPos) {
        edges.push({
          x1: fromPos.x + 80,
          y1: fromPos.y + 30,
          x2: toPos.x - 80,
          y2: toPos.y - 30,
          fromCourse: prereq,
          toCourse: item.course,
        });
      }
    });
  });

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Course Prerequisites & Dependencies</h3>
      <div className="overflow-x-auto bg-slate-50 rounded-lg">
        <svg
          width={svgWidth}
          height={svgHeight}
          style={{ minWidth: '100%', display: 'block' }}
          className="bg-white"
        >
          {/* Draw edges (arrows) */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
            </marker>
          </defs>

          {edges.map((edge, idx) => (
            <g key={`edge-${idx}`}>
              {/* Connection line */}
              <path
                d={`M ${edge.x1} ${edge.y1} Q ${(edge.x1 + edge.x2) / 2} ${
                  (edge.y1 + edge.y2) / 2 + 30
                } ${edge.x2} ${edge.y2}`}
                stroke="#cbd5e1"
                strokeWidth="2"
                fill="none"
                markerEnd="url(#arrowhead)"
              />
            </g>
          ))}

          {/* Draw nodes (courses) */}
          {courses.map((course) => {
            const pos = positionMap.get(course)!;
            return (
              <g key={`node-${course}`}>
                {/* Node background */}
                <rect
                  x={pos.x - 80}
                  y={pos.y - 30}
                  width="160"
                  height="60"
                  rx="8"
                  fill="#f0f4f8"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
                {/* Node text */}
                <text
                  x={pos.x}
                  y={pos.y + 5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="500"
                  fill="#1e293b"
                  className="pointer-events-none select-none"
                >
                  {course.length > 20 ? `${course.substring(0, 17)}...` : course}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-sm text-muted-foreground mt-4">
        Arrows show the direction of prerequisites. Complete courses on the left before
        moving to courses on the right.
      </p>
    </Card>
  );
}

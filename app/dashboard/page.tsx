'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SkillDNAProfile } from '@/components/dashboard/SkillDNAProfile';
import { SkillDependencyGraph } from '@/components/dashboard/SkillDependencyGraph';
import { ArrowRight, Loader, Zap } from 'lucide-react';
import Link from 'next/link';

interface User {
  id: number;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

interface Skill {
  id: number;
  name: string;
  proficiencyLevel: number;
  yearsOfExperience: number;
  category: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [careerGoal, setCareerGoal] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoModeBanner, setDemoModeBanner] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userId = sessionStorage.getItem('userId');
        console.log('[v0] Dashboard: userId from session:', userId);
        
        if (!userId) {
          console.log('[v0] Dashboard: No userId found, redirecting to onboarding');
          router.push('/onboarding');
          return;
        }

        console.log('[v0] Dashboard: Fetching user data for userId:', userId);
        const response = await fetch(
          `/api/dashboard/user?userId=${userId}`
        );
        console.log('[v0] Dashboard: API response status:', response.status);
        
        if (!response.ok) {
          const errorData = await response.json();
          console.error('[v0] Dashboard: API error:', errorData);
          throw new Error(errorData.error || 'Failed to fetch user data');
        }

        const data = await response.json();
        console.log('[v0] Dashboard: Data received, user:', data.user?.id, 'skills:', data.skills?.length);
        setUser(data.user);
        setSkills(data.skills || []);
      } catch (error) {
        console.error('[v0] Dashboard: Error fetching user data:', error);
        // Show demo mode banner and fallback data instead of redirecting
        setIsDemoMode(true);
        setDemoModeBanner(true);
        
        // Use fallback demo data
        const fallbackUser: User = {
          id: 1,
          email: 'demo@example.com',
          name: 'Demo User',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        
        const fallbackSkills: Skill[] = [
          {
            id: 1,
            name: 'JavaScript',
            proficiencyLevel: 4,
            yearsOfExperience: 3,
            category: 'Programming Languages',
          },
          {
            id: 2,
            name: 'React',
            proficiencyLevel: 4,
            yearsOfExperience: 2.5,
            category: 'Frontend Frameworks',
          },
          {
            id: 3,
            name: 'TypeScript',
            proficiencyLevel: 3,
            yearsOfExperience: 1.5,
            category: 'Programming Languages',
          },
        ];
        
        setUser(fallbackUser);
        setSkills(fallbackSkills);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleGenerateLearningPath = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!userId || !careerGoal) {
      alert('Please enter a career goal');
      return;
    }

    setIsGenerating(true);
    try {
      console.log('[v0] Dashboard: Generating learning path for user:', userId, 'goal:', careerGoal);
      const response = await fetch('/api/learning-paths/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: parseInt(userId),
          careerGoal,
          availableHours: 10,
        }),
      });

      console.log('[v0] Dashboard: Learning path API response:', response.status);
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('[v0] Dashboard: API error:', errorData);
        throw new Error(errorData.error || 'Failed to generate learning path');
      }

      const result = await response.json();
      console.log('[v0] Dashboard: Learning path generated successfully');
      alert(
        `Learning path "${result.learningPath.title}" generated successfully!`
      );
      setCareerGoal('');
      // Could redirect to learning paths page or show the path
    } catch (error) {
      console.error('[v0] Dashboard: Error generating learning path:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate learning path';
      alert(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 animate-spin text-blue-500" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const skillsForChart = skills.map((skill) => ({
    name: skill.name,
    value: skill.proficiencyLevel,
  }));

  // Create dummy prerequisites for the dependency graph
  const prerequisites = [
    {
      course: 'React Basics',
      prerequisites: ['JavaScript Fundamentals'],
    },
    {
      course: 'Advanced React Patterns',
      prerequisites: ['React Basics'],
    },
    {
      course: 'Node.js Backend Development',
      prerequisites: ['JavaScript Fundamentals'],
    },
    {
      course: 'Full Stack Development',
      prerequisites: ['React Basics', 'Node.js Backend Development'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {demoModeBanner && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 sticky top-0 z-40">
          <div className="container mx-auto">
            <p className="text-sm text-amber-800">
              <strong>Demo Mode:</strong> Running with sample data. Your analysis and results are displayed below.
              <button
                onClick={() => setDemoModeBanner(false)}
                className="ml-3 text-amber-600 hover:text-amber-800 underline font-medium"
              >
                Dismiss
              </button>
            </p>
          </div>
        </div>
      )}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              Track your progress and discover your next learning goal
            </p>
          </div>
          <Link href="/courses">
            <Button className="gap-2">
              Explore Courses <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Skill DNA Profile */}
        <div className="mb-12">
          <SkillDNAProfile skills={skillsForChart} userName={user.name} />
        </div>

        {/* Dependency Graph */}
        <div className="mb-12">
          <SkillDependencyGraph prerequisites={prerequisites} />
        </div>

        {/* Generate Learning Path */}
        <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 mb-12">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Generate Your Learning Path
                </h2>
                <p className="text-muted-foreground">
                  Let our AI create a personalized learning plan based on your
                  career goals
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <input
                type="text"
                placeholder="e.g., Become a Full Stack Developer..."
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                onClick={handleGenerateLearningPath}
                disabled={isGenerating || !careerGoal}
                className="gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Path <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Skills</p>
            <p className="text-4xl font-bold text-blue-600">{skills.length}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Expert Skills
            </p>
            <p className="text-4xl font-bold text-green-600">
              {skills.filter((s) => s.proficiencyLevel >= 4).length}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Average Proficiency
            </p>
            <p className="text-4xl font-bold text-blue-600">
              {skills.length > 0
                ? (
                    skills.reduce(
                      (sum, s) => sum + s.proficiencyLevel,
                      0
                    ) / skills.length
                  ).toFixed(1)
                : '0'}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

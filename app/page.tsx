'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Zap, BarChart3, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has completed onboarding
    const userId = sessionStorage.getItem('userId');
    if (userId) {
      router.push('/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="border-b border-border bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">SkillDNA</h1>
          <Link href="/onboarding">
            <Button className="gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-foreground leading-tight">
              Discover Your Skill DNA
            </h1>
            <p className="text-2xl text-muted-foreground">
              Get an AI-powered assessment of your skills and a personalized
              learning path to reach your career goals
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/onboarding">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                Start Assessment <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 space-y-12">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-bold text-foreground">
            How SkillDNA Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to understand your skills and chart your learning
            journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-foreground">
              AI Assessment
            </h3>
            <p className="text-muted-foreground">
              Answer targeted questions and get intelligent analysis of your
              skills powered by Claude AI
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-lg bg-purple-100 flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Skill DNA</h3>
            <p className="text-muted-foreground">
              Visualize your unique skill profile with interactive radar charts
              and detailed proficiency levels
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="p-8 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-lg bg-indigo-100 flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Learning Paths
            </h3>
            <p className="text-muted-foreground">
              Get personalized course recommendations tailored to your career
              goals and current skill level
            </p>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white border-t border-border">
        <div className="container mx-auto px-4 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-foreground">
                Why SkillDNA?
              </h2>

              <div className="space-y-6">
                {[
                  {
                    title: 'Accurate Assessment',
                    description:
                      'AI-powered analysis gives you a realistic view of your skills',
                  },
                  {
                    title: 'Personalized Learning',
                    description:
                      'Get courses tailored to your goals and current level',
                  },
                  {
                    title: 'Track Progress',
                    description:
                      'Monitor your skill development with beautiful visualizations',
                  },
                  {
                    title: 'Career Focused',
                    description:
                      'Learn the skills that matter for your dream job',
                  },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold text-sm">
                        ✓
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg p-8 h-96 flex items-center justify-center text-center">
              <p className="text-muted-foreground">Skill visualization preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24">
        <Card className="p-12 bg-gradient-to-r from-blue-600 to-indigo-600 border-0 text-white text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to discover your skills?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Start your journey to understanding your unique skill profile and
            building your personalized learning path
          </p>
          <Link href="/onboarding">
            <Button size="lg" variant="secondary" className="gap-2">
              Start Your Assessment <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
          <p>SkillDNA © 2024. Powered by AI for better learning.</p>
        </div>
      </footer>
    </div>
  );
}

'use client';

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';

interface SkillData {
  name: string;
  value: number;
}

export interface SkillDNAProfileProps {
  skills: SkillData[];
  userName?: string;
}

export function SkillDNAProfile({ skills, userName }: SkillDNAProfileProps) {
  // Sanitize skills data - filter out invalid entries
  const validSkills = skills.filter(
    (s) => s && s.name && typeof s.value === 'number' && !isNaN(s.value) && s.value >= 0
  );

  // Calculate overall proficiency
  const overallProficiency =
    validSkills.length > 0
      ? Math.round(
          validSkills.reduce((sum, skill) => sum + skill.value, 0) / validSkills.length
        )
      : 0;

  // Categorize skills
  const expertSkills = validSkills.filter((s) => s.value >= 4);
  const advancedSkills = validSkills.filter((s) => s.value >= 3 && s.value < 4);
  const intermidiateSkills = validSkills.filter(
    (s) => s.value >= 2 && s.value < 3
  );
  const beginnerSkills = validSkills.filter((s) => s.value < 2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-lg font-semibold mb-4">Skill Profile</h3>
          {validSkills.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={validSkills}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                />
                <PolarRadiusAxis angle={90} domain={[0, 5]} />
                <Radar
                  name="Proficiency"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                  }}
                  formatter={(value: number) => [`Level ${value.toFixed(1)}`, 'Proficiency']}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-80 flex items-center justify-center text-muted-foreground">
              No skill data available
            </div>
          )}
        </Card>

        {/* Summary Stats */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold">Summary</h3>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Overall Proficiency</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-blue-600">
                {overallProficiency}
              </span>
              <span className="text-sm text-muted-foreground">/5</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${(overallProficiency / 5) * 100}%` }}
              />
            </div>
          </div>

          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expert</span>
              <span className="font-semibold">{expertSkills.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Advanced</span>
              <span className="font-semibold">{advancedSkills.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Intermediate</span>
              <span className="font-semibold">{intermidiateSkills.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Beginner</span>
              <span className="font-semibold">{beginnerSkills.length}</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground mb-2">Total Skills</p>
            <p className="text-2xl font-bold">{skills.length}</p>
          </div>
        </Card>
      </div>

      {/* Skill Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {expertSkills.length > 0 && (
          <Card className="p-4">
            <h4 className="font-semibold text-green-700 mb-3">Expert Level</h4>
            <div className="space-y-2">
              {expertSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between text-sm">
                  <span>{skill.name}</span>
                  <span className="font-semibold">{skill.value.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {advancedSkills.length > 0 && (
          <Card className="p-4">
            <h4 className="font-semibold text-blue-700 mb-3">Advanced Level</h4>
            <div className="space-y-2">
              {advancedSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between text-sm">
                  <span>{skill.name}</span>
                  <span className="font-semibold">{skill.value.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {intermidiateSkills.length > 0 && (
          <Card className="p-4">
            <h4 className="font-semibold text-yellow-700 mb-3">Intermediate Level</h4>
            <div className="space-y-2">
              {intermidiateSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between text-sm">
                  <span>{skill.name}</span>
                  <span className="font-semibold">{skill.value.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {beginnerSkills.length > 0 && (
          <Card className="p-4">
            <h4 className="font-semibold text-orange-700 mb-3">Beginner Level</h4>
            <div className="space-y-2">
              {beginnerSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between text-sm">
                  <span>{skill.name}</span>
                  <span className="font-semibold">{skill.value.toFixed(1)}/5</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

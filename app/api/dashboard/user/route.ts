import { NextRequest, NextResponse } from 'next/server';
import { getUserById, getUserSkills } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    console.log('[v0] Dashboard API: userId param:', userId);

    if (!userId) {
      console.log('[v0] Dashboard API: Missing userId');
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const parsedUserId = parseInt(userId);
    console.log('[v0] Dashboard API: Fetching user:', parsedUserId);
    
    const user = getUserById(parsedUserId);
    console.log('[v0] Dashboard API: User found:', user ? 'yes' : 'no');
    
    if (!user) {
      console.log('[v0] Dashboard API: User not found for id:', parsedUserId);
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    console.log('[v0] Dashboard API: Fetching user skills');
    const userSkills = getUserSkills(parsedUserId);
    console.log('[v0] Dashboard API: Skills found:', userSkills.length);

    const skillsData = userSkills.map((us) => {
      if (!us.skill) {
        console.warn('[v0] Dashboard API: Skill object is missing for skill_id:', us.skill_id);
        return null;
      }
      return {
        id: us.skill.id,
        name: us.skill.name,
        proficiencyLevel: us.proficiency_level,
        yearsOfExperience: us.years_of_experience,
        category: us.skill.category,
      };
    }).filter(Boolean);

    console.log('[v0] Dashboard API: Returning data successfully');
    return NextResponse.json({
      user,
      skills: skillsData,
    });
  } catch (error) {
    console.error('[v0] Dashboard API error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch dashboard data';
    console.error('[v0] Dashboard API error details:', errorMessage);
    return NextResponse.json(
      {
        error: errorMessage,
        success: false,
      },
      { status: 500 }
    );
  }
}

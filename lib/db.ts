// Fallback in-memory database for demo purposes
// In production, use a proper database service

let demoMode = true;
const DATA_STORE: Record<string, any> = {
  users: {},
  skills: {},
  userSkills: {},
  courses: {},
  learningPaths: {},
  assessments: {},
  userProgress: {},
  idCounters: {
    users: 1,
    skills: 1,
    userSkills: 1,
    courses: 1,
    learningPaths: 1,
    assessments: 1,
    userProgress: 1,
  },
};

// Initialize with demo data
function initializeDemoData() {
  if (Object.keys(DATA_STORE.skills).length > 0) return;

  const demoSkills = [
    { name: 'JavaScript', category: 'Programming Languages', description: 'JavaScript programming' },
    { name: 'React', category: 'Frontend Frameworks', description: 'React library' },
    { name: 'TypeScript', category: 'Programming Languages', description: 'TypeScript language' },
    { name: 'Node.js', category: 'Backend Frameworks', description: 'Node.js runtime' },
    { name: 'Python', category: 'Programming Languages', description: 'Python programming' },
    { name: 'SQL', category: 'Databases', description: 'SQL database design' },
    { name: 'UI/UX Design', category: 'Design', description: 'User interface design' },
    { name: 'Project Management', category: 'Soft Skills', description: 'Project management' },
  ];

  demoSkills.forEach((skill, idx) => {
    const id = idx + 1;
    DATA_STORE.skills[id] = {
      id,
      name: skill.name,
      category: skill.category,
      description: skill.description,
      icon: null,
      created_at: new Date().toISOString(),
    };
  });

  const demoCourses = [
    // Programming Fundamentals
    { title: 'JavaScript Fundamentals', category: 'Programming', difficulty: 'beginner', duration: 20, topics: ['Variables & Data Types', 'Functions', 'Control Flow', 'DOM Manipulation'], prerequisites: [] },
    { title: 'Python Basics', category: 'Programming', difficulty: 'beginner', duration: 18, topics: ['Syntax', 'Data Structures', 'File Handling', 'Modules'], prerequisites: [] },
    { title: 'Introduction to Web Development', category: 'Web', difficulty: 'beginner', duration: 15, topics: ['HTML', 'CSS', 'Web Standards', 'Responsive Design'], prerequisites: [] },
    
    // Frontend Development
    { title: 'HTML & CSS Mastery', category: 'Frontend', difficulty: 'beginner', duration: 16, topics: ['Semantic HTML', 'CSS Flexbox', 'CSS Grid', 'Animations'], prerequisites: [] },
    { title: 'Advanced React Patterns', category: 'Frontend', difficulty: 'intermediate', duration: 30, topics: ['Hooks', 'Context API', 'Performance Optimization', 'Testing'], prerequisites: [1] },
    { title: 'Vue.js Fundamentals', category: 'Frontend', difficulty: 'intermediate', duration: 25, topics: ['Components', 'Directives', 'State Management', 'Composition API'], prerequisites: [1] },
    { title: 'React Performance & Optimization', category: 'Frontend', difficulty: 'advanced', duration: 35, topics: ['Memoization', 'Code Splitting', 'Lazy Loading', 'Profiling'], prerequisites: [5] },
    
    // Backend Development
    { title: 'Node.js Backend Development', category: 'Backend', difficulty: 'intermediate', duration: 35, topics: ['Express.js', 'Middleware', 'RESTful APIs', 'Error Handling'], prerequisites: [1] },
    { title: 'Database Design & SQL', category: 'Backend', difficulty: 'intermediate', duration: 28, topics: ['Relational Databases', 'Normalization', 'Joins', 'Indexing'], prerequisites: [] },
    { title: 'MongoDB & NoSQL', category: 'Backend', difficulty: 'intermediate', duration: 24, topics: ['Document Model', 'Aggregation', 'Indexing', 'Transactions'], prerequisites: [9] },
    { title: 'API Design & Development', category: 'Backend', difficulty: 'advanced', duration: 32, topics: ['RESTful Design', 'Authentication', 'Rate Limiting', 'Documentation'], prerequisites: [8] },
    
    // TypeScript & Advanced JavaScript
    { title: 'TypeScript Mastery', category: 'Programming', difficulty: 'intermediate', duration: 25, topics: ['Types & Interfaces', 'Generics', 'Decorators', 'Advanced Types'], prerequisites: [1] },
    { title: 'Async JavaScript & Promises', category: 'Programming', difficulty: 'intermediate', duration: 20, topics: ['Callbacks', 'Promises', 'Async/Await', 'Error Handling'], prerequisites: [1] },
    
    // Full Stack
    { title: 'Full Stack Web Development', category: 'Web', difficulty: 'intermediate', duration: 50, topics: ['Frontend Setup', 'Backend Integration', 'Deployment', 'Best Practices'], prerequisites: [1, 8] },
    { title: 'MERN Stack Complete Guide', category: 'Web', difficulty: 'intermediate', duration: 45, topics: ['MongoDB', 'Express', 'React', 'Node.js Integration'], prerequisites: [5, 8, 10] },
    
    // Cloud & DevOps
    { title: 'Docker & Containerization', category: 'DevOps', difficulty: 'intermediate', duration: 22, topics: ['Docker Basics', 'Images & Containers', 'Docker Compose', 'Best Practices'], prerequisites: [8] },
    { title: 'AWS Fundamentals', category: 'Cloud', difficulty: 'beginner', duration: 28, topics: ['EC2', 'S3', 'Lambda', 'RDS'], prerequisites: [] },
    { title: 'Kubernetes for Developers', category: 'DevOps', difficulty: 'advanced', duration: 40, topics: ['Pods', 'Services', 'Deployments', 'ConfigMaps'], prerequisites: [17] },
    
    // Testing & Quality
    { title: 'Jest Testing Framework', category: 'Testing', difficulty: 'intermediate', duration: 18, topics: ['Unit Tests', 'Mocking', 'Coverage', 'Snapshots'], prerequisites: [1] },
    { title: 'React Testing Library', category: 'Testing', difficulty: 'intermediate', duration: 20, topics: ['Component Testing', 'User Events', 'Async Testing', 'Best Practices'], prerequisites: [5, 20] },
    
    // Soft Skills
    { title: 'Git & Version Control', category: 'Tools', difficulty: 'beginner', duration: 12, topics: ['Repositories', 'Commits', 'Branching', 'Collaboration'], prerequisites: [] },
    { title: 'Web Security Essentials', category: 'Security', difficulty: 'intermediate', duration: 26, topics: ['XSS', 'CSRF', 'SQL Injection', 'HTTPS'], prerequisites: [1, 8] },
  ];

  demoCourses.forEach((course, idx) => {
    const id = idx + 1;
    DATA_STORE.courses[id] = {
      id,
      title: course.title,
      description: `Learn ${course.title}. This comprehensive course covers ${course.topics.slice(0, 2).join(', ')} and more. Perfect for developers looking to advance their skills in ${course.category}.`,
      category: course.category,
      difficulty: course.difficulty,
      duration_hours: course.duration,
      topics: course.topics,
      prerequisites: course.prerequisites,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  });

  DATA_STORE.idCounters.skills = demoSkills.length + 1;
  DATA_STORE.idCounters.courses = demoCourses.length + 1;
}

initializeDemoData();

// User operations
export interface User {
  id: number;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export function getOrCreateUser(email: string, name: string): User {
  const existing = Object.values(DATA_STORE.users).find((u: any) => u.email === email);
  if (existing) return existing;

  const id = DATA_STORE.idCounters.users++;
  const user: User = {
    id,
    email,
    name,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  DATA_STORE.users[id] = user;
  return user;
}

export function getUserById(userId: number): User | null {
  return DATA_STORE.users[userId] || null;
}

// Skill operations
export interface Skill {
  id: number;
  name: string;
  category: string;
  description: string | null;
  icon: string | null;
  created_at: string;
}

export function getSkills(): Skill[] {
  return Object.values(DATA_STORE.skills)
    .sort((a: any, b: any) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

export function getSkillById(skillId: number): Skill | null {
  return DATA_STORE.skills[skillId] || null;
}

export function getSkillsByIds(skillIds: number[]): Skill[] {
  return skillIds.map(id => DATA_STORE.skills[id]).filter(Boolean);
}

// User Skills operations
export interface UserSkill {
  id: number;
  user_id: number;
  skill_id: number;
  proficiency_level: number;
  years_of_experience: number;
  last_assessed: string | null;
  created_at: string;
  updated_at: string;
}

export function getUserSkills(userId: number): (UserSkill & { skill: Skill })[] {
  return Object.values(DATA_STORE.userSkills)
    .filter((us: any) => us.user_id === userId)
    .map((us: any) => ({
      ...us,
      skill: DATA_STORE.skills[us.skill_id],
    }))
    .sort((a: any, b: any) => b.proficiency_level - a.proficiency_level);
}

export function upsertUserSkill(
  userId: number,
  skillId: number,
  proficiencyLevel: number,
  yearsOfExperience: number = 0
): UserSkill {
  const existing = Object.values(DATA_STORE.userSkills).find(
    (us: any) => us.user_id === userId && us.skill_id === skillId
  );

  if (existing) {
    existing.proficiency_level = proficiencyLevel;
    existing.years_of_experience = yearsOfExperience;
    existing.last_assessed = new Date().toISOString();
    existing.updated_at = new Date().toISOString();
    return existing;
  }

  const id = DATA_STORE.idCounters.userSkills++;
  const userSkill: UserSkill = {
    id,
    user_id: userId,
    skill_id: skillId,
    proficiency_level: proficiencyLevel,
    years_of_experience: yearsOfExperience,
    last_assessed: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  DATA_STORE.userSkills[id] = userSkill;
  return userSkill;
}

// Course operations
export interface Course {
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

export function getCourses(): Course[] {
  return Object.values(DATA_STORE.courses)
    .sort((a: any, b: any) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
}

export function getCourseById(courseId: number): Course | null {
  return DATA_STORE.courses[courseId] || null;
}

export function getCoursesByIds(courseIds: number[]): Course[] {
  return courseIds.map(id => DATA_STORE.courses[id]).filter(Boolean);
}

// Learning Path operations
export interface LearningPath {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  courses: string;
  generated_at: string;
  created_at: string;
}

export function saveLearningPath(
  userId: number,
  title: string,
  description: string,
  courseIds: number[]
): LearningPath {
  const id = DATA_STORE.idCounters.learningPaths++;
  const path: LearningPath = {
    id,
    user_id: userId,
    title,
    description,
    courses: JSON.stringify(courseIds),
    generated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  };
  DATA_STORE.learningPaths[id] = path;
  return path;
}

export function getUserLearningPaths(userId: number): LearningPath[] {
  return Object.values(DATA_STORE.learningPaths)
    .filter((lp: any) => lp.user_id === userId)
    .sort((a: any, b: any) => new Date(b.generated_at).getTime() - new Date(a.generated_at).getTime());
}

// Skill Assessment operations
export interface SkillAssessment {
  id: number;
  user_id: number;
  questions: string;
  answers: string;
  analysis: string | null;
  skill_results: string | null;
  submitted_at: string;
  created_at: string;
}

export function saveSkillAssessment(
  userId: number,
  questions: string[],
  answers: string[],
  analysis: string,
  skillResults: Record<string, any>
): SkillAssessment {
  const id = DATA_STORE.idCounters.assessments++;
  const assessment: SkillAssessment = {
    id,
    user_id: userId,
    questions: JSON.stringify(questions),
    answers: JSON.stringify(answers),
    analysis,
    skill_results: JSON.stringify(skillResults),
    submitted_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  };
  DATA_STORE.assessments[id] = assessment;
  return assessment;
}

export function getUserSkillAssessments(userId: number): SkillAssessment[] {
  return Object.values(DATA_STORE.assessments)
    .filter((sa: any) => sa.user_id === userId)
    .sort((a: any, b: any) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime());
}

// User Progress operations
export interface UserProgress {
  id: number;
  user_id: number;
  course_id: number;
  status: string;
  progress_percentage: number;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export function getUserProgress(userId: number): UserProgress[] {
  return Object.values(DATA_STORE.userProgress)
    .filter((up: any) => up.user_id === userId)
    .sort((a: any, b: any) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
}

export function updateUserProgress(
  userId: number,
  courseId: number,
  status: string,
  progressPercentage: number
): UserProgress {
  const existing = Object.values(DATA_STORE.userProgress).find(
    (up: any) => up.user_id === userId && up.course_id === courseId
  );

  if (existing) {
    existing.status = status;
    existing.progress_percentage = progressPercentage;
    existing.updated_at = new Date().toISOString();
    return existing;
  }

  const id = DATA_STORE.idCounters.userProgress++;
  const progress: UserProgress = {
    id,
    user_id: userId,
    course_id: courseId,
    status,
    progress_percentage: progressPercentage,
    started_at: new Date().toISOString(),
    completed_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  DATA_STORE.userProgress[id] = progress;
  return progress;
}

export function closeDatabase() {
  // No-op for fallback implementation
}

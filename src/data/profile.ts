export interface Skill {
  name: string
  level: number // 0-100
}

export interface TimelineEntry {
  year: string
  title: string
  description: string
}

export const bio = {
  name: 'Learning Journal',
  title: 'Full-Stack Developer & Lifelong Learner',
  description: [
    'Welcome to my learning journal! This is where I document my journey through the world of software development, sharing insights, tutorials, and reflections along the way.',
    'I am passionate about building elegant, performant web applications and continuously expanding my knowledge across the full stack. This space captures my learning process — the breakthroughs, the struggles, and everything in between.',
  ],
}

export const skills: Skill[] = [
  { name: 'Vue.js / React', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Node.js', level: 75 },
  { name: 'CSS / Design', level: 70 },
  { name: 'Python', level: 65 },
  { name: 'Database / SQL', level: 60 },
]

export const timeline: TimelineEntry[] = [
  {
    year: '2026',
    title: 'Started This Learning Journal',
    description: 'Created a personal blog to document my learning journey and share knowledge with the community.',
  },
  {
    year: '2025',
    title: 'Full-Stack Development',
    description: 'Dived deep into modern frontend frameworks (Vue 3, React) and backend technologies (Node.js, Express).',
  },
  {
    year: '2024',
    title: 'Foundation Building',
    description: 'Mastered JavaScript fundamentals, CSS layouts, and began exploring TypeScript.',
  },
  {
    year: '2023',
    title: 'The Beginning',
    description: 'Wrote my first line of HTML and CSS. Fell in love with building things for the web.',
  },
]

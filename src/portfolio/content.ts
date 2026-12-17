export type StopId = 'about' | 'work' | 'skills' | 'journey' | 'contact'

export interface Stop {
  id: StopId
  label: string
  eyebrow: string
  title: string
  summary: string
  position: [number, number, number]
  color: string
}

export const stops: Stop[] = [
  {
    id: 'about',
    label: 'The cabin',
    eyebrow: 'A little about me',
    title: 'Curious by nature.',
    summary: 'I’m Riley — a creative developer who likes making digital things feel a little more human. Part designer, part engineer, always collecting interesting details.',
    position: [-9, 0, -5],
    color: '#f0a267',
  },
  {
    id: 'work',
    label: 'The gallery',
    eyebrow: 'Selected work · 2022—25',
    title: 'Made with intention.',
    summary: 'A few experiments and collaborations from the last couple of years. Each one started with a question and ended somewhere unexpected.',
    position: [0, 0, -8],
    color: '#8aa5ee',
  },
  {
    id: 'skills',
    label: 'The greenhouse',
    eyebrow: 'Tools of the trade',
    title: 'A flexible toolkit.',
    summary: 'From the first sketch to the last frame: I move comfortably between code, interaction design, prototyping, and the details that make it all feel finished.',
    position: [9, 0, -4],
    color: '#83b79b',
  },
  {
    id: 'journey',
    label: 'The lookout',
    eyebrow: 'A few chapters',
    title: 'Always in progress.',
    summary: 'A winding path through product teams, independent studios, and the occasional very late-night side project.',
    position: [8, 0, 6],
    color: '#d78a9b',
  },
  {
    id: 'contact',
    label: 'The boathouse',
    eyebrow: 'Have a good one in mind?',
    title: 'Let’s make a little noise.',
    summary: 'For thoughtful collaborations, curious questions, or a recommendation for a very good coffee spot — my inbox is open.',
    position: [-8, 0, 6],
    color: '#e5c76e',
  },
]

export const projects = [
  {
    number: '01',
    name: 'Goodweather',
    category: 'Digital product · 2025',
    description: 'A calmer way to plan the small adventures that make a week feel bigger.',
    tags: ['React', 'Three.js', 'Art direction'],
    accent: '#e9a47d',
    repository: 'https://github.com/rileyhart/goodweather',
    demo: 'https://goodweather.rileyhart.dev',
  },
  {
    number: '02',
    name: 'Soft Shapes',
    category: 'Interactive study · 2024',
    description: 'An ambient playground for curious hands, made from light, sound, and simple rules.',
    tags: ['WebGL', 'Creative coding', 'Sound'],
    accent: '#9cafe9',
    repository: 'https://github.com/rileyhart/soft-shapes',
    demo: 'https://soft-shapes.rileyhart.dev',
  },
  {
    number: '03',
    name: 'Common Ground',
    category: 'Identity & web · 2023',
    description: 'A warm digital home for a community growing food together in the city.',
    tags: ['Strategy', 'Design systems', 'Web'],
    accent: '#91b998',
    repository: 'https://github.com/rileyhart/common-ground',
    demo: 'https://common-ground.rileyhart.dev',
  },
]

export const skills = [
  { label: 'Creative development', value: 92 },
  { label: 'Interaction design', value: 88 },
  { label: '3D & motion', value: 76 },
  { label: 'Art direction', value: 84 },
]

export const timeline = [
  { year: '2024 — now', title: 'Independent creative developer', place: 'Making the internet feel more alive.' },
  { year: '2021 — 24', title: 'Digital designer · Northstar', place: 'Building thoughtful products with a very good team.' },
  { year: '2018 — 21', title: 'Design & technology', place: 'Learning how ideas become experiences.' },
]

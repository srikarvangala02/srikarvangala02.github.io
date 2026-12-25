// The words for Experience, Projects, and your links live here.
// Your bio is in components/Landing.tsx.

export type Item = {
  source: string // small gray line on top
  title: string
  summary: string
  points: string[]
  tools: string[]
  link?: { label: string; url: string }
}

export const links = {
  linkedin: 'https://linkedin.com/in/srikar-vangala',
  github: 'https://github.com/srikarvangala02',
  email: 'vangalasrikar22@gmail.com',
  krillboard: 'https://krillboard.github.io',
}

export const jobs: Item[] = [
  {
    source: 'Shake Shack › 2026 to now',
    title: 'AI Engineering Intern',
    summary: 'Working on AI for how we build software and for what customers see on the menu.',
    points: [
      'Designed the architecture for a real-time menu recommendation engine, now live and used by customers daily',
      'Leading a proof of concept for AI-driven software development, with 7 GitHub Copilot skills that draft each stage of work for a person to approve',
      'Built and shipped a backend feature that regenerates up to 100 AI-generated FAQ answers at once',
    ],
    tools: ['Python', 'AWS', 'Snowflake', 'GitHub Copilot'],
  },
  {
    source: 'Tennessee Valley Authority › 2026',
    title: 'Computer Science & Analytics Intern',
    summary: 'Worked with the team that forecasts electricity demand.',
    points: [
      'Built a Power BI dashboard comparing peak and off-peak energy use, so people outside the team could understand demand',
      'Cleaned 20 years of weather and electricity data, and used prediction models to compare different regions',
      'Worked with the team to forecast electricity demand up to 10 years ahead',
    ],
    tools: ['SQL', 'Power BI', 'Tableau', 'Excel', 'Machine learning'],
  },
  {
    source: 'Navis.fyi › 2025 to 2026',
    title: 'Data Science Intern',
    summary: 'Tested AI models for a customer support product.',
    points: [
      'Compared three GPT models on speed, cost, and quality, with 300+ human scores to guide the choice',
      "Prototyped a RAG pipeline that grounds AI answers in a company's own documents",
    ],
    tools: ['OpenAI', 'RAG', 'Supabase', 'Prompt engineering'],
  },
  {
    source: 'UGA Dutta Lab › 2025 to 2026',
    title: 'Machine Learning Research Assistant',
    summary: "Turned a microbiome lab's separate scripts into one tool.",
    points: [
      "Combined the lab's analysis scripts into a Python tool with a browser interface, so nobody has to code to use it",
      'Trained models to find the microbes that best predict where a sample came from',
    ],
    tools: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'NiceGUI'],
  },
]

export const learnflow: Item = {
  source: 'Personal project › 2026',
  title: 'learnflow-ai',
  summary: 'Turns lecture notes into narrated videos with quizzes.',
  points: [
    'Built the whole process from one PDF upload: AI writes the script, a voice reads it, and it renders a video',
    'Deployed it as a working web app with Docker and Google Cloud',
    'Tested whether an AI could answer quiz questions from the video alone, compared to the full document',
  ],
  tools: ['Python', 'React', 'Claude API', 'Docker', 'Google Cloud'],
  link: { label: 'See the code on GitHub', url: 'https://github.com/srikarvangala02/learnflow-ai' },
}

export interface ExperienceRole {
  role: string;
  period: string;
  type: string;
  bullets: string[];
  tech: string[];
}

export interface ExperienceGroup {
  company: string;
  companyNote?: string;
  overallPeriod: string;
  roles: ExperienceRole[];
}

export const experienceGroups: ExperienceGroup[] = [
  {
    company: 'PT Ganda Visi Jayatama',
    companyNote: '(Concise)',
    overallPeriod: 'Sep 2023 - Present',
    roles: [
      {
        role: 'Frontend Engineer',
        period: 'Mar 2024 - Present',
        type: 'Full Time',
        bullets: [
          'Build and maintain real-time transaction dashboard applications for Pertamina using React and TypeScript.',
          'Design reusable UI components and maintainable frontend architecture while leading frontend delivery across the team.',
          'Collaborate with backend engineers, UI/UX designers, and QA across code reviews, sprint planning, and production troubleshooting.',
        ],
        tech: ['React', 'Vite', 'TypeScript', 'JavaScript', 'Redux', 'Tailwind CSS', 'SCSS', 'REST API'],
      },
      {
        role: 'Backend Engineer',
        period: 'Sep 2023 - Feb 2024',
        type: 'Part Time',
        bullets: [
          'Built RESTful APIs for a shrimp farm management system using Node.js, Express.js, and Sequelize.',
          'Designed and maintained PostgreSQL database schemas, migrations, and seed data, and integrated backend services with frontend applications.',
        ],
        tech: ['Node.js', 'Express.js', 'TypeScript', 'Sequelize', 'PostgreSQL', 'Postman'],
      },
    ],
  },
  {
    company: 'Coding.ID',
    overallPeriod: 'Sep 2023 - Jan 2024',
    roles: [
      {
        role: 'Full-Stack Developer Trainee',
        period: 'Sep 2023 - Jan 2024',
        type: 'Bootcamp',
        bullets: [
          'Built a responsive web application in React and Vite from Figma designs, connected to .NET Core REST APIs and MySQL database schemas.',
        ],
        tech: ['React', 'Vite', 'Material UI', '.NET Core', 'C#', 'MySQL'],
      },
    ],
  },
  {
    company: 'Faculty of Engineering & Informatics, Universitas Multimedia Nusantara',
    overallPeriod: 'Feb 2023 - Jun 2023',
    roles: [
      {
        role: 'Lab Assistant',
        period: 'Feb 2023 - Jun 2023',
        type: 'Part Time',
        bullets: [
          'Assisted teaching Introduction to Internet Technology, guiding students in building websites with HTML, CSS, JavaScript, Bootstrap, React, and Axios API integration.',
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery', 'React', 'Axios'],
      },
    ],
  },
  {
    company: 'PT Central Artificial Intelligence',
    overallPeriod: 'Aug 2022 - Dec 2022',
    roles: [
      {
        role: 'Mobile Developer',
        period: 'Aug 2022 - Dec 2022',
        type: 'Internship',
        bullets: [
          'Built the React Native mobile interface for Central OCR from Figma specifications, covering financial and ID document scanning workflows.',
        ],
        tech: ['React Native', 'JavaScript', 'Git'],
      },
    ],
  },
];

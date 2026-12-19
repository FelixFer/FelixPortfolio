import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site';

export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Felix Ferdinand',
    jobTitle: "Software Engineer & AI Master's Student",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    email: 'mailto:felixfdnd@gmail.com',
    worksFor: {
      '@type': 'Organization',
      name: 'PT Ganda Visi Jayatama',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'National Dong Hwa University',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Universitas Multimedia Nusantara',
      },
    ],
    sameAs: [
      'https://www.linkedin.com/in/felix-frdnnd/',
      'https://github.com/FelixFer',
      'https://www.instagram.com/felferdinand/',
    ],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux',
      'Tailwind CSS',
      'SCSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MySQL',
      'Information Retrieval',
      'Retrieval-Augmented Generation',
      'Software Engineering',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

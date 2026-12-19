export interface OrganizationActivity {
  period: string;
  role: string;
  organization: string;
  type: 'Organization' | 'Committee';
  description: string;
  tech: string[];
}

export const organizations: OrganizationActivity[] = [
  {
    period: 'Nov 2021 - Apr 2022',
    role: 'Website Developer',
    organization: 'TVONAIR 7.0',
    type: 'Committee',
    description:
      "Designed, built, and maintained the event website for UMN TV's annual broadcasting festival.",
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    period: 'Mar 2021 - Mar 2022',
    role: 'IT & Web Department',
    organization: 'UMN TV Gen 7',
    type: 'Organization',
    description:
      'Designed, developed, and maintained the campus student television portal for UMN TV.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    period: 'May 2021 - Dec 2021',
    role: 'Website Developer',
    organization: 'UMN Festival 2021',
    type: 'Committee',
    description:
      "Integrated pages and maintained the website for Universitas Multimedia Nusantara's annual student festival.",
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
];

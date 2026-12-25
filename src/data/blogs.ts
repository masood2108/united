export interface SupportingImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categorySlug: 'culture' | 'safety' | 'operations' | 'csr';
  publishDate: string;
  dateISO: string;
  author: {
    name: string;
    role?: string;
    avatar: string;
  };
  thumbnail: string;
  coverImage: string;
  coverImageAlt: string;
  summary: string;
  lead: string;
  supportingImages: SupportingImage[];
  sections: Array<{
    heading?: string;
    paragraphs: string[];
    quote?: string;
    inlineImage?: SupportingImage;
    keyPoints?: {
      title: string;
      items: string[];
    };
    highlightBox?: string;
  }>;
  tags: string[];
}

export const blogs: BlogArticle[] = [
  {
    slug: 'vishwakarma-puja-celebration',
    title: 'Vishwakarma Puja at United Infracore Limited: Celebrating Togetherness xxxxx',
    subtitle: 'Recognising craftsmanship, dedication, and the collective spirit of the United Infracore family.',
    category: 'Company Culture',
    categorySlug: 'culture',
    publishDate: 'September 2026',
    dateISO: '2026-09-17',
    author: {
      name: 'United Infracore Limited',
      avatar: '/imglogo.webp'
    },
    thumbnail: '/blogs/vishwa1.webp',
    coverImage: '/blogs/vishwa1.webp',
    coverImageAlt: 'Vishwakarma Puja celebration at United Infracore Limited: Celebrating Togetherness',
    summary: 'At United Infracore Limited (UIL), Vishwakarma Puja is more than a traditional celebration. It is an occasion to recognise the dedication, craftsmanship, and teamwork of the people who contribute to our organisation\'s progress every day.',
    lead: 'At United Infracore Limited (UIL), Vishwakarma Puja is more than a traditional celebration. It is an occasion to recognise the dedication, craftsmanship, and teamwork of the people who contribute to our organisation’s progress every day.',
    supportingImages: [
      {
        src: '/blogs/vishwa2.webp',
        alt: 'Colleagues and teams celebrating Vishwakarma Puja at UIL',
        caption: 'Employees across departments coming together in a spirit of unity and appreciation.'
      },
      {
        src: '/blogs/vishwa3.webp',
        alt: 'Activities, games and camaraderie during the celebration',
        caption: 'Designations and daily responsibilities take a back seat as colleagues become teammates.'
      },
      {
        src: '/blogs/vishwa4.webp',
        alt: 'UIL family celebrating together as one team',
        caption: 'The collaborative spirit and mutual respect that shape our workplace culture.'
      }
    ],
    sections: [
      {
        paragraphs: [
          'Beyond honouring Lord Vishwakarma, the divine architect and craftsman, the celebration brings our entire workforce together in a spirit of unity and appreciation.'
        ],
        inlineImage: {
          src: '/blogs/vishwa2.webp',
          alt: 'Celebrating as one team during Vishwakarma Puja',
          caption: 'Coming together to honour craftsmanship, dedication, and shared progress.'
        }
      },
      {
        heading: 'Beyond Work, Celebrating as One Team',
        paragraphs: [
          'From shop-floor teams to office professionals, employees across departments come together for a day filled with games, engaging activities, laughter, and friendly competition.',
          'For a few hours, designations and daily responsibilities take a back seat. Colleagues become teammates, cheering for one another, sharing memorable moments, and strengthening connections beyond the workplace.'
        ],
        quote: '“For a few hours, designations and daily responsibilities take a back seat. Colleagues become teammates, cheering for one another, sharing memorable moments, and strengthening connections beyond the workplace.”'
      },
      {
        heading: 'The People Behind Our Progress',
        paragraphs: [
          'At UIL, we believe our greatest strength lies in our people. Celebrations like Vishwakarma Puja reflect the collaborative spirit and mutual respect that shape our workplace culture.',
          'More than just an annual tradition, the occasion reminds us of the importance of coming together, appreciating one another, and building relationships that extend beyond professional roles.'
        ],
        highlightBox: 'As the celebrations conclude, the memories and connections remain, reinforcing what makes UIL special — a team that works together, celebrates together, and grows together as one United Infracore family.'
      }
    ],
    tags: ['Company Culture', 'Team Togetherness', 'Workplace Celebrations', 'UIL Family', 'Employee Engagement']
  },
  {
    slug: 'strengthening-safety-continuous-learning',
    title: 'Strengthening Safety Through Continuous Learning at UIL',
    subtitle: 'Building a safer workplace through awareness, training, and shared responsibility.',
    category: 'Health & Safety (HSE)',
    categorySlug: 'safety',
    publishDate: 'October 2026',
    dateISO: '2026-10-10',
    author: {
      name: 'United Infracore Limited',
      avatar: '/imglogo.webp'
    },
    thumbnail: '/blogs/safety4.webp',
    coverImage: '/blogs/safety4.webp',
    coverImageAlt: 'Strengthening Safety Through Continuous Learning at UIL: Building a safer workplace',
    summary: 'At United Infracore Limited (UIL), safety is more than a workplace practice; it is a responsibility shared by every member of the team. With a strong focus on awareness, preparedness, and accident prevention, UIL continues to encourage a culture where safety remains central to everyday operations.',
    lead: 'At United Infracore Limited (UIL), safety is more than a workplace practice; it is a responsibility shared by every member of the team. With a strong focus on awareness, preparedness, and accident prevention, UIL continues to encourage a culture where safety remains central to everyday operations.',
    supportingImages: [
      {
        src: '/blogs/safety1.webp',
        alt: 'On-site safety training and Toolbox Talks at UIL operations',
        caption: 'Toolbox Talks and on-the-job training sessions conducted across operational plants.'
      },
      {
        src: '/blogs/safety2.webp',
        alt: 'Hazard identification and safety discussions with teams',
        caption: 'Addressing conveyor safety, positive isolation, and safe maintenance practices.'
      },
      {
        src: '/blogs/safety3.webp',
        alt: 'Active employee participation and PPE compliance at UIL',
        caption: 'Continuous training, shared learning, and personal accountability at every operational level.'
      }
    ],
    sections: [
      {
        paragraphs: [
          'Throughout September and early October 2026, a series of Toolbox Talks (TBTs), classroom sessions, on-the-job training programmes, and safety meetings were conducted across RMHS & Logistics, Sinter Plant, Pellet Plant, and CMM operations.'
        ],
        inlineImage: {
          src: '/blogs/safety1.webp',
          alt: 'Toolbox Talks and on-ground safety sessions',
          caption: 'On-site safety briefings ensuring awareness before every operational shift.'
        }
      },
      {
        heading: 'Comprehensive Operational Safety Scope',
        paragraphs: [
          'These sessions addressed critical aspects of workplace safety, including conveyor safety, hazard identification (KYT), defensive driving, vehicle safety, positive isolation, and safe maintenance practices.',
          'Special emphasis was also placed on preventing slips, trips, and falls, maintaining PPE compliance, ensuring alcohol-free workplaces, and eliminating road spillage.'
        ],
        keyPoints: {
          title: 'Key Operational Focus Areas Covered:',
          items: [
            'Conveyor Safety & Emergency Pull-Cord Awareness',
            'Kiken Yochi Training (KYT) — Hazard Identification & Risk Prediction',
            'Positive Isolation (LOTO) & Safe Maintenance Procedures',
            'Defensive Driving, Heavy Vehicle Safety & Road Spillage Elimination',
            '100% Mandatory PPE Compliance & Slip/Trip/Fall Mitigation',
            'Zero Tolerance for Alcohol & Impairment at Plant Sites'
          ]
        }
      },
      {
        heading: 'Learning From Experience & Proactive Mitigation',
        paragraphs: [
          'An important part of these discussions involved learning from past workplace incidents and fatalities, reinforcing the importance of identifying risks early and taking preventive action.',
          'Beyond technical training, these initiatives encouraged active employee participation, open discussions, and greater accountability at every operational level.'
        ],
        quote: '“At UIL, our commitment to safety is continuous. Through regular training, shared learning, and responsible work practices, we strive to create a safer working environment where every individual understands their role in preventing accidents.”'
      },
      {
        heading: 'Our Unwavering Benchmark',
        paragraphs: [
          'Through regular training, shared learning, and responsible work practices, we strive to create a safer working environment where every individual understands their role in preventing accidents.'
        ],
        highlightBox: 'Because ultimately, the most important measure of workplace safety is ensuring that every employee returns home safely, every day.'
      }
    ],
    tags: ['HSE Excellence', 'Toolbox Talks', 'Workplace Safety', 'Plant Operations', 'Zero Harm', 'Safety Training']
  }
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return blogs.find((b) => b.slug === slug);
}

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
  videos?: { src: string; title: string }[];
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
  "slug": "diwali",
  "title": "Celebrating the Festival of Lights: A Tradition of Togetherness",
  "subtitle": "Celebrating people, culture and shared experiences at UIL.",
  "category": "Company Culture",
  "categorySlug": "culture",
  "publishDate": "December 2026",
  "dateISO": "2026-12-28",
  "author": {
    "name": "United Infracore Limited",
    "avatar": "/imglogo.webp"
  },
  "thumbnail": "/blogs/diwali/images/photo-02.webp",
  "coverImage": "/blogs/diwali/images/photo-02.webp",
  "coverImageAlt": "Celebrating the Festival of Lights — photo 2",
  "summary": "Diwali, the festival of lights, is a celebration of positivity, prosperity, and new beginnings. At United Infracore Limited, it holds a special place in our organisational culture, bringing employees together to celebrate the spirit of unity, gratitude, and shared happiness.",
  "lead": "Diwali, the festival of lights, is a celebration of positivity, prosperity, and new beginnings. At United Infracore Limited, it holds a special place in our organisational culture, bringing employees together to celebrate the spirit of unity, gratitude, and shared happiness.",
  "supportingImages": [
    {
      "src": "/blogs/diwali/images/photo-01.webp",
      "alt": "Celebrating the Festival of Lights — photo 1"
    },
    {
      "src": "/blogs/diwali/images/photo-13.webp",
      "alt": "Celebrating the Festival of Lights — photo 13"
    },
    {
      "src": "/blogs/diwali/images/photo-24.webp",
      "alt": "Celebrating the Festival of Lights — photo 24"
    },
    {
      "src": "/blogs/diwali/images/photo-35.webp",
      "alt": "Celebrating the Festival of Lights — photo 35"
    },
    {
      "src": "/blogs/diwali/images/photo-46.webp",
      "alt": "Celebrating the Festival of Lights — photo 46"
    }
  ],
  "videos": [
    {
      "src": "/blogs/diwali/videos/video-06.mp4",
      "title": "Celebrating the Festival of Lights — video 6"
    },
    {
      "src": "/blogs/diwali/videos/video-14.mp4",
      "title": "Celebrating the Festival of Lights — video 14"
    }
  ],
  "sections": [
    {
      "heading": "Lighting Up Our Workplace",
      "paragraphs": [
        "The festive spirit comes alive as our workplace transforms with traditional diyas, vibrant rangolis, and beautiful decorations. The warm glow of lights and the enthusiasm of our employees create an atmosphere of joy, reflecting the richness of our cultural traditions.",
        "Adding to the celebrations, festive gifts, sweets, and crackers are distributed among employees as a gesture of appreciation and goodwill."
      ]
    },
    {
      "heading": "Celebrating Beyond the Workplace",
      "paragraphs": [
        "The occasion is made even more memorable with a festive gathering and dinner hosted by the management. It provides an opportunity for employees to connect beyond their professional responsibilities, strengthen relationships, and create lasting memories together.",
        "These moments of celebration foster a sense of belonging and reinforce the importance of human connections within our organisation."
      ]
    },
    {
      "heading": "Strengthening Our Culture of Togetherness",
      "paragraphs": [
        "At United Infracore Limited, we believe that the strength of an organisation lies in its people. Our Diwali celebrations reflect our commitment to nurturing an inclusive, supportive, and people-centric workplace where every individual feels valued and appreciated.",
        "Beyond the lights and festivities, Diwali serves as a reminder of the values that unite us — mutual respect, collective growth, and the spirit of togetherness.",
        "As we continue our journey towards excellence, we look forward to preserving these meaningful traditions and building a brighter future together."
      ]
    }
  ],
  "tags": [
    "Company Culture",
    "Employee Engagement",
    "UIL Family"
  ]
},
{
  "slug": "durga-puja",
  "title": "Celebrating Durga Puja: Embracing Tradition, Culture and Togetherness",
  "subtitle": "Celebrating people, culture and shared experiences at UIL.",
  "category": "Company Culture",
  "categorySlug": "culture",
  "publishDate": "December 2026",
  "dateISO": "2026-12-28",
  "author": {
    "name": "United Infracore Limited",
    "avatar": "/imglogo.webp"
  },
  "thumbnail": "/blogs/durga-puja/images/photo-02.webp",
  "coverImage": "/blogs/durga-puja/images/photo-02.webp",
  "coverImageAlt": "Celebrating Durga Puja — photo 2",
  "summary": "At United Infracore Limited, cultural celebrations are an integral part of our workplace culture. Durga Puja, a festival that symbolises strength, positivity, and the triumph of good over evil, is celebrated with great enthusiasm, bringing our employees together in a vibrant and joyful atmosphere.",
  "lead": "At United Infracore Limited, cultural celebrations are an integral part of our workplace culture. Durga Puja, a festival that symbolises strength, positivity, and the triumph of good over evil, is celebrated with great enthusiasm, bringing our employees together in a vibrant and joyful atmosphere.",
  "supportingImages": [
    {
      "src": "/blogs/durga-puja/images/photo-01.webp",
      "alt": "Celebrating Durga Puja — photo 1"
    },
    {
      "src": "/blogs/durga-puja/images/photo-03.webp",
      "alt": "Celebrating Durga Puja — photo 3"
    },
    {
      "src": "/blogs/durga-puja/images/photo-04.webp",
      "alt": "Celebrating Durga Puja — photo 4"
    },
    {
      "src": "/blogs/durga-puja/images/photo-06.webp",
      "alt": "Celebrating Durga Puja — photo 6"
    },
    {
      "src": "/blogs/durga-puja/images/photo-07.webp",
      "alt": "Celebrating Durga Puja — photo 7"
    }
  ],
  "videos": [
    {
      "src": "/blogs/durga-puja/videos/video-02.mp4",
      "title": "Celebrating Durga Puja — video 2"
    },
    {
      "src": "/blogs/durga-puja/videos/video-12.mp4",
      "title": "Celebrating Durga Puja — video 12"
    }
  ],
  "sections": [
    {
      "heading": "Bringing Festive Traditions to the Workplace",
      "paragraphs": [
        "To make the celebrations engaging and memorable, each day is dedicated to a unique theme, with employees participating by dressing in accordance with the chosen theme. The colourful attire and enthusiastic participation bring the festive spirit to life, creating a refreshing and lively workplace environment.",
        "These celebrations provide an opportunity for employees to express their creativity while embracing the richness of our cultural heritage."
      ]
    },
    {
      "heading": "Creating Meaningful Moments Beyond Work",
      "paragraphs": [
        "The evenings are filled with engaging games, interactive activities, and moments of shared laughter. Festive gift distribution and evening refreshments add to the experience, making the occasion even more memorable for everyone.",
        "Through these activities, employees have the opportunity to connect beyond their everyday professional responsibilities, strengthen interpersonal relationships, and build a greater sense of camaraderie."
      ]
    },
    {
      "heading": "Fostering a Vibrant Workplace Culture",
      "paragraphs": [
        "At United Infracore Limited, we recognise the importance of creating a workplace that encourages employee engagement, celebrates cultural traditions, and nurtures a sense of belonging.",
        "Our Durga Puja celebrations reflect our commitment to building an environment where professional growth goes hand in hand with meaningful connections and shared experiences.",
        "As we celebrate the spirit of Durga Puja, we continue to embrace the values of strength, unity, and collective progress that inspire us throughout our journey."
      ]
    }
  ],
  "tags": [
    "Company Culture",
    "Employee Engagement",
    "UIL Family"
  ]
},
{
  "slug": "fun-saturday",
  "title": "Fun Saturday: Building Connections Beyond the Workplace",
  "subtitle": "Celebrating people, culture and shared experiences at UIL.",
  "category": "Company Culture",
  "categorySlug": "culture",
  "publishDate": "December 2026",
  "dateISO": "2026-12-28",
  "author": {
    "name": "United Infracore Limited",
    "avatar": "/imglogo.webp"
  },
  "thumbnail": "/blogs/fun-saturday/images/photo-02.webp",
  "coverImage": "/blogs/fun-saturday/images/photo-02.webp",
  "coverImageAlt": "Fun Saturday — photo 2",
  "summary": "At United Infracore Limited, we believe that a positive and engaging work environment is essential to building stronger teams. Our Fun Saturday initiative is designed to bring employees together, encourage meaningful interactions, and create a workplace culture that values collaboration, connection, and well-being.",
  "lead": "At United Infracore Limited, we believe that a positive and engaging work environment is essential to building stronger teams. Our Fun Saturday initiative is designed to bring employees together, encourage meaningful interactions, and create a workplace culture that values collaboration, connection, and well-being.",
  "supportingImages": [
    {
      "src": "/blogs/fun-saturday/images/photo-01.webp",
      "alt": "Fun Saturday — photo 1"
    },
    {
      "src": "/blogs/fun-saturday/images/photo-03.webp",
      "alt": "Fun Saturday — photo 3"
    },
    {
      "src": "/blogs/fun-saturday/images/photo-04.webp",
      "alt": "Fun Saturday — photo 4"
    },
    {
      "src": "/blogs/fun-saturday/images/photo-05.webp",
      "alt": "Fun Saturday — photo 5"
    }
  ],
  "videos": [
    {
      "src": "/blogs/fun-saturday/videos/video-01.mp4",
      "title": "Fun Saturday — video 1"
    }
  ],
  "sections": [
    {
      "heading": "Taking a Break from the Everyday Routine",
      "paragraphs": [
        "Organised every alternate Saturday, this two-hour employee engagement initiative offers a refreshing break from regular work responsibilities. Employees from different departments come together to participate in exciting games, interactive activities, and friendly competitions, creating an atmosphere of enthusiasm and shared enjoyment.",
        "The sessions conclude with gift distribution to the winners and evening refreshments for all employees, adding to the spirit of celebration."
      ]
    },
    {
      "heading": "Bridging Departments and Building Relationships",
      "paragraphs": [
        "One of the key objectives of Fun Saturday is to help new employees connect with their colleagues and integrate seamlessly into the organisation. By encouraging cross-departmental interactions, the initiative helps break communication barriers, strengthen interpersonal relationships, and foster a greater sense of belonging.",
        "These informal interactions create opportunities for employees to discover shared interests, build mutual trust, and develop stronger professional relationships."
      ]
    },
    {
      "heading": "Creating a People-Centric Workplace",
      "paragraphs": [
        "At United Infracore Limited, employee engagement extends beyond professional development and everyday responsibilities. We recognise the importance of creating meaningful experiences that contribute to employee satisfaction, team cohesion, and a positive organisational culture.",
        "Through initiatives like Fun Saturday, we continue to nurture an environment where employees feel connected, appreciated, and motivated.",
        "Because building a stronger organisation begins with building stronger relationships."
      ]
    }
  ],
  "tags": [
    "Company Culture",
    "Employee Engagement",
    "UIL Family"
  ]
},

  {
    slug: 'vishwakarma-puja-celebration',
    title: 'Vishwakarma Puja at United Infracore Limited: Celebrating Togetherness',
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

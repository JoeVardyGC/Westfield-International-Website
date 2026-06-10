import { StatItem, ChoiceCard, AcademicLevel, NewsArticle, GalleryItem, Testimonial } from './types';

export const HERO_SLIDES = [
  {
    image: 'https://res.cloudinary.com/dslngzls6/image/upload/v1781091975/ChatGPT_Image_Jun_10_2026_11_44_58_AM_ot0yfb.png',
    title: 'Nurturing Academic Greatness',
    subtitle: 'Providing state-of-the-art classrooms and global standard curriculum, inspiring excellence from foundation to Junior High.'
  },
  {
    image: 'https://res.cloudinary.com/dslngzls6/image/upload/v1781091976/ChatGPT_Image_Jun_10_2026_11_41_26_AM_ofcggd.png',
    title: 'Empowering the Next Tech Pioneers',
    subtitle: 'Comprehensive computer science education and STEAM projects prepare Westfield students to lead tomorrow.'
  },
  {
    image: 'https://res.cloudinary.com/dslngzls6/image/upload/v1781091978/ChatGPT_Image_Jun_10_2026_11_32_47_AM_k0ixhn.png',
    title: 'Character, Discipline & Integrity',
    subtitle: 'We craft robust leaders with strong values, dynamic emotional intelligence, and patriotic civic responsibilities.'
  },
  {
    image: 'https://res.cloudinary.com/dslngzls6/image/upload/v1781091978/ChatGPT_Image_Jun_10_2026_11_39_55_AM_kqle0p.png',
    title: 'Rigorous Secondary Foundations',
    subtitle: 'Equipping our scholars with critical thinking and structured curriculum for international exam standards.'
  },
  {
    image: 'https://res.cloudinary.com/dslngzls6/image/upload/v1781091979/ChatGPT_Image_Jun_10_2026_11_35_46_AM_swsdh0.png',
    title: 'Rich Holism in Extracurriculars',
    subtitle: 'From dynamic sports tournaments to glorious choir performances and national excursions, learning has no boundaries here.'
  }
];

export const STATS: StatItem[] = [
  {
    id: 'years',
    value: 15,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Providing premium education in Ghana.'
  },
  {
    id: 'teachers',
    value: 36,
    suffix: '',
    label: 'Qualified Teachers',
    description: 'Accredited, modern instructors guiding hearts and minds.'
  },
  {
    id: 'learners',
    value: 580,
    suffix: '+',
    label: 'Active Learners',
    description: 'Nurtured in optimal classroom environments.'
  },
  {
    id: 'graduates',
    value: 98,
    suffix: '%',
    label: 'Successful Graduates',
    description: 'Securing entries into top secondary schools.'
  }
];

export const WHY_CHOOSE_US_DATA: ChoiceCard[] = [
  {
    id: 'academics',
    title: 'Academic Excellence',
    description: 'Rigorous British-Ghanaian combined syllabus tailored to enable critical thinking, comprehensive analysis, and global competence.',
    iconName: 'GraduationCap'
  },
  {
    id: 'teachers',
    title: 'Qualified Pedagogy',
    description: 'Certified educators committed to lifelong mentoring, compassionate childhood guidance, and creative interactive teaching methodologies.',
    iconName: 'Award'
  },
  {
    id: 'ict',
    title: 'ICT Integrated Learning',
    description: 'Ultra-modern ICT and computer science labs equipping students with coding, software utility, and algorithmic skill sets.',
    iconName: 'Cpu'
  },
  {
    id: 'character',
    title: 'Character & Leadership',
    description: 'Cultivating authentic moral fibers, reliable civic responsibility, robust confidence, and emotional intelligence in every student.',
    iconName: 'ShieldAlert' // Custom-mapped to a leadership star shield
  }
];

export const ACADEMIC_LEVELS_DATA: AcademicLevel[] = [
  {
    id: 'creche',
    name: 'Crèche & Toddlers',
    ageGroup: '6 Months - 2 Years',
    description: 'A warm, safe, and sensory-rich refuge for toddlers.',
    fullDetails: 'Our Crèche provides an sensory-rich interactive environment where infants and toddlers discover the world under the supervision of highly trained pediatric care nurses. Activities focus on fine motor skills, preliminary language acquisition, emotional safety, sensory play, and music.',
    image: 'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nursery',
    name: 'Nursery',
    ageGroup: '2 - 3 Years',
    description: 'Igniting foundational curiosity and social play.',
    fullDetails: 'In Nursery, children master foundational vocabulary, social interaction, and emotional regulation. We leverage creative plays, musical integration, and visual puzzle solving to nurture organic intellectual stamina and joyful team participation.',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kindergarten',
    name: 'Kindergarten',
    ageGroup: '4 - 5 Years',
    description: 'Introduction to early literacy, numeracy, and logic.',
    fullDetails: 'Our Kindergarten program transitions youngsters into structured cognitive milestones. Core focus areas include standard phonics, primary logic, spelling loops, and interactive mathematical foundations alongside fun science sensory play.',
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'primary',
    name: 'Primary School',
    ageGroup: 'Class 1 - Class 6',
    description: 'Comprehensive academic grounding and STEAM integrations.',
    fullDetails: 'Our Primary system provides deep immersion in Mathematics, Integrated Science, Computing, Creative Arts, French, and Social Studies. Students develop analytical thinking, presentational confidence, digital computer literacy, and dynamic teamwork skills.',
    image: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'jhs',
    name: 'Junior High School',
    ageGroup: 'JHS 1 - JHS 3',
    description: 'Rigorous grooming for BECE excellence and future leadership.',
    fullDetails: 'Our Junior High program offers elite training targeting the Basic Education Certificate Examination (BECE). We synthesize core scientific research, advanced algebra, high-grade computing, literature, leadership electives, and career coaching to ensure seamless passage to outstanding high schools.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800'
  }
];

export const NEWS_EVENTS_DATA: NewsArticle[] = [
  {
    id: 'news-grad',
    title: 'Westfield JHS Graduation & Academic Awards Night',
    date: 'June 4, 2026',
    category: 'Graduation',
    excerpt: 'Celebrating our JHS graduates as they advance into top-tier senior secondary institutions across Ghana.',
    content: 'The beautiful main quadrangle was filled with joy, music, and colorful kente stoles as Westfield International School celebrated its graduates. Speeches from our Principal highlighted our 98% distinction rate in the BECE, and specialized academic achievement awards were presented to outstanding students in ICT and Science. It remains an unforgettable testament to why we shape leaders.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'news-elec',
    title: 'Elections in Action: Nurturing Civic Responsibility',
    date: 'May 12, 2026',
    category: 'Leadership',
    excerpt: 'Westfield student body votes digitally to elect their new compound prefects and school ambassadors.',
    content: 'In line with our commitment to moral maturity and modern leadership development, students campaigned, delivered eloquent manifestos in our main auditorium, and cast their confidential votes utilizing our custom interactive digital voting system. This annual event guarantees that our graduates understand civic processes and responsibilities from an early age.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'news-career',
    title: 'Inspiring Dreams: High-Achieving Career Day 2026',
    date: 'April 20, 2026',
    category: 'Special Event',
    excerpt: 'From neurosurgeons to robotic engineers, Westfield scholars showcase their high-impact professional aspirations.',
    content: 'Our Career Day was a masterpiece of creativity. Professionals from diverse industries in Tema and Accra—including clinical doctors, aviation captains, robotic developers, and financial magistrates—were invited to brief and inspire our pupils about career pathways. Students dressed proudly in uniforms corresponding to their future careers.',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'news-indep',
    title: 'Proud Commemoration: 69th Independence Day Parade',
    date: 'March 6, 2026',
    category: 'Excursion & Holiday',
    excerpt: 'Westfield cadet corps sparkles with discipline and national pride during the regional march-past.',
    content: 'Westfields military-style student cadet corps delivered an impeccably synchronized march-past during the district celebrations. Adorned in the royal colors and gold highlights, our marching band led with majestic local and sovereign anthems, captivating local delegates and demonstrating the supreme discipline we distill in every child.',
    image: 'https://images.unsplash.com/photo-1562774053-4ab90860b943?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'news-excur',
    title: 'Eco-Adventure Excursion to Kakum National Park',
    date: 'February 15, 2026',
    category: 'Excursion',
    excerpt: 'An immersive scientific research expedition on the iconic canopy walkway of Kakum.',
    content: 'A delegation of 60 Primary and JHS pupils traveled to the Central Region on our school buses to explore the historical preservation and tropical biology of Kakum National Park. Braving the canopy suspension bridge, students completed flora and fauna surveys, marrying text-book ecology with real-life adventures.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'news-sports',
    title: 'Annual Inter-House Sports & Cultural Festival',
    date: 'November 18, 2025',
    category: 'Sports & Arts',
    excerpt: 'Students set track records and showcase gorgeous Ghanaian cultural performances.',
    content: 'The fields of Klagon vibrated during our Sports and Cultural Gala. Combining competitive relays, tactical football matches, and interactive gymnastics with a gorgeous showcase of tribal Ghanaian dancing, our inter-house event brings physical stamina and aesthetic cultural respect together as one.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-class-1',
    title: 'Interactive Phonics Class',
    category: 'classroom',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-grad-1',
    title: 'Caps in the Air: Future Leaders',
    category: 'graduation',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-excur-1',
    title: 'Kakum Canopy Suspension Walk',
    category: 'excursions',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-indep-1',
    title: 'Student Cadet Corps',
    category: 'independence',
    image: 'https://images.unsplash.com/photo-1562774053-4ab90860b943?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-sports-1',
    title: 'Track and Field Relay Finals',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-art-1',
    title: 'Creative Watercolor Exhibition',
    category: 'art',
    image: 'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-choir-1',
    title: 'Golden Voices Student Choir',
    category: 'choir',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-class-2',
    title: 'Advanced Computer Lab Coding',
    category: 'classroom',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g-sports-2',
    title: 'Cooperative Soccer Cup Winners',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-parent-1',
    name: 'Mrs. Abigail Mensah',
    role: 'Mother of JHS Graduate & Class 4 Pupil',
    relationship: 'Parent',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'Westfield has been a stellar blessing to my family. The combination of deep academic rigor, continuous moral reminders, and their highly practical computer science lab structure completely transformed my children. My son cleared his BECE with aggregate 6 and is now thriving in a top senior high school!'
  },
  {
    id: 't-alumni-1',
    name: 'Emmanuel Kwabla',
    role: 'Software Engineer & Westfield Class of 2018',
    relationship: 'Alumni',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'I found my passion for programming at Westfields ICT laboratory back in 2015. The teachers here and the core leadership opportunities I had as a Prefect helped shape my analytical mindset, which made my computer science journey at university extremely straightforward.'
  },
  {
    id: 't-student-1',
    name: 'Princess Boateng',
    role: 'Current JHS 3 Boy/Girl Representative',
    relationship: 'Student',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'I love Westfield because we do not just read books; we explore, ask bold questions, present research, and run modern digital elections. Going on educational field trips like Kakum National Park and playing in the sports tournaments makes learning highly exciting and memorable.'
  },
  {
    id: 't-parent-2',
    name: 'Dr. Frank Osei-Tutu',
    role: 'Senior Medical Practitioner & Parent of 3 pupils',
    relationship: 'Parent',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    review: 'The safety standards, compassionate teachers, and overall infrastructure at Westfield Klagon are unmatched. The school prioritizes holistic growth, encouraging emotional intelligence alongside outstanding curriculum metrics. I recommend this school to any parent seeking quality education.'
  }
];

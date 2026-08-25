export interface Notice {
  id: string;
  title: string;
  date: string;
  category: "Academic" | "Event" | "Holiday" | "Examination" | "Admission";
  description: string;
  isUrgent?: boolean;
  fileSize?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: string;
  description: string;
  image: string;
  status: "Upcoming" | "Completed";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  department: string;
  image: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Sports" | "Academic & Labs" | "Cultural & Annual Day" | "Celebrations";
  image: string;
  description: string;
  date: string;
}

export interface FeeItem {
  grade: string;
  admissionFee: string;
  tuitionFeeMonthly: number;
  annualCharges: number;
  developmentFee: number;
}

export interface House {
  name: string;
  color: string;
  motto: string;
  points: number;
  captain: string;
  viceCaptain: string;
  mascot: string;
  bgGradient: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "parent" | "teacher" | "admin" | "student";
  avatar: string;
  grade?: string;
  rollNo?: string;
  designation?: string;
  assignedClass?: string;
  phone?: string;
  studentLinked?: {
    name: string;
    grade: string;
    rollNo: string;
    admissionNo: string;
    attendance: string;
    house: string;
  };
}

export const DEMO_USERS: Record<string, AuthUser> = {
  parent: {
    id: "usr-par-01",
    name: "Sardar Baldev Singh",
    email: "parent@navjotpublicschool.edu.in",
    role: "parent",
    phone: "+91 98765 11223",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    studentLinked: {
      name: "Gurmanpreet Singh",
      grade: "Grade 7 - Section A",
      rollNo: "14",
      admissionNo: "NPS-2021-0412",
      attendance: "96.2%",
      house: "Tagore House (Golden Eagle)",
    },
  },
  teacher: {
    id: "usr-tea-01",
    name: "Mrs. Jaspreet Kaur",
    email: "teacher@navjotpublicschool.edu.in",
    role: "teacher",
    phone: "+91 98765 22334",
    designation: "Middle Wing Science & Class 7-A Teacher",
    assignedClass: "Class 7-A (38 Students)",
    avatar: "https://images.unsplash.com/photo-1580894732470-388ca6a2b8e5?auto=format&fit=crop&q=80&w=200",
  },
  admin: {
    id: "usr-adm-01",
    name: "Mrs. Navjot Kaur (Principal)",
    email: "admin@navjotpublicschool.edu.in",
    role: "admin",
    phone: "+91 98765 43210",
    designation: "Principal & Head Administrator",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  },
  student: {
    id: "usr-stu-01",
    name: "Gurmanpreet Singh",
    email: "student@navjotpublicschool.edu.in",
    role: "student",
    grade: "Grade 7 - Section A",
    rollNo: "14",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
    studentLinked: {
      name: "Gurmanpreet Singh",
      grade: "Grade 7 - Section A",
      rollNo: "14",
      admissionNo: "NPS-2021-0412",
      attendance: "96.2%",
      house: "Tagore House",
    },
  },
};

export const SCHOOL_INFO = {
  name: "Navjot Public School",
  shortName: "NPS Meharban",
  motto: "Empowering Young Minds from Foundation to Grade 8",
  tagline: "Premier Nursery to 8th Class Co-Educational Institution in Punjab",
  affiliation: "Recognized by Department of School Education, Punjab (Nursery to 8th Level)",
  establishedYear: 1998,
  gradeRange: "Nursery to 8th Class",
  address: {
    street: "Rahon Rd. Gali no 5, Verdhaman Ghelewal",
    area: "Meharban",
    city: "Ludhiana",
    state: "Punjab",
    pincode: "141007",
    full: "Rahon Rd. Gali no 5, Verdhaman Ghelewal, Meharban, Punjab 141007",
    landmarks: "Near Verdhaman Spintex & Rahon Road Junction, Meharban, Ludhiana",
  },
  contact: {
    phonePrimary: "+91 98765 43210",
    phoneSecondary: "+91 98765 43211",
    whatsapp: "+919876543210",
    emailGeneral: "info@navjotpublicschool.edu.in",
    emailAdmissions: "admissions@navjotpublicschool.edu.in",
    emailPrincipal: "principal@navjotpublicschool.edu.in",
  },
  timings: {
    summer: "7:45 AM - 1:45 PM (Mon - Sat)",
    winter: "8:30 AM - 2:30 PM (Mon - Sat)",
    office: "8:00 AM - 3:30 PM (Mon - Sat)",
    visitingHours: "10:00 AM - 12:30 PM (With Prior Appointment)",
  },
  social: {
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },
  stats: [
    { label: "Years of Educational Legacy", value: "26+", icon: "Award" },
    { label: "Enrolled Students (Nur - 8th)", value: "1,250+", icon: "Users" },
    { label: "Dedicated & Caring Teachers", value: "48+", icon: "GraduationCap" },
    { label: "Middle School Success Rate", value: "100%", icon: "TrendingUp" },
    { label: "Smart Touch Classrooms", value: "24+", icon: "Monitor" },
    { label: "Student-Teacher Ratio", value: "20:1", icon: "HeartHandshake" },
  ],
};

export const PRINCIPAL_MESSAGE = {
  name: "Mrs. Navjot Kaur",
  qualifications: "M.Sc. (Physics), M.Ed., Gold Medalist",
  designation: "Principal, Navjot Public School",
  experience: "24+ Years in Foundational & Middle School Education",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
  message: `Welcome to Navjot Public School, Meharban! Since 1998, we have dedicated ourselves to giving children in Rahon Road and Meharban the strongest possible academic foundation from Nursery to Grade 8.

The formative years from early childhood through 8th standard are the most critical for shaping cognitive agility, linguistic fluency, moral values, and social empathy. At our verdant campus in Verdhaman Ghelewal, every child is nurtured with love, individual care, smart interactive learning, and vibrant sports.

We prepare each child to transition confidently into higher secondary schooling with rock-solid fundamentals in Mathematics, Science, English, Punjabi, Hindi, and Computer Coding. I warmly invite you to visit our campus!`,
  quote: "“The foundation of every state is the education of its youth. At Navjot Public School, we nurture foundational character, sharp inquiry, and joyful discipline.”",
};

export const CHAIRMAN_MESSAGE = {
  name: "Sardar Harpreet Singh",
  designation: "Chairman & Managing Director",
  image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
  message: `When we established Navjot Public School on Rahon Road in 1998, our heartfelt aim was to provide a joyful, caring, and high-quality elementary and middle school for local families in Meharban.

By focusing purely from Nursery to 8th class, our entire attention and resources are dedicated to child-centric development, phonics, mathematics foundation, sports, and Punjabi cultural values before students enter high school.`,
};

export const CORE_VALUES = [
  {
    title: "Foundational Excellence (Nur - 8th)",
    description: "Strong conceptual building blocks in numeracy, phonics, science inquiry, and tri-lingual mastery (English, Punjabi, Hindi).",
    icon: "BookOpen",
  },
  {
    title: "Moral Integrity & Culture",
    description: "Deep respect for our rich Punjabi heritage, universal brotherhood, discipline, and ethical conduct.",
    icon: "ShieldCheck",
  },
  {
    title: "Early Tech & Computer Lab",
    description: "Smart classrooms and basic coding (Scratch, Python logic, typing) from early grades.",
    icon: "Cpu",
  },
  {
    title: "Sports & Physical Wellness",
    description: "Multi-sport arenas, yoga, martial arts, athletics, cricket nets, and annual sports days.",
    icon: "Trophy",
  },
  {
    title: "Safety & Care First",
    description: "100% CCTV-covered premises, GPS-monitored fleet, trained female attendants, and on-campus first-aid.",
    icon: "HeartHandshake",
  },
  {
    title: "Inclusivity & Support",
    description: "Personalized remedial help for every child, sibling concessions, and girl-child educational waivers.",
    icon: "Sparkles",
  },
];

export const ACADEMIC_WINGS = [
  {
    id: "kindergarten",
    name: "Pre-Primary Wing (Kindergarten)",
    grades: "Pre-Nursery, Nursery, LKG, UKG",
    ageGroup: "2.5 - 5 Years",
    tagline: "Joyful Discovery & Experiential Foundation",
    description: "Montessori-inspired play-way methodology with sensory activities, phonetics, storytelling, numbers magic, and fine motor skill development.",
    highlights: [
      "Colourful, child-safe theme activity rooms & ball pool",
      "Phonics-based linguistic immersion in English & Punjabi",
      "Music, rhyme, puppet theatre, and cognitive puzzles",
      "High-care teacher-student ratio (1:15) with dedicated helpers",
    ],
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "primary",
    name: "Primary Wing",
    grades: "Grade I to Grade V",
    ageGroup: "6 - 10 Years",
    tagline: "Building Core Concepts & Natural Curiosity",
    description: "Strong foundational learning in Mathematics, General Science, Social Studies, and Tri-Lingual fluency (English, Punjabi, Hindi) complemented by arts and computer basics.",
    highlights: [
      "Smart Interactive Board lessons for every core concept",
      "Maths lab activities & mental arithmetic training",
      "Tri-lingual proficiency with spoken English emphasis",
      "Weekly library hour, karate, and performing arts",
    ],
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "middle",
    name: "Middle Wing",
    grades: "Grade VI to Grade VIII",
    ageGroup: "11 - 13 Years",
    tagline: "Analytical Thinking & Hands-on Exploration",
    description: "Transition to specialized scientific disciplines, logical reasoning, introductory computer coding, environmental stewardship, and inter-house debates.",
    highlights: [
      "Hands-on Science lab experiments & model making",
      "Coding basics (Python, Scratch) & digital ethics",
      "Inter-house competitions in oratory, quiz, and athletics",
      "Regular diagnostic tests & remedial teacher clinics",
    ],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
  },
];

export const HOUSES: House[] = [
  {
    name: "Tagore House",
    color: "Amber / Gold",
    motto: "Wisdom, Art & Illumination",
    points: 1280,
    captain: "Simranjit Kaur (Grade 8)",
    viceCaptain: "Arshdeep Singh (Grade 7)",
    mascot: "Golden Eagle",
    bgGradient: "from-amber-500 to-yellow-600",
  },
  {
    name: "Raman House",
    color: "Royal Blue",
    motto: "Logic, Discovery & Truth",
    points: 1245,
    captain: "Manjot Singh (Grade 8)",
    viceCaptain: "Jasleen Kaur (Grade 7)",
    mascot: "Soaring Falcon",
    bgGradient: "from-blue-600 to-indigo-700",
  },
  {
    name: "Teresa House",
    color: "Emerald Green",
    motto: "Compassion, Service & Peace",
    points: 1310,
    captain: "Harmanpreet Kaur (Grade 8)",
    viceCaptain: "Gurpreet Singh (Grade 7)",
    mascot: "Mighty Oak",
    bgGradient: "from-emerald-600 to-teal-700",
  },
  {
    name: "Kalam House",
    color: "Crimson Red",
    motto: "Courage, Innovation & Vision",
    points: 1270,
    captain: "Amrinder Singh (Grade 8)",
    viceCaptain: "Navneet Kaur (Grade 7)",
    mascot: "Rising Phoenix",
    bgGradient: "from-rose-600 to-red-700",
  },
];

export const NOTICES: Notice[] = [
  {
    id: "not-01",
    title: "Admissions Open for Session 2026-2027 (Nursery to 8th Class)",
    date: "August 20, 2026",
    category: "Admission",
    description: "Online and offline registration for Nursery to 8th Class has commenced. Limited seats available in Kindergarten and Primary sections. Collect prospectus from Rahon Road campus or apply online.",
    isUrgent: true,
    fileSize: "1.2 MB",
  },
  {
    id: "not-02",
    title: "Mid-Term Assessment Datesheet & Syllabus (Grades 1 to 8)",
    date: "August 18, 2026",
    category: "Examination",
    description: "The schedule for Mid-Term Summative Assessments starting from September 15, 2026 has been published on the student portal. Download the subject-wise syllabus breakdown.",
    isUrgent: true,
    fileSize: "650 KB",
  },
  {
    id: "not-03",
    title: "Annual Inter-House Punjabi Poetry & Giddha-Bhangra Meet",
    date: "August 15, 2026",
    category: "Event",
    description: "Auditions for the upcoming Punjab Cultural Heritage fest will take place on Saturday in the School Auditorium for Grades 3 to 8.",
    isUrgent: false,
    fileSize: "520 KB",
  },
  {
    id: "not-04",
    title: "School Transport Route & Safety Protocol Advisory along Rahon Road",
    date: "August 10, 2026",
    category: "Academic",
    description: "Updated bus route schedules, driver contact details, and live GPS tracking app credentials have been dispatched to parents of bus travelers.",
    isUrgent: false,
    fileSize: "410 KB",
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "ev-01",
    title: "Annual Junior Sports Meet & Athletic Day 2026",
    date: "October 14-15, 2026",
    time: "8:30 AM - 2:00 PM",
    venue: "Main Athletic Arena, NPS Campus",
    category: "Sports",
    description: "Track and field races, lemon spoon race, sack race, relay sprints, tug-of-war, and march past for Nursery to 8th students.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
    status: "Upcoming",
  },
  {
    id: "ev-02",
    title: "Grand Annual Cultural Function 'Nanhe Sitaare'",
    date: "November 21, 2026",
    time: "4:00 PM - 8:00 PM",
    venue: "Grand Open-Air Auditorium, Meharban Campus",
    category: "Cultural",
    description: "Spectacular evening of kindergarten rhymes, theatrical skits, Punjabi folk dance, prize distribution for academic toppers.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
    status: "Upcoming",
  },
  {
    id: "ev-03",
    title: "Junior Science & Art Exhibition 'Bal Vigyan'",
    date: "September 28, 2026",
    time: "9:00 AM - 1:00 PM",
    venue: "School Multipurpose Hall",
    category: "Science & Tech",
    description: "Live working models, clay art, charts on clean energy, water conservation, and basic computer robotics by Grades 1 to 8.",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=800",
    status: "Upcoming",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Primary Digital Classroom in Session",
    category: "Academic & Labs",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1000",
    description: "Students engaged in interactive digital learning with teacher guidance on touchboards.",
    date: "August 2026",
  },
  {
    id: "gal-02",
    title: "Junior Science Experiment Workshop",
    category: "Academic & Labs",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1000",
    description: "Middle school students exploring magnetics and basic chemistry models under teacher supervision.",
    date: "July 2026",
  },
  {
    id: "gal-03",
    title: "Annual Sports Day Track Races",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1000",
    description: "Middle wing athletes competing in 100m inter-house sprint finals.",
    date: "February 2026",
  },
  {
    id: "gal-04",
    title: "Kindergarten Rhymes & Puppet Show",
    category: "Cultural & Annual Day",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=1000",
    description: "Tiny tots performing on stage in colourful costumes.",
    date: "December 2025",
  },
  {
    id: "gal-05",
    title: "Lush Green Eco-Friendly Campus at Meharban",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000",
    description: "Sprawling school building with landscaped gardens and playgrounds.",
    date: "January 2026",
  },
  {
    id: "gal-06",
    title: "Junior Computer & Coding Lab",
    category: "Academic & Labs",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
    description: "Computer lab equipped with modern systems for early typing and Scratch logic.",
    date: "May 2026",
  },
];

export const FEE_STRUCTURE: FeeItem[] = [
  {
    grade: "Pre-Nursery / Nursery",
    admissionFee: "₹ 3,500 (One-Time)",
    tuitionFeeMonthly: 1800,
    annualCharges: 3500,
    developmentFee: 1500,
  },
  {
    grade: "Kindergarten (LKG & UKG)",
    admissionFee: "₹ 4,000 (One-Time)",
    tuitionFeeMonthly: 2000,
    annualCharges: 4000,
    developmentFee: 1800,
  },
  {
    grade: "Grade 1 to Grade 3 (Primary)",
    admissionFee: "₹ 4,500 (One-Time)",
    tuitionFeeMonthly: 2300,
    annualCharges: 4500,
    developmentFee: 2000,
  },
  {
    grade: "Grade 4 to Grade 5 (Primary)",
    admissionFee: "₹ 4,800 (One-Time)",
    tuitionFeeMonthly: 2500,
    annualCharges: 4800,
    developmentFee: 2200,
  },
  {
    grade: "Grade 6 to Grade 8 (Middle)",
    admissionFee: "₹ 5,200 (One-Time)",
    tuitionFeeMonthly: 2800,
    annualCharges: 5200,
    developmentFee: 2500,
  },
];

export const TRANSPORT_SLABS = [
  { route: "Meharban Local & Verdhaman Ghelewal (Within 3 KM)", feeMonthly: 800 },
  { route: "Rahon Road (Gali 1-15 & Surrounding Sectors 3-6 KM)", feeMonthly: 1100 },
  { route: "Basti Jodhewal / Kakowal Road Corridor (6-9 KM)", feeMonthly: 1400 },
  { route: "Rahon Town / Outer Ludhiana Periphery (10+ KM)", feeMonthly: 1700 },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-01",
    name: "Gurinderjit Singh Sandhu",
    role: "Parent of Manmeet Singh (Grade 7)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    quote: "Navjot Public School has built a phenomenal foundation for my son. The teachers on Rahon Road give individual attention to every student. He loves mathematics, science, and cricket!",
    rating: 5,
  },
  {
    id: "test-02",
    name: "Dr. Parvinder Kaur",
    role: "Parent of Anhad Kaur (Grade 5)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    quote: "The emphasis on fluent English communication, math fundamentals, and our Punjabi moral values is remarkable. The campus security and bus transport give us total peace of mind.",
    rating: 5,
  },
  {
    id: "test-03",
    name: "Harjot Singh Dhillon",
    role: "Parent of Sehajpreet (Nursery)",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    quote: "The Kindergarten wing is wonderful! Every morning my daughter is excited to go to school. The activity-based phonics and caring helpers made schooling joyful.",
    rating: 5,
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: "fac-01",
    name: "Mrs. Navjot Kaur",
    designation: "Principal & Head of Institution",
    qualification: "M.Sc. (Physics), M.Ed.",
    experience: "24 Years",
    department: "Administration & Foundational Science",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Passionate educationist leading elementary pedagogical innovation and holistic school management.",
  },
  {
    id: "fac-02",
    name: "Mrs. Gurpreet Kaur",
    designation: "Headmistress - Pre-Primary Wing",
    qualification: "M.A., NTT, Child Psychology Dip.",
    experience: "14 Years",
    department: "Early Childhood (Nursery - UKG)",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400",
    bio: "Expert in early childhood phonetics, joyful play-way methodology, and socio-emotional development.",
  },
  {
    id: "fac-03",
    name: "Mrs. Jaspreet Kaur Dhaliwal",
    designation: "Middle Wing Head & Science Teacher",
    qualification: "M.Sc., B.Ed.",
    experience: "12 Years",
    department: "Middle School Science & Math",
    image: "https://images.unsplash.com/photo-1580894732470-388ca6a2b8e5?auto=format&fit=crop&q=80&w=400",
    bio: "Guides hands-on science experiments, Olympiad preparation, and student mentoring.",
  },
  {
    id: "fac-04",
    name: "Mr. Kuldeep Singh",
    designation: "Computer & Robotics Teacher",
    qualification: "MCA, B.Ed.",
    experience: "10 Years",
    department: "Computer & ICT",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    bio: "Specializes in computer fundamentals, typing skills, Scratch logic, and digital literacy.",
  },
  {
    id: "fac-05",
    name: "Mrs. Simran Chawla",
    designation: "Primary English & Performing Arts",
    qualification: "M.A. (English), B.Ed.",
    experience: "11 Years",
    department: "Languages & Arts",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400",
    bio: "Oratory coach, phonics trainer, and coordinator for annual cultural celebrations.",
  },
  {
    id: "fac-06",
    name: "Sardar Balwinder Singh",
    designation: "Director of Physical Education & Sports",
    qualification: "B.P.Ed., Certified Coach",
    experience: "15 Years",
    department: "Sports & Athletics",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    bio: "Trained multiple elementary champions in cricket, athletics, and martial arts.",
  },
];

export const FAQS = [
  {
    q: "What classes are offered at Navjot Public School?",
    a: "Navjot Public School exclusively offers classes from Nursery to 8th Class (Pre-Nursery, Nursery, LKG, UKG, Grade 1 through Grade 8), focusing on building an unshakeable academic, moral, and physical foundation.",
  },
  {
    q: "What is the admission procedure for session 2026-2027?",
    a: "Parents can fill out the online admission enquiry form on this website or visit our school counter at Rahon Road, Meharban. An informal interaction (for Kindergarten) or baseline assessment (for Grades 1-8) is conducted, followed by document verification.",
  },
  {
    q: "What is the exact location and landmark of the school campus?",
    a: "Navjot Public School is located at Rahon Rd. Gali no 5, Verdhaman Ghelewal, Meharban, Punjab 141007. It is easily accessible via the main Rahon Road arterial highway with bus pickups at every major stop.",
  },
  {
    q: "Does the school provide dedicated transport facilities?",
    a: "Yes. Navjot Public School operates a large fleet of well-maintained, GPS-enabled buses equipped with speed governors, CCTV cameras, first aid boxes, and trained female attendants covering Meharban, Rahon Road, Basti Jodhewal, and Kakowal.",
  },
  {
    q: "Are there scholarship concessions available for students?",
    a: "Yes! Navjot Public School provides merit scholarships (up to 100% tuition waiver for top academic achievers), sibling concessions (25% off monthly tuition for the younger child), single-parent concessions, and girl child educational waivers.",
  },
  {
    q: "What are the school operating hours?",
    a: "In Summer: 7:45 AM to 1:45 PM. In Winter: 8:30 AM to 2:30 PM. The Administrative & Admission Office is open Monday to Saturday from 8:00 AM to 3:30 PM.",
  },
];

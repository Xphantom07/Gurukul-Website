// Dummy data file for future backend integration
// This file contains sample data for all sections

const dummyData = {
  departments: [
    {
      id: 1,
      name: 'Science',
      code: 'SSCCM',
      description: 'Physics, Chemistry, Mathematics, Biology',
      students: 450,
      faculties: 35,
    },
    {
      id: 2,
      name: 'Commerce',
      code: 'SSCCS',
      description: 'Accountancy, Economics, Business Studies',
      students: 320,
      faculties: 28,
    },
    {
      id: 3,
      name: 'Humanities',
      code: 'SSCCS',
      description: 'History, Geography, Political Science, English',
      students: 280,
      faculties: 25,
    },
  ],

  courses: [
    { id: 1, name: 'Pre-School', level: 'pre-school', duration: '2 years' },
    { id: 2, name: 'Primary', level: 'primary', duration: '5 years' },
    { id: 3, name: 'Secondary', level: 'secondary', duration: '3 years' },
    { id: 4, name: 'High School', level: 'high-school', duration: '2 years' },
    { id: 5, name: 'College', level: 'college', duration: '3 years' },
  ],

  facilities: [
    {
      id: 1,
      name: 'Modern Laboratories',
      description: 'State-of-the-art labs with latest equipment',
      icon: '🔬',
    },
    {
      id: 2,
      name: 'Digital Classrooms',
      description: 'Interactive learning with smart boards',
      icon: '📱',
    },
    {
      id: 3,
      name: 'Sports Facilities',
      description: 'Olympic-sized ground with multiple sports',
      icon: '⚽',
    },
    {
      id: 4,
      name: 'Library & E-Resources',
      description: '50,000+ books and digital resources',
      icon: '📚',
    },
    {
      id: 5,
      name: 'Student Hostel',
      description: 'Comfortable, safe accommodation facilities',
      icon: '🏠',
    },
    {
      id: 6,
      name: 'Cafeteria',
      description: 'Hygienic food with nutritious menu',
      icon: '🍽️',
    },
  ],

  stats: {
    subjects: 45,
    students: 1250,
    labs: 18,
    faculties: 150,
  },

  placement: {
    placementRate: 95,
    averageSalary: '₹12 LPA',
    companiesHired: 250,
    topCompanies: [
      'Google',
      'Microsoft',
      'Amazon',
      'TCS',
      'Infosys',
      'Accenture',
      'Wipro',
      'HCL',
      'Goldman Sachs',
      'McKinsey',
      'Deloitte',
      'EY',
      'KPMG',
      'Cognizant',
      'Tech Mahindra',
    ],
  },

  reviews: [
    {
      id: 1,
      name: 'Aarav Patel',
      category: 'student',
      message:
        'Gurukul has transformed my academic journey. The faculty is incredibly supportive and the facilities are world-class.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Priya Sharma',
      category: 'alumni',
      message:
        'My time at Gurukul prepared me perfectly for my career. The knowledge I gained is invaluable.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Rahul Desai',
      category: 'student',
      message:
        'The best decision my parents made was to enroll me here. Great teachers, amazing campus!',
      rating: 5,
    },
    {
      id: 4,
      name: 'Neha Gupta',
      category: 'alumni',
      message:
        'Gurukul shaped my personality and career. The placement support is exceptional.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Vikram Singh',
      category: 'student',
      message:
        'Excellent infrastructure, dedicated teachers, and a supportive community.',
      rating: 5,
    },
  ],

  updates: [
    {
      id: 1,
      title: 'New Lab Equipment Installed',
      description:
        'State-of-the-art physics and chemistry lab equipment has been installed.',
      category: 'announcement',
      date: '2024-02-05',
    },
    {
      id: 2,
      title: 'Annual Sports Day Celebration',
      description:
        'Join us for our annual sports day featuring various athletic competitions.',
      category: 'event',
      date: '2024-02-10',
    },
    {
      id: 3,
      title: 'Admission Open for 2024-25',
      description:
        'Admissions are now open for Pre-School through College.',
      category: 'news',
      date: '2024-02-08',
    },
  ],
};

export default dummyData;

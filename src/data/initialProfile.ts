import { StudentProfile } from '../types';

export const initialStudentProfile: StudentProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@uni-institute.edu',
  phone: '+91 98765 43210',
  institution: 'National Institute of Technology, Karnataka',
  degree: 'Bachelor of Technology (B.Tech)',
  major: 'Computer Science & Engineering',
  year: '3rd Year (6th Semester)',
  gpa: 8.92,
  maxGpaScale: 10.0,
  familyIncome: 350000, // ₹3.5 Lakhs / yr (Low-to-Middle Income bracket)
  incomeCurrency: 'INR',
  category: 'General-EWS',
  gender: 'Male',
  state: 'Maharashtra',
  country: 'India',
  skills: [
    'React',
    'TypeScript',
    'Python',
    'Machine Learning',
    'Data Structures & Algorithms',
    'REST APIs',
    'PostgreSQL',
    'Git'
  ],
  achievements: [
    'Smart India Hackathon Finalist (Top 5 in Smart Cities Track)',
    'Dean’s Merit Scholar (2024, 2025)',
    'Published Open-Source Contributor (300+ GitHub Stars)',
    'Rank 420 in National Talent Search Exam (NTSE)'
  ],
  githubUrl: 'https://github.com/aarav-sharma-dev',
  linkedinUrl: 'https://linkedin.com/in/aarav-sharma-tech',
};

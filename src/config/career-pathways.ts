import { pathwayAnswerIds } from './navigation';

export type CareerIcon = 'book' | 'cap' | 'science' | 'commerce' | 'arts' | 'tools' | 'skills';
export interface Pathway {
  name: string;
  icon: CareerIcon;
  description: string;
  studyLabel?: string;
  study: readonly string[];
  careers: readonly string[];
}

interface Stage {
  id: 'after-10th' | 'after-12th';
  title: string;
  prompt: string;
  icon: CareerIcon;
  studyLabel: string;
  careerLabel: string;
  faq: { id: string; label: string };
  pathways: readonly Pathway[];
}

export const careerStages: readonly Stage[] = [
  {
    id: 'after-10th',
    title: 'After Class 10',
    prompt: 'Choose your direction.',
    icon: 'book',
    studyLabel: 'Options to explore now',
    careerLabel: 'With further study or training',
    faq: { id: pathwayAnswerIds.streamChoice, label: 'How do I choose my stream?' },
    pathways: [
      {
        name: 'Science',
        icon: 'science',
        description: 'Explore how things work through experiments, mathematics and problem-solving.',
        studyLabel: 'Higher secondary subjects',
        study: ['Physics and Chemistry', 'Mathematics', 'Biology'],
        careers: ['Engineering and technology', 'Healthcare', 'Pure sciences'],
      },
      {
        name: 'Commerce',
        icon: 'commerce',
        description: 'Explore how businesses work, how money moves and how people make economic decisions.',
        studyLabel: 'Higher secondary subjects',
        study: ['Accountancy', 'Business Studies', 'Economics'],
        careers: ['Accountancy and finance', 'Business management', 'Economics'],
      },
      {
        name: 'Arts & Humanities',
        icon: 'arts',
        description: 'Study how people think, communicate and shape the societies they live in.',
        studyLabel: 'Higher secondary subjects',
        study: ['History and Political Science', 'Psychology', 'Languages'],
        careers: ['Law', 'Design and communication', 'Psychology or social research'],
      },
      {
        name: 'Diploma & ITI',
        icon: 'tools',
        description: 'Explore practical training that builds technical skills through hands-on work.',
        study: ['Polytechnic engineering diplomas', 'Industrial Training Institute (ITI) trades, such as fitter or welder'],
        careers: ['Technician roles', 'Skilled trades', 'Technical services'],
      },
    ],
  },
  {
    id: 'after-12th',
    title: 'After Class 12',
    prompt: 'Explore your future.',
    icon: 'cap',
    studyLabel: 'Study and training examples',
    careerLabel: 'Possible career directions',
    faq: { id: pathwayAnswerIds.streamChoice, label: 'How do I choose the right career?' },
    pathways: [
      {
        name: 'Science',
        icon: 'science',
        description: 'Compare courses that build on your science subjects and the problems you want to work on.',
        study: ['Pure or applied science degrees', 'Engineering or computing degrees', 'Pharmacy or health science programmes'],
        careers: ['Scientific research', 'Engineering and technology', 'Healthcare'],
      },
      {
        name: 'Commerce',
        icon: 'commerce',
        description: 'Explore different ways to study business, finance and how markets work.',
        study: ['Commerce or economics degrees', 'Business management degrees', 'Professional accountancy qualifications'],
        careers: ['Accounting and finance', 'Business operations', 'Economic research'],
      },
      {
        name: 'Arts & Humanities',
        icon: 'arts',
        description: 'Explore subjects and professional programmes that connect people, ideas and creative work.',
        study: ['Humanities or social science degrees', 'Journalism or communication degrees', 'Design or integrated law programmes'],
        careers: ['Journalism and communication', 'Law', 'Design'],
      },
      {
        name: 'Alternative & skills',
        icon: 'skills',
        description: 'Explore practical or work-based ways to build skills towards a field that interests you.',
        study: ['Vocational diplomas', 'Apprenticeships', 'Focused training in media or hospitality'],
        careers: ['Media production', 'Hospitality operations', 'Technical support and skilled trades'],
      },
    ],
  },
];

export interface StudentStory {
  name: string;
  photo: string;
  portrait: {
    position: string;
    fit?: 'contain';
    scale?: number;
  };
  field: string;
  qualification: string;
  details: readonly string[];
  quote: string;
}

// Brochure-supplied profiles and quotations. Confirm spellings, titles,
// attribution and publication permission with the client before launch.
export const studentChapters: readonly (readonly StudentStory[])[] = [
  [
    { name: 'Meet Tabiyar', photo: '01-meet-tabiyar.webp', portrait: { position: '47% 16%' }, field: 'Engineering & Research', qualification: 'Pursuing Ph.D.', details: ['IIT Bombay', 'Transportation System Engineering (Civil Engineering)'], quote: 'Success begins when you choose consistency over excuses.' },
    { name: 'Dr. Urvi Damor', photo: '02-urvi-damor.webp', portrait: { position: 'center 30%', fit: 'contain', scale: .86 }, field: 'Medicine', qualification: 'M.S. (Obstetrics and Gynaecology)', details: ['M.S. University'], quote: 'Every challenge became a stepping stone toward my goal.' },
    { name: 'Sarvesh Purohit', photo: '03-sarvesh-purohit.webp', portrait: { position: '50% top', scale: 1.38 }, field: 'Artificial Intelligence', qualification: 'M.Tech', details: ['IIT Hyderabad', 'Artificial Intelligence', 'AI Scientist, Amazon India'], quote: 'Dream big, learn daily, and let your work speak for itself.' },
  ],
  [
    { name: 'Alap Siddhpuriya', photo: '04-alap-siddhpuriya.webp', portrait: { position: 'center 30%', fit: 'contain', scale: .81 }, field: 'Cybersecurity', qualification: 'M.Tech', details: ['Forensic Sciences University, Gandhinagar', 'Security Engineer, Deloitte'], quote: 'Discipline today builds the career you dream of tomorrow.' },
    { name: 'Anjali Gohil', photo: '05-anjali-gohil.webp', portrait: { position: '51% 8%', scale: 1.4 }, field: 'Accountancy & Finance', qualification: 'Chartered Accountant', details: ['Team Leader, Bank of America, Mumbai'], quote: 'Learning never stops, and neither should your determination.' },
    { name: 'Dr. Vandana', photo: '06-vandana.webp', portrait: { position: '51% 8%', scale: 1.12 }, field: 'Medicine', qualification: 'MD (Panchakarma)', details: ['New Delhi'], quote: 'Success follows those who stay focused despite every obstacle.' },
  ],
  [
    { name: 'Dr. Bhrugin', photo: '07-bhrugin.webp', portrait: { position: '50% 11%' }, field: 'Medicine', qualification: 'MBBS', details: ['GMERS Medical College, Ahmedabad'], quote: 'Small efforts repeated every day create extraordinary results.' },
    // The brochure pairs “Dr.” with “MBBS Student”. Confirm the title before publication.
    { name: 'Dr. Dhaval Kachatiya', photo: '08-dhaval-kachatiya.webp', portrait: { position: '47% 16%', scale: 1.52 }, field: 'Medical Education', qualification: 'MBBS Student', details: ['GMERS Medical College, Ahmedabad'], quote: 'Confidence grows when preparation becomes your habit.' },
    { name: 'Jeel Tabiyar', photo: '09-jeel-tabiyar.webp', portrait: { position: 'center 30%', fit: 'contain', scale: .84 }, field: 'Civil Engineering', qualification: 'M.Tech', details: ['IIT Gandhinagar', 'Structure Engineering (Civil Engineering)'], quote: 'The right guidance turned my ambition into achievement.' },
  ],
];

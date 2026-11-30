import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<ImageMetadata>('../assets/guidance-programmes/*.JPG', {
  eager: true,
  import: 'default',
});

const groups = ['Guidance and participation', 'Students and families in attendance', 'Recognition and appreciation', 'Community and shared moments'] as const;
type Featured = 'mentor' | 'stage' | 'participation' | 'recognition';
type PhotoEntry = [file: string, alt: string, caption: string, group: 0 | 1 | 2 | 3, featured?: Featured];

const entries: PhotoEntry[] = [
  ['0121', 'A speaker at centre stage faces a seated audience in the hall.', 'Guidance in action', 0, 'stage'],
  ['0104', 'A speaker holds a microphone and gestures with his free hand.', 'The mentor', 0, 'mentor'],
  ['0029', 'Audience members raise their hands from rows on either side of the aisle.', 'Active participation', 0, 'participation'],
  ['0059', 'A certificate is presented on stage beside two other attendees.', 'Recognition', 2, 'recognition'],
  ['0105', 'Rows of attendees seated in the hall, seen from the front.', 'A view across the hall', 1],
  ['0037', 'Attendees seated beside the aisle in the seminar hall.', 'In the audience', 1],
  ['0039', 'Three young attendees sit together at the front of the hall.', 'Together at the seminar', 1],
  ['0034', 'Attendees looking towards the camera from rows of seats.', 'A moment in the audience', 1],
  ['0106', 'An audience in rows beneath the lights of the seminar hall.', 'From the front of the hall', 1],
  ['0107', 'A close view of attendees seated during the event.', 'Listening together', 1],
  ['0111', 'Attendees seated on both sides of the central aisle.', 'Gathered for guidance', 1],
  ['0087', 'A long line of people stands across the decorated stage.', 'A moment on stage', 2],
  ['0091', 'A group holds a certificate in front of the seminar backdrop.', 'Sharing the recognition', 2],
  ['0020', 'Two people stand together in front of the career guidance seminar banner.', 'On the seminar stage', 2],
  ['0132', 'A group stands together in front of the event backdrop.', 'A shared moment', 3],
  ['0129', 'Attendees pose together in a line along the front of the stage.', 'After the session', 3],
  ['0010', 'A group gathers around a table on the decorated stage.', 'Together on stage', 3],
  ['0138', 'A large group poses in two rows on stage.', 'The group on stage', 3],
  ['0153', 'A group wearing event lanyards stands across the stage.', 'A group photograph', 3],
];

export const programmePhotos = entries.map(([id, alt, caption, group, featured], index) => ({
  id: `programme-photo-${id}`,
  image: assets[`../assets/guidance-programmes/IMG_${id}.JPG`],
  alt,
  caption,
  group: groups[group],
  featured,
  order: index + 1,
}));

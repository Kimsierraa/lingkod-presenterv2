// Only list media that is actually bundled. Paths are relative to the app root.
// Add a small static thumbnail for each animation to keep the picker inexpensive.
export const worshipBackgrounds = [
  {
    id: 'advent-event-poster',
    name: 'Advent Recollection · event poster',
    category: 'Advent / Recollection',
    type: 'image',
    image: './assets/backgrounds/advent/advent-event-poster.jpg',
    fit: 'contain',
    tags: ['advent', 'recollection', 'title', 'event', 'purple', 'candles'],
  },
];

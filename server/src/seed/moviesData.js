const SAMPLE_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
];

const moviesData = [
  {
    title: 'Neon Horizon',
    description:
      'In a rain-soaked megacity of 2089, a rogue memory archivist uncovers a corporate conspiracy that threatens to rewrite human consciousness.',
    category: 'Trending',
    genres: ['Sci-Fi', 'Thriller', 'Cyberpunk'],
    releaseYear: 2025,
    duration: '2h 18m',
    rating: 8.9,
    maturityRating: 'TV-MA',
    posterUrl:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    cast: ['Elena Vance', 'Marcus Thorne', 'Kenji Sato'],
    isFeatured: true,
  },
  {
    title: 'Crimson Tide Protocol',
    description:
      'An elite extraction unit has twelve hours to recover a stolen orbital defense key before an international summit collapses into chaos.',
    category: 'Trending',
    genres: ['Action', 'Espionage'],
    releaseYear: 2025,
    duration: '2h 04m',
    rating: 8.4,
    maturityRating: 'R',
    posterUrl:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    cast: ['Liam Mercer', 'Sofia Reyes', 'Darius Cole'],
    isFeatured: false,
  },
  {
    title: 'Echoes of Solaris',
    description:
      'A deep-space research crew orbiting a dying star begins receiving transmissions from a ship that vanished forty years earlier.',
    category: 'Trending',
    genres: ['Sci-Fi', 'Mystery'],
    releaseYear: 2024,
    duration: '2h 12m',
    rating: 8.7,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    cast: ['Maya Lin', 'Arthur Pendelton', 'Nora Volkov'],
    isFeatured: false,
  },
  {
    title: 'The Last Lighthouse',
    description:
      'Set on a windswept Atlantic island, two estranged siblings reunite to settle their late father’s estate and confront a decades-old secret.',
    category: 'Top Rated',
    genres: ['Drama', 'Mystery'],
    releaseYear: 2024,
    duration: '1h 58m',
    rating: 9.1,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    cast: ['Claire Bennett', 'Julian Ward', 'Hannah Moss'],
    isFeatured: false,
  },
  {
    title: 'Glass Symphony',
    description:
      'A prodigy cellist losing her hearing races against time to perform her magnum opus at Vienna’s grandest concert hall.',
    category: 'Top Rated',
    genres: ['Drama', 'Music'],
    releaseYear: 2023,
    duration: '2h 06m',
    rating: 9.0,
    maturityRating: 'PG',
    posterUrl:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    cast: ['Amelie Laurent', 'Viktor Krum', 'Eva Novak'],
    isFeatured: false,
  },
  {
    title: 'Iron Meridian',
    description:
      'After a high-speed armored train is hijacked across the Alps, an off-duty engineer becomes the passengers’ only hope.',
    category: 'Action',
    genres: ['Action', 'Thriller'],
    releaseYear: 2024,
    duration: '1h 54m',
    rating: 8.2,
    maturityRating: 'R',
    posterUrl:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    cast: ['Devon Cross', 'Katrin Lind', 'Omar Tariq'],
    isFeatured: false,
  },
  {
    title: 'Shadow Drift',
    description:
      'An underground street racer in Tokyo is forced into one final midnight run to clear her brother’s debt.',
    category: 'Action',
    genres: ['Action', 'Crime'],
    releaseYear: 2025,
    duration: '1h 49m',
    rating: 8.1,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    cast: ['Rina Takahashi', 'Cole Vance', 'Haruto Mori'],
    isFeatured: false,
  },
  {
    title: 'Quantum Paradox',
    description:
      'A physicist invents a device that sends 30-second messages into the past—only to discover each message fractures the timeline.',
    category: 'Sci-Fi',
    genres: ['Sci-Fi', 'Drama'],
    releaseYear: 2025,
    duration: '2h 10m',
    rating: 8.6,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    cast: ['Dr. Miles Reed', 'Zoe Sterling', 'Ibrahim Malik'],
    isFeatured: false,
  },
  {
    title: 'Orbital Zero',
    description:
      'Stranded aboard a damaged lunar relay station, two astronauts must ration oxygen and trust each other to survive.',
    category: 'Sci-Fi',
    genres: ['Sci-Fi', 'Survival'],
    releaseYear: 2023,
    duration: '1h 52m',
    rating: 8.3,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    cast: ['Samira Patel', 'Lucas Grant'],
    isFeatured: false,
  },
  {
    title: 'Autumn in Kyoto',
    description:
      'Two strangers cross paths at a quiet tea house in Kyoto and spend one unforgettable week exploring art, memory, and second chances.',
    category: 'Drama',
    genres: ['Drama', 'Romance'],
    releaseYear: 2024,
    duration: '1h 46m',
    rating: 8.5,
    maturityRating: 'PG',
    posterUrl:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    cast: ['Yuki Aoi', 'Oliver Brooks'],
    isFeatured: false,
  },
  {
    title: 'Paper Empires',
    description:
      'Inside a crumbling metropolitan newspaper, a team of investigative journalists risks everything to publish the story of the decade.',
    category: 'Drama',
    genres: ['Drama', 'History'],
    releaseYear: 2023,
    duration: '2h 15m',
    rating: 8.4,
    maturityRating: 'R',
    posterUrl:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    cast: ['Rachel Stone', 'David Morales', 'Grace Sterling'],
    isFeatured: false,
  },
  {
    title: 'The Overnight Bakery',
    description:
      'When a tech bro accidentally buys a struggling Brooklyn bakery, he teams up with a sarcastic pastry chef to save the neighborhood.',
    category: 'Comedy',
    genres: ['Comedy', 'Feel-Good'],
    releaseYear: 2025,
    duration: '1h 38m',
    rating: 7.9,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    cast: ['Benny Park', 'Chloe Diaz', 'Tomás Vega'],
    isFeatured: false,
  },
  {
    title: 'Wedding Crashers Anonymous',
    description:
      'Three chronically single best friends start a fake wedding-guest service, until one of them falls for the bride’s sister.',
    category: 'Comedy',
    genres: ['Comedy', 'Romance'],
    releaseYear: 2024,
    duration: '1h 42m',
    rating: 7.6,
    maturityRating: 'PG-13',
    posterUrl:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    cast: ['Nate Foster', 'Priya Sharma', 'Leo Vance'],
    isFeatured: false,
  },
  {
    title: 'Hollow Pines',
    description:
      'A documentary crew investigating a forgotten mountain town discovers why the locals never leave their homes after sundown.',
    category: 'Horror',
    genres: ['Horror', 'Mystery'],
    releaseYear: 2024,
    duration: '1h 44m',
    rating: 8.0,
    maturityRating: 'R',
    posterUrl:
      'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[2],
    cast: ['Sienna Blake', 'Owen Mercer'],
    isFeatured: false,
  },
  {
    title: 'Signal in the Static',
    description:
      'A late-night radio host begins receiving eerie calls from a listener who accurately predicts tragedies before they happen.',
    category: 'Horror',
    genres: ['Horror', 'Thriller'],
    releaseYear: 2025,
    duration: '1h 51m',
    rating: 8.2,
    maturityRating: 'TV-MA',
    posterUrl:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[1],
    cast: ['Gideon Hale', 'Mara Vance'],
    isFeatured: false,
  },
  {
    title: 'Beneath the Ice Sheet',
    description:
      'An intimate look at the scientists and submersibles mapping uncharted ecosystems beneath Antarctica’s oldest glaciers.',
    category: 'Documentary',
    genres: ['Documentary', 'Nature'],
    releaseYear: 2024,
    duration: '1h 35m',
    rating: 8.8,
    maturityRating: 'G',
    posterUrl:
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[0],
    cast: ['Narrated by Dr. Clara Jensen'],
    isFeatured: false,
  },
  {
    title: 'Code of the Future',
    description:
      'From early mainframes to modern neural networks, engineers and ethicists examine the breakthroughs shaping our digital century.',
    category: 'Documentary',
    genres: ['Documentary', 'Technology'],
    releaseYear: 2025,
    duration: '1h 48m',
    rating: 8.5,
    maturityRating: 'PG',
    posterUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    backdropUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80',
    videoUrl: SAMPLE_VIDEOS[3],
    cast: ['Various Technologists'],
    isFeatured: false,
  },
];

module.exports = moviesData;

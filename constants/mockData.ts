export const RISK_COLOR: Record<string, string> = {
  low: '#2A9D8F',
  moderate: '#F4A261',
  high: '#E76F51',
  severe: '#E63946',
};

// Approximate scattered coordinates around Lian, Batangas town center
// (13.9853, 120.6545). These are illustrative offsets, not surveyed
// barangay boundaries — swap in real geocoded points later if you have them.
export const BARANGAYS = [
  { name: 'Luyahan', risk: 'severe', incidents: 6, lat: 13.9932, lng: 120.6468 },
  { name: 'Bagong Pook', risk: 'severe', incidents: 5, lat: 13.9905, lng: 120.6602 },
  { name: 'Bignay I', risk: 'high', incidents: 4, lat: 13.9878, lng: 120.6430 },
  { name: 'Poblacion', risk: 'high', incidents: 3, lat: 13.9853, lng: 120.6545 },
  { name: 'Dagatan', risk: 'high', incidents: 3, lat: 13.9810, lng: 120.6490 },
  { name: 'Halang', risk: 'moderate', incidents: 2, lat: 13.9795, lng: 120.6610 },
  { name: 'Prenza I', risk: 'moderate', incidents: 2, lat: 13.9860, lng: 120.6660 },
  { name: 'Bilaran', risk: 'moderate', incidents: 1, lat: 13.9760, lng: 120.6520 },
  { name: 'Matabungkay', risk: 'moderate', incidents: 1, lat: 13.9700, lng: 120.6580 },
  { name: 'Bukal', risk: 'low', incidents: 0, lat: 13.9930, lng: 120.6560 },
  { name: 'Balibago', risk: 'low', incidents: 0, lat: 13.9825, lng: 120.6390 },
  { name: 'Bignay II', risk: 'low', incidents: 0, lat: 13.9740, lng: 120.6440 },
] as const;

export const ALERTS_DATA = [
  {
    id: 1,
    severity: 'critical',
    title: 'ACTIVE FIRE — Luyahan',
    message: 'Structural fire at Sitio Malaya, Luyahan. BFP units dispatched. Avoid the area.',
    time: '2 min ago',
    location: 'Luyahan, Lian',
  },
  {
    id: 2,
    severity: 'warning',
    title: 'High Wind Advisory',
    message: 'Winds 35–55 kph forecast. High fire spread risk. Take extra precautions with open flames.',
    time: '1 hr ago',
    location: 'Lian, Batangas',
  },
  {
    id: 3,
    severity: 'info',
    title: 'Fire Drill — July 10',
    message: 'BFP Lian Station will conduct community fire drill at Poblacion Covered Court.',
    time: '3 hrs ago',
    location: 'Poblacion, Lian',
  },
  {
    id: 4,
    severity: 'warning',
    title: 'Contained — Bagong Pook',
    message: 'Fire at residential compound now under control. 3 families displaced. Relief underway.',
    time: 'Yesterday',
    location: 'Bagong Pook, Lian',
  },
  {
    id: 5,
    severity: 'info',
    title: 'Safety Inspection Campaign',
    message: 'BFP inspectors will visit barangay establishments throughout July 2024.',
    time: 'Jul 1',
    location: 'Lian, Batangas',
  },
] as const;

export const INCIDENT_TYPES = [
  'Structural Fire',
  'Grass / Vegetation Fire',
  'Electrical Fire',
  'Vehicle Fire',
  'Industrial Fire',
  'Other',
];

export const SEVERITY_LEVELS = [
  { label: 'Small', color: '#2A9D8F' },
  { label: 'Medium', color: '#F4A261' },
  { label: 'Large', color: '#E76F51' },
  { label: 'Massive', color: '#E63946' },
] as const;

export const EDU_TOPICS = [
  {
    id: '1',
    icon: 'flash',
    title: 'Electrical Fire Prevention',
    sub: 'Wiring, outlets & appliances',
    color: '#F77F00',
    reads: '3 min read',
    detail: [
      'Never overload outlets or extension cords.',
      'Have your wiring inspected every 5 years.',
      'Unplug appliances when not in use.',
      'Use only certified electrical products.',
      'Install arc-fault circuit interrupters (AFCIs).',
    ],
  },
  {
    id: '2',
    icon: 'flame',
    title: 'What To Do During a Fire',
    sub: 'Step-by-step emergency response',
    color: '#E63946',
    reads: '4 min read',
    detail: [
      'Alert everyone in the building immediately.',
      'Activate the nearest fire alarm pull station.',
      'Call BFP Lian: (043) 728-0099.',
      'Crawl low under smoke to the nearest exit.',
      'Never use elevators during a fire.',
    ],
  },
  {
    id: '3',
    icon: 'arrow-forward-circle',
    title: 'Evacuation Planning',
    sub: 'Escape routes & assembly points',
    color: '#2A9D8F',
    reads: '3 min read',
    detail: [
      'Know at least two exit routes from every room.',
      'Designate a family meeting point outside.',
      'Practice fire drills at home twice a year.',
      'Keep exit paths clear of obstacles.',
      'Establish a contact person outside the area.',
    ],
  },
  {
    id: '4',
    icon: 'shield-checkmark',
    title: 'Fire Extinguisher Guide',
    sub: 'Types, usage & maintenance',
    color: '#1D3557',
    reads: '4 min read',
    detail: [
      'Remember PASS: Pull, Aim, Squeeze, Sweep.',
      'Aim at the base of the fire, not the flames.',
      'Use Class A for ordinary combustibles.',
      'Use Class C for electrical fires.',
      'Inspect extinguishers monthly for pressure.',
    ],
  },
  {
    id: '5',
    icon: 'home',
    title: 'Kitchen Fire Safety',
    sub: 'Cooking hazards & prevention',
    color: '#E76F51',
    reads: '3 min read',
    detail: [
      'Never leave cooking unattended.',
      'Keep a lid nearby to smother small pan fires.',
      'Maintain a 3-foot kid-free zone around the stove.',
      'Clean grease buildup from range hoods regularly.',
      'Turn pot handles inward on the stove.',
    ],
  },
  {
    id: '6',
    icon: 'bag-handle',
    title: 'Emergency Preparedness',
    sub: 'Go-bags, plans & contacts',
    color: '#457B9D',
    reads: '5 min read',
    detail: [
      'Keep a go-bag ready with 3 days of essentials.',
      'Store emergency contacts in a waterproof card.',
      'Know the location of your nearest fire station.',
      'Keep important documents in a fireproof bag.',
      'Ensure every family member knows the plan.',
    ],
  },
] as const;

export const CONTACTS = [
  { label: 'BFP Lian Fire Station', number: '(043) 728-0099', dial: '+63437280099', icon: 'flame', color: '#E63946', sub: '24/7 Emergency Response' },
  { label: 'Lian Municipal Hotline', number: '(043) 728-0011', dial: '+63437280011', icon: 'shield-checkmark', color: '#1D3557', sub: 'Municipal Hall, Lian, Batangas' },
  { label: 'Philippine National Police', number: '117', dial: '117', icon: 'radio', color: '#457B9D', sub: 'National Emergency Hotline' },
  { label: 'Ambulance / ERMAT', number: '(043) 723-4411', dial: '+63437234411', icon: 'medkit', color: '#2A9D8F', sub: 'Medical Emergency Response' },
  { label: 'NDRRMC Hotline', number: '911', dial: '911', icon: 'call', color: '#F77F00', sub: 'Disaster Risk Reduction' },
] as const; 

export const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string; icon: string }> = {
  pending: { color: '#F4A261', bg: '#FFF7ED', label: 'Pending Verification', icon: 'time' },
  verified: { color: '#457B9D', bg: '#EFF6FF', label: 'Verified', icon: 'checkmark-circle' },
  dispatched: { color: '#E63946', bg: '#FFF1F2', label: 'Dispatched', icon: 'navigate' },
  resolved: { color: '#2A9D8F', bg: '#F0FDFA', label: 'Resolved', icon: 'checkmark-circle' },
};

export const INCIDENTS = [
  {
    id: 'FR-2024-0142',
    type: 'Structural Fire',
    barangay: 'Poblacion',
    date: 'Jul 3, 2024 · 14:32',
    status: 'resolved',
    description: 'Two-storey residential house fire, second floor heavily damaged. Three families displaced.',
  },
  {
    id: 'FR-2024-0141',
    type: 'Electrical Fire',
    barangay: 'Halang',
    date: 'Jul 2, 2024 · 09:15',
    status: 'dispatched',
    description: 'Electrical panel sparking inside commercial building along national highway.',
  },
  {
    id: 'FR-2024-0138',
    type: 'Grass Fire',
    barangay: 'Bignay I',
    date: 'Jun 28, 2024 · 16:45',
    status: 'verified',
    description: 'Grass fire spreading toward residential cluster near coastal road.',
  },
  {
    id: 'FR-2024-0135',
    type: 'Vehicle Fire',
    barangay: 'Matabungkay',
    date: 'Jun 25, 2024 · 11:20',
    status: 'pending',
    description: 'Motorcycle on fire near public market entrance. No injuries reported.',
  },
] as const;
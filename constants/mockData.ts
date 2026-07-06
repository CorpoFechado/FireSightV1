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
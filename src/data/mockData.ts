// Mock data for CRM Monitoring System

export const machines = [
  {
    id: "CRM-001",
    type: "Happy Seeder",
    location: "Ludhiana, Punjab",
    state: "Punjab",
    status: "In Use",
    usageHours: 245,
    lastActive: "2 hours ago",
    centreName: "Punjab Agri Centre",
    utilization: 85,
    latitude: 30.9010,
    longitude: 75.8573
  },
  {
    id: "CRM-002",
    type: "Super Straw Management System",
    location: "Karnal, Haryana",
    state: "Haryana",
    status: "In Use",
    usageHours: 198,
    lastActive: "5 hours ago",
    centreName: "Haryana Custom Hiring",
    utilization: 72,
    latitude: 29.6857,
    longitude: 76.9905
  },
  {
    id: "CRM-003",
    type: "Paddy Straw Chopper",
    location: "Patiala, Punjab",
    state: "Punjab",
    status: "Idle",
    usageHours: 156,
    lastActive: "2 days ago",
    centreName: "Punjab Agri Centre",
    utilization: 45,
    latitude: 30.3398,
    longitude: 76.3869
  },
  {
    id: "CRM-004",
    type: "Rotary Slasher",
    location: "Amritsar, Punjab",
    state: "Punjab",
    status: "In Use",
    usageHours: 289,
    lastActive: "1 hour ago",
    centreName: "Amritsar Farmers Hub",
    utilization: 92,
    latitude: 31.6340,
    longitude: 74.8723
  },
  {
    id: "CRM-005",
    type: "Happy Seeder",
    location: "Hisar, Haryana",
    state: "Haryana",
    status: "Idle",
    usageHours: 87,
    lastActive: "5 days ago",
    centreName: "Haryana Custom Hiring",
    utilization: 28,
    latitude: 29.1492,
    longitude: 75.7217
  },
  {
    id: "CRM-006",
    type: "Zero Till Drill",
    location: "Bathinda, Punjab",
    state: "Punjab",
    status: "In Use",
    usageHours: 312,
    lastActive: "30 mins ago",
    centreName: "Bathinda Agri Services",
    utilization: 88,
    latitude: 30.2110,
    longitude: 74.9455
  },
  {
    id: "CRM-007",
    type: "Mulcher",
    location: "Panipat, Haryana",
    state: "Haryana",
    status: "Maintenance",
    usageHours: 201,
    lastActive: "7 days ago",
    centreName: "Haryana Custom Hiring",
    utilization: 0,
    latitude: 29.3909,
    longitude: 76.9635
  },
  {
    id: "CRM-008",
    type: "Baler",
    location: "Jalandhar, Punjab",
    state: "Punjab",
    status: "In Use",
    usageHours: 178,
    lastActive: "3 hours ago",
    centreName: "Punjab Agri Centre",
    utilization: 67,
    latitude: 31.3260,
    longitude: 75.5762
  },
  {
    id: "CRM-009",
    type: "Reversible Plough",
    location: "Rohtak, Haryana",
    state: "Haryana",
    status: "Idle",
    usageHours: 134,
    lastActive: "4 days ago",
    centreName: "Rohtak Farmers Coop",
    utilization: 38,
    latitude: 28.8955,
    longitude: 76.6066
  },
  {
    id: "CRM-010",
    type: "Happy Seeder",
    location: "Sangrur, Punjab",
    state: "Punjab",
    status: "In Use",
    usageHours: 267,
    lastActive: "1 hour ago",
    centreName: "Sangrur Agri Hub",
    utilization: 79,
    latitude: 30.2459,
    longitude: 75.8421
  }
];

export const centres = [
  {
    id: "CHC-001",
    name: "Punjab Agri Centre",
    district: "Ludhiana",
    state: "Punjab",
    machineCount: 45,
    contact: "+91-161-2345678",
    email: "punjabagri@gov.in",
    activeCount: 32
  },
  {
    id: "CHC-002",
    name: "Haryana Custom Hiring",
    district: "Karnal",
    state: "Haryana",
    machineCount: 38,
    contact: "+91-184-2234567",
    email: "haryanaagri@gov.in",
    activeCount: 28
  },
  {
    id: "CHC-003",
    name: "Amritsar Farmers Hub",
    district: "Amritsar",
    state: "Punjab",
    machineCount: 29,
    contact: "+91-183-2456789",
    email: "amritsarfarmers@gov.in",
    activeCount: 24
  },
  {
    id: "CHC-004",
    name: "Bathinda Agri Services",
    district: "Bathinda",
    state: "Punjab",
    machineCount: 33,
    contact: "+91-164-2567890",
    email: "bathindaagri@gov.in",
    activeCount: 27
  },
  {
    id: "CHC-005",
    name: "Rohtak Farmers Coop",
    district: "Rohtak",
    state: "Haryana",
    machineCount: 26,
    contact: "+91-262-2345123",
    email: "rohtakcoop@gov.in",
    activeCount: 18
  },
  {
    id: "CHC-006",
    name: "Sangrur Agri Hub",
    district: "Sangrur",
    state: "Punjab",
    machineCount: 31,
    contact: "+91-167-2234890",
    email: "sangrurhub@gov.in",
    activeCount: 25
  }
];

export const utilizationTrend = [
  { month: "Apr", utilization: 65, idle: 35 },
  { month: "May", utilization: 72, idle: 28 },
  { month: "Jun", utilization: 68, idle: 32 },
  { month: "Jul", utilization: 78, idle: 22 },
  { month: "Aug", utilization: 82, idle: 18 },
  { month: "Sep", utilization: 88, idle: 12 },
  { month: "Oct", utilization: 75, idle: 25 }
];

export const machineTypeDistribution = [
  { name: "Happy Seeder", value: 42, count: 68 },
  { name: "Zero Till Drill", value: 25, count: 40 },
  { name: "Straw Chopper", value: 18, count: 29 },
  { name: "Baler", value: 10, count: 16 },
  { name: "Others", value: 5, count: 8 }
];

export const idleTimeDistribution = [
  { type: "Happy Seeder", idleDays: 2.5 },
  { type: "Zero Till Drill", idleDays: 3.2 },
  { type: "Straw Chopper", idleDays: 4.8 },
  { type: "Baler", idleDays: 5.1 },
  { type: "Mulcher", idleDays: 6.3 },
  { type: "Rotary Slasher", idleDays: 2.1 }
];

export const emissionsData = [
  { state: "Punjab", reduction: 45000 },
  { state: "Haryana", reduction: 32000 },
  { state: "Uttar Pradesh", reduction: 28000 },
  { state: "Rajasthan", reduction: 18000 },
  { state: "Madhya Pradesh", reduction: 15000 }
];

export const metrics = {
  totalMachines: 241,
  activeCentres: 24,
  machinesInUse: 178,
  idleMachines: 48,
  emissionsReduced: 138000
};

export const DEPARTMENTS = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Expert care for your heart and vascular system with advanced diagnostic tools.',
    icon: 'HeartPulse',
    treatments: ['Angioplasty', 'Heart Bypass', 'Pacemaker Implantation', 'Valve Replacement'],
    symptoms: ['Chest Pain', 'Shortness of Breath', 'Palpitations', 'High Blood Pressure']
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Specialized diagnosis and treatment for disorders of the nervous system.',
    icon: 'Brain',
    treatments: ['Stroke Management', 'Epilepsy Treatment', 'Sleep Disorders', 'Neuro-rehabilitation'],
    symptoms: ['Headaches', 'Seizures', 'Memory Loss', 'Numbness', 'Tremors']
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Comprehensive care for bones, joints, ligaments, tendons, and muscles.',
    icon: 'Bone',
    treatments: ['Joint Replacement', 'Sports Injuries', 'Spine Surgery', 'Fracture Care'],
    symptoms: ['Joint Pain', 'Back Pain', 'Mobility Issues', 'Stiffness', 'Injuries']
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Compassionate medical care for infants, children, and adolescents.',
    icon: 'Baby',
    treatments: ['Vaccinations', 'Growth Monitoring', 'Child Nutrition', 'Acute Illnesses'],
    symptoms: ['Fever', 'Delayed Growth', 'Allergies', 'Developmental Concerns']
  },
  {
    id: 'emergency',
    name: 'Emergency Care',
    description: 'Round-the-clock critical care for life-threatening conditions.',
    icon: 'Activity',
    treatments: ['Trauma Care', 'Resuscitation', 'Critical Stabilization', 'Urgent Surgery'],
    symptoms: ['Severe Trauma', 'Difficulty Breathing', 'Loss of Consciousness', 'Severe Bleeding']
  },
  {
    id: 'gynecology',
    name: 'Gynecology',
    description: 'Holistic healthcare for women from adolescence through mature age.',
    icon: 'Stethoscope',
    treatments: ['Prenatal Care', 'Infertility Treatment', 'Laparoscopic Surgery', 'Menopause Management'],
    symptoms: ['Pregnancy', 'Menstrual Issues', 'Pelvic Pain', 'Hormonal Imbalance']
  }
];

export const DOCTORS = [
  {
    id: 'dr-sharma',
    name: 'Dr. Rajesh Sharma',
    qualification: 'MD, DM (Cardiology)',
    specialization: 'Cardiology',
    experience: '15+ Years',
    timing: '10:00 AM - 04:00 PM',
    consultationFee: 800,
    photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b1f8?q=80&w=400&h=400&auto=format&fit=crop',
    biography: 'Dr. Sharma is a renowned cardiologist with extensive experience in interventional cardiology.'
  },
  {
    id: 'dr-gupta',
    name: 'Dr. Anjali Gupta',
    qualification: 'MS, MCh (Orthopedics)',
    specialization: 'Orthopedics',
    experience: '12+ Years',
    timing: '11:00 AM - 05:00 PM',
    consultationFee: 700,
    photoUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&h=400&auto=format&fit=crop',
    biography: 'Dr. Gupta specializes in joint replacement surgeries and sports medicine.'
  },
  {
    id: 'dr-verma',
    name: 'Dr. Vikram Verma',
    qualification: 'MD (Pediatrics)',
    specialization: 'Pediatrics',
    experience: '10+ Years',
    timing: '09:00 AM - 01:00 PM',
    consultationFee: 500,
    photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&h=400&auto=format&fit=crop',
    biography: 'Dr. Verma is dedicated to providing friendly and comprehensive care for children.'
  }
];

export const FACILITIES = [
  {
    id: 'icu',
    name: 'Advanced ICU',
    description: 'State-of-the-art intensive care units with 24/7 monitoring.',
    icon: 'Monitor'
  },
  {
    id: 'ambulance',
    name: '24/7 Ambulance',
    description: 'Rapid response emergency transport services.',
    icon: 'Truck'
  },
  {
    id: 'pharmacy',
    name: 'Online Pharmacy',
    description: 'In-house pharmacy stocked with all essential medicines.',
    icon: 'Pill'
  },
  {
    id: 'radiology',
    name: 'Digital Radiology',
    description: 'High-precision MRI, CT-Scan, and X-Ray facilities.',
    icon: 'Scan'
  }
];

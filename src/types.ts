export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: string;
  timing: string;
  consultationFee: number;
  photoUrl: string;
  biography: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  treatments: string[];
  symptoms: string[];
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  photoUrl?: string;
  date: any;
}

export interface Appointment {
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: string;
  departmentId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: any;
}

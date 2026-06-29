export interface MatrimonyProfile {
  id: string;
  name: string;
  age: number;
  gender: 'female' | 'male';
  religion: string;
  motherTongue: string;
  location: string;
  education: string;
  profession: string;
  income: string;
  height: string;
  weight?: string;
  habits?: string;
  raasi?: string;
  nakshatra?: string;
  bio: string;
  image: string;
  familyType: string;
  diet: string;
  verified: boolean;
  contactUnlocked?: boolean;
}

export interface UserBiodata {
  name: string;
  age: number;
  gender: 'female' | 'male';
  religion: string;
  motherTongue: string;
  location: string;
  education: string;
  profession: string;
  income: string;
  height: string;
  weight?: string;
  habits?: string;
  raasi?: string;
  nakshatra?: string;
  bio: string;
  preferences: {
    ageMin: number;
    ageMax: number;
    religion: string;
    location: string;
  };
}

export interface Message {
  id: string;
  profileId: string;
  sender: 'user' | 'partner';
  text: string;
  timestamp: Date;
}

export interface SupportTicket {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface PaymentDetails {
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
  planId: string;
}

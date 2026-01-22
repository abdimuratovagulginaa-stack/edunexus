
export type Level = 'Boshlang\'ich' | 'O\'rta' | 'Yuqori';

export type Hobby = 'Sport' | 'Musika' | 'O\'yinlar' | 'Rasm' | 'Tarix' | 'Ilm' | 'Jamiyat' | 'Tabiiyat';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  password?: string; // Xavfsizlik uchun faqat ro'yxatda saqlanadi
  isPro: boolean;
  registrationDate: string;
  xp: number;
  correctAnswers: number;
  level: number;
  hobbies?: Hobby[];
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  isCustom?: boolean;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  currentSubject: Subject | null;
  currentLevel: Level | null;
}

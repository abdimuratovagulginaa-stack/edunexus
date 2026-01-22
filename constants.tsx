
import React from 'react';
import { Book, Cpu, Globe, History, Microscope, Calculator, FileUp, Heart } from 'lucide-react';
import { Subject, Level } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'math', name: 'Matematika', description: 'Mantiq va raqamlar dunyosi', icon: 'Calculator', color: 'bg-blue-500' },
  { id: 'physics', name: 'Fizika', description: 'Koinot qonuniyatlarini o\'rganing', icon: 'Cpu', color: 'bg-purple-500' },
  { id: 'history', name: 'Tarix', description: 'O\'tmish sahifalariga sayohat', icon: 'History', color: 'bg-amber-500' },
  { id: 'english', name: 'Ingliz tili', description: 'Global muloqot tili', icon: 'Globe', color: 'bg-indigo-500' },
  { id: 'biology', name: 'Biologiya', description: 'Hayotning mo\'jizaviy tuzilishi', icon: 'Microscope', color: 'bg-green-500' },
  { id: 'literature', name: 'Adabiyot', description: 'Badiiy asarlar va mutolaa', icon: 'Book', color: 'bg-rose-500' },
  { id: 'psychology', name: 'Psixologiya', description: 'O\'zingizni kashf qiling (20ta savol)', icon: 'Heart', color: 'bg-violet-600' },
  { id: 'custom', name: 'O\'zingiz tanlang', description: 'PDF yuklang va kitob ustida ishlang', icon: 'FileUp', color: 'bg-slate-700', isCustom: true },
];

export const LEVELS: Level[] = ['Boshlang\'ich', 'O\'rta', 'Yuqori'];

// Added PSYCH_QUESTIONS to provide questions for the PsychologyTest component in App.tsx
export const PSYCH_QUESTIONS = [
  { q: "Yangi insonlar bilan tanishganda o'zingizni qanday his qilasiz?", options: ["Juda erkin va ochiq", "Biroz tortinchoq", "Kuzatuvchan pozitsiyada", "Noqulay"] },
  { q: "Stressli vaziyatlarda odatda nima qilasiz?", options: ["Reja tuzib, harakatga tushaman", "Hissiyotlarimga berilaman", "Yolg'iz qolishni xohlayman", "Boshqalardan yordam so'rayman"] },
  { q: "Muvaffaqiyat siz uchun nima?", options: ["Moddiy boylik va mansab", "Ichki xotirjamlik va baxt", "Boshqalarga yordam berish", "Yangi bilimlarni o'zlashtirish"] },
  { q: "Siz uchun qaysi biri muhimroq?", options: ["Mantiq va dalillar", "Hissiyot va sezgi", "An'ana va tajriba", "Ijodkorlik va yangilik"] },
  { q: "Siz qanday qaror qabul qilasiz?", options: ["Tez va qat'iy", "Uzoq o'ylab, tahlil qilib", "Yuragimga quloq solib", "Maslahatlashib"] },
  { q: "Sizning asosiy maqsadingiz?", options: ["Dunyoga tanilish", "Barkamol inson bo'lish", "Oila farovonligi", "Kashfiyotlar qilish"] },
  { q: "Xatolaringizga qanday munosabatda bo'lasiz?", options: ["Uzoq vaqt afsuslanaman", "Dars deb qabul qilaman", "Tezda unutishga harakat qilaman", "Boshqalarni ayblayman"] },
  { q: "Yolg'izlik siz uchun...", options: ["Imkoniyat va dam olish", "Qo'rqinchli va zerikarli", "O'ylash uchun vaqt", "Majburiyat"] },
  { q: "Tanqidga qanday qaraysiz?", options: ["Xafa bo'laman", "Foydali maslahat deb bilaman", "E'tibor bermayman", "O'zimni oqlayman"] },
  { q: "Kelajak haqida nima deb o'ylaysiz?", options: ["Kelajakni rejalashtirganman", "Bugungi kun bilan yashayman", "Kelajakdan qo'rqaman", "Kelajakka umid bilan qarayman"] },
  { q: "Jamoada ishlash sizga...", options: ["Yoqadi, kuch bag'ishlaydi", "Qiyinchilik tug'diradi", "Faqat rahbar bo'lsam yoqadi", "Majburan ishlayman"] },
  { q: "Sizning eng kuchli tomoningiz?", options: ["Intizom", "Mehribonlik", "O'tkir zehn", "Sabr"] },
  { q: "Dam olishni qanday tasavvur qilasiz?", options: ["Tabiat qo'ynida", "Kitob mutolaasi bilan", "Do'stlar davrasida", "Uyda uxlab"] },
  { q: "Sizni nima ko'proq ruhlantiradi?", options: ["Raqobat", "Maqtov", "Natija", "Yangi g'oya"] },
  { q: "O'zgarishlarga qanday moslashasiz?", options: ["Tez va oson", "Qiyinchilik bilan", "Ehtiyotkorlik bilan", "Qarshilik ko'rsataman"] },
  { q: "Siz uchun vaqt nima?", options: ["Eng qimmatli resurs", "Shunchaki raqamlar", "Dushman", "Imkoniyat"] },
  { q: "Boshqalar siz haqingizda nima deyishini xohlaysiz?", options: ["Aqlli", "Ishonchli", "Yaxshi inson", "Omadli"] },
  { q: "Mojarolarda o'zingizni qanday tutasiz?", options: ["Yechim izlayman", "Yon beraman", "O'z fikrimda turib olaman", "Qochaman"] },
  { q: "Hayotingizdan rozimisiz?", options: ["Ha, juda", "Qisman", "Yo'q, ko'p narsani o'zgartirgan bo'lardim", "Bilmadim"] },
  { q: "Sizning eng katta qo'rquvingiz nima?", options: ["Muvaffaqiyatsizlik", "Yolg'izlik", "Noma'lumlik", "Boshqalar fikri"] }
];

export const getIcon = (name: string, size = 24) => {
  switch (name) {
    case 'Calculator': return <Calculator size={size} />;
    case 'Cpu': return <Cpu size={size} />;
    case 'History': return <History size={size} />;
    case 'Globe': return <Globe size={size} />;
    case 'Microscope': return <Microscope size={size} />;
    case 'Book': return <Book size={size} />;
    case 'FileUp': return <FileUp size={size} />;
    case 'Heart': return <Heart size={size} />;
    default: return <Book size={size} />;
  }
};

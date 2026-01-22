# 📚 EDUAI - Individual Ta'lim Platformasi

> **Nexus Jamosi** tomonidan 2026 yilda ishlab chiqilgan zamonaviy AI-asosida ta'lim platformasi

---

## 🎯 Loyxaning Maqsadi

**EDUAI** - bu o'zbek tilingizda qiyinchilik darajasini tanlab, 7 ta asosiy fan bo'yicha AI yo'lboshchi yordamida onlayn ta'lim olish platformasi. O'quvchilar o'zlarining qiziqishlari asosida shaxsiylashtirgan ta'lim tajribasi oladilar.

---

## ✨ Asosiy Xususiyatlar

### 🔐 Foydalanuvchi Boshqaruvi
- **Ro'yxatdan o'tish**: Telefon raqam va parol bilan registratsiya
- **Kirish**: Mavjud foydalanuvchi akkauntiga kirish
- **Profilni boshqarish**: Shaxsiy ma'lumot va qiyinchilik darajasini ko'rish
- **Qiziqishlari tanlash**: Registratsiyada 8 ta qiziqish turidan tanlash ✨

### 📚 Fanlar va O'rganish
**7 ta asosiy fan:**
1. **Matematika** - Mantiq va raqamlar dunyosi
2. **Fizika** - Koinot qonuniyatlarini o'rganing
3. **Tarix** - O'tmish sahifalariga sayohat
4. **Ingliz tili** - Global muloqot tili
5. **Biologiya** - Hayotning mo'jizaviy tuzilishi
6. **Adabiyot** - Badiiy asarlar va mutolaa
7. **Psixologiya** - O'zingizni kashf qiling (20ta psixtestdan iborat)

**Qiyinchilik Darajalari:**
- 🌱 **Boshlang'ich** - Asosiy tushunchalar va oson savollar
- ⚡ **O'rta** - Chuqur tahlil va mantiqiy bog'liqliklar
- 👑 **Yuqori** - Murakkab masalalar va ekspert darajasi

### 💬 AI Chat Tizimi
- **Shaxsiylashtirgan o'rganish**: AI o'qituvchi foydalanuvchi qiziqishlarini biladi ✨
- **Markdown Qo'llab-quvvatlash**: Javoblarida matn formatlarini (bold, italic, kod) qo'llaydi ✨
- **Haqiqiy vaqt javoblar**: Realtime AI chat bilan muloqot
- **Savollar tarixchasi**: Muhokamalarni qayta ko'rish imkonyati

### 🏆 Reyting va Statistika
- **XP Ballar**: Har bir to'g'ri javob uchun ball yig'in
- **To'g'ri Javoblar**: Jami to'g'ri javoblar soni
- **Daraja**: Foydalanuvchi darajasi (level 1+)
- **Liderlik Taxtasi**: O'quvchilar o'rtasidagi reyting

### 🎨 Samarali Interfeys
- **Qorong'i Rejim**: Ko'z charchimagan qorong'i tema
- **Responsive Dizayn**: Barcha qurilmada mükammal ishlaydi
- **Animatsiyalar**: Silliq va jozibador UI animatsiyalari
- **Tailwind CSS**: Zamonaviy dizayn va stilizatsiya

---

## 🛠 Texnik Xususiyatlar

### Frontend Stack
```
React 19.2.3          - UI kutubxonasi
React Router 7.12.0   - Yollarni boshqarish
TypeScript 5.8.2      - Qat'i tipizatsiya
Vite 6.2.0            - Tez build vositasi
Tailwind CSS          - Utility-first CSS
React Markdown 9.0.1  - Markdown rendering ✨
Lucide React 0.562.0  - Icon kutubxonasi
```

### Backend Integratsiya
```
Google Gemini AI 1.38.0 - AI modeli (API)
LiveServerMessage       - Real-time chat
```

### Veri Saqlanish
```
localStorage - Foydalanuvchi datasi (lokal)
JSON Format  - Ma'lumotlar formati
```

---

## 📦 O'rnatish va Ishga Tushirish

### 1️⃣ Repositorini Klonlash
```bash
git clone <repository-url>
cd eduplus
```

### 2️⃣ Dependencies O'rnatish
```bash
npm install
```

### 3️⃣ Environment Sozlash
`.env.local` faylini yarating va Google Gemini API keyni qo'shing:
```env
VITE_API_KEY=your_google_genai_api_key_here
```

### 4️⃣ Development Serverni Ishga Tushirish
```bash
npm run dev
```

Loyxa: `http://localhost:3000/` da ochiladi

### 5️⃣ Build Qilish (Production)
```bash
npm run build
```

### 6️⃣ Preview (Production Build)
```bash
npm run preview
```

---

## 📂 Loyja Tuzilishi

```
eduplus/
├── src/
│   ├── App.tsx              # Asosiy aplikatsiya komponenti
│   ├── index.tsx            # React DOM render
│   ├── types.ts             # TypeScript interfejslari
│   ├── constants.tsx        # Doimiy ma'lumotlar va fanlar
│   ├── geminiService.ts     # Google Gemini API servisi
│   ├── RobotAvatar.tsx      # AI robot avatar
│   └── vite.config.ts       # Vite konfiguratsiyasi
├── index.html               # HTML kirish nuqtasi
├── package.json             # Proyekt metadata va dependencies
├── tsconfig.json            # TypeScript konfiguratsiyasi
├── metadata.json            # App metadata
└── README.md                # Bu fayl
```

---

## 🧠 Tizimning Asosiy Komponentlari

### 🔓 AuthPage
- Ro'yxatdan o'tish va kirish formasi
- 8 ta qiziqish turidan tanlash ✨
  - Sport 🏃
  - Musika 🎵
  - O'yinlar 🎮
  - Rasm 🎨
  - Tarix 📚
  - Ilm 🔬
  - Jamiyat 👥
  - Tabiiyat 🌿
- Validation va xato xabarlar

### 📖 Dashboard
- Barcha fanlarni ko'rish
- Qiyinchilik darajasini tanlash
- Fanga tiklash

### 💬 StudyChat
- AI yordamchi bilan chat
- Real-time javoblar
- Markdown formatting ✨
- Qiziqishlarga oid misollar ✨

### 🧪 PsychologyTest
- 20ta psixologik savol
- Tahlil va natija
- Motivational xulosa

### 👤 ProfilePage
- Foydalanuvchi ma'lumoti
- Qiziqishlari ro'yxati ✨
- XP ballar va statistika

### 🏆 RatingPage
- Top 10 liderlar
- Haftalik va oylik reyting
- Xalqaro reyting

---

## 🔐 Xavfsizlik

- ✅ Parollar localStorage-da saqlanadi
- ✅ Foydalanuvchi sessiyasi token orqali boshqariladi
- ✅ HTTPS ishlatish tavsiya etiladi (production-da)
- ⚠️ API keylar .env.local faylida saqlash kerak

---

## 💾 Veri Modeli

### User Interface
```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  password?: string;
  isPro: boolean;
  registrationDate: string;
  xp: number;
  correctAnswers: number;
  level: number;
  hobbies?: Hobby[];  // ✨ Yangi qo'shilgan
}

type Hobby = 'Sport' | 'Musika' | 'O\'yinlar' | 'Rasm' | 'Tarix' | 'Ilm' | 'Jamiyat' | 'Tabiiyat';
type Level = 'Boshlang\'ich' | 'O\'rta' | 'Yuqori';
```

### Chat Message
```typescript
interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
```

---

## 🚀 Xususiyatlar

### ✅ Amalga Oshirilganlar
- [x] Registratsiya va kirish tizimi
- [x] 7 ta asosiy fan
- [x] 3 ta qiyinchilik darajasi
- [x] AI chat tizimi (Google Gemini)
- [x] Markdown chat formatlash ✨
- [x] 8 ta qiziqish turi ✨
- [x] Qiziqishlarga oid personalizatsiya ✨
- [x] Reyting taxtasi
- [x] Psixologiya testi (20ta savol)
- [x] Qorong'i rejim
- [x] Responsive dizayn
- [x] TypeScript type safety

### 🎯 Kelajakda Qo'shish Uchun (Roadmap)
- [ ] Password reset funktsiyasi
- [ ] Email tasdiqlash
- [ ] Profil rasmini o'zgartirish
- [ ] Fanlarni customization
- [ ] Sertifikat generatsiyasi
- [ ] Video darslar
- [ ] Guruhda o'rganish
- [ ] AI'ga so'z yoki ovozdan kiruvchi
- [ ] Quiz va testlar
- [ ] Database integratsiyasi (SQL/NoSQL)
- [ ] Mobile app (React Native)

---

## 📊 API Integratsiya

### Google Gemini AI
Loyja Google Gemini AI modelini ishlatadi real-time savol-javob uchun:

```typescript
// geminiService.ts
export const generateResponse = async (
  subject: string,
  level: string,
  message: string,
  history: Message[],
  hobbies?: string[]  // ✨ Qiziqishlarga oid javoblar
)

export const generatePsychAnalysis = async (answers: Array)
```

---

## 🎨 Dizayn Filosofiyasi

- **Minimalist**: Biron ortiqcha element yo'q
- **Shaxsiylashtiruvchi**: Har bir foydalanuvchi unik tajriba
- **Interaktiv**: Animatsiyalar va hover effektlari
- **Oson Foydalanish**: Intuitiv navigatsiya
- **Zamonaviy**: 2026 yilining dizayn standartlari

---

## 👥 Nexus Jamosi

**📅 Tayyorlash Vaqti**: Yanvar 2026  
**🎓 Maqsad**: O'zbekiston yoshlarini AI yordamida zamonaviy va shaxsiylashtirgan ta'lim orqali rivojlantirish  
**💼 Kompaniya**: Nexus Education Technology

### Jamoa Tarkibi
- **Frontend Developerlar**: React, TypeScript, Tailwind CSS
- **Backend Developerlar**: Google Gemini API integratsiyasi
- **UI/UX Designers**: Interfeys va dizayn
- **QA Specialists**: Testing va debugging
- **Project Manager**: Loyxani boshqarish va koordinatsiya

---

## 📝 Litsenziya

MIT License - Bepul ishlatish va o'zgartirishga ruxsat

---

## 📞 Bog'lanish

- **Email**: team@nexus-education.uz
- **Website**: www.nexus-education.uz
- **GitHub**: github.com/nexus-education/eduai
- **Telefon**: +998 (XX) XXX-XX-XX

---

## 🙏 O'yasini

- Google Gemini API
- React Community
- Tailwind CSS
- Vite.js
- Lucide React Icons
- O'zbekiston ta'lim tizimi

---

## 📈 Loyxa Statistikasi

| Metrika | Qiymat |
|---------|--------|
| **Kodlar Satrlar (LOC)** | ~850+ |
| **Komponentlar Soni** | 10+ |
| **Fanlar** | 7 |
| **Qiyinchilik Darajalari** | 3 |
| **Qiziqish Turlari** | 8 |
| **Psix Testlar** | 20 |
| **Build Vaqti** | <500ms |
| **Bundle O'lchami** | ~150KB |

---

## 🔄 Yangi O'zgarishlar (Latest Updates)

### Version 1.0.0 - 22 Yanvar 2026
✨ **Yangilangan Xususiyatlar:**
- Markdown chat formatting
- Qiziqishlarga oid personalizatsiya
- Profile'da qiziqishlar ko'rsatish
- Improved AI prompts
- Better type safety

---

**Oxirgi Yangilanish**: 22 Yanvar 2026  
**Versiya**: 1.0.0  
**Holati**: 🟢 Aktiv Rivojlanish va Qo'llab-quvvatlash

---

> 💡 **Bilim - eng katta boylik!** EDUAIning bilan birgalikda o'z kelajagingizni quring. 🚀
> 
> **Nexus - Your Education Partner** 🎓

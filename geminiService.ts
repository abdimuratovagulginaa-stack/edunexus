
import { GoogleGenAI } from "@google/genai";

export const generateResponse = async (
  subject: string, 
  level: string, 
  message: string, 
  history: any[],
  hobbies?: string[],
  pdfData?: { data: string, mimeType: string }
) => {
  const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const formattedHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
  }));

  const parts: any[] = [{ text: message }];
  if (pdfData) {
    parts.push({
      inlineData: {
        data: pdfData.data,
        mimeType: pdfData.mimeType
      }
    });
  }

  const hobbiesText = hobbies && hobbies.length > 0 
    ? `Foydalanuvchining qiziqishlari: ${hobbies.join(', ')}. Javobda ular qiziqishlari bilan bog'liq misollar va amaliyotlar qo'llang.`
    : '';

  const response = await aiClient.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [...formattedHistory, { role: 'user', parts }],
    config: {
      systemInstruction: pdfData 
        ? `Siz yuklangan PDF hujjat bo'yicha mutaxassis o'qituvchisiz. Foydalanuvchi "${level}" darajada savollar bermoqda. ${hobbiesText} Hujjat asosida javob bering.` 
        : `Siz ${subject} fani bo'yicha ${level} darajadagi mutaxassis o'qituvchisiz. ${hobbiesText} O'quvchiga yordam bering va sohani qiziq qilip bering.`,
    }
  });

  return response.text;
};

export const generatePsychAnalysis = async (answers: { question: string, answer: string }[]) => {
  const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Foydalanuvchi psixologik testdan o'tdi. Quyida uning 20ta savolga bergan javoblari keltirilgan:
  ${answers.map((a, i) => `${i+1}. Savol: ${a.question} | Javob: ${a.answer}`).join('\n')}
  
  Iltimos, ushbu javoblar asosida:
  1. Foydalanuvchining xarakterini tahlil qiling.
  2. Uning kuchli va zaif (kamchilik) tomonlarini ko'rsating.
  3. Kelajakda rivojlanishi uchun individual yo'l ko'rsatuvchi maslahatlar bering.
  4. Qaysi sohalarda muvaffaqiyat qozonishi mumkinligini ayting.
  
  Javobni juda chiroyli va professional o'zbek tilida, motivatsion ruhda yozing.`;

  const response = await aiClient.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt
  });

  return response.text;
};

// Base64 and Audio utils
export function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encodeBase64(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

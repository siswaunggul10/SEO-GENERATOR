
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorConfig, GenerationResult } from "../types";

export const generateTitles = async (config: GeneratorConfig): Promise<GenerationResult> => {
  // Fix: Initialize GoogleGenAI with named parameter and direct process.env.API_KEY usage
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    Anda adalah ahli SEO dan copywriter profesional.
    Tugas Anda adalah membuat 5-8 judul SEO yang optimal untuk setiap platform yang dipilih berdasarkan topik: "${config.topic}".
    
    Aturan khusus per platform:
    - Website / Blog: Maks 60 karakter, informatif, SEO-friendly untuk Google.
    - YouTube: Menarik, ada hook, relevan, memicu klik (CTR).
    - TikTok & Instagram: Singkat, punchy, mengandung emosi atau urgensi.
    - Marketplace: Keyword produk di awal, deskriptif, tanpa kata promosi berlebihan.
    - Portal Berita: Faktual, netral, gaya headline berita, SEO-friendly.
    - LinkedIn: Profesional, berbasis nilai/value, edukatif.
    - Newsletter: Gaya subjek email, meningkatkan open rate, personal, membuat penasaran.
    - Facebook: Komunitas-sentris, percakapan, mengundang interaksi/komentar.
    - X (Twitter): Singkat, provokatif atau informatif, gaya breaking news atau thread.

    Gaya penulisan: ${config.style}
    Tujuan konten: ${config.goal}
    Bahasa: ${config.language}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Buatkan daftar judul SEO untuk topik: ${config.topic}. Target platform: ${config.platforms.join(', ')}.`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: config.platforms.reduce((acc: any, platform: string) => {
          acc[platform] = {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: `Daftar judul untuk ${platform}`
          };
          return acc;
        }, {}),
      },
    },
  });

  // Fix: Access response.text directly as a property (it is a getter)
  const resultText = response.text;

  try {
    return JSON.parse(resultText || '{}');
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Gagal memproses hasil dari AI.");
  }
};

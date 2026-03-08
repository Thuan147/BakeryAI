// src/services/geminiApi.ts

// 1. Khai báo mã Key (Dùng nháy đơn hay kép ở đây đều được)
const GEMINI_API_KEY = 'AIzaSyC8L1wtmak46obhvG1pLORO0RgT7zO5cwY';

// 2. PHẢI dùng dấu HUYỀN (Backtick) để mã Key được nhét vào link
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const fetchGeminiResponse = async (userPrompt: string) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Bạn là nhân viên tiệm bánh Sweetie Bakery. Trả lời thân thiện. Câu hỏi: ${userPrompt}`
          }]
        }]
      })
    });

    const data = await response.json();

    // Kiểm tra và trả về kết quả
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      return data.candidates[0].content.parts[0].text;
    }

    if (data.error) {
      return `Lỗi AI: ${data.error.message}`;
    }

    return "Dạ, Sweetie đang bận một chút, bạn nhắn lại sau nhé! ✨";
  } catch (error: any) {
    return `Lỗi kết nối: ${error.message}`;
  }
};
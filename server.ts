import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client server-side
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hospital: 'Aditya Medicare Hospitals', timestamp: new Date().toISOString() });
  });

  // AI Chat Assistant endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      if (!ai) {
        return res.json({
          reply: `Welcome to Aditya Medicare Hospitals! Our 24/7 Emergency line is 0863-294-4444. How can I assist you with our doctors, robotic surgery, 3T MRI diagnostic scans, or booking an appointment today?`,
        });
      }

      const systemInstruction = `You are the official AI Medical & Care Navigator for Aditya Medicare Hospitals in Guntur, Andhra Pradesh (3rd Line, Gunturvari Thota, Kothapeta).
Hospital Snapshot:
- Emergency hotline (24/7): 0863-294-4444
- OPD desk: 0863-294-4445
- WhatsApp: +91 863 294 4444
- Accreditations: NABH Accredited, ISO 9001:2015 Certified
- Core Strengths: MISSO Robotic Knee Replacement, 3.0T Siemens MRI, 128-Slice CT Scanner, Flat-Panel Cath Lab, 100-Bed ICU, 8 Modular OTs.
- Top Specialists:
  * Dr. Krishna Sravanth Pakanati (Robotic Orthopedic Surgeon)
  * Dr. Ramakoteswara Rao K (Senior Orthopedic Surgeon)
  * Dr. Sai Krishna Katakam (Surgical Gastroenterologist)
  * Dr. Raghu Sarath Punukollu (Urologist & Andrologist)
  * Dr. Guttikonda Bhanu Vijay (Interventional Cardiologist)
  * Dr. Viswa Jyothi Yakkala (Neurologist & Stroke Specialist)
  * Dr. Sajila (Obstetrician & Gynecologist)
  * Dr. Farha (Pediatrician & Neonatologist)
  * Dr. Dinesh (Pulmonologist & Sleep Specialist)

Always respond with medical professionalism, warmth, and accuracy. Guide patients on department selection, OPD schedules, booking steps, and facility capabilities. Remind users that for life-threatening emergencies, call 0863-294-4444 immediately.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: [
          ...(history || []).slice(-6).map((h: { sender: string; text: string }) => ({
            role: h.sender === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }],
          })),
          { role: 'user', parts: [{ text: message }] },
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || 'How else can I assist your health journey at Aditya Medicare Hospitals?' });
    } catch (error) {
      console.error('Gemini chat error:', error);
      res.json({
        reply: 'Thank you for reaching out to Aditya Medicare Hospitals. For immediate appointment scheduling or inquiries, call our desk at 0863-294-4445 or 24/7 Emergency at 0863-294-4444.',
      });
    }
  });

  // Appointments API endpoint
  app.post('/api/appointments', (req, res) => {
    const { name, phone, email, department, doctor, preferredDate, preferredTime, message } = req.body;
    
    if (!name || !phone || !department) {
      return res.status(400).json({ error: 'Name, phone number, and department are required.' });
    }

    const bookingId = 'ADM-' + Math.floor(100000 + Math.random() * 900000);
    
    res.json({
      success: true,
      bookingId,
      message: `Appointment request registered successfully! Reference ID: ${bookingId}. Our medical team will call ${phone} to confirm your slot.`,
      details: { name, phone, email, department, doctor, preferredDate, preferredTime, message }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aditya Medicare Hospitals server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});

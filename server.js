import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Initialize Resend
  const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

  // Middleware
  app.use(express.json());

  // Escape HTML characters for safe email rendering
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Contact form API route using Resend
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, budget, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
      }

      const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'pavanambulkar18@gmail.com';

      if (!process.env.RESEND_API_KEY) {
        console.warn('[Resend] RESEND_API_KEY is not set. Simulating successful email dispatch.');
        return res.json({ 
          success: true, 
          message: 'Message received successfully! (Simulated mode: configure RESEND_API_KEY to send real emails)' 
        });
      }

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeBudget = budget ? Number(budget).toLocaleString('en-IN') : 'N/A';
      const safeMessage = escapeHtml(message);

      const { data, error } = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipientEmail],
        replyTo: email,
        subject: `🚀 New Project Inquiry from ${name} (Budget: ₹${budget || 'N/A'})`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px;">
            <h2 style="color: #00f2fe; margin-top: 0;">New Client Project Inquiry</h2>
            <hr style="border: none; border-top: 1px solid #eaeaea; margin: 15px 0;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Project Budget:</strong> ₹${safeBudget}</p>
            <p><strong>Project Overview / Message:</strong></p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #00f2fe; border-radius: 4px; white-space: pre-wrap; margin-top: 5px;">${safeMessage}</div>
            <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;">
            <p style="font-size: 12px; color: #888;">Sent from Pavan Ambulkar Portfolio Contact Form via Resend.</p>
          </div>
        `,
      });

      if (error) {
        console.error('Resend API returned an error:', error);
        return res.status(502).json({ error: error.message || 'Failed to send email via Resend.' });
      }

      return res.json({ success: true, data });
    } catch (error) {
      console.error('Error sending email via Resend:', error);
      return res.status(500).json({ error: error.message || 'Failed to send message. Please try again later.' });
    }
  });

  // Setup Vite dev server or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, port: PORT },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

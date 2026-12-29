// Vercel Serverless Function: POST /api/contact
// Optional email delivery via Resend: set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL in Vercel env vars.
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed.' }); }
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b.website) return res.status(200).json({ message: 'Thank you! We will be in touch.' }); // honeypot
  const firstName = String(b.firstName || '').trim(), lastName = String(b.lastName || '').trim();
  const email = String(b.email || '').trim(), message = String(b.message || '').trim();
  const phone = String(b.phone || '').trim().slice(0, 40), topic = String(b.topic || 'General Inquiry').slice(0, 80);
  if (!firstName || !lastName || !message) return res.status(400).json({ error: 'Please fill in your name and message.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (message.length > 4000) return res.status(400).json({ error: 'Message is too long.' });
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL || 'MMCA Website <onboarding@resend.dev>', to: [CONTACT_TO_EMAIL], reply_to: email,
          subject: `[MMCA Website] ${topic} - ${firstName} ${lastName}`,
          html: `<p><b>Name:</b> ${esc(firstName)} ${esc(lastName)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Phone:</b> ${esc(phone)}</p><p><b>Topic:</b> ${esc(topic)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`
        })
      });
      if (!r.ok) throw new Error('Email provider error');
    } catch (e) { console.error(e); return res.status(502).json({ error: 'We could not send your message right now. Please call us instead.' }); }
  } else { console.log('Contact inquiry (no email provider configured):', { firstName, lastName, email, phone, topic, message }); }
  return res.status(200).json({ message: 'Thank you! Your inquiry has been received and we will be in touch shortly.' });
};

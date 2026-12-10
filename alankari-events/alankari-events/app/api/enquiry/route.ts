import { NextRequest, NextResponse } from 'next/server';

const recipient = 'SAITEJA200000000@GMAIL.COM';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const event = String(body.event || '').trim();
    const date = String(body.date || '').trim();
    const guests = String(body.guests || '').trim();
    const location = String(body.location || '').trim();
    const notes = String(body.notes || '').trim();
    if (!name || !phone || !event) return NextResponse.json({ error: 'Please complete your name, phone number and event type.' }, { status: 400 });
    if (name.length > 120 || phone.length > 40 || event.length > 100 || location.length > 240 || notes.length > 4000) return NextResponse.json({ error: 'Some fields are too long. Please shorten them and try again.' }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'Email notifications are being configured. Please contact us on WhatsApp for now.' }, { status: 503 });
    const safe = (value: string) => value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char] || char);
    const rows = [['Name', name], ['Phone', phone], ['Event type', event], ['Event date', date || 'Not fixed'], ['Approx. guests', guests || 'Not specified'], ['Location', location || 'Not decided'], ['Additional details', notes || 'None']];
    const html = rows.map(([label, value]) => `<tr><td style="padding:10px;border-bottom:1px solid #eee;font-weight:600">${safe(label)}</td><td style="padding:10px;border-bottom:1px solid #eee;white-space:pre-wrap">${safe(value)}</td></tr>`).join('');
    const mail = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'ALANKARI EVENTS <onboarding@resend.dev>', to: [recipient], subject: `New event enquiry — ${name} (${event})`, html: `<div style="font-family:Arial,sans-serif;color:#302a24;max-width:640px;margin:auto"><h2 style="color:#a88755">New ALANKARI EVENTS enquiry</h2><p>A visitor submitted the website enquiry form.</p><table style="width:100%;border-collapse:collapse">${html}</table></div>`, text: rows.map(([label, value]) => `${label}: ${value}`).join('\n') }),
    });
    if (!mail.ok) { console.error('Resend email error:', await mail.text()); return NextResponse.json({ error: 'We could not send your enquiry right now. Please try again or contact us on WhatsApp.' }, { status: 502 }); }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Enquiry submission error:', error);
    return NextResponse.json({ error: 'Unable to process your enquiry. Please try again.' }, { status: 500 });
  }
}

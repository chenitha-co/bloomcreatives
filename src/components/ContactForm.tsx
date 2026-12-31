"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SUPABASE_URL, supabaseHeaders } from "@/lib/supabase-public";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("Sending your enquiry securely…");
    try {
      if (!SUPABASE_URL || !supabaseHeaders.apikey) {
        throw new Error("The enquiry form is temporarily unavailable. Please email bloom.creativesss@gmail.com.");
      }
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service.trim(),
        message: form.message.trim()
      };
      const dbResponse = await fetch(`${SUPABASE_URL}/rest/v1/client_requests`, {
        method: "POST",
        headers: { ...supabaseHeaders, Prefer: "return=minimal" },
        body: JSON.stringify(payload)
      });
      if (!dbResponse.ok) {
        throw new Error("Your enquiry could not be saved. Please try again or email bloom.creativesss@gmail.com.");
      }

      const emailResponse = await fetch(`${SUPABASE_URL}/functions/v1/send-contact-email`, {
        method: "POST",
        headers: supabaseHeaders,
        body: JSON.stringify(payload)
      });
      const emailBody = await emailResponse.json().catch(() => ({}));
      setForm({ name: "", email: "", service: "", message: "" });
      setStatus(emailResponse.ok && emailBody.success
        ? "Thank you — your enquiry has been sent successfully."
        : "Your enquiry has been received. The studio email alert is temporarily unavailable.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-form-heading"><p className="eyebrow">START A CONVERSATION</p><h2>Tell me about<br/><span>your idea.</span></h2></div>
    <label>Your name<input required minLength={2} maxLength={80} autoComplete="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"/></label>
    <label>Email address<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
    <label>What do you need?<select required value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option value="">Select a service</option><option>Logo Design</option><option>Social Media Story</option><option>Flyer Design</option><option>Poster Design</option><option>YouTube Thumbnail</option><option>Banner Design</option><option>CV Design</option><option>Business Card (2 Sides)</option><option>Clothing Brand Design</option><option>Website Design</option><option>Brand identity & logo design</option><option>Digital template</option><option>Other / Collaboration</option></select></label>
    <label>Project details<textarea required minLength={10} maxLength={2000} rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="A little about your idea, goals and timeline…"/></label>
    <button className="contact-submit" type="submit" disabled={busy}>{busy ? "SENDING…" : "SEND ENQUIRY"} <Send size={16}/></button>
    <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
  </form>;
}

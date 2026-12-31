"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { SUPABASE_URL, supabaseHeaders } from "@/lib/supabase-public";

type Feedback = { id: string; name: string; rating: number; feedback: string; created_at: string };

export default function FeedbackWall() {
  const [rows, setRows] = useState<Feedback[]>([]);
  const [form, setForm] = useState({ name: "", email: "", rating: "5", feedback: "" });
  const [status, setStatus] = useState("Loading approved feedback…");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${SUPABASE_URL}/rest/v1/client_feedback?select=id,name,rating,feedback,created_at&approved=eq.true&order=created_at.desc`, {
      headers: { apikey: supabaseHeaders.apikey, Authorization: supabaseHeaders.Authorization }
    }).then(async response => {
      if (!response.ok) throw new Error("Feedback is temporarily unavailable.");
      return response.json() as Promise<Feedback[]>;
    }).then(data => {
      if (!active) return;
      setRows(data);
      setStatus(data.length ? "" : "No approved feedback has been shared yet. Be the first to leave a note.");
    }).catch(() => {
      if (active) setStatus("Feedback is temporarily unavailable. Please try again later.");
    });
    return () => { active = false; };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("Submitting your feedback for review…");
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/client_feedback`, {
        method: "POST",
        headers: { ...supabaseHeaders, Prefer: "return=minimal" },
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), rating: Number(form.rating), feedback: form.feedback.trim(), approved: false })
      });
      if (!response.ok) {
        const body = await response.text();
        throw new Error(body.includes("JWT") ? "Could not connect securely. Please refresh and try again." : "Your feedback could not be submitted. Please check your details and try again.");
      }
      const emailResponse = await fetch(`${SUPABASE_URL}/functions/v1/send-feedback-email`, {
        method: "POST",
        headers: supabaseHeaders,
        body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), rating: Number(form.rating), feedback: form.feedback.trim() })
      });
      const emailBody = await emailResponse.json().catch(() => ({}));
      setForm({ name: "", email: "", rating: "5", feedback: "" });
      setStatus(emailResponse.ok && emailBody.success
        ? "Thank you! Your feedback has been submitted for approval."
        : "Thank you! Your feedback has been submitted for approval. The studio email alert is temporarily unavailable.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="feedback-wall">
    <div className="approved-feedback">
      {rows.map(row => <article className="approved-feedback-card" key={row.id}>
        <div className="feedback-stars" aria-label={`${row.rating} out of 5 stars`}>{Array.from({length:5},(_,i)=><Star key={i} size={14} fill={i<row.rating?"currentColor":"none"}/>)}</div>
        <p>“{row.feedback}”</p><strong>{row.name}</strong><time>{new Date(row.created_at).toLocaleDateString("en",{year:"numeric",month:"short"})}</time>
      </article>)}
      {!rows.length && <p className="feedback-load-status">{status}</p>}
    </div>
    <form className="feedback-form" onSubmit={submit}>
      <p className="eyebrow">SHARE YOUR EXPERIENCE</p><h2>Your words<br/><span>matter.</span></h2>
      <label>Your name<input required minLength={1} maxLength={80} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>
      <label>Email address<input required type="email" maxLength={254} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Rating<select value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})}><option value="5">5 — Excellent</option><option value="4">4 — Very good</option><option value="3">3 — Good</option><option value="2">2 — Fair</option><option value="1">1 — Needs improvement</option></select></label>
      <label>Your feedback<textarea required minLength={10} maxLength={1200} rows={5} value={form.feedback} onChange={e=>setForm({...form,feedback:e.target.value})} placeholder="Tell us about your experience…"/></label>
      <button className="contact-submit" type="submit" disabled={busy}>{busy?"SUBMITTING…":"SUBMIT FEEDBACK"} <ArrowUpRight size={16}/></button>
      <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
      <p className="feedback-privacy-note">Your feedback is reviewed by the studio before it appears publicly. Your email address will not be displayed.</p>
    </form>
  </div>;
}

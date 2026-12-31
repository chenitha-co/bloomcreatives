"use client";

import { useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "@/lib/supabase-public";

type Feedback = { id: string; name: string; email: string | null; rating: number; feedback: string; approved: boolean; created_at: string };
type RequestRow = { id: string; name: string; email: string | null; phone: string | null; service: string | null; budget: string | null; message: string; status: string; created_at: string };

let client: SupabaseClient | null = null;
function getClient() {
  if (!client && SUPABASE_URL && SUPABASE_ANON_KEY) client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return client;
}

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadDashboard(supabase: SupabaseClient) {
    const { data: role, error: roleError } = await supabase.from("admin_users").select("user_id").maybeSingle();
    if (roleError || !role) throw new Error("This account does not have BLOOM administrator access.");
    const [f, r] = await Promise.all([
      supabase.from("client_feedback").select("id,name,email,rating,feedback,approved,created_at").order("created_at", { ascending: false }),
      supabase.from("client_requests").select("id,name,email,phone,service,budget,message,status,created_at").order("created_at", { ascending: false })
    ]);
    if (f.error || r.error) throw new Error("Could not load the admin dashboard. Please check the database permissions.");
    setFeedback((f.data ?? []) as Feedback[]);
    setRequests((r.data ?? []) as RequestRow[]);
  }

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getClient();
    if (!supabase) { setStatus("Admin login is not configured yet."); return; }
    setBusy(true); setStatus("Signing in…");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error || !data.user) throw new Error("Email or password is incorrect.");
      await loadDashboard(supabase);
      setUserEmail(data.user.email ?? email);
      setStatus("");
    } catch (e) {
      await supabase.auth.signOut();
      setStatus(e instanceof Error ? e.message : "Unable to sign in.");
    } finally { setBusy(false); }
  }

  async function refresh() {
    const supabase = getClient();
    if (!supabase) return;
    setBusy(true);
    try { await loadDashboard(supabase); setStatus("Dashboard updated."); }
    catch (e) { setStatus(e instanceof Error ? e.message : "Unable to refresh."); }
    finally { setBusy(false); }
  }

  async function approve(id: string, approved: boolean) {
    const supabase = getClient();
    if (!supabase) return;
    setBusy(true); setStatus("Updating feedback…");
    const { error } = await supabase.from("client_feedback").update({ approved }).eq("id", id);
    if (error) setStatus("Could not update feedback approval.");
    else { await loadDashboard(supabase); setStatus(approved ? "Feedback approved." : "Feedback hidden."); }
    setBusy(false);
  }

  async function updateRequest(id: string, nextStatus: string) {
    const supabase = getClient();
    if (!supabase) return;
    setBusy(true); setStatus("Updating request…");
    const { error } = await supabase.from("client_requests").update({ status: nextStatus }).eq("id", id);
    if (error) setStatus("Could not update request status.");
    else { await loadDashboard(supabase); setStatus("Request status updated."); }
    setBusy(false);
  }

  async function signOut() {
    const supabase = getClient();
    if (supabase) await supabase.auth.signOut();
    setUserEmail(""); setFeedback([]); setRequests([]); setPassword(""); setStatus("");
  }

  if (!userEmail) return <main className="inner-page ot admin-page">
    <section className="section-wrap admin-login-wrap">
      <p className="eyebrow">BLOOM CREATIVES / PRIVATE AREA</p>
      <h1>Studio<br/><span>Admin.</span></h1>
      <form className="contact-form admin-login" onSubmit={signIn}>
        <label>Administrator email<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Admin email"/></label>
        <label>Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/></label>
        <button className="contact-submit" type="submit" disabled={busy}>{busy ? "SIGNING IN…" : "SIGN IN"}</button>
        <p className="contact-form-status" role="status">{status}</p>
      </form>
    </section>
  </main>;

  return <main className="inner-page ot admin-page">
    <section className="section-wrap admin-dashboard">
      <div className="admin-heading"><div><p className="eyebrow">BLOOM CREATIVES / PRIVATE AREA</p><h1>Studio<br/><span>Dashboard.</span></h1><p>{userEmail}</p></div><div className="admin-actions"><button className="contact-submit" onClick={refresh} disabled={busy}>REFRESH</button><button className="contact-submit" onClick={signOut}>SIGN OUT</button></div></div>
      <p className="contact-form-status" role="status">{status}</p>
      <section className="admin-section"><p className="eyebrow">CLIENT FEEDBACK · {feedback.length}</p>
        {!feedback.length && <p>No feedback submissions yet.</p>}
        {feedback.map(item=><article className="admin-record" key={item.id}><div><h2>{item.name} · {item.rating}/5</h2><p>{item.feedback}</p><small>{item.email ?? "No email"} · {new Date(item.created_at).toLocaleString()}</small></div><div className="admin-actions"><strong>{item.approved ? "APPROVED" : "PENDING"}</strong><button className="contact-submit" disabled={busy} onClick={()=>approve(item.id,!item.approved)}>{item.approved ? "HIDE" : "APPROVE"}</button></div></article>)}
      </section>
      <section className="admin-section"><p className="eyebrow">CLIENT REQUESTS · {requests.length}</p>
        {!requests.length && <p>No client requests yet.</p>}
        {requests.map(item=><article className="admin-record" key={item.id}><div><h2>{item.name}</h2><p>{item.message}</p><small>{item.email ?? "No email"}{item.phone ? " · "+item.phone : ""} · {item.service ?? "No service"} · {new Date(item.created_at).toLocaleString()}</small></div><select aria-label={`Request status for ${item.name}`} value={item.status} disabled={busy} onChange={e=>updateRequest(item.id,e.target.value)}><option value="new">New</option><option value="in_progress">In progress</option><option value="completed">Completed</option><option value="archived">Archived</option></select></article>)}
      </section>
    </section>
  </main>;
}

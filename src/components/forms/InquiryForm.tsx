"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { experiences } from "@/data/content";
import { dayTrips } from "@/data/day-trips";
import { trekRoutes } from "@/data/trek-routes";
import { trekExperienceOptions, tripStyleOptions } from "@/lib/trek-planning";

export function InquiryForm({ initialExperience = "", allowLocalSave = false }: { initialExperience?: string; allowLocalSave?: boolean }) {
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  const [conflict, setConflict] = useState(false);
  const resultPanel = useRef<HTMLElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const routeOptions = [...new Set([...trekRoutes.map(item => item.name), ...experiences.map(item => item.title), ...dayTrips.map(item => item.title)])];
  const requestId = useRef("");
  const sending = useRef(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { if (receipt) resultPanel.current?.focus(); }, [receipt]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || !allowLocalSave) return;
    sending.current = true;
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    requestId.current ||= crypto.randomUUID();
    setPending(true);
    setError("");
    setConflict(false);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, id: requestId.current }),
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 409 && result.code === "previous_version_saved") setConflict(true);
        setError(typeof result.error === "string" ? result.error : "We could not confirm the local save. Your entries are still in the form. Try again.");
        return;
      }
      if (response.status !== 201 || result.id !== requestId.current) throw new Error("Unconfirmed receipt");
      setReceipt(result.id);
    } catch {
      setError("We could not confirm the local save. Your entries are still in the form. Retry with the same details to avoid creating a duplicate.");
    } finally { sending.current = false; setPending(false); }
  }

  return <>
    <p className="form-note" id="inquiry-notice">{allowLocalSave ? "Local website preview. Submitting saves your details on this computer only. Nothing is emailed to AweEscapes. Use sample details while testing; records are stored outside public assets." : "Enquiry form preview. Submission is disabled on this hosted website. Please do not enter personal information. No details will be stored or sent."}</p>
    <noscript><p>JavaScript is needed to submit this local form. No information will be sent while it is disabled.</p></noscript>
    {receipt ? <section ref={resultPanel} tabIndex={-1} className="preview-result" role="status"><h3>Your inquiry was saved locally.</h3><p>No email or team notification has been sent.</p><p className="muted">Reference: {receipt}</p><button className="text-link" type="button" onClick={() => { setReceipt(""); requestId.current = ""; }}>Start another inquiry</button></section> :
    <form onSubmit={submit} aria-describedby="inquiry-notice" aria-busy={pending}>
      <fieldset disabled={!allowLocalSave || !ready || pending} className="form-grid"><legend className="sr-only">Your trip ideas</legend>
        <p className="form-section-title full">01 · Your trip</p>
        <label className="field full">Experience or destination<input name="experience" list="experience-options" defaultValue={initialExperience} maxLength={150} placeholder="Choose a route or tell us your idea" /><datalist id="experience-options">{routeOptions.map(title => <option key={title} value={title} />)}</datalist></label>
        <label className="field">Approximate dates<input name="dates" placeholder="For example, spring — or not sure yet" maxLength={100} /></label>
        <label className="field">Number of travelers<input name="travelers" type="number" min={1} max={100} inputMode="numeric" placeholder="Not sure yet" /></label>
        <label className="field">Preferred duration<input name="duration" placeholder="How much time do you have?" maxLength={100} /></label>
        <label className="field">Budget preferences<input name="budget" placeholder="Optional, include your currency" maxLength={100} /></label>
        <div className="full form-section-title"><p>02 · Your trekking preferences (optional)</p><p className="form-section-help">Skip these if you are not planning a trek. Preferences help shape a discussion; they do not establish fitness or confirm a group departure.</p></div>
        <label className="field">Previous trekking experience<select name="trekExperience" defaultValue=""><option value="">Choose if relevant</option>{trekExperienceOptions.map(value => <option key={value}>{value}</option>)}</select></label>
        <label className="field">Preferred trip style<select name="tripStyle" defaultValue=""><option value="">Choose if relevant</option>{tripStyleOptions.map(value => <option key={value}>{value}</option>)}</select></label>
        <label className="field full">What would you love to experience? (required)<textarea name="message" required maxLength={3000} placeholder="Tell us about your interests, pace, and questions. Please leave out sensitive personal information." /></label>
        <p className="form-section-title full">03 · Contact details (sample data only)</p>
        <label className="field">Name (required)<input name="name" autoComplete="off" required maxLength={100} /></label>
        <label className="field">Email (required)<input name="email" type="email" autoComplete="off" required maxLength={254} /></label>
        <label className="field">Phone or WhatsApp<input name="phone" type="tel" autoComplete="off" maxLength={40} placeholder="Optional sample number" /></label>
        <div hidden aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full"><p className="muted text-sm">{allowLocalSave ? "Required: name, email, and trip ideas. This form saves a local test inquiry only." : "Submission disabled on this website."}</p><button ref={submitButton} className="button" type="submit">{!allowLocalSave ? "Enquiries not enabled" : pending ? "Saving locally…" : "Save local inquiry"} <span aria-hidden="true">↗</span></button></div>
      </fieldset>
      {error && <div className="form-note mt-6"><p role="alert">{error}</p>{conflict && <><p>The earlier test record stays unchanged. If you want a separate test enquiry with these edited details, prepare one here and then submit it.</p><button type="button" className="text-link" style={{whiteSpace:"normal",textAlign:"left"}} onClick={() => { requestId.current = ""; setConflict(false); setError(""); submitButton.current?.focus(); }}>Prepare separate local enquiry</button></>}</div>}
    </form>}
  </>;
}


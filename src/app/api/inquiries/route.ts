import { mkdir, readFile, open, link, unlink } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { NextResponse } from "next/server";
import { trekExperienceOptions, tripStyleOptions } from "@/lib/trek-planning";

export const runtime = "nodejs";
const fields = ["name", "email", "experience", "dates", "travelers", "duration", "budget", "phone", "message", "trekExperience", "tripStyle"] as const;

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_LOCAL_INQUIRIES !== "true") {
    return NextResponse.json({ error: "Local inquiry saving is disabled. Enable it for local testing or connect a production inquiry service." }, { status: 503 });
  }
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return NextResponse.json({ error: "Please submit from this website." }, { status: 403 });
  const body = await request.text();
  if (body.length > 16000) return NextResponse.json({ error: "Your inquiry is too long." }, { status: 413 });
  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    data = parsed as Record<string, unknown>;
  } catch { return NextResponse.json({ error: "We could not read the inquiry. Please try again." }, { status: 400 }); }
  if (data.website) return NextResponse.json({ error: "Unable to save this inquiry." }, { status: 400 });
  if (typeof data.id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(data.id)) return NextResponse.json({ error: "Please reload the form and try again." }, { status: 400 });
  if (fields.some(field => data[field] !== undefined && typeof data[field] !== "string")) {
    return NextResponse.json({ error: "Check the form fields and try again." }, { status: 400 });
  }
  const inquiry = Object.fromEntries(fields.map(field => [field, typeof data[field] === "string" ? data[field].trim() : ""])) as Record<typeof fields[number], string>;
  if (!inquiry.name || inquiry.name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) || inquiry.email.length > 254 || !inquiry.message || inquiry.message.length > 3000 || inquiry.experience.length > 150 || inquiry.dates.length > 100 || inquiry.duration.length > 100 || inquiry.budget.length > 100 || inquiry.phone.length > 40 || (inquiry.travelers && (!/^\d+$/.test(inquiry.travelers) || Number(inquiry.travelers) < 1 || Number(inquiry.travelers) > 100))) {
    return NextResponse.json({ error: "Check your name, email, trip ideas, and traveler count. Your entries are still in the form." }, { status: 400 });
  }
  for (const [field, options] of [["trekExperience", trekExperienceOptions], ["tripStyle", tripStyleOptions]] as const) {
    if (data[field] !== undefined && (typeof data[field] !== "string" || (inquiry[field] && !(options as readonly string[]).includes(inquiry[field])))) {
      return NextResponse.json({ error: "Choose a listed trekking preference or leave it blank." }, { status: 400 });
    }
  }
  const folder = path.join(process.cwd(), ".local", "inquiries");
  const file = path.join(folder, `${data.id}.json`);
  const temporary = path.join(folder, `.${randomUUID()}.pending`);
  let temporaryCreated = false;
  try {
    await mkdir(folder, { recursive: true });
    // Publish a complete file without overwriting an earlier submission.
    // Concurrent retries can only see the completed record, never a partial JSON file.
    const handle = await open(temporary, "wx", 0o600);
    temporaryCreated = true;
    try {
      await handle.writeFile(JSON.stringify({ id: data.id, createdAt: new Date().toISOString(), ...inquiry }, null, 2));
      await handle.sync();
    } finally { await handle.close(); }
    try {
      await link(temporary, file);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      const previous = JSON.parse(await readFile(file, "utf8"));
      if (previous.id !== data.id || fields.some(field => (previous[field] ?? "") !== inquiry[field])) {
        return NextResponse.json({ code: "previous_version_saved", error: "An earlier version of this test enquiry was saved locally. Your edited version was not saved." }, { status: 409 });
      }
    }
    return NextResponse.json({ id: data.id, message: "Saved on this computer only. No email or team notification has been sent." }, { status: 201 });
  } catch (error) {
    console.error("Local inquiry storage failed", (error as NodeJS.ErrnoException).code);
    return NextResponse.json({ error: "We could not confirm the local save. Your entries are still in the form; please try again." }, { status: 500 });
  } finally {
    if (temporaryCreated) {
      try { await unlink(temporary); }
      catch (error) { console.error("Local inquiry temporary file cleanup failed", (error as NodeJS.ErrnoException).code); }
    }
  }
}

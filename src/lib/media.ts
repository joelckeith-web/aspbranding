import fs from "fs";
import path from "path";

// Every public video on youtube.com/@aspbranding. videos.json holds the list
// and the on-page descriptions; transcripts/{id}.json holds the full transcript.
const DIR = path.join(process.cwd(), "content/media");

export interface MediaVideo {
  id: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  uploadDate: string;
  seconds: number;
  kind: "video" | "short";
  topic: string;
}

export interface MediaParagraph {
  seconds: number;
  text: string;
}

export function getMediaVideos(): MediaVideo[] {
  return JSON.parse(fs.readFileSync(path.join(DIR, "videos.json"), "utf8"));
}

export function getMediaTranscript(id: string): MediaParagraph[] {
  const file = path.join(DIR, "transcripts", `${id}.json`);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
}

export function clock(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(Math.floor(total % 60)).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

export function isoDuration(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${total % 60}S`;
}

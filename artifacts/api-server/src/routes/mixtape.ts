import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PODCAST_DATA_DIR = path.resolve(__dirname, "../../../podcast-data");
const INDEX_PATH = path.join(PODCAST_DATA_DIR, "index.json");

const router = Router();

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY environment variable is not set");
  }
  return new Anthropic({ apiKey });
}

interface PodcastEntry {
  title: string;
  filename: string;
  word_count: number;
  date: string;
  description: string;
  guest: string;
  post_url?: string;
}

interface PodcastIndex {
  podcasts: PodcastEntry[];
}

function loadIndex(): PodcastIndex {
  const raw = fs.readFileSync(INDEX_PATH, "utf-8");
  return JSON.parse(raw) as PodcastIndex;
}

function loadTranscript(filename: string): string {
  const fullPath = path.join(PODCAST_DATA_DIR, filename);
  return fs.readFileSync(fullPath, "utf-8");
}

function parseFrontmatterUrl(transcript: string): string {
  const block = transcript.match(/^---\n([\s\S]*?)\n---/);
  if (!block) return "";
  const line = block[1].match(/^youtube_url:\s*"?([^"\n]+)"?\s*$/m);
  return line ? line[1].trim() : "";
}

function sampleTranscript(transcript: string, maxChars = 4000): string {
  if (transcript.length <= maxChars) return transcript;

  // Always preserve the YAML frontmatter
  const fmEnd = transcript.indexOf("\n---", 4);
  const frontmatter = fmEnd > -1 ? transcript.slice(0, fmEnd + 4) : "";
  const body = fmEnd > -1 ? transcript.slice(fmEnd + 4) : transcript;

  const available = maxChars - frontmatter.length;
  if (body.length <= available) return transcript;

  const chunk = Math.floor(available / 3);
  const mid = Math.floor(body.length / 2);

  const part1 = body.slice(0, chunk);
  const part2 = body.slice(mid - Math.floor(chunk / 2), mid + Math.floor(chunk / 2));
  const part3 = body.slice(-chunk);

  return frontmatter + "\n" + part1 + "\n\n[…excerpt…]\n\n" + part2 + "\n\n[…excerpt…]\n\n" + part3;
}

interface RoutedEpisode {
  filename: string;
  reason: string;
}

async function routeEpisodes(
  client: Anthropic,
  profile: string,
  mood: string,
  index: PodcastIndex,
): Promise<RoutedEpisode[]> {
  const indexSummary = index.podcasts
    .map(
      (p, i) =>
        `${i + 1}. filename: "${p.filename}" | guest: "${p.guest}" | title: "${p.title}" | description: "${p.description}" | date: ${p.date}`,
    )
    .join("\n");

  const prompt = `You are a thoughtful curator helping someone find podcast episodes that will resonate with them deeply.

User profile: ${profile}
User's current mood: ${mood}

Here is the catalog of available episodes:
${indexSummary}

Pick exactly 5 episodes whose guests and topics are most likely to speak to this specific person right now, given their profile and mood. Think about who they are, what they might need to hear, and which voices would land.

Return a JSON array of exactly 5 objects. Each object must have:
- "filename": the exact filename string from the catalog
- "reason": one sentence explaining why this episode is right for this person right now

Return ONLY the JSON array, no other text, no markdown code blocks.`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as RoutedEpisode[];
}

interface MixtapeTrack {
  track_number: number;
  guest_name: string;
  episode_title: string;
  quote: string;
  timestamp: string;
  post_url: string;
  liner_note: string;
}

async function curateQuotes(
  client: Anthropic,
  profile: string,
  mood: string,
  episodes: Array<{ filename: string; reason: string; transcript: string; meta: PodcastEntry }>,
): Promise<MixtapeTrack[]> {
  const transcriptBlock = episodes
    .map(
      (ep, i) =>
        `=== EPISODE ${i + 1}: ${ep.meta.title} (guest: ${ep.meta.guest}) ===\nTrack number: ${i + 1}\nReason selected: ${ep.reason}\n\n${sampleTranscript(ep.transcript)}`,
    )
    .join("\n\n");

  const prompt = `You are a warm, perceptive curator assembling a personalized podcast quote mixtape for someone.

User profile: ${profile}
User's current mood: ${mood}

Here are 5 podcast transcripts. Speaker lines are formatted as **Speaker Name** (HH:MM:SS): text.

Your job: find the single most resonant quote from each episode for this specific person. A quote should feel like it was said just for them — the kind of thing that makes you stop and screenshot it.

${transcriptBlock}

Return a JSON array of exactly 5 track objects. Each must have:
- "track_number": the integer track number shown in the episode header (1-5)
- "guest_name": the speaker's name (not Lenny)
- "episode_title": the full episode title
- "quote": exact verbatim words from the transcript, 1-3 sentences, from a non-Lenny speaker
- "timestamp": the exact timestamp from the speaker line in format HH:MM:SS
- "liner_note": one warm sentence explaining why this quote is on this person's mix — written as if whispering to a friend

Return ONLY the JSON array, no other text, no markdown code blocks.`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as MixtapeTrack[];
}

router.post("/mixtape", async (req, res) => {
  const { profile, mood } = req.body as { profile?: string; mood?: string };

  if (!profile || !mood) {
    res.status(400).json({ error: "Both profile and mood are required." });
    return;
  }

  let client: Anthropic;
  try {
    client = getClient();
  } catch {
    res.status(500).json({ error: "ANTHROPIC_API_KEY is not configured." });
    return;
  }

  let index: PodcastIndex;
  try {
    index = loadIndex();
  } catch {
    res.status(500).json({ error: "Could not load podcast index." });
    return;
  }

  try {
    const routed = await routeEpisodes(client, profile, mood, index);

    const allowedFilenames = new Set(index.podcasts.map((p) => p.filename));

    const episodes = routed
      .filter((r) => allowedFilenames.has(r.filename))
      .map((r) => {
        const transcript = loadTranscript(r.filename);
        const meta = index.podcasts.find((p) => p.filename === r.filename)!;
        const episodeUrl = meta.post_url || parseFrontmatterUrl(transcript);
        return { filename: r.filename, reason: r.reason, transcript, meta, episodeUrl };
      });

    if (episodes.length === 0) {
      res.status(500).json({ error: "No valid episodes were selected." });
      return;
    }

    const rawTracks = await curateQuotes(client, profile, mood, episodes);

    const tracks = rawTracks.map((track) => {
      const episodeIndex = track.track_number - 1;
      const ep = episodes[episodeIndex] ?? episodes[0];
      return { ...track, post_url: ep.episodeUrl };
    });

    res.json({ tracks });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: `Failed to generate mixtape: ${message}` });
  }
});

export default router;

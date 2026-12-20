import { getCollection } from "astro:content";
import { withBase } from "@data/site";

export type SectionLayout = "full-width" | "text-left" | "text-right";

export interface ProjectSection {
  heading?: string;
  text?: string;
  imageUrl?: string;
  layout?: SectionLayout;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  year: number;
  tags: string[];
  coverImageUrl: string;
  contentSections: ProjectSection[];
}

export interface Artwork {
  slug: string;
  title: string;
  description: string;
  year: number;
  tags: string[];
  imageUrl: string;
}

function cleanTags(tags: string[] | undefined): string[] {
  return (tags ?? [])
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && t !== ".");
}

function resolveMedia(
  uploaded?: string | null,
  externalUrl?: string | null,
): string {
  const ext = externalUrl?.trim();
  if (ext) return withBase(ext);
  const up = uploaded?.trim();
  if (!up) return "";
  if (up.startsWith("http://") || up.startsWith("https://")) return up;
  if (up.startsWith("/")) return withBase(up);
  return withBase(`/images/portfolio/${up}`);
}

export async function getAllProjects(): Promise<Project[]> {
  const entries = await getCollection("projects");
  return entries
    .map((entry) => ({
      slug: entry.id,
      title: entry.data.title,
      description: entry.data.description ?? "",
      year: entry.data.year,
      tags: cleanTags(entry.data.tags),
      coverImageUrl: resolveMedia(
        entry.data.coverImage,
        entry.data.coverImageUrl,
      ),
      contentSections: (entry.data.contentSections ?? []).map((sec) => ({
        heading: sec.heading || undefined,
        text: sec.text || undefined,
        imageUrl: resolveMedia(sec.image, sec.imageUrl) || undefined,
        layout: sec.layout ?? "full-width",
      })),
    }))
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug);
}

export async function getOtherProjects(
  currentSlug: string,
  limit = 3,
): Promise<Project[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.slug !== currentSlug).slice(0, limit);
}

export async function getAllArtworks(): Promise<Artwork[]> {
  const entries = await getCollection("artworks");
  return entries
    .map((entry) => ({
      slug: entry.id,
      title: entry.data.title,
      description: entry.data.description ?? "",
      year: entry.data.year,
      tags: cleanTags(entry.data.tags),
      imageUrl: resolveMedia(entry.data.image, entry.data.imageUrl),
    }))
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
}

export async function getArtworkBySlug(
  slug: string,
): Promise<Artwork | undefined> {
  const all = await getAllArtworks();
  return all.find((a) => a.slug === slug);
}

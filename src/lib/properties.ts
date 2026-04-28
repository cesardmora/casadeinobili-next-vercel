import rawProperties from "@/data/properties.json";

export type Property = {
  id: number;
  name: string;
  slug: string;
  century: string | null;
  tagline: string | null;
  description: string | null;
  longDescription: string | null;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  imageUrl: string | null;
  airbnbUrl: string | null;
  galleryImages: string[];
  amenities: string[];
  location: string | null;
  isPublished: boolean;
  isComingSoon: boolean;
  sortOrder: number;
  createdAt: string | null;
  updatedAt: string | null;
};

type RawProperty = {
  id: number | string;
  name: string;
  slug: string;
  century?: string | null;
  tagline?: string | null;
  description?: string | null;
  long_description?: string | null;
  guests?: number | string | null;
  bedrooms?: number | string | null;
  bathrooms?: number | string | null;
  image_url?: string | null;
  airbnb_url?: string | null;
  gallery_images?: string | string[] | null;
  amenities?: string | string[] | null;
  location?: string | null;
  is_published?: number | string | boolean;
  is_coming_soon?: number | string | boolean;
  sort_order?: number | string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

function parseJsonArray(value: string | string[] | null | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function bool(value: number | string | boolean | undefined) {
  return value === true || value === 1 || value === "1";
}

function preferWebp(path: string | null | undefined) {
  if (!path || /^https?:\/\//.test(path)) return path || null;
  return path.replace(/\.(jpe?g|png)$/i, ".webp");
}

function normalizeProperty(property: RawProperty): Property {
  return {
    id: Number(property.id),
    name: property.name,
    slug: property.slug,
    century: property.century || null,
    tagline: property.tagline || null,
    description: property.description || null,
    longDescription: property.long_description || null,
    guests: Number(property.guests || 0),
    bedrooms: Number(property.bedrooms || 0),
    bathrooms: Number(property.bathrooms || 0),
    imageUrl: preferWebp(property.image_url),
    airbnbUrl: property.airbnb_url || null,
    galleryImages: parseJsonArray(property.gallery_images).map(preferWebp).filter(Boolean) as string[],
    amenities: parseJsonArray(property.amenities),
    location: property.location || null,
    isPublished: bool(property.is_published),
    isComingSoon: bool(property.is_coming_soon),
    sortOrder: Number(property.sort_order || 0),
    createdAt: property.created_at || null,
    updatedAt: property.updated_at || null,
  };
}

export const properties = (rawProperties as RawProperty[])
  .map(normalizeProperty)
  .sort((a, b) => a.sortOrder - b.sortOrder);

export const publishedProperties = properties.filter((property) => property.isPublished);

export const availableProperties = publishedProperties.filter((property) => !property.isComingSoon);

export function getPropertyBySlug(slug: string) {
  return publishedProperties.find((property) => property.slug === slug);
}

export function guestSummary(property: Property) {
  const parts = [];
  if (property.guests) parts.push(`${property.guests} guests`);
  if (property.bedrooms) parts.push(`${property.bedrooms} rooms`);
  return parts.join(" · ");
}

export function assetPath(path: string | null | undefined) {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return path.startsWith("/") ? path : `/${path}`;
}


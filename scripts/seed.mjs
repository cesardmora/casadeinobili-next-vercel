import fs from "node:fs/promises";
import pg from "pg";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.POSTGRES_SSL === "false" ? false : { rejectUnauthorized: false },
});

const schema = await fs.readFile(new URL("../database/schema/schema.sql", import.meta.url), "utf8");
const data = JSON.parse(await fs.readFile(new URL("../database/seed/current-data.json", import.meta.url), "utf8"));

function json(value) {
  if (!value) return null;
  if (Array.isArray(value)) return JSON.stringify(value);
  try {
    return JSON.stringify(JSON.parse(value));
  } catch {
    return null;
  }
}

const client = await pool.connect();

try {
  await client.query("begin");
  await client.query(schema);

  for (const property of data.properties) {
    await client.query(
      `insert into properties
        (id, name, slug, century, tagline, description, long_description, guests, bedrooms, bathrooms, image_url, gallery_images, amenities, location,
         is_published, is_coming_soon, sort_order, airbnb_url, created_at, updated_at)
       values
        ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12::jsonb,$13::jsonb,$14,$15,$16,$17,$18,$19,$20)
       on conflict (id) do update set
        name = excluded.name,
        slug = excluded.slug,
        century = excluded.century,
        tagline = excluded.tagline,
        description = excluded.description,
        long_description = excluded.long_description,
        guests = excluded.guests,
        bedrooms = excluded.bedrooms,
        bathrooms = excluded.bathrooms,
        image_url = excluded.image_url,
        gallery_images = excluded.gallery_images,
        amenities = excluded.amenities,
        location = excluded.location,
        is_published = excluded.is_published,
        is_coming_soon = excluded.is_coming_soon,
        sort_order = excluded.sort_order,
        airbnb_url = excluded.airbnb_url,
        updated_at = excluded.updated_at`,
      [
        property.id,
        property.name,
        property.slug,
        property.century,
        property.tagline,
        property.description,
        property.long_description,
        property.guests,
        property.bedrooms,
        property.bathrooms,
        property.image_url,
        json(property.gallery_images),
        json(property.amenities),
        property.location,
        Boolean(Number(property.is_published)),
        Boolean(Number(property.is_coming_soon)),
        property.sort_order,
        property.airbnb_url,
        property.created_at,
        property.updated_at,
      ],
    );
  }

  for (const inquiry of data.contact_inquiries) {
    await client.query(
      `insert into contact_inquiries
        (id, name, email, phone, property_id, arrival_date, departure_date, guests, message, inquiry_type, status, ip_address, notes, created_at, updated_at)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       on conflict (id) do nothing`,
      [
        inquiry.id,
        inquiry.name,
        inquiry.email,
        inquiry.phone,
        inquiry.property_id,
        inquiry.arrival_date,
        inquiry.departure_date,
        inquiry.guests,
        inquiry.message,
        inquiry.inquiry_type,
        inquiry.status,
        inquiry.ip_address,
        inquiry.notes,
        inquiry.created_at,
        inquiry.updated_at,
      ],
    );
  }

  for (const subscriber of data.newsletter_subscribers) {
    await client.query(
      `insert into newsletter_subscribers (id, email, is_active, subscribed_at, unsubscribed_at, created_at, updated_at)
       values ($1,$2,$3,$4,$5,$6,$7)
       on conflict (email) do update set is_active = excluded.is_active, updated_at = excluded.updated_at`,
      [
        subscriber.id,
        subscriber.email,
        Boolean(Number(subscriber.is_active)),
        subscriber.subscribed_at,
        subscriber.unsubscribed_at,
        subscriber.created_at,
        subscriber.updated_at,
      ],
    );
  }

  await client.query("commit");
  console.log("Database seeded.");
} catch (error) {
  await client.query("rollback");
  console.error(error);
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}


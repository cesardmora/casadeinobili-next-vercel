create table if not exists properties (
  id integer primary key,
  name text not null,
  slug text not null unique,
  century text,
  tagline text,
  description text,
  long_description text,
  guests integer not null default 0,
  bedrooms integer not null default 0,
  bathrooms integer not null default 0,
  image_url text,
  gallery_images jsonb,
  amenities jsonb,
  location text,
  is_published boolean not null default false,
  is_coming_soon boolean not null default false,
  sort_order integer not null default 0,
  airbnb_url text,
  created_at timestamptz,
  updated_at timestamptz
);

create table if not exists contact_inquiries (
  id bigserial primary key,
  name text not null,
  email text not null,
  phone text,
  property_id integer references properties(id) on delete set null,
  arrival_date date,
  departure_date date,
  guests integer,
  message text not null,
  inquiry_type text not null default 'rental' check (inquiry_type in ('rental', 'wedding', 'dossier', 'other')),
  status text not null default 'pending' check (status in ('pending', 'replied', 'closed')),
  ip_address text,
  notes text,
  created_at timestamptz,
  updated_at timestamptz
);

create index if not exists contact_inquiries_status_index on contact_inquiries(status);
create index if not exists contact_inquiries_email_index on contact_inquiries(email);
create index if not exists contact_inquiries_created_at_index on contact_inquiries(created_at);

create table if not exists newsletter_subscribers (
  id bigserial primary key,
  email text not null unique,
  is_active boolean not null default true,
  subscribed_at timestamptz,
  unsubscribed_at timestamptz,
  created_at timestamptz,
  updated_at timestamptz
);

create index if not exists newsletter_subscribers_is_active_index on newsletter_subscribers(is_active);


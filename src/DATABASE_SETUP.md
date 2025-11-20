# Grant Expedition - Supabase Database Setup

This document outlines the database schema and setup instructions for the Grant Expedition travel booking website.

## Current Database Schema

Your database has been restructured with the following tables:

### Core Tables

#### 1. users
Base table for all users (clients and admins).

```sql
CREATE TABLE public.users (
  user_id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name          varchar(255),
  last_name           varchar(255),
  email               varchar(255) NOT NULL UNIQUE,
  phone               varchar(50),
  created_at          timestamptz NOT NULL DEFAULT now()
);
```

#### 2. client_users
Extended information for client users.

```sql
CREATE TABLE public.client_users (
  client_id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id             integer NOT NULL UNIQUE REFERENCES public.users(user_id) ON DELETE CASCADE,
  country             varchar(100),
  preferred_contact_method varchar(50)
);
```

#### 3. admin_users
Extended information for admin users.

```sql
CREATE TABLE public.admin_users (
  admin_id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id             integer NOT NULL UNIQUE REFERENCES public.users(user_id) ON DELETE CASCADE,
  role                varchar(100) NOT NULL,
  active              boolean NOT NULL DEFAULT true,
  last_login          timestamptz
);
```

### Content Tables

#### 4. tours
Safari tour packages and information.

```sql
CREATE TABLE public.tours (
  tour_id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name                varchar(255) NOT NULL,
  summary             text,
  description         text,
  base_price          numeric(12,2) NOT NULL DEFAULT 0.00,
  duration_days       integer,
  is_active           boolean NOT NULL DEFAULT true,
  is_featured         boolean NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
```

#### 5. destinations
Safari destinations and locations.

```sql
CREATE TABLE public.destinations (
  destination_id      integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name                varchar(255) NOT NULL,
  region              varchar(255),
  latitude            double precision,
  longitude           double precision,
  description         text,
  is_featured         boolean NOT NULL DEFAULT false
);
```

#### 6. tour_destinations
Many-to-many relationship between tours and destinations.

```sql
CREATE TABLE public.tour_destinations (
  tour_id             integer NOT NULL REFERENCES public.tours(tour_id) ON DELETE CASCADE,
  destination_id      integer NOT NULL REFERENCES public.destinations(destination_id) ON DELETE CASCADE,
  order_index         integer NOT NULL DEFAULT 0,
  PRIMARY KEY (tour_id, destination_id)
);
```

#### 7. testimonials
Customer reviews and testimonials (replaces old `reviews` table).

```sql
CREATE TABLE public.testimonials (
  testimonial_id      integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_name         varchar(255),
  rating              integer CHECK (rating >= 0 AND rating <= 5),
  text                text,
  source              varchar(255)
);
```

#### 8. media_assets
Images and media files for tours and other content.

```sql
CREATE TABLE public.media_assets (
  media_id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tour_id             integer REFERENCES public.tours(tour_id) ON DELETE CASCADE,
  file_url            varchar(1000) NOT NULL,
  file_type           varchar(100),
  order_index         integer NOT NULL DEFAULT 0,
  is_primary          boolean NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now()
);
```

### Communication Tables

#### 9. contact_messages
Contact form submissions (replaces old `ContactMessage` table).

```sql
CREATE TABLE public.contact_messages (
  contact_id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name          varchar(255),
  last_name           varchar(255),
  email               varchar(255),
  phone               varchar(50),
  message             text,
  created_at          timestamptz NOT NULL DEFAULT now(),
  handled_status      boolean NOT NULL DEFAULT false
);
```

#### 10. inquiries
Initial booking inquiries (replaces old `booking_inquiries` table).

```sql
CREATE TABLE public.inquiries (
  inquiry_id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tour_id             integer NOT NULL REFERENCES public.tours(tour_id) ON DELETE RESTRICT,
  client_id           integer NOT NULL REFERENCES public.client_users(client_id) ON DELETE RESTRICT,
  first_name          varchar(255),
  last_name           varchar(255),
  country             varchar(100),
  message             text,
  travel_date         timestamptz,
  source_page         varchar(255),
  status              varchar(50) NOT NULL DEFAULT 'new',
  created_at          timestamptz NOT NULL DEFAULT now()
);
```

### Booking Tables

#### 11. booking_requests
Full booking requests (replaces old `bookings` table).

```sql
CREATE TABLE public.booking_requests (
  booking_id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tour_id             integer NOT NULL REFERENCES public.tours(tour_id) ON DELETE RESTRICT,
  client_id           integer NOT NULL REFERENCES public.client_users(client_id) ON DELETE RESTRICT,
  num_adults          integer NOT NULL DEFAULT 1,
  num_children        integer NOT NULL DEFAULT 0,
  start_date          timestamptz,
  travel_end_date     timestamptz,
  special_requests    varchar(1000),
  accommodation_pref  varchar(255),
  booking_status      varchar(50) NOT NULL DEFAULT 'pending',
  notified            boolean NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now()
);
```

#### 12. submission_notes
Admin notes for booking requests.

```sql
CREATE TABLE public.submission_notes (
  note_id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_id          integer NOT NULL REFERENCES public.booking_requests(booking_id) ON DELETE CASCADE,
  admin_id            integer REFERENCES public.admin_users(admin_id) ON DELETE SET NULL,
  note_text           text NOT NULL,
  created_at          timestamptz NOT NULL DEFAULT now()
);
```

### Additional Tables

#### 13. team_members
Team member profiles.

```sql
CREATE TABLE public.team_members (
  team_id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name           varchar(255) NOT NULL,
  title               varchar(255),
  bio                 text,
  profile_media_id    integer REFERENCES public.media_assets(media_id) ON DELETE SET NULL
);
```

#### 14. site_settings
Site-wide configuration settings.

```sql
CREATE TABLE public.site_settings (
  setting_key         varchar(255) PRIMARY KEY,
  setting_value       text,
  updated_at          timestamptz NOT NULL DEFAULT now()
);
```

#### 15. faqs
Frequently asked questions.

```sql
CREATE TABLE public.faqs (
  faq_id              integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  question            text NOT NULL,
  answer              text,
  order_index         integer NOT NULL DEFAULT 0,
  is_active           boolean NOT NULL DEFAULT true
);
```

### Missing Tables (Need to be created)

See `MISSING_TABLES.sql` for the SQL to create these tables:

#### 16. meetings
Scheduled virtual meetings.

#### 17. newsletter_subscriptions
Email newsletter subscriptions.

## Table Name Changes

The application has been updated to work with your renamed tables:

| Old Table Name | New Table Name | Notes |
|----------------|----------------|-------|
| `ContactMessage` | `contact_messages` | Snake case naming |
| `bookings` | `booking_requests` | More descriptive name |
| `reviews` | `testimonials` | Simplified schema |
| `booking_inquiries` | `inquiries` | Shorter name |
| `contact_submissions` | `contact_messages` | Consistent naming |

## Setup Instructions

1. **Verify Supabase Project**
   - Ensure your Supabase project is created
   - Verify all tables above exist in your database

2. **Add Missing Tables**
   - Run the SQL in `MISSING_TABLES.sql` to create:
     - `meetings` table
     - `newsletter_subscriptions` table

3. **Configure Environment Variables**
   - Add to your `.env` file:
   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Verify Row Level Security (RLS)**
   - Ensure RLS is enabled on all tables
   - Verify policies allow:
     - Public INSERT for contact forms, inquiries, bookings
     - Authenticated SELECT for admin dashboard
     - Authenticated UPDATE for admin operations

5. **Add Sample Data**
   - Create at least one tour in the `tours` table
   - Add some destinations in the `destinations` table
   - Link them in `tour_destinations` table

6. **Test the Connection**
   - Try submitting a contact form
   - Submit a review
   - Create a booking inquiry
   - Check the Supabase dashboard to verify data is saved

## Features Connected to Supabase

✅ **Contact Form** - Stores submissions in `contact_messages` table  
✅ **Reviews System** - Stores reviews in `testimonials` table  
✅ **Booking Flow** - Stores bookings in `booking_requests` table  
✅ **Booking Inquiries** - Stores initial inquiries in `inquiries` table  
✅ **Meeting Scheduling** - Stores scheduled meetings in `meetings` table (needs creation)  
✅ **Newsletter** - Stores subscriptions in `newsletter_subscriptions` table (needs creation)  
✅ **Admin Dashboard** - Fetches and displays all data from Supabase  
✅ **User Management** - Automatic user/client creation for bookings and inquiries  

## Important Notes

### User Creation Flow

The application automatically creates user records when:
- A contact form is submitted
- A booking inquiry is submitted  
- A booking request is created

The flow is:
1. Create/find user in `users` table
2. Create/find client in `client_users` table
3. Create the booking/inquiry with the client_id

### Tour ID Requirement

Bookings and inquiries require a `tour_id`. If not provided, the system defaults to `tour_id = 1`. Make sure you have at least one tour in your database.

### Field Mappings

The application handles field mapping between old and new schemas:
- `participants` → `num_adults`
- `end_date` → `travel_end_date`
- `status` → `booking_status`
- `review_text` → `text`
- `name` → `author_name`
- `tour_name` → `source`

## Troubleshooting

### Error: "tour_id not found"
- Make sure you have tours in the `tours` table
- Set `is_active = true` for tours you want to be bookable

### Error: "foreign key constraint"
- Ensure users and client_users are created before bookings
- The application handles this automatically, but manual insertions need to follow the order

### RLS Errors
- Check that anonymous users can INSERT into public-facing tables
- Verify authenticated users have SELECT/UPDATE permissions for admin tables

## Next Steps

1. **Create Missing Tables**
   - Run `MISSING_TABLES.sql` in Supabase SQL Editor

2. **Add Sample Tours**
   - Create 3-5 sample tours with prices and descriptions

3. **Enable Email Notifications**
   - Set up Supabase Edge Functions for email notifications
   - Configure email templates

4. **Add Authentication**
   - Set up Supabase Auth for admin login
   - Restrict admin routes to authenticated users

5. **Add Storage**
   - Configure Supabase Storage for tour images
   - Store user-uploaded documents

## Support

For issues or questions, contact: info@grantexpedition.com

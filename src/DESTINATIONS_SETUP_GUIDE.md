# Destinations and Tour Destinations Setup Guide

## Overview
This guide helps you populate the `destinations` and `tour_destinations` tables in your Supabase database for the Grant Expedition travel booking website.

## What This Does

### 1. Destinations Table Population
Creates **20 comprehensive Tanzania safari destinations** including:

#### Major National Parks
- **Serengeti National Park** - Home to the Great Migration
- **Ngorongoro Crater** - UNESCO World Heritage volcanic caldera
- **Tarangire National Park** - Famous for elephants and baobabs
- **Lake Manyara National Park** - Tree-climbing lions and flamingos
- **Arusha National Park** - Mount Meru views and walking safaris

#### Migration-Specific Locations
- **Ndutu Region** - Calving season (Dec-March)
- **Mara River Crossing** - Dramatic migration crossing
- **Grumeti Region** - Western Serengeti migration corridor

#### Mountain Destinations
- **Mount Kilimanjaro** - Africa's highest peak (5,895m)
- **Mount Meru** - Tanzania's second-highest mountain

#### Coastal & Island
- **Zanzibar Island** - Pristine beaches and spice tours
- **Stone Town** - UNESCO World Heritage historic city

#### Remote & Special
- **Selous/Nyerere** - Largest protected area with boat safaris
- **Ruaha National Park** - Remote wilderness and predators
- **Mahale Mountains** - Chimpanzee tracking on Lake Tanganyika

#### Cultural Sites
- **Olduvai Gorge** - "Cradle of Mankind" paleontology
- **Maasai Villages** - Traditional culture experiences
- **Lake Eyasi** - Hadzabe hunter-gatherers and Datoga tribes

#### Other Notable Areas
- **Lake Natron** - Flamingo breeding grounds
- **Mikumi National Park** - Accessible southern circuit park

### 2. Tour-Destination Relationships
Establishes proper connections for all **12 tours**:

| Tour | Destinations | Focus |
|------|-------------|-------|
| 1. Taste of Tanzania | 5 destinations | Classic Northern Circuit intro |
| 2. Wilderness Tanzania | 6 destinations | Extended wilderness experience |
| 3. Best of Tanzania | 9 destinations | Comprehensive with beach extension |
| 4. Highlights of Tanzania | 5 destinations | Essential highlights |
| 5. Epic Adventure | 10 destinations | Ultimate wildlife + mountains + beach |
| 6. Ndutu Migration Footsteps | 4 destinations | Calving season focus |
| 7. Wildebeest Mara River | 3 destinations | River crossing focus |
| 8. Wildebeest Migration | 7 destinations | Complete migration circuit |
| 9. Zanzibar Beach | 2 destinations | Beach and culture |
| 10. Mt. Kilimanjaro Trek | 2 destinations | Mountain trekking |
| 11. Birds of Tanzania | 6 destinations | Specialized birding |
| 12. Tanzania Culture | 7 destinations | Cultural immersion |

## Database Schema

### Destinations Table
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

**Fields Populated:**
- ✅ **destination_id** - Unique identifier (1-20)
- ✅ **name** - Destination name (e.g., "Serengeti National Park")
- ✅ **region** - Geographic region (e.g., "Northern Tanzania")
- ✅ **latitude/longitude** - GPS coordinates for mapping
- ✅ **description** - Comprehensive destination description
- ✅ **is_featured** - Featured destinations for homepage (8 featured)

### Tour Destinations Table
```sql
CREATE TABLE public.tour_destinations (
  tour_id             integer NOT NULL REFERENCES public.tours(tour_id) ON DELETE CASCADE,
  destination_id      integer NOT NULL REFERENCES public.destinations(destination_id) ON DELETE CASCADE,
  order_index         integer NOT NULL DEFAULT 0,
  PRIMARY KEY (tour_id, destination_id)
);
```

**Fields Populated:**
- ✅ **tour_id** - Reference to tours table
- ✅ **destination_id** - Reference to destinations table  
- ✅ **order_index** - Sequence of destinations in tour itinerary
- ✅ **Composite Primary Key** - Prevents duplicate tour-destination pairs

## How to Execute

### Step 1: Access Supabase SQL Editor
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**

### Step 2: Run the SQL Script
1. Open `/POPULATE_DESTINATIONS.sql`
2. Copy the entire contents
3. Paste into Supabase SQL Editor
4. Click **Run** or press `Ctrl/Cmd + Enter`

### Step 3: Verify Success
The script includes verification queries that will show:
- ✅ Total destinations created (should be 20)
- ✅ Total tour-destination links created (should be 69)
- ✅ Each tour with its destination count and names
- ✅ List of featured destinations

## Expected Results

### Destinations Count
```
20 destinations created
```

### Tour-Destination Links Count
```
69 tour-destination relationships established
```

### Tour Summary
```
Tour 1: Taste of Tanzania - 5 destinations
Tour 2: Wilderness Tanzania - 6 destinations
Tour 3: Best of Tanzania - 9 destinations
Tour 4: Highlights of Tanzania - 5 destinations
Tour 5: Epic Adventure - 10 destinations
Tour 6: Ndutu Migration Footsteps - 4 destinations
Tour 7: Wildebeest Mara River - 3 destinations
Tour 8: Wildebeest Migration - 7 destinations
Tour 9: Zanzibar Beach - 2 destinations
Tour 10: Mt. Kilimanjaro Trek - 2 destinations
Tour 11: Birds of Tanzania - 6 destinations
Tour 12: Tanzania Culture - 7 destinations
```

### Featured Destinations (8 total)
1. Serengeti National Park
2. Ngorongoro Crater
3. Tarangire National Park
4. Ndutu Region
5. Mara River Crossing
6. Mount Kilimanjaro
7. Zanzibar Island
8. (Additional featured as marked)

## Data Integrity Features

### 1. Conflict Handling
- Uses `ON CONFLICT` clauses to prevent duplicate entries
- Safe to run multiple times without creating duplicates
- Updates existing records if they already exist

### 2. Foreign Key Relationships
- All tour_destinations entries reference valid tours
- All tour_destinations entries reference valid destinations
- Cascade deletes ensure referential integrity

### 3. Sequential Order
- `order_index` maintains proper itinerary sequence
- Allows frontend to display destinations in tour order
- Essential for multi-destination tour planning

## Using the Data in Your Application

### Example: Fetch Tour with Destinations
```sql
SELECT 
  t.tour_id,
  t.name as tour_name,
  t.description,
  t.duration_days,
  t.base_price,
  json_agg(
    json_build_object(
      'destination_id', d.destination_id,
      'name', d.name,
      'region', d.region,
      'description', d.description,
      'latitude', d.latitude,
      'longitude', d.longitude,
      'order', td.order_index
    ) ORDER BY td.order_index
  ) as destinations
FROM public.tours t
LEFT JOIN public.tour_destinations td ON t.tour_id = td.tour_id
LEFT JOIN public.destinations d ON td.destination_id = d.destination_id
WHERE t.tour_id = 1
GROUP BY t.tour_id, t.name, t.description, t.duration_days, t.base_price;
```

### Example: Get Featured Destinations
```sql
SELECT 
  destination_id,
  name,
  region,
  description,
  latitude,
  longitude
FROM public.destinations
WHERE is_featured = true
ORDER BY name;
```

### Example: Count Tours per Destination
```sql
SELECT 
  d.name as destination_name,
  d.region,
  COUNT(td.tour_id) as tour_count,
  STRING_AGG(t.name, ', ') as available_tours
FROM public.destinations d
LEFT JOIN public.tour_destinations td ON d.destination_id = td.destination_id
LEFT JOIN public.tours t ON td.tour_id = t.tour_id
GROUP BY d.destination_id, d.name, d.region
ORDER BY tour_count DESC;
```

## Geographic Coverage

### Northern Tanzania (Main Safari Circuit)
- 11 destinations covering the classic safari route
- Includes Serengeti, Ngorongoro, Tarangire, Lake Manyara
- Migration-specific areas: Ndutu, Mara River, Grumeti

### Mountains
- Kilimanjaro (5,895m) - Main trekking destination
- Mount Meru (4,566m) - Alternative trek

### Coastal/Island
- Zanzibar beaches and spice tours
- Stone Town cultural heritage

### Southern/Western
- Selous/Nyerere, Ruaha, Mikumi
- Mahale Mountains for chimp tracking

### Cultural Sites
- Maasai villages, Lake Eyasi tribes
- Olduvai Gorge archaeological site

## RLS (Row Level Security) Considerations

### Public Read Access
All users should be able to read destinations and tour_destinations:

```sql
-- Enable RLS
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tour_destinations ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access" ON public.destinations
  FOR SELECT TO public USING (true);

CREATE POLICY "Allow public read access" ON public.tour_destinations
  FOR SELECT TO public USING (true);
```

### Admin Write Access
Only admins should modify these tables:

```sql
CREATE POLICY "Allow admin full access" ON public.destinations
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users au
      WHERE au.user_id = auth.uid()
    )
  );
```

## Troubleshooting

### Issue: "relation does not exist"
**Solution:** Ensure destinations and tour_destinations tables are created first. Run the schema from `/DATABASE_SETUP.md`.

### Issue: "foreign key violation"
**Solution:** Ensure tours table is populated first. Run `/FIX_ALL_ERRORS_NOW.sql` before this script.

### Issue: "duplicate key value"
**Solution:** The script handles this with `ON CONFLICT` clauses. It's safe to re-run.

### Issue: "permission denied"
**Solution:** Ensure you're logged in to Supabase with proper permissions. Run in SQL Editor, not via client.

## Next Steps

After populating destinations:

1. ✅ **Update Booking Flow** - Show destinations during tour selection
2. ✅ **Create Interactive Maps** - Use lat/long for destination mapping
3. ✅ **Build Destination Pages** - Individual pages for each destination
4. ✅ **Enhance Search** - Filter tours by destination
5. ✅ **Add Destination Images** - Upload photos for each destination
6. ✅ **Create Itineraries** - Build day-by-day itineraries using order_index

## Success Checklist

- [ ] SQL script executed without errors
- [ ] 20 destinations visible in Supabase table editor
- [ ] 69 tour-destination relationships established
- [ ] All 12 tours have at least 2 destinations
- [ ] Featured destinations properly marked (8 total)
- [ ] GPS coordinates populated for mapping features
- [ ] Descriptions are comprehensive and engaging
- [ ] Regional categorization is correct

## Support

If you encounter issues:
1. Check Supabase logs for detailed error messages
2. Verify tours table is populated (run FIX_ALL_ERRORS_NOW.sql)
3. Ensure proper table permissions and RLS policies
4. Review the verification queries output at the end of the script

---

**File:** `/POPULATE_DESTINATIONS.sql`  
**Tables Modified:** `destinations`, `tour_destinations`  
**Records Created:** 20 destinations + 69 tour-destination links  
**Safe to Re-run:** Yes (uses ON CONFLICT clauses)

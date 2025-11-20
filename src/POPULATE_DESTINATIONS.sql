-- ============================================================================
-- POPULATE DESTINATIONS AND TOUR_DESTINATIONS TABLES
-- ============================================================================
-- This script populates the destinations table with Tanzania safari destinations
-- and establishes the many-to-many relationships in tour_destinations table
-- ============================================================================

-- ============================================================================
-- PART 1: POPULATE DESTINATIONS TABLE
-- ============================================================================
-- Tanzania destinations with country, region, and descriptions

INSERT INTO public.destinations (destination_id, name, region, description, latitude, longitude, is_featured)
VALUES
  -- Major National Parks
  (1, 'Serengeti National Park', 'Northern Tanzania', 'Tanzania''s most famous national park, home to the Great Migration and vast plains teeming with wildlife. Experience the raw beauty of Africa''s most spectacular wildlife sanctuary.', -2.3333, 34.8333, true),
  
  (2, 'Ngorongoro Crater', 'Northern Tanzania', 'A UNESCO World Heritage Site and the world''s largest intact volcanic caldera. This natural wonder hosts an incredible concentration of wildlife including the Big Five.', -3.1745, 35.5888, true),
  
  (3, 'Tarangire National Park', 'Northern Tanzania', 'Famous for its large elephant herds and ancient baobab trees. The Tarangire River provides a year-round water source, attracting diverse wildlife during the dry season.', -3.8300, 36.0500, true),
  
  (4, 'Lake Manyara National Park', 'Northern Tanzania', 'Renowned for its tree-climbing lions, flamingos, and diverse ecosystems ranging from forests to grasslands. The alkaline lake attracts thousands of flamingos and water birds.', -3.4833, 35.8167, false),
  
  (5, 'Arusha National Park', 'Northern Tanzania', 'A compact park offering stunning views of Mount Meru, diverse landscapes including Momella Lakes, and excellent walking safaris. Perfect for acclimatization before treks.', -3.2500, 36.8333, false),
  
  (6, 'Ndutu Region', 'Northern Tanzania', 'Located in the southern Serengeti ecosystem, Ndutu is famous for the Great Migration calving season between December and March. Witness thousands of wildebeest births.', -2.9833, 35.0167, true),
  
  (7, 'Mara River Crossing', 'Northern Serengeti', 'The most dramatic scene of the Great Migration where millions of wildebeest and zebras cross the treacherous Mara River, facing strong currents and lurking crocodiles.', -1.5000, 35.0000, true),
  
  -- Mountain Destinations
  (8, 'Mount Kilimanjaro', 'Northern Tanzania', 'Africa''s highest peak at 5,895 meters (19,341 feet). The "Roof of Africa" offers various trekking routes through five distinct climate zones to the snow-capped summit.', -3.0674, 37.3556, true),
  
  (9, 'Mount Meru', 'Northern Tanzania', 'Tanzania''s second-highest mountain at 4,566 meters. An excellent acclimatization trek and stunning alternative to Kilimanjaro, offering spectacular views of the surrounding landscape.', -3.2500, 36.7500, false),
  
  -- Coastal and Island Destinations
  (10, 'Zanzibar Island', 'Zanzibar Archipelago', 'The exotic "Spice Island" with pristine white-sand beaches, turquoise waters, and rich cultural heritage. Explore Stone Town, a UNESCO World Heritage Site, and enjoy world-class diving.', -6.1659, 39.2026, true),
  
  (11, 'Stone Town', 'Zanzibar', 'The historic heart of Zanzibar City, a UNESCO World Heritage Site with winding alleys, bustling bazaars, mosques, and ornate Arab houses reflecting centuries of cultural fusion.', -6.1630, 39.1910, false),
  
  -- Southern and Western Parks
  (12, 'Selous Game Reserve', 'Southern Tanzania', 'One of Africa''s largest protected areas, offering a true wilderness experience with boat safaris on the Rufiji River. Now part of Nyerere National Park.', -8.0500, 37.5833, false),
  
  (13, 'Ruaha National Park', 'Central Tanzania', 'Tanzania''s largest national park with rugged landscapes, large elephant populations, and exceptional predator sightings. A remote and pristine wilderness destination.', -7.9167, 34.8333, false),
  
  (14, 'Mahale Mountains', 'Western Tanzania', 'Home to habituated chimpanzee populations along the shores of Lake Tanganyika. Offers unique primate tracking experiences in a stunning mountain rainforest setting.', -6.1000, 29.8167, false),
  
  -- Cultural and Special Interest Destinations
  (15, 'Olduvai Gorge', 'Northern Tanzania', 'The "Cradle of Mankind" where some of the oldest human remains were discovered. A paleontological site of immense importance offering insights into human evolution.', -2.9919, 35.3542, false),
  
  (16, 'Maasai Villages', 'Northern Tanzania', 'Experience authentic Maasai culture through community visits. Learn about traditional customs, beadwork, warrior training, and the pastoral lifestyle of Tanzania''s iconic people.', -3.0000, 36.5000, false),
  
  (17, 'Lake Eyasi', 'Northern Tanzania', 'Home to the Hadzabe and Datoga tribes, offering unique cultural experiences with some of Tanzania''s last hunter-gatherer communities and traditional blacksmiths.', -3.5833, 35.0333, false),
  
  -- Additional Wildlife Areas
  (18, 'Grumeti Region', 'Western Serengeti', 'Part of the Serengeti ecosystem where the Great Migration crosses the Grumeti River. Known for large Nile crocodiles and exclusive safari experiences.', -2.0000, 34.5000, false),
  
  (19, 'Lake Natron', 'Northern Tanzania', 'A spectacular alkaline lake and the only regular breeding area for East Africa''s flamingos. The dramatic landscape features volcanic peaks and mineral-rich red waters.', -2.4167, 36.0000, false),
  
  (20, 'Mikumi National Park', 'Southern Tanzania', 'Tanzania''s fourth-largest park with diverse wildlife including elephants, lions, leopards, and buffalos. Easily accessible and offers excellent game viewing year-round.', -7.3833, 36.9833, false)

ON CONFLICT (destination_id) 
DO UPDATE SET
  name = EXCLUDED.name,
  region = EXCLUDED.region,
  description = EXCLUDED.description,
  latitude = EXCLUDED.latitude,
  longitude = EXCLUDED.longitude,
  is_featured = EXCLUDED.is_featured;

-- ============================================================================
-- PART 2: POPULATE TOUR_DESTINATIONS TABLE
-- ============================================================================
-- Establish many-to-many relationships between tours and destinations
-- order_index indicates the sequence of destinations in each tour

-- Tour 1: Taste of Tanzania (7 Days)
-- Classic Northern Circuit introduction
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (1, 5, 1),   -- Arusha National Park
  (1, 3, 2),   -- Tarangire National Park
  (1, 4, 3),   -- Lake Manyara National Park
  (1, 2, 4),   -- Ngorongoro Crater
  (1, 1, 5)    -- Serengeti National Park
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 2: Wilderness Tanzania (10 Days)
-- Extended wilderness experience
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (2, 3, 1),   -- Tarangire National Park
  (2, 4, 2),   -- Lake Manyara National Park
  (2, 1, 3),   -- Serengeti National Park (extended stay)
  (2, 18, 4),  -- Grumeti Region
  (2, 2, 5),   -- Ngorongoro Crater
  (2, 15, 6)   -- Olduvai Gorge
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 3: Best of Tanzania (14 Days)
-- Comprehensive tour covering major highlights
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (3, 5, 1),   -- Arusha National Park
  (3, 3, 2),   -- Tarangire National Park
  (3, 4, 3),   -- Lake Manyara National Park
  (3, 1, 4),   -- Serengeti National Park
  (3, 6, 5),   -- Ndutu Region
  (3, 2, 6),   -- Ngorongoro Crater
  (3, 15, 7),  -- Olduvai Gorge
  (3, 16, 8),  -- Maasai Villages
  (3, 10, 9)   -- Zanzibar Island (beach extension)
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 4: Highlights of Tanzania (8 Days)
-- Essential highlights tour
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (4, 3, 1),   -- Tarangire National Park
  (4, 4, 2),   -- Lake Manyara National Park
  (4, 1, 3),   -- Serengeti National Park
  (4, 2, 4),   -- Ngorongoro Crater
  (4, 16, 5)   -- Maasai Villages
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 5: Epic Adventure (16 Days)
-- Ultimate adventure combining wildlife and activities
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (5, 5, 1),   -- Arusha National Park
  (5, 3, 2),   -- Tarangire National Park
  (5, 4, 3),   -- Lake Manyara National Park
  (5, 1, 4),   -- Serengeti National Park (extended)
  (5, 7, 5),   -- Mara River Crossing
  (5, 2, 6),   -- Ngorongoro Crater
  (5, 8, 7),   -- Mount Kilimanjaro (day hike to first camp)
  (5, 19, 8),  -- Lake Natron
  (5, 17, 9),  -- Lake Eyasi (cultural experience)
  (5, 10, 10)  -- Zanzibar Island (beach relaxation)
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 6: Ndutu Migration Footsteps (6 Days)
-- Focused on calving season
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (6, 6, 1),   -- Ndutu Region (main focus)
  (6, 1, 2),   -- Serengeti National Park (southern section)
  (6, 2, 3),   -- Ngorongoro Crater
  (6, 15, 4)   -- Olduvai Gorge
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 7: Wildebeest Mara River (5 Days)
-- Focused on river crossing
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (7, 1, 1),   -- Serengeti National Park (northern section)
  (7, 7, 2),   -- Mara River Crossing (main focus)
  (7, 18, 3)   -- Grumeti Region
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 8: Wildebeest Migration (12 Days)
-- Complete migration circuit
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (8, 6, 1),   -- Ndutu Region (calving season)
  (8, 1, 2),   -- Serengeti National Park (central)
  (8, 18, 3),  -- Grumeti Region
  (8, 7, 4),   -- Mara River Crossing
  (8, 1, 5),   -- Serengeti National Park (northern section)
  (8, 2, 6),   -- Ngorongoro Crater
  (8, 3, 7)    -- Tarangire National Park
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 9: Zanzibar Beach (5 Days)
-- Pure beach and cultural experience
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (9, 11, 1),  -- Stone Town
  (9, 10, 2)   -- Zanzibar Island beaches
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 10: Mt. Kilimanjaro Trek (8 Days)
-- Mountain trekking adventure
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (10, 5, 1),  -- Arusha National Park (acclimatization)
  (10, 8, 2)   -- Mount Kilimanjaro (main trek)
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 11: Birds of Tanzania (10 Days)
-- Specialized birding safari
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (11, 3, 1),  -- Tarangire National Park (endemic birds)
  (11, 4, 2),  -- Lake Manyara National Park (flamingos and water birds)
  (11, 1, 3),  -- Serengeti National Park (grassland species)
  (11, 2, 4),  -- Ngorongoro Crater (varied habitats)
  (11, 19, 5), -- Lake Natron (flamingo breeding)
  (11, 5, 6)   -- Arusha National Park (forest birds)
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- Tour 12: Tanzania Culture (9 Days)
-- Cultural immersion tour
INSERT INTO public.tour_destinations (tour_id, destination_id, order_index)
VALUES
  (12, 16, 1), -- Maasai Villages (main cultural focus)
  (12, 17, 2), -- Lake Eyasi (Hadzabe and Datoga tribes)
  (12, 15, 3), -- Olduvai Gorge (human origins)
  (12, 11, 4), -- Stone Town (Swahili culture)
  (12, 10, 5), -- Zanzibar Island (spice tour)
  (12, 2, 6),  -- Ngorongoro Crater (wildlife experience)
  (12, 1, 7)   -- Serengeti National Park (wildlife and culture blend)
ON CONFLICT (tour_id, destination_id) DO NOTHING;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check destinations count
SELECT 'Destinations Created' as check_type, COUNT(*) as count FROM public.destinations;

-- Check tour_destinations relationships count
SELECT 'Tour-Destination Links Created' as check_type, COUNT(*) as count FROM public.tour_destinations;

-- Show each tour with its destination count
SELECT 
  t.tour_id,
  t.name as tour_name,
  COUNT(td.destination_id) as destination_count,
  STRING_AGG(d.name, ', ' ORDER BY td.order_index) as destinations
FROM public.tours t
LEFT JOIN public.tour_destinations td ON t.tour_id = td.tour_id
LEFT JOIN public.destinations d ON td.destination_id = d.destination_id
GROUP BY t.tour_id, t.name
ORDER BY t.tour_id;

-- Show featured destinations
SELECT 
  destination_id,
  name,
  region,
  LEFT(description, 100) || '...' as description_preview
FROM public.destinations
WHERE is_featured = true
ORDER BY destination_id;

-- ============================================================================
-- SUCCESS MESSAGE
-- ============================================================================
SELECT '✅ DESTINATIONS AND TOUR_DESTINATIONS POPULATED SUCCESSFULLY!' as status;

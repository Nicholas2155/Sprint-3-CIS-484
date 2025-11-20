// Edge function disabled - using direct Supabase client instead
Deno.serve(() => new Response('Service disabled', { status: 503 }));

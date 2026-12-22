// TerraWatch Configuration — keep private keys out of Git (.gitignore ignores this file)
window.TERRAWATCH_CONFIG = {
  // ---- MAP PROVIDER ("osm", "mapbox", "maptiler", or "stadia") ----
  MAP_PROVIDER: "osm",
  MAP_API_KEY: "2Ste6bUSxerslSEO00g9",
  MAPBOX_STYLE: "mapbox/satellite-streets-v12",
  MAPTILER_STYLE: "hybrid",

  // ---- SUPABASE LIVE DATABASE (use ONLY the public anon key here!) ----
  SUPABASE_URL: "https://tbadikusnbbjdfwscbic.supabase.co",          // e.g. "https://your-project.supabase.co"
  SUPABASE_ANON_KEY: "sb_publishable_i9QckuIojMhCRAR6ksO2Bw_p6k4xCDG",     // Project Settings -> API -> anon public key
  SUPABASE_BUCKET: "report-photos"
};

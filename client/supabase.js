import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ukqvgujojwguxtrrikbe.supabase.co"; // from Supabase settings
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVrcXZndWpvandndXh0cnJpa2JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MTA5MTYsImV4cCI6MjA3MjI4NjkxNn0.qLnmPwo8sjFnjxMtftcds3L-4taaM_NkIkou2Yt8taw"; // from Supabase API keys

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

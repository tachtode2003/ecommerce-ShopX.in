import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bnjzvcdcdwdkilmfagyb.supabase.co"; // your URL
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJuanp2Y2RjZHdka2lsbWZhZ3liIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyMjYzNTUsImV4cCI6MjA5MTgwMjM1NX0.h2uRX5SrfMmaxNIw2ra1Zn6k8bTjvs5SuyhgBSW4a4Q"; // from Supabase

export const supabase = createClient(supabaseUrl, supabaseKey);
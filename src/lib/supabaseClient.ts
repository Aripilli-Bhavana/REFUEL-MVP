import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jnxccqizdwcjkfzekuwr.supabase.co"; // Your project URL
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpueGNjcWl6ZHdjamtmemVrdXdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2NTg3NDYsImV4cCI6MjA3NDIzNDc0Nn0.4Dy7uTWJKPUENVuL8ZkVPn8h17B4IqAvdroUo4xnl7s"; // Your anon public key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

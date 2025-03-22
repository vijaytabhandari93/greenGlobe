import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kwdeijetepvadzmveath.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3ZGVpamV0ZXB2YWR6bXZlYXRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE0MzA5MTAsImV4cCI6MjA1NzAwNjkxMH0.eLhs939a3FPIYPN-tvv8hn0jYZxY5o4XilGaXN2LYZc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey); 
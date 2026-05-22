import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qlearimvdoyzpgtngrck.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFsZWFyaW12ZG95enBndG5ncmNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0MjYyODEsImV4cCI6MjA5NTAwMjI4MX0.dv5cBUBlhVfnZK6HwsD_YCL66NP9z1fHE3d1otb8wgI';

export const supabase = createClient(supabaseUrl, supabaseKey);

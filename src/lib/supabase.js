import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://efmzcmoetuolectexpoh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmbXpjbW9ldHVvbGVjdGV4cG9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4OTI3MTYsImV4cCI6MjExMTQ2ODcxNn0.riHyKUj8V1dY-YNaEqUoy2_dRtFcc9bOeIxF7ZnnCLc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
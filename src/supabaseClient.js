import { createClient } from '@supabase/supabase-js';

// بيانات مشروعك في Supabase
const SUPABASE_URL = 'https://ryinzdimhlelziaktbdp.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5aW56ZGltaGxlbHppYWt0YmRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwMTg3NjIsImV4cCI6MjA5ODU5NDc2Mn0.2Wt-56wlN4SWgQbCWRe3YZ9_urA1_h2ZZM-sL4XSP0w';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

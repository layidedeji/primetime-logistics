import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://lcljqkpzvqlciqxyelds.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxjbGpxa3B6dnFsY2lxeHllbGRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI2NzE3NTQsImV4cCI6MjA2ODI0Nzc1NH0.ETPs0cCeFo3zVYwqQh1wKytRFu3_48Eu6lrrfdDC6j8';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };
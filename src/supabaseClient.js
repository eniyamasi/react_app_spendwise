// filepath: c:\Users\eniya\Downloads\my-react-app\src\supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ahtnufaylxiboadwulge.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

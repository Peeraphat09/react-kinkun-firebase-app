
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.React_supabase_url
const supabaseKey = import.meta.env.React_supabase_Api_key

export const supabase = createClient(supabaseUrl, supabaseKey)
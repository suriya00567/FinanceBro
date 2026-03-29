import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://oqpowqtekvszawmnjzfs.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_MBsH2WYAqKDYnPPmS8XGOQ_6QuQM5Na'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseKey = process.env.SUPABASE_KEY?.trim();

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Faltan SUPABASE_URL o SUPABASE_KEY en el archivo .env');
}

if (supabaseKey.toLowerCase().includes('your') || supabaseKey === 'tu-anon-key-aqui') {
  throw new Error('Usa tu clave real de Supabase en el archivo .env');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

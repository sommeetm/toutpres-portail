import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

let cachedClient: SupabaseClient | null = null;

function createFallbackClient(): SupabaseClient {
  const emptyResult = Promise.resolve({
    data: [],
    error: null,
    count: 0,
  });

  const chainable: Record<string, unknown> = {
    select: () => chainable,
    order: () => chainable,
    limit: () => chainable,
    eq: () => chainable,
    lte: () => chainable,
    gte: () => chainable,
    or: () => emptyResult,
    insert: () => Promise.resolve({ data: null, error: null }),
    update: () => chainable,
    delete: () => chainable,
    then: emptyResult.then.bind(emptyResult),
  };

  return {
    from: () => chainable,
  } as unknown as SupabaseClient;
}

export function getSupabaseClient(): SupabaseClient {
  if (cachedClient) return cachedClient;
  if (!supabaseUrl || !supabaseAnonKey) {
    cachedClient = createFallbackClient();
    return cachedClient;
  }
  cachedClient = createClient(supabaseUrl, supabaseAnonKey);
  return cachedClient;
}

export const supabase = getSupabaseClient();

// historyService.js
import { supabase } from "./supabaseClient";

/**
 * Save a history entry for the current user.
 * entry: { title, url, method, headers, params, request_body, response_status, response_headers, response_body, duration_ms }
 */
export async function saveHistoryToDB(entry) {
  const { data, error } = await supabase.from("history").insert([entry]).select().single();
  if (error) throw error;
  return data;
}

export async function getHistoryForUser(limit = 100) {
  const { data, error } = await supabase
    .from("history")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function deleteHistoryItem(id) {
  const { data, error } = await supabase.from("history").delete().eq("id", id);
  if (error) throw error;
  return data;
}

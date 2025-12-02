// collectionsService.js
import { supabase } from "./supabaseClient";

/** Collections (folders) CRUD */
export async function createCollection({ name, description = "" }) {
  const { data, error } = await supabase.from("collections").insert([{ name, description }]).select().single();
  if (error) throw error;
  return data;
}

export async function getCollections() {
  const { data, error } = await supabase.from("collections").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateCollection(id, updates) {
  const { data, error } = await supabase.from("collections").update(updates).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCollection(id) {
  const { data, error } = await supabase.from("collections").delete().eq("id", id);
  if (error) throw error;
  return data;
}

/** Collection items (endpoints) */
export async function addCollectionItem(collection_id, item) {
  const { data, error } = await supabase.from("collection_items").insert([{ collection_id, ...item }]).select().single();
  if (error) throw error;
  return data;
}

export async function getCollectionItems(collection_id) {
  const { data, error } = await supabase.from("collection_items").select("*").eq("collection_id", collection_id).order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateCollectionItem(id, updates) {
  const { data, error } = await supabase.from("collection_items").update(updates).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCollectionItem(id) {
  const { data, error } = await supabase.from("collection_items").delete().eq("id", id);
  if (error) throw error;
  return data;
}

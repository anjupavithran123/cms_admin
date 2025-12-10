import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ⬇️ FIXED uploadFile FUNCTION
export async function uploadFile({ file, path }) {
  if (!file) return null;

  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${path}/${fileName}`;

    const { error } = await supabase.storage
      .from("uploads") // ✅ Your bucket name
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      console.error("Upload error:", error.message);
      return null;
    }

    const { data } = supabase.storage
      .from("uploads")
      .getPublicUrl(filePath);

    return data.publicUrl; // ✅ THIS WAS MISSING IN WORKING FORM
  } catch (err) {
    console.error("uploadFile crash:", err);
    return null;
  }
}

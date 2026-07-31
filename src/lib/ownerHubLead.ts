import { createClient } from "@supabase/supabase-js";

type LeadIntake = {
  name: string;
  phone: string;
  email: string;
  service: string;
  address: string;
  description: string;
  photos: File[];
};

type LeadCaptureResult = {
  configured: boolean;
  leadId: string | null;
};

function sanitizeFilename(filename: string, index: number) {
  const cleanedFilename = filename
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);

  return cleanedFilename || `project-photo-${index + 1}`;
}
export async function captureOwnerHubLead(
  intake: LeadIntake,
): Promise<LeadCaptureResult> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const organizationId = process.env.SUPABASE_ORGANIZATION_ID?.trim();

  if (!supabaseUrl || !serviceRoleKey || !organizationId) {
    console.warn(
      "Owner Hub lead capture is not configured. The email notification remains active.",
    );
    return { configured: false, leadId: null };
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
  const submittedAt = new Date().toISOString();
  const submittedActivity = {
    id: crypto.randomUUID(),
    type: "submitted",
    message: "Estimate request submitted through callrabbitsfoot.com.",
    createdAt: submittedAt,
  };

  const { data: lead, error: leadError } = await supabase
    .from("leads")
    .insert({
      organization_id: organizationId,
      source: "callrabbitsfoot.com",
      status: "unread",
      name: intake.name,
      phone: intake.phone,
      email: intake.email,
      service: intake.service,
      address: intake.address,
      description: intake.description,
      activity: [submittedActivity],
      submitted_at: submittedAt,
    })
    .select("id")
    .single();

  if (leadError) throw leadError;

  const photoPaths: string[] = [];

  for (const [index, photo] of intake.photos.entries()) {
    const path = `${organizationId}/${lead.id}/${crypto.randomUUID()}-${sanitizeFilename(
      photo.name,
      index,
    )}`;
    const { error: uploadError } = await supabase.storage
      .from("lead-attachments")
      .upload(path, Buffer.from(await photo.arrayBuffer()), {
        contentType: photo.type || "application/octet-stream",
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Owner Hub lead photo upload failed:", uploadError);
      continue;
    }

    photoPaths.push(path);
  }

  if (photoPaths.length > 0) {
    const { error: updateError } = await supabase
      .from("leads")
      .update({ photo_paths: photoPaths })
      .eq("id", lead.id)
      .eq("organization_id", organizationId);

    if (updateError) {
      console.error("Owner Hub photo paths could not be saved:", updateError);
    }
  }

  return { configured: true, leadId: lead.id as string };
}

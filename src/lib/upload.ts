export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    let message = "Upload failed";
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // Fall back to the generic message when the server response is not JSON.
    }
    throw new Error(message);
  }

  const { url } = await res.json();
  return url;
}

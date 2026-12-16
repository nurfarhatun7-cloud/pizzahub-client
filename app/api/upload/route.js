import { auth } from "@/lib/auth";

export async function POST(request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const incoming = await request.formData();
  const file = incoming.get("image");

  if (!file || typeof file === "string") {
    return Response.json({ message: "Image file is required" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return Response.json({ message: "Only image files are allowed" }, { status: 400 });
  }
  if (file.size > 4 * 1024 * 1024) {
    return Response.json({ message: "Image must be under 4MB" }, { status: 400 });
  }

  const body = new FormData();
  body.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
    method: "POST",
    body,
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data?.data?.url) {
    return Response.json({ message: "Image upload failed" }, { status: 502 });
  }

  return Response.json({ url: data.data.url });
}
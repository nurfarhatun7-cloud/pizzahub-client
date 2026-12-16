import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";

export async function GET(request) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const token = jwt.sign(
    { sub: session.user.id, email: session.user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return Response.json({ token });
}
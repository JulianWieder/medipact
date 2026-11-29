import { NextResponse } from "next/server";
import { ladeMediatorFoto } from "@/lib/mediatoren";

// Profilfoto einer freigegebenen Mediatorin, durchgereicht aus dem Kern
// (lib/mediatoren.ts) – der Kern ist von außen nicht erreichbar. Der Kern
// prüft selbst, ob das Profil öffentlich ist und ein Foto hat, sonst 404.
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await ladeMediatorFoto(slug);
  if (!res) return new NextResponse(null, { status: 404 });
  const typ = res.headers.get("content-type") ?? "";
  if (!/^image\/(jpeg|png|webp)$/.test(typ)) return new NextResponse(null, { status: 502 });
  return new NextResponse(res.body, {
    status: 200,
    headers: { "content-type": typ, "cache-control": "public, max-age=300" },
  });
}

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ route: "/api/v1/rota-errada" }, { status: 404 });
}

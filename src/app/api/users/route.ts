export async function GET() {
  return Response.json(
    { error: "User listing is not implemented yet." },
    { status: 501 },
  );
}

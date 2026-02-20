// This is needed for deployment health checks. It should return a 200 status code if the app is healthy.
export async function GET() {
  return new Response('OK', { status: 200 });
}

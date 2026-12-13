export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!email) {
    return Response.json({ delivered: false, message: 'An email is required. Nothing is stored.' }, { status: 400 })
  }
  return Response.json({
    delivered: false,
    message: 'Nothing was sent. The demonstration desk does not keep newsletter addresses.',
  })
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  if (!email || !message) {
    return Response.json(
      { delivered: false, message: 'Add an email and a message. Nothing is stored either way.' },
      { status: 400 },
    )
  }
  return Response.json({
    delivered: false,
    message: 'Nothing was sent. This demonstration endpoint checked the form and then discarded it.',
  })
}

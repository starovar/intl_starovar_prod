import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const body = await req.json()
  const { name, email, phone, message, callback } = body

  try {
    await resend.emails.send({
      from: 'Starovar.ua <onboarding@resend.dev>',
      to: 'starovar.corp@gmail.com',
      subject: 'Запит з сайту Starovar',
      html: `
        <h3>Контактна форма</h3>
        <p><strong>Ім’я:</strong> ${name}</p>
        <p><strong>Телефон:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Зворотній дзвінок:</strong> ${callback ? 'Так' : 'Ні'}</p>
        <p><strong>Повідомлення:</strong><br/>${message}</p>
      `,
    })

    return new Response(JSON.stringify({ success: true }), { status: 200 })
  } catch (error) {
    console.error('Resend error:', error)
    return new Response(JSON.stringify({ success: false }), { status: 500 })
  }
}

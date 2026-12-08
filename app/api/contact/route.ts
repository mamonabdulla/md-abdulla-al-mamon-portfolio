
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const { name, email, topic, message } = await request.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof topic !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !topic.trim() ||
      !message.trim() ||
      name.length > 100 ||
      email.length > 254 ||
      topic.length > 100 ||
      message.length > 3000
    ) {
      return NextResponse.json(
        { message: "Please provide valid form details." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify({
          sender: {
            name: "Portfolio Contact Form",
            email: "mamonabdulla7@gmail.com",
          },
          to: [
            {
              email: "mamonabdulla7@gmail.com",
            },
          ],
          replyTo: {
            email: email.trim(),
            name: name.trim(),
          },
          subject: `New Portfolio Message — ${topic.trim()}`,
          textContent: `
New message received from your portfolio.

Name: ${name.trim()}
Email: ${email.trim()}
Topic: ${topic.trim()}

Message:
${message.trim()}
          `,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Brevo API Error:", error);

      return NextResponse.json(
        { message: "Unable to send your message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

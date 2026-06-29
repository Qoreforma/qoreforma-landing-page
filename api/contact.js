import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { name, email, company, message } = req.body

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" })
    }

    // Send email to Qoreforma team
    const emailResponse = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL_TO || "hello@qoreforma.com",
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #050A14;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background-color: white; padding: 10px; border-radius: 4px;">${escapeHtml(message)}</p>
          </div>
          <p style="color: #666; font-size: 12px;">
            Reply directly to ${escapeHtml(email)} or use the Resend dashboard to respond.
          </p>
        </div>
      `,
      replyTo: email,
    })

    // Send confirmation email to the user
    const confirmationResponse = await resend.emails.send({
      from: "Qoreforma <onboarding@resend.dev>",
      to: email,
      subject: "We received your message — Qoreforma",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #050A14;">Thank You for Reaching Out</h2>
          <p>Hi ${escapeHtml(name)},</p>
          <p>We've received your message and appreciate your interest in Qoreforma. Our team will get back to you within 24 hours.</p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <p>In the meantime, feel free to explore more about our solutions at <a href="https://qoreforma.com" style="color: #1D4ED8;">qoreforma.com</a></p>
          <p>Best regards,<br>The Qoreforma Team</p>
        </div>
      `,
    })

    if (emailResponse.error || confirmationResponse.error) {
      console.error("Resend error:", emailResponse.error || confirmationResponse.error)
      return res.status(500).json({ error: "Failed to send email" })
    }

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
      ids: [emailResponse.id, confirmationResponse.id],
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return res.status(500).json({ error: "Internal server error" })
  }
}

// Helper function to escape HTML
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

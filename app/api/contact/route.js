import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
    const startTime = Date.now();

    try {
        const { name, email, phone, subject, message } = await request.json();

        // Quick validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { error: "Please fill in all required fields" },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: "Please enter a valid email address" },
                { status: 400 }
            );
        }

        // Prepare email content once (reused)
        const emailToYouHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
                    .field { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb; }
                    .label { font-weight: bold; color: #ef4444; margin-bottom: 5px; display: block; }
                    .value { background: white; padding: 10px; border-radius: 5px; margin-top: 5px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>✨ New Contact Form Submission</h2>
                        <p>Health Journey Website</p>
                    </div>
                    <div class="content">
                        <div class="field"><div class="label">Name:</div><div class="value">${escapeHtml(name)}</div></div>
                        <div class="field"><div class="label">Email:</div><div class="value">${escapeHtml(email)}</div></div>
                        ${phone ? `<div class="field"><div class="label">Phone:</div><div class="value">${escapeHtml(phone)}</div></div>` : ''}
                        <div class="field"><div class="label">Subject:</div><div class="value">${escapeHtml(subject)}</div></div>
                        <div class="field"><div class="label">Message:</div><div class="value">${escapeHtml(message).replace(/\n/g, '<br>')}</div></div>
                    </div>
                </div>
            </body>
            </html>
        `;

        const autoReplyHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 500px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; text-align: center; }
                    .button { display: inline-block; background: #ef4444; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header"><h2>Thank You, ${escapeHtml(name)}! 👋</h2></div>
                    <div class="content">
                        <p>We've received your message and will respond within <strong>24 hours</strong>.</p>
                        <p>Best regards,<br><strong>Health Journey Team</strong></p>
                    </div>
                </div>
            </body>
            </html>
        `;

        // 🚀 SEND BOTH EMAILS IN PARALLEL (much faster!)
        const emailPromises = [
            resend.emails.send({
                from: "onboarding@resend.dev",
                to: "ammansoor0077@gmail.com",
                replyTo: email,
                subject: `📬 New Contact: ${subject}`,
                html: emailToYouHtml,
            }),
            resend.emails.send({
                from: "onboarding@resend.dev",
                to: email,
                subject: "✅ We received your message!",
                html: autoReplyHtml,
            })
        ];

        // Wait for both emails to send simultaneously
        const results = await Promise.allSettled(emailPromises);

        const emailToYouResult = results[0];
        const autoReplyResult = results[1];

        // Check if at least the main email was sent successfully
        if (emailToYouResult.status === 'rejected') {
            console.error("Failed to send notification email:", emailToYouResult.reason);
            return NextResponse.json(
                { error: "Failed to send message. Please try again." },
                { status: 500 }
            );
        }

        const duration = Date.now() - startTime;
        console.log(`✅ Emails sent in ${duration}ms`);

        return NextResponse.json({
            success: true,
            message: "Message sent successfully! We'll get back to you soon."
        });

    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
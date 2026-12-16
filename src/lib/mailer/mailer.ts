import 'server-only';

import nodemailer, { type Transporter } from 'nodemailer';

let transporter: Transporter | undefined;

function getTransporter() {
    transporter ??= nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            type: 'OAuth2',
            user: process.env.MAIL_USERNAME,
            clientId: process.env.OAUTH_CLIENTID,
            clientSecret: process.env.OAUTH_CLIENT_SECRET,
            refreshToken: process.env.OAUTH_REFRESH_TOKEN
        }
    });
    return transporter;
}

const escapeHtml = (value: string) =>
    value.replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
    );

export interface ContactMessage {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export async function sendContactEmail({ name, email, subject, message }: ContactMessage) {
    const to = process.env.MAIL_USERNAME;
    if (!to) throw new Error('MAIL_USERNAME is not configured');

    await getTransporter().sendMail({
        // Gmail rewrites "from" to the authenticated account, so reply-to carries the sender.
        from: `"${name.replace(/"/g, '')} via portfolio" <${to}>`,
        replyTo: { name, address: email },
        to,
        subject,
        text: message,
        html: `<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`
    });
}

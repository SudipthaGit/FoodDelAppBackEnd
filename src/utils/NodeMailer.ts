import * as sgMail from '@sendgrid/mail';

export class NodeMailer {
    static async sendMail(data: { to: string, subject: string, html: string }): Promise<any> {
        sgMail.setApiKey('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');
        const msg = {
            to: data.to,
            from: 'sarkarsudiptha@gmail.com', // Must be a verified sender
            subject: data.subject,
            html: data.html,
        };
        const result = await sgMail.send(msg);
        return result;
    }
}
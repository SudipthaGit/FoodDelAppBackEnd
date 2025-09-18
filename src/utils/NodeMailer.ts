import * as sgMail from '@sendgrid/mail';

export class NodeMailer {
    static async sendMail(data: { to: string, subject: string, html: string }): Promise<any> {
        //sgMail.setApiKey('');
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
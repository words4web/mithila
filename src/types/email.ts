export interface SendBrevoEmailParams {
  to: string;
  subject: string;
  htmlContent: string;
  replyTo?: string;
}

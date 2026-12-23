
import { AppError } from './errors.js';

export const sendOtpEmail = async (email, otp) => {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const senderName = process.env.BREVO_SENDER_NAME || 'FarmConnect';

  if (!apiKey || !senderEmail) {
    throw new AppError(
      503,
      'Brevo email service is not configured. Check backend environment variables.'
    );
  }

  try {
    const response = await fetch(
      'https://api.brevo.com/v3/smtp/email',
      {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': apiKey,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          sender: {
            name: senderName,
            email: senderEmail
          },
          to: [
            {
              email: email
            }
          ],
          subject: 'FarmConnect Email Verification Code',
          textContent: `Your FarmConnect verification code is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`
        })
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error('Brevo email error:', response.status, result);

      throw new AppError(
        502,
        result.message || 'Unable to send verification email.'
      );
    }

    console.log('OTP email sent successfully:', result.messageId);

    return result;

  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    console.error('Brevo connection error:', error);

    throw new AppError(
      502,
      'Email delivery failed. Please try again later.'
    );
  }
};

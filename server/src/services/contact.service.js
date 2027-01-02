const { Resend } = require("resend");

const sendContactEmail = async ({ name, email, subject, message }) => {
  const { RESEND_API_KEY, EMAIL_FROM, CONTACT_RECEIVER } = process.env;

  if (!RESEND_API_KEY || !EMAIL_FROM || !CONTACT_RECEIVER) {
    throw new Error("Email configuration is missing");
  }

  // Initialize Resend only when sending an email
  const resend = new Resend(RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from: EMAIL_FROM,
    to: CONTACT_RECEIVER,
    replyTo: email,
    subject: `Portfolio Contact: ${subject}`,
    text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

module.exports = {
  sendContactEmail,
};

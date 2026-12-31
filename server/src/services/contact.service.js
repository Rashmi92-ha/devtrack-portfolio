const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendContactEmail = async ({ name, email, subject, message }) => {
  if (
    !process.env.RESEND_API_KEY ||
    !process.env.EMAIL_FROM ||
    !process.env.CONTACT_RECEIVER
  ) {
    throw new Error("Email configuration is missing");
  }

  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: process.env.CONTACT_RECEIVER,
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

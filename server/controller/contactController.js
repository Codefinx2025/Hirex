// controllers/contactController.js
import nodemailer from "nodemailer";

export const sendContactEmail = async (req, res) => {
  const { firstName, lastName, email, phone, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "SendGrid",
      auth: {
        user: "apikey", // literal "apikey"
        pass: "***REMOVED***", // your SendGrid API key
      },
    });

    await transporter.sendMail({
      from: "senunideepna83@gmail.com", // sending email
      to: "senunideepna2005@gmail.com", // recipient
      subject: `📩 New Contact Form Submission - ${firstName} ${lastName}`,
      text: `
        Name: ${firstName} ${lastName}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
      `,
    });

    res.status(200).json({ success: true, message: "Email sent successfully via SendGrid" });
  } catch (err) {
    console.error("Error sending email via SendGrid:", err);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
};

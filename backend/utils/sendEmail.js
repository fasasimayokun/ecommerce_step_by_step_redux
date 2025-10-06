import nodeMailer from "nodemailer"


export const sendEmail = async (options) => {
  
  const transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,           
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    }
  })
  
  const mailOptions = {
    from: "'STEP BY STEP' <maykay.fash@gmail.com>",
    to: options.email,
    subject: options.subject,
    text: options.message,
  }

  await transporter.sendMail(mailOptions);
};
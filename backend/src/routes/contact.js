const { Router } = require("express");
const nodemailer = require("nodemailer");
const ApiError = require("../utils/ApiError");
const PATTERNS = require("../utils/patterns");

const router = Router();

let transporter;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || "hotmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

// Strip CR/LF to prevent header injection.
const clean = (s) => s.replace(/[\r\n]+/g, " ").trim();

router.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  const details = [];
  if (typeof name !== "string" || !name.trim() || name.length > 100)
    details.push({ field: "name", rule: "required" });
  if (typeof email !== "string" || !PATTERNS.email.test(email))
    details.push({ field: "email", rule: "format" });
  if (typeof subject !== "string" || !subject.trim() || subject.length > 200)
    details.push({ field: "subject", rule: "required" });
  if (typeof message !== "string" || !message.trim() || message.length > 5000)
    details.push({ field: "message", rule: "required" });
  if (details.length) throw ApiError.validation(details);

  await getTransporter().sendMail({
    from: process.env.EMAIL_USER,
    replyTo: `"${clean(name).replace(/"/g, "")}" <${clean(email)}>`,
    to: process.env.EMAIL_USER,
    subject: clean(subject),
    text: `From: ${clean(name)} <${clean(email)}>\n\n${message}`,
  });

  res.json({ message: "Message sent!" });
});

module.exports = router;

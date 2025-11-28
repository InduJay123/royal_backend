const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
    const { name, email, phone, company, message } = req.body;

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "indunijayamanna174@gmail.com",
                pass: "apmb ysfr cqcd xaxh" // Gmail App Password
            }
        });

        await transporter.sendMail({
            from: email,
            to: "YOUR_GMAIL@gmail.com",
            subject: `New Contact Form Message from ${name}`,
            text: `
                Name: ${name}
                Email: ${email}
                Phone: ${phone}
                Company: ${company}
                Message: ${message}`
            });

        res.json({ success: true, message: "Email sent successfully!" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Failed to send email." });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));

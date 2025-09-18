 import Contact from '../modles/contact.js'
 import nodemailer from "nodemailer";

 const transporter = nodemailer.createTransport({
   service: "gmail",
   auth: {
     user: "nitishkr181006@gmail.com",
     pass: "jows lfft oeph kzpq"
   }
 });

export const createContact = async (req, res)=>{
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error:"All fields are required"});
  }

  try {
    const newContact = new Contact({ name,email,message});
    await newContact.save();
    await transporter.sendMail({
      from: "nitishkr181006@gmail.com",
      to: email, 
      subject: "Thank You for Your Inquiry",
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <tr>
      <td style="padding: 20px; text-align: center; background-color: #28a745; border-top-left-radius: 8px; border-top-right-radius: 8px;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px;">We’ve Got Your Message ✅</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px;">
        <h2 style="color: #333333; font-size: 20px;">Hi ${name},</h2>
        <p style="color: #555555; line-height: 1.6;">
          Thanks for reaching out to us! 🎉  
          Your message has been successfully received, and our team is already reviewing it.  
          We’ll get back to you as soon as possible.
        </p>
        <hr style="border: none; border-top: 1px solid #eeeeee; margin: 20px 0;">
        <h3 style="color: #333333; font-size: 18px;">Summary of Your Request:</h3>
        <p style="color: #555555; margin: 5px 0;"><b>Name:</b> ${name}</p>
        <p style="color: #555555; margin: 5px 0;"><b>Email:</b> ${email}</p>
        <p style="color: #555555; margin: 5px 0;"><b>Message:</b> ${message}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px; text-align: center; font-size: 12px; color: #888888; background-color: #f9f9f9; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
        <p style="margin: 0;">💡 Need immediate assistance? Visit our <a href="https://yourcompany.com/support" style="color: #007bff; text-decoration: none;">Help Center</a>.</p>
        <p style="margin: 0; margin-top: 5px;">&copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.</p>
      </td>
    </tr>
  </table>
</div>

      `
    });
    console.log("Email sent successfully");

    res.status(201).json({success: "Message saved successfully!"});
  } catch (err) {
    console.error("Error saving contact:", err);
    res.status(500).json({ error: "Server error" });
  }
};



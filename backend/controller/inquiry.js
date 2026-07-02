const Inquiry = require("../models/inquiryform");

const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const inquiry = new Inquiry({
      name,
      email,
      phone,
      subject,
      message,
    });

    await inquiry.save();

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });
  } catch (error) {
  console.error(error);

  res.status(500).json({
    success: false,
    message: error.message,
    error,
  });
}
};



module.exports = { createInquiry };
const express = require('express');
const router = express.Router();

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContactForm = async (req, res) => {
  try {
    const { name, email, contactNo, query } = req.body;

    // Validate required fields
    if (!name || !email || !contactNo || !query) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Validate email format
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    // Validate contact number (basic validation for 10-15 digits)
    const phoneRegex = /^\d{10,15}$/;
    const cleanPhone = contactNo.replace(/\D/g, '');
    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid contact number'
      });
    }

    // In a real application, you would:
    // 1. Save to database (if you want to store contact submissions)
    // 2. Send email notification to administrators
    // 3. Send confirmation email to the user
    
    // For now, we'll just log the contact submission
    const contactSubmission = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      contactNo: contactNo.trim(),
      query: query.trim(),
      submittedAt: new Date(),
      ip: req.ip || req.connection.remoteAddress
    };

    console.log('📧 New Contact Form Submission:');
    console.log('='.repeat(50));
    console.log(`Name: ${contactSubmission.name}`);
    console.log(`Email: ${contactSubmission.email}`);
    console.log(`Phone: ${contactSubmission.contactNo}`);
    console.log(`Query: ${contactSubmission.query}`);
    console.log(`Submitted At: ${contactSubmission.submittedAt}`);
    console.log(`IP Address: ${contactSubmission.ip}`);
    console.log('='.repeat(50));

    // TODO: Implement email notification system
    // Example using nodemailer or similar service:
    /*
    await sendEmailToAdmins({
      subject: `New Contact Form Submission from ${contactSubmission.name}`,
      name: contactSubmission.name,
      email: contactSubmission.email,
      phone: contactSubmission.contactNo,
      message: contactSubmission.query
    });

    await sendConfirmationEmail({
      to: contactSubmission.email,
      name: contactSubmission.name
    });
    */

    // TODO: Save to database if you want to store contact submissions
    /*
    const Contact = require('../models/Contact');
    const newContact = new Contact(contactSubmission);
    await newContact.save();
    */

    res.status(200).json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
      data: {
        submissionId: Date.now().toString(), // Mock submission ID
        estimatedResponseTime: '24 hours'
      }
    });

  } catch (error) {
    console.error('❌ Contact form submission error:', error);
    
    res.status(500).json({
      success: false,
      message: 'Sorry, there was an error processing your message. Please try again later.'
    });
  }
};

// @desc    Get contact information
// @route   GET /api/contact/info
// @access  Public
const getContactInfo = async (req, res) => {
  try {
    const contactInfo = {
      developers: [
        {
          name: "Ashfaq Bhuiyan",
          email: "ashfaq@abarnotun.com",
          phone: "+880 1234-567890",
          role: "Full Stack Developer"
        },
        {
          name: "Zarin Tasnim",
          email: "zarin@abarnotun.com", 
          phone: "+880 1234-567891",
          role: "Frontend Developer"
        },
        {
          name: "Anupoma",
          email: "anupoma@abarnotun.com",
          phone: "+880 1234-567892", 
          role: "Backend Developer"
        },
        {
          name: "Mohymin",
          email: "mohymin@abarnotun.com",
          phone: "+880 1234-567893",
          role: "UI/UX Designer"
        }
      ],
      office: {
        address: "Dhaka, Bangladesh",
        responseTime: "Within 24 hours"
      },
      social: {
        github: "https://github.com/abar-notun/platform",
        website: "https://abarnotun.com"
      }
    };

    res.status(200).json({
      success: true,
      data: contactInfo
    });

  } catch (error) {
    console.error('❌ Contact info retrieval error:', error);
    
    res.status(500).json({
      success: false,
      message: 'Error retrieving contact information'
    });
  }
};

router.post('/', submitContactForm);
router.get('/info', getContactInfo);

module.exports = router;
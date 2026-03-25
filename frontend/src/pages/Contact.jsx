import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useShop } from '../Context/ShopContext';

const Contact = () => {
  const { submitContactForm, loading } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNo: '',
    query: ''
  });
  
  const [shakeForm, setShakeForm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: false
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      errors.name = true;
      isValid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = true;
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = true;
      isValid = false;
    }

    // Contact number validation
    if (!formData.contactNo.trim()) {
      errors.contactNo = true;
      isValid = false;
    } else if (!/^\d{10,15}$/.test(formData.contactNo.replace(/\D/g, ''))) {
      errors.contactNo = true;
      isValid = false;
    }

    // Query validation
    if (!formData.query.trim()) {
      errors.query = true;
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setShakeForm(true);
      toast.error('All fields are required and must be valid!');
      setTimeout(() => setShakeForm(false), 600);
      return;
    }

    try {
      // Call the actual API endpoint
      const result = await submitContactForm(formData);
      
      if (result.success) {
        toast.success(result.message || 'Thank you! Your query has been sent successfully.');
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          contactNo: '',
          query: ''
        });
      } else {
        toast.error(result.message || 'Failed to send your message. Please try again.');
      }
      
    } catch (error) {
      toast.error('Sorry, there was an error sending your message. Please try again.');
    }
  };

  const developersInfo = [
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
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question, suggestion, or need help? We'd love to hear from you. 
            Reach out to us using the form below or contact our development team directly.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Form */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h2>
              <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>

            <form 
              onSubmit={handleSubmit} 
              className={`space-y-6 ${shakeForm ? 'animate-pulse' : ''}`}
            >
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                    fieldErrors.name 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 focus:border-green-500'
                  }`}
                  placeholder="Enter your full name"
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-sm text-red-600">Name is required</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                    fieldErrors.email 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 focus:border-green-500'
                  }`}
                  placeholder="Enter your email address"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-sm text-red-600">Valid email is required</p>
                )}
              </div>

              {/* Contact Number Field */}
              <div>
                <label htmlFor="contactNo" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  id="contactNo"
                  name="contactNo"
                  value={formData.contactNo}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
                    fieldErrors.contactNo 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 focus:border-green-500'
                  }`}
                  placeholder="Enter your phone number"
                />
                {fieldErrors.contactNo && (
                  <p className="mt-1 text-sm text-red-600">Valid contact number is required</p>
                )}
              </div>

              {/* Query Field */}
              <div>
                <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Query *
                </label>
                <textarea
                  id="query"
                  name="query"
                  rows={6}
                  value={formData.query}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors resize-none ${
                    fieldErrors.query 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 focus:border-green-500'
                  }`}
                  placeholder="Please describe your question, issue, or feedback in detail..."
                />
                {fieldErrors.query && (
                  <p className="mt-1 text-sm text-red-600">Query message is required</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full font-medium py-3 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                    loading
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Message...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Side - Developer Information */}
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Development Team</h2>
              <p className="text-gray-600">
                Meet the passionate developers behind Abar Notun. Feel free to reach out to any of us directly.
              </p>
            </div>

            <div className="space-y-6">
              {developersInfo.map((dev, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{dev.name}</h3>
                    <p className="text-sm text-green-600 font-medium">{dev.role}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm">{dev.email}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-sm">{dev.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Contact Info */}
            <div className="mt-8 bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Ways to Reach Us</h3>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium">Office Address</p>
                    <p className="text-sm text-gray-500">Dhaka, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium">Response Time</p>
                    <p className="text-sm text-gray-500">Within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m6 8H5a2 2 0 01-2-2V4a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium">Project Repository</p>
                    <p className="text-sm text-gray-500">GitHub: abar-notun/platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - FAQ or Additional Info */}
        <div className="mt-12 bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How can I donate items?</h3>
              <p className="text-gray-600">Visit our Donate page to list items you'd like to give away for free. Simply create an account and upload your item details.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is there a fee for buying items?</h3>
              <p className="text-gray-600">Most items on Abar Notun are free donations or available at very low prices set by the donors. We don't charge any platform fees.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I report an issue?</h3>
              <p className="text-gray-600">Use the contact form above to report any issues, inappropriate content, or technical problems you encounter on the platform.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I suggest new features?</h3>
              <p className="text-gray-600">Absolutely! We welcome feature suggestions and feedback. Use the contact form to share your ideas for improving Abar Notun.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
// Configuration file for Deligence Technologies Careers Portal
// Webhook URLs and application constants

export const config = {
  // Webhook URLs for application submissions
  webhooks: {
    // Resume upload webhook (stores PDF in Google Drive)
    resumeUpload: 'https://hook.eu1.make.com/5qk79v05gg181q3qevp1teqzusiqzs3j',
    
    // Manual application webhook (receives JSON data)
    manualApplication: 'https://hook.eu1.make.com/5qk79v05gg181q3qevp1teqzusiqzs3j',
  },
  
  // Application settings
  app: {
    companyName: 'Deligence Technologies',
    tagline: 'Co-creating Digital Solutions',
    maxFileSize: 5 * 1024 * 1024, // 5MB in bytes
    acceptedFileTypes: ['application/pdf'],
  },
  
  // Contact information
  contact: {
    email: 'careers@deligence.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'https://www.linkedin.com/company/deligence-technologies',
  },
};

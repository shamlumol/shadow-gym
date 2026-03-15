// CONFIGURATION - UPDATE THESE WITH YOUR DETAILS
const config = {
  // WhatsApp Configuration
  whatsappNumber: '+919876543210', // Replace with your WhatsApp number (with country code)
  whatsappMessageTemplate: 'Hello! I am interested in Evolve Fitness.',
  
  // Email Configuration (using EmailJS - Free service)
  emailJS: {
    serviceId: 'service_xxxxx', // Get from EmailJS
    templateId: 'template_xxxxx', // Get from EmailJS
    publicKey: 'xxxxx', // Get from EmailJS
  },
  
  // Direct Email (using mailto fallback)
  contactEmail: 'info@evolvefitness.com',
  
  // Gym Details
  gymName: 'Evolve Fitness',
  gymAddress: 'Calicut City, Kerala, India',
  gymPhone: '+91 12345 67890',
};

export default config;
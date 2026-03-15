const whatsappService = {
  phoneNumber: '911234567890', // CHANGE THIS TO YOUR NUMBER
  
  sendMessage: (message) => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsappService.phoneNumber}?text=${encodedMessage}`;
    window.open(url, '_blank');
    return true;
  },
  
  sendMembershipInquiry: (name, email, phone, plan) => {
    const message = `NEW MEMBERSHIP INQUIRY!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nPlan: ${plan}\nTime: ${new Date().toLocaleString()}\n\nPlease follow up with this prospect.`;
    return whatsappService.sendMessage(message);
  },
  
  sendContactMessage: (name, email, phone, interest, message) => {
    const msg = `NEW CONTACT FORM SUBMISSION!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nInterest: ${interest || 'Not specified'}\nMessage: ${message || 'No message'}\nTime: ${new Date().toLocaleString()}\n\nPlease respond to this inquiry.`;
    return whatsappService.sendMessage(msg);
  },
  
  sendTrialRequest: (name, email, phone) => {
    const message = `NEW FREE TRIAL REQUEST!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nTime: ${new Date().toLocaleString()}\n\nPlease contact to schedule the free trial.`;
    return whatsappService.sendMessage(message);
  },
  
  sendBookingInquiry: (name, email, phone, className) => {
    const message = `NEW CLASS BOOKING!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nClass: ${className}\nTime: ${new Date().toLocaleString()}\n\nPlease confirm this booking.`;
    return whatsappService.sendMessage(message);
  }
};

export default whatsappService;
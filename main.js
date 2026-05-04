// ====================
// CONFIGURATION
// ====================
const defaultConfig = {
  background_color: "#FFFFFF",
  primary_color: "#056838",
  secondary_color: "#010101",
  text_color: "#374151",
  accent_color: "#F3F4F6",
  font_family: "system-ui, -apple-system, sans-serif",
  font_size: 16,
  company_name: "Bazed Group",
  tagline: "Nourishing Communities, Feeding Growth",
  nafaka_name: "Bazed Nafaka",
  feeds_name: "Bazed Animal Feeds",
  nafaka_email: "info@bazednafaka.com",
  feeds_email: "info@bazedfeeds.com",
  phone_number: "+254 700 000 000"
};

// ====================
// FORM HANDLING (same as before)
// ====================
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formMessage = document.getElementById('form-message');
      const name = document.getElementById('name')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const phone = document.getElementById('phone')?.value.trim() || '';
      const location = document.getElementById('location')?.value.trim() || '';
      const division = document.getElementById('division')?.value || '';
      const userType = document.getElementById('user-type')?.value || '';
      const message = document.getElementById('message')?.value.trim() || '';

      if (!name || !email || !phone || !location || !division || !userType || !message) {
        formMessage.textContent = 'Please fill in all required fields.';
        formMessage.className = 'mt-4 p-4 rounded-lg bg-red-50 text-red-700 border border-red-200';
        formMessage.classList.remove('hidden');
        return;
      }
      const phoneRegex = /^[0-9+\-\s\(\)]+$/;
      if (!phoneRegex.test(phone) || phone.length < 10) {
        formMessage.textContent = 'Please enter a valid phone number.';
        formMessage.className = 'mt-4 p-4 rounded-lg bg-red-50 text-red-700 border border-red-200';
        formMessage.classList.remove('hidden');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        formMessage.className = 'mt-4 p-4 rounded-lg bg-red-50 text-red-700 border border-red-200';
        formMessage.classList.remove('hidden');
        return;
      }

      formMessage.textContent = 'Thank you! Your message has been sent successfully.';
      formMessage.className = 'mt-4 p-4 rounded-lg bg-green-50 text-green-700 border border-green-200';
      formMessage.classList.remove('hidden');
      contactForm.reset();
      setTimeout(() => formMessage.classList.add('hidden'), 5000);
    });
  }
});

// ====================
// CANVA ELEMENT SDK (keep as is)
// ====================
 async function onConfigChange(config) {
      const customFont = config.font_family || defaultConfig.font_family;
      const baseFontStack = 'system-ui, -apple-system, sans-serif';
      const baseSize = config.font_size || defaultConfig.font_size;
      
      const backgroundColor = config.background_color || defaultConfig.background_color;
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const accentColor = config.accent_color || defaultConfig.accent_color;

      // Apply font and background
      document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
      document.body.style.fontSize = `${baseSize}px`;
      document.body.style.backgroundColor = backgroundColor;

      // Update text content
      const companyName = config.company_name || defaultConfig.company_name;
      const tagline = config.tagline || defaultConfig.tagline;
      const nafakaName = config.nafaka_name || defaultConfig.nafaka_name;
      const feedsName = config.feeds_name || defaultConfig.feeds_name;
      
      document.querySelectorAll('#nav-company-name, #hero-company-name, #footer-company-name').forEach(el => {
        el.textContent = companyName;
      });
      
      document.querySelectorAll('#hero-tagline, #footer-tagline').forEach(el => {
        el.textContent = tagline;
      });
      
      document.querySelectorAll('#division1-name, #nafaka-title, #contact-nafaka-name').forEach(el => {
        el.textContent = nafakaName;
      });
      
      document.querySelectorAll('#division2-name, #feeds-title, #contact-feeds-name').forEach(el => {
        el.textContent = feedsName;
      });

      // Update contact information
      const nafakaEmail = config.nafaka_email || defaultConfig.nafaka_email;
      const feedsEmail = config.feeds_email || defaultConfig.feeds_email;
      const phoneNumber = config.phone_number || defaultConfig.phone_number;
      
      const nafakaEmailEl = document.getElementById('contact-nafaka-email');
      if (nafakaEmailEl) {
        nafakaEmailEl.textContent = nafakaEmail;
        nafakaEmailEl.href = `mailto:${nafakaEmail}`;
      }
      
      const feedsEmailEl = document.getElementById('contact-feeds-email');
      if (feedsEmailEl) {
        feedsEmailEl.textContent = feedsEmail;
        feedsEmailEl.href = `mailto:${feedsEmail}`;
      }
      
      document.querySelectorAll('#contact-nafaka-phone, #contact-feeds-phone').forEach(el => {
        el.textContent = phoneNumber;
        el.href = `tel:${phoneNumber.replace(/\s/g, '')}`;
      });

      // Apply colors
      document.querySelectorAll('.bg-green-700, .text-green-700, .border-green-700').forEach(el => {
        if (el.classList.contains('bg-green-700')) {
          el.style.backgroundColor = primaryColor;
        }
        if (el.classList.contains('text-green-700')) {
          el.style.color = primaryColor;
        }
        if (el.classList.contains('border-green-700')) {
          el.style.borderColor = primaryColor;
        }
      });
      
      document.querySelectorAll('.hover\\:bg-green-800').forEach(el => {
        el.addEventListener('mouseenter', () => {
          el.style.backgroundColor = primaryColor;
          el.style.filter = 'brightness(0.9)';
        });
        el.addEventListener('mouseleave', () => {
          el.style.backgroundColor = primaryColor;
          el.style.filter = 'brightness(1)';
        });
      });

      document.querySelectorAll('.bg-gray-900, .text-gray-900').forEach(el => {
        if (el.classList.contains('bg-gray-900')) {
          el.style.backgroundColor = secondaryColor;
        }
        if (el.classList.contains('text-gray-900')) {
          el.style.color = secondaryColor;
        }
      });

      document.querySelectorAll('.text-gray-700, .text-gray-600').forEach(el => {
        el.style.color = textColor;
      });

      document.querySelectorAll('.bg-green-50, .bg-gray-50').forEach(el => {
        el.style.backgroundColor = accentColor;
      });
    }
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: (config) => ({
      // ... same as original
    }),
    mapToEditPanelValues: (config) => new Map([
      ["company_name", config.company_name || defaultConfig.company_name],
      ["tagline", config.tagline || defaultConfig.tagline],
      ["nafaka_name", config.nafaka_name || defaultConfig.nafaka_name],
      ["feeds_name", config.feeds_name || defaultConfig.feeds_name],
      ["nafaka_email", config.nafaka_email || defaultConfig.nafaka_email],
      ["feeds_email", config.feeds_email || defaultConfig.feeds_email],
      ["phone_number", config.phone_number || defaultConfig.phone_number]
    ])
  });
}
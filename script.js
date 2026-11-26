const menuButton = document.querySelector('.menu-btn');
  const nav = document.querySelector('nav');
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
  document.getElementById('year').textContent = new Date().getFullYear();

  
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Collect form information
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const travellers = document.getElementById('travellers').value;
    const date = document.getElementById('date').value;
    const duration = document.getElementById('duration').value;
    const safariType = document.getElementById('type').value;
    const budget = document.getElementById('budget').value;
    const message = document.getElementById('message').value;

    // Create booking enquiry
    const bookingMessage = `
HELLO KHAN SAFARIS!

I would like to make a safari booking enquiry.

PERSONAL DETAILS
Full Name: ${name}
Email: ${email}
Phone: ${phone}

TRIP DETAILS
Number of Travellers: ${travellers}
Preferred Start Date: ${date || 'Not specified'}
Trip Duration: ${duration || 'Not specified'}
Safari Type: ${safariType}
Estimated Budget: ${budget || 'Not specified'}

ADDITIONAL INFORMATION
${message || 'No additional information provided.'}

I look forward to hearing from you.

Thank you!
    `;

    // Khan Safaris WhatsApp number
    const whatsappNumber = "254741299358";

    // Create WhatsApp link
    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(bookingMessage);

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
});


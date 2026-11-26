
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", isOpen);
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuButton.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      });
    });
  }

  // AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // FAQ ACCORDIONS
  const faqItems = document.querySelectorAll(".faq-list details");

  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.open = false;
          }
        });
      }
    });
  });

  // INTERNATIONAL PHONE NUMBER SELECTOR
  const phoneInput = document.querySelector("#phone");
  let phoneInstance = null;

  if (phoneInput && window.intlTelInput) {

    phoneInstance = window.intlTelInput(phoneInput, {
      initialCountry: "ke",
      separateDialCode: true,
      nationalMode: true,
      autoPlaceholder: "polite",

      preferredCountries: [
        "ke",
        "gb",
        "us",
        "ca",
        "ae",
        "in",
        "au",
        "de",
        "fr"
      ],

      utilsScript:
        "https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js"
    });
  }

  // BOOKING FORM
  const bookingForm = document.getElementById("bookingForm");
  const formError = document.getElementById("formError");

  if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (formError) {
        formError.textContent = "";
      }

      // GET FORM DETAILS
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const travellers = document.getElementById("travellers").value;
      const date = document.getElementById("date").value;
      const duration = document.getElementById("duration").value;
      const safariType = document.getElementById("type").value;
      const budget = document.getElementById("budget").value;
      const message = document.getElementById("message").value.trim();

      // VALIDATE PHONE
      if (!phoneInstance) {
        formError.textContent =
          "The phone number selector could not load. Please refresh the page and try again.";

        return;
      }

      if (!phoneInput.value.trim()) {
        formError.textContent =
          "Please enter your phone or WhatsApp number.";

        phoneInput.focus();
        return;
      }

      if (!phoneInstance.isValidNumber()) {
        formError.textContent =
          "Please enter a valid phone number for the selected country.";

        phoneInput.focus();
        return;
      }

      // GET COMPLETE INTERNATIONAL PHONE NUMBER
      const internationalPhone = phoneInstance.getNumber();

      // PREPARE WHATSAPP MESSAGE
      const bookingMessage = `
HELLO KHAN SAFARIS!

I would like to make a safari booking enquiry.

PERSONAL DETAILS
Full Name: ${name}
Email: ${email}
Phone / WhatsApp: ${internationalPhone}

TRIP DETAILS
Number of Travellers: ${travellers}
Preferred Start Date: ${date || "Not specified"}
Trip Duration: ${duration || "Not specified"}
Safari Type: ${safariType}
Estimated Budget Per Person: ${budget || "Not specified"}

ADDITIONAL INFORMATION
${message || "No additional information provided."}

I look forward to hearing from you.

Thank you!
      `.trim();

      // KHAN SAFARIS WHATSAPP NUMBER
      const whatsappNumber = "254741299358";

      // CREATE WHATSAPP LINK
      const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(bookingMessage);

      // OPEN WHATSAPP
      const whatsappWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      // FALLBACK IF POPUP IS BLOCKED
      if (!whatsappWindow) {
        window.location.href = whatsappURL;
      }

    });

  }

});

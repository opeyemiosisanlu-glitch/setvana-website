// SMART WHATSAPP BOOKING BUTTON
const bookBtn = document.getElementById("book-btn");

if (bookBtn) {
  bookBtn.addEventListener("click", function (event) {
    // Prevent default link behavior
    event.preventDefault();

    // Your primary SetVana WhatsApp number (09038540303) with the Nigerian country code (234)
    const phoneNumber = "2349038540303";

    // The message that will be pre-typed for the client
    const customMessage =
      "Hello SetVana! I am on your website and I would love to book an appointment for your premium services.";

    // Encode the message so it works perfectly in a web link
    const encodedMessage = encodeURIComponent(customMessage);

    // Open WhatsApp in a new tab
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank",
    );
  });
}

// ================= EMAILJS INITIALIZATION =================
(function () {
  emailjs.init("VysH42NCyfibwYeB8"); // ✅ Your PUBLIC KEY
})();

// ================= CONTACT FORM SUBMIT =================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const statusMsg = document.getElementById("successMsg");

  // Reset message
  statusMsg.textContent = "";
  statusMsg.className = "success-msg";

  // Basic validation
  if (!name || !email || !subject || !message) {
    statusMsg.textContent = "❌ Please fill in all the fields.";
    statusMsg.classList.add("error");
    return;
  }

  // Send email
  emailjs
    .send("service_xeyy2jj", "template_jw2hqfu", {
      name: name,
      email: email,
      subject: subject,
      message: message
    })
    .then(() => {
      statusMsg.textContent =
        "✅ Your message has been sent successfully. We will contact you soon.";
      statusMsg.classList.add("success");
      document.getElementById("contactForm").reset();
    })
    .catch(() => {
      statusMsg.textContent =
        "❌ Something went wrong. Please try again later.";
      statusMsg.classList.add("error");
    });
});

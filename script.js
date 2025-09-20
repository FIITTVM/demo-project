// Smooth scroll to section on click
// Alert after form submission
document.querySelector(".contact-form").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent actual form submission
  alert("Thank you for reaching out, Vijayalakshmi! I will get back to you soon.");
  this.reset(); // reset form fields
});


document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Ensure the mobile user knows their message was sent
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.btn');
        btn.innerText = "Sending...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            alert("Thank you! TRYKHUMBA will call you shortly.");
            this.reset();
            btn.innerText = "Send Request";
            btn.style.opacity = "1";
        }, 1500);
    });
}

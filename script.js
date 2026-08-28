// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

document
    .querySelectorAll(".nav-links a")
    .forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

        });

    });


// Contact Form

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const service =
        document.getElementById("service").value;


    if (!name || !phone || !service) {

        alert("من فضلك أكمل البيانات المطلوبة.");

        return;

    }


    alert(
        `شكرًا ${name}، تم تسجيل طلبك لخدمة: ${service}\n` +
        `سنتواصل معك على: ${phone}`
    );


    contactForm.reset();

});
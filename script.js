document.addEventListener("DOMContentLoaded", function() {
    if (window.emailjs) {
        emailjs.init({
            publicKey: "Eg7U0Ldge0feVXUen"
        });
    }

    const form = document.getElementById("contactForm");

    if (form && window.emailjs) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            emailjs.sendForm("service_nnrvs", "template_nnrvs", form)
                .then(function() {
                    alert("Message sent successfully!");
                    form.reset();
                })
                .catch(function(error) {
                    alert("Something went wrong. Please try again.");
                    console.log(error);
                });
        });
    }

    const openButtons = document.querySelectorAll('button[id="OpButt"]');

    openButtons.forEach(function (OpButt) {
        const Wind = OpButt.nextElementSibling;

        if (!Wind) {
            return;
        }

        OpButt.addEventListener("click", function () {
            Wind.hidden = !Wind.hidden;
        });

        const ClButt = Wind.querySelector('button[id="ClButt"]');

        if (ClButt) {
            ClButt.addEventListener("click", function () {
                Wind.hidden = true;
            });
        }
    });
});

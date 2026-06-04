document.addEventListener('DOMContentLoaded', () => {

    const form = document.querySelector('#contactForm');

    if (!form) return;

    form.addEventListener('submit', (event) => {

        event.preventDefault();

        const name = form.querySelector('input[name="name"]').value.trim();

        const email = form.querySelector('input[name="email"]').value.trim();

        const message = form.querySelector('textarea[name="message"]').value.trim();

        // EMAIL VALIDATION
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!name || !email || !message) {

            alert('Please complete all fields before sending.');
            return;
        }

        if (!emailPattern.test(email)) {

            alert('Please enter a valid email address.');
            return;
        }

        // SUCCESS
        alert(
            `Thank you, ${name}!\n\nYour message has been successfully sent.`
        );

        console.log({
            name,
            email,
            message
        });

        form.reset();

    });

});
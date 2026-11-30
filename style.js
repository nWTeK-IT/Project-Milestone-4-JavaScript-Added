const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// contact form validation
const form = document.querySelector('#contact-form');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const fields = form.querySelectorAll("[required]");

        fields.forEach(function(field) {
            const errorElement = document.querySelector(`#${field.id}-error`);

            if (field.value.trim() === "") {
                errorElement.textContent = "This field is required.";
            } else if (!field.validity.valid) {
                errorElement.textContent = "Please enter a valid email address.";
            } else {
                errorElement.textContent = "";
            }
        });
    });

}
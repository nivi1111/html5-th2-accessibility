"use strict";


/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Open navigation menu"
                : "Close navigation menu"
        );

        navigation.classList.toggle(
            "is-open",
            !isOpen
        );

    });


    /* Close menu after selecting a link */

    const navigationLinks =
        navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            navigation.classList.remove(
                "is-open"
            );

        });

    });

}


/* =========================================
   CONTACT FORM VALIDATION
========================================= */

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    const fields = {
        name: {
            input: document.getElementById("name"),
            error: document.getElementById("name-error")
        },

        email: {
            input: document.getElementById("email"),
            error: document.getElementById("email-error")
        },

        subject: {
            input: document.getElementById("subject"),
            error: document.getElementById("subject-error")
        },

        message: {
            input: document.getElementById("message"),
            error: document.getElementById("message-error")
        }
    };


    function setError(field, message) {

        field.input.setAttribute(
            "aria-invalid",
            "true"
        );

        field.error.textContent = message;
    }


    function clearError(field) {

        field.input.setAttribute(
            "aria-invalid",
            "false"
        );

        field.error.textContent = "";
    }


    function validateName() {

        const value =
            fields.name.input.value.trim();

        if (value.length < 2) {

            setError(
                fields.name,
                "Please enter at least 2 characters."
            );

            return false;
        }

        clearError(fields.name);

        return true;
    }


    function validateEmail() {

        const value =
            fields.email.input.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {

            setError(
                fields.email,
                "Please enter a valid email address."
            );

            return false;
        }

        clearError(fields.email);

        return true;
    }


    function validateSubject() {

        const value =
            fields.subject.input.value.trim();

        if (value.length < 3) {

            setError(
                fields.subject,
                "Please enter a subject."
            );

            return false;
        }

        clearError(fields.subject);

        return true;
    }


    function validateMessage() {

        const value =
            fields.message.input.value.trim();

        if (value.length < 10) {

            setError(
                fields.message,
                "Message must contain at least 10 characters."
            );

            return false;
        }

        clearError(fields.message);

        return true;
    }


    fields.name.input.addEventListener(
        "blur",
        validateName
    );

    fields.email.input.addEventListener(
        "blur",
        validateEmail
    );

    fields.subject.input.addEventListener(
        "blur",
        validateSubject
    );

    fields.message.input.addEventListener(
        "blur",
        validateMessage
    );


    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const validName = validateName();
            const validEmail = validateEmail();
            const validSubject = validateSubject();
            const validMessage = validateMessage();

            const formStatus =
                document.getElementById("form-status");


            if (
                validName &&
                validEmail &&
                validSubject &&
                validMessage
            ) {

                formStatus.textContent =
                    "Thank you! Your message has been validated successfully.";

                formStatus.setAttribute(
                    "data-success",
                    "true"
                );

                contactForm.reset();

                Object.values(fields).forEach(
                    (field) => clearError(field)
                );

            } else {

                formStatus.textContent =
                    "Please correct the errors before submitting.";

                const firstInvalid =
                    contactForm.querySelector(
                        '[aria-invalid="true"]'
                    );

                if (firstInvalid) {
                    firstInvalid.focus();
                }

            }

        }
    );

}
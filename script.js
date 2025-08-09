// ====================
// main.js
// ====================

// ====== NAVIGATION MENU (MOBILE) ======
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ====== SKILL BARS ANIMATION ======
function animateSkills() {
    const skillBars = document.querySelectorAll(".skill-progress");
    skillBars.forEach(bar => {
        const target = bar.getAttribute("data-skill");
        bar.style.width = target + "%";
    });
}

// Trigger animation when "About" section is visible
const aboutSection = document.getElementById("about");
let skillsAnimated = false;

window.addEventListener("scroll", () => {
    const sectionPos = aboutSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;
    if (sectionPos < screenPos && !skillsAnimated) {
        animateSkills();
        skillsAnimated = true;
    }
});

// ====== RESUME DOWNLOAD ======
document.getElementById("download-resume").addEventListener("click", () => {
    // Replace with your actual resume file path
    const resumeURL = "DINUSHA CV.pdf";
    const link = document.createElement("a");
    link.href = resumeURL;
    link.download = "DINUSHA CV.pdf";
    link.click();
});

// ====== CONTACT FORM VALIDATION ======
const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // Name validation
    if (name.value.trim() === "") {
        showError("name-error", "Full Name is required");
        valid = false;
    } else {
        clearError("name-error");
    }

    // Email validation
    if (!validateEmail(email.value.trim())) {
        showError("email-error", "Enter a valid email address");
        valid = false;
    } else {
        clearError("email-error");
    }

    // Subject validation
    if (subject.value.trim() === "") {
        showError("subject-error", "Subject is required");
        valid = false;
    } else {
        clearError("subject-error");
    }

    // Message validation
    if (message.value.trim() === "") {
        showError("message-error", "Message cannot be empty");
        valid = false;
    } else {
        clearError("message-error");
    }

    if (valid) {
        // Simulate sending message
        const btnText = form.querySelector(".btn-text");
        const btnLoading = form.querySelector(".btn-loading");

        btnText.style.display = "none";
        btnLoading.style.display = "inline";

        setTimeout(() => {
            btnText.style.display = "inline";
            btnLoading.style.display = "none";
            alert("Message sent successfully!");
            form.reset();
        }, 2000);
    }
});

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearError(id) {
    document.getElementById(id).textContent = "";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
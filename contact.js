const initContactSection = () => {
    const contactSection = document.getElementById('contacts');
    if (!contactSection) return;

    const contactTabs = contactSection.querySelectorAll(".tab");
    const contactContents = contactSection.querySelectorAll(".tab-content");
    const infoContainer = contactSection.querySelector(".info-details");

    const contactInfoDetails = [
        { id: 1, label: "Email", value: "vaibhavshukla1607@gmail.com", icon: "ph-envelope" },
        { id: 2, label: "Freelance Status", value: "Available for Projects", icon: "ph-briefcase" },
        { id: 3, label: "Location", value: "Lucknow, India", icon: "ph-map-pin" }
    ];

    if (infoContainer) {
        infoContainer.innerHTML = contactInfoDetails.map((ele) => `
            <div class="info-item" data-key="${ele.id}">
                <i class="ph ${ele.icon}"></i>
                <div>
                    <h4>${ele.label}</h4>
                    <p>${ele.value}</p>
                </div>
            </div>
        `).join("");
    }

    contactTabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            contactTabs.forEach((a) => a.classList.remove("active"));
            tab.classList.add("active");

            contactContents.forEach((c) => c.classList.remove("active"));

            const activeSection = tab.dataset.section;
            const targetElement = document.getElementById(activeSection);
            if (targetElement) {
                targetElement.classList.add("active");
            }
        });
    });

    const contactForm = document.getElementById('portfolio-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="ph ph-hourglass"></i>';

            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const subject = document.getElementById('contact-subject').value;
            const message = document.getElementById('contact-message').value;

            const formspreeEndpoint = "https://formspree.io";

            try {
                const response = await fetch(formspreeEndpoint, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        message: message
                    })
                });

                if (response.ok) {
                    alert(`Thank you, ${name}! Your email message was delivered directly to my inbox.`);
                    contactForm.reset();
                } else {
                    alert("Oops! Something went wrong behind the scenes. Please try again.");
                }
            } catch (error) {
                alert("Network connectivity issue. Please check your internet connection.");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactSection);
} else {
    initContactSection();
}

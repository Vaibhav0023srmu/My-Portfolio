const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

document.addEventListener('DOMContentLoaded', () => {
    if (aboutTabs.length > 0) {
        aboutTabs[0].click();
    }
});

aboutTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();

        aboutTabs.forEach((a) => {
            a.classList.remove("active");
        });

        tab.classList.add("active");
        aboutContent.forEach((c) => {
            c.classList.remove("active");
        });

        const activeTab = tab.dataset.section;
        const targetElement = document.getElementById(activeTab);
        if (targetElement) {
            targetElement.classList.add("active");
        }

        if (activeTab === "experience") {
            const experiences = document.querySelector(".experience-list");
            const experienceList = [{
                id: 1,
                Date: "2025-2026",
                position: "Frontend Developer",
                company: "Ferry Infotech PVT LTD",
                details: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione culpa quo, sequi reiciendis soluta"
            }];

            const experienceContent = experienceList.map((ele) => {
                return `
                <div class="experience-box" data-key="${ele.id}">
                  <h4>${ele.Date}</h4>
                  <h3>${ele.position}</h3>
                  <div class="company-name">
                    <span></span>
                    <p>${ele.company}</p>
                  </div>
                  <p>${ele.details}</p>
                </div> 
                `;
            }).join("");

            if (experiences) {
                experiences.innerHTML = experienceContent;
            }
            
        } else if (activeTab === "education") {
            
            const education = document.querySelector(".education-list");

            const educationList = [{
                id: 1,
                Date: "2022-2026",
                degree: "Bachelor of Technology in Computer Science",
                institution: "Shri Ramswaroop Memorial University, Lucknow", 
                details: "Lorem ipsum dolor sit amet, consectetur adipisicing elit"
            }];

            const educationContent = educationList.map((ele) => {
                return `
                <div class="experience-box" data-key="${ele.id}">
                  <h4>${ele.Date}</h4>
                  <h3>${ele.degree}</h3>
                  <div class="company-name">
                    <span></span>
                    <p>${ele.institution}</p>
                  </div>
                  <p>${ele.details}</p>
                </div>
                `;
            }).join("");
            
            if (education) {
                education.innerHTML = educationContent;
            }
        }         else if (activeTab === "skills") {
            const skillsContainer = document.querySelector(".skills-list");
            const skillsList = [
                { id: 1, name: "HTML5", icon: "ph-html5-logo", colorClass: "html-color" },
                { id: 2, name: "CSS3", icon: "ph-css3-logo", colorClass: "css-color" },
                { id: 3, name: "JavaScript", icon: "ph-javascript-logo", colorClass: "js-color" },
                { id: 4, name: "React.js", icon: "ph-atom", colorClass: "react-color" }, 
                { id: 5, name: "Node.js", icon: "ph-code", colorClass: "node-color" },
                { id: 6, name: "Git & GitHub", icon: "ph-github-logo", colorClass: "git-color" }
            ];

            const skillsContent = skillsList.map((ele) => {
                return `
                <div class="skill-badge" data-key="${ele.id}">
                  <i class="ph ${ele.icon} ${ele.colorClass}"></i> 
                  <p>${ele.name}</p>
                </div>
                `;
            }).join("");

            if (skillsContainer) {
                skillsContainer.innerHTML = skillsContent;
            }
        }
        else if (activeTab === "about-me") {
            const aboutContainer = document.querySelector(".about-me-grid");

            const aboutDetails = [
                { id: 1, label: "Name", value: "Vaibhav Shukla", icon: "ph-user" },
                { id: 2, label: "Email", value: "vaibhav@example.com", icon: "ph-envelope" },
                { id: 3, label: "Experience", value: "1+ Years", icon: "ph-briefcase" },
                { id: 4, label: "Freelance", value: "Available", icon: "ph-circle-wavy-check" },
                { id: 5, label: "Language", value: "Hindi, English", icon: "ph-translate" },
                { id: 6, label: "Location", value: "Lucknow, India", icon: "ph-map-pin" }
            ];

            const aboutContent = aboutDetails.map((ele) => {
                return `
                <div class="about-card" data-key="${ele.id}">
                  <div class="about-card-header">
                     <i class="ph ${ele.icon}"></i>
                     <span>${ele.label}</span>
                  </div>
                  <p>${ele.value}</p>
                </div>
                `;
            }).join("");

            if (aboutContainer) {
                aboutContainer.innerHTML = aboutContent;
            }
        }

    });
});

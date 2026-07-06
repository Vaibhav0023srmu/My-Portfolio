function loadProjects() {
    const projectsGrid = document.querySelector(".projects-grid");
    if (!projectsGrid) return;

    const projectsList = [
        {
            id: 1,
            title: "Personal Portfolio Website",
            icon: "ph-desktop",
            tech: ["HTML5", "CSS3", "JavaScript"],
            description: "A sleek, fully animated, and highly responsive dark-themed portfolio website designed to showcase my skills, education timeline, and development journey.",
            liveLink: "#",
            githubLink: "#"
        },
        {
            id: 2,
            title: "Student Management System",
            icon: "ph-terminal-window",
            tech: ["C Language", "File Handling"],
            description: "A robust console-based system developed in C to perform CRUD operations on student records, using file handling for persistent data storage.",
            liveLink: "#",
            githubLink: "#"
        },
        {
            id: 3,
            title: "Responsive Landing Page",
            icon: "ph-layout",
            tech: ["HTML5", "CSS3", "Media Queries"],
            description: "A pixel-perfect, clean, and modern landing page built with a mobile-first approach, fully optimized for all screen sizes and mobile views.",
            liveLink: "#",
            githubLink: "#"
        }
    ];

    const projectsContent = projectsList.map((project) => {
        const isGithubAvailable = project.githubLink && project.githubLink !== "#";

        return `
        <div class="project-card" data-id="${project.id}">
          <div class="project-card-header">
            <div class="project-title-area">
              <i class="ph ${project.icon}"></i>
              <h3>${project.title}</h3>
            </div>
            <div class="project-tags">
              ${project.tech.map(t => `<span>${t}</span>`).join("")}
            </div>
          </div>
          
          <p class="project-desc">${project.description}</p>
          
          <div class="project-links">
            ${project.liveLink && project.liveLink !== "#" ? `<a href="${project.liveLink}" target="_blank" class="proj-btn live"><i class="ph ph-browser"></i> Live Demo</a>` : ''}
            
            ${isGithubAvailable ? 
              `<a href="${project.githubLink}" target="_blank" class="proj-btn github"><i class="ph ph-github-logo"></i> GitHub</a>` : 
              `<span class="proj-btn github disabled" title="Currently on Local Machine"><i class="ph ph-lock"></i> Local Project</span>`
            }
          </div>
        </div>
        `;
    }).join("");

    projectsGrid.innerHTML = projectsContent;
}

document.addEventListener("DOMContentLoaded", loadProjects);

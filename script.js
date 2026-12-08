
/* ==============================
   1. PROJECT FILTERS
============================== */

document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-button");
    const worksGrid = document.getElementById("works-grid");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            // Update active button
            filterButtons.forEach(item => {
                item.classList.remove("active");

               // Render project galleries
                renderDesignProjects();
                renderVideoProjects();
            });

            button.classList.add("active");

            // Filter project cards
            const projects = worksGrid.querySelectorAll(".project-card");

            projects.forEach(project => {

                const category = project.dataset.category;

                if (filter === "all" || category === filter) {
                    project.style.display = "";
                } else {
                    project.style.display = "none";
                }

            });

        });

    });


    /* ==============================
       2. SCROLL REVEAL
    ============================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .service-item, .about-content, .project-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==============================
       3. SMOOTH SCROLL
    ============================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

});


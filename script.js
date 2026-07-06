document.addEventListener("DOMContentLoaded", function() {
    function validateForm(event) {
        event.preventDefault();
        const form = event.target;
        const inputs = form.querySelectorAll("input, textarea");
        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
                input.style.border = "2px solid red";
            } else {
                input.style.border = "1px solid #ccc";
            }
        });

        if (valid) {
            alert("Form submitted successfully!");
            form.reset();
        } else {
            alert("Please fill out all fields correctly.");
        }
    }

    document.querySelectorAll("form").forEach(form => {
        form.addEventListener("submit", validateForm);
    });

    // Button Animation
    document.querySelectorAll("button").forEach(button => {
        button.addEventListener("mouseover", function() {
            this.style.transform = "scale(1.1)";
        });
        
        button.addEventListener("mouseout", function() {
            this.style.transform = "scale(1)";
        });
    });

    // Welcome button click
    window.explore = function() {
        alert("Welcome to The Lost City Archive! Explore the mysteries of lost civilizations.");
    };

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById("darkModeToggle");
    darkModeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });

    // Set AI-generated background images
    const pageBackgrounds = {
        "home": "url('images/lost_city_home.jpg')",
        "timelines": "url('images/ancient_timelines.jpg')",
        "mythology": "url('images/mythology_bg.jpg')",
        "cultural": "url('images/cultural_insights.jpg')",
        "figures": "url('images/historical_figures.jpg')",
        "practices": "url('images/cultural_practices.jpg')"
    };
    
    let body = document.body;
    let page = body.getAttribute("data-page");
    if (pageBackgrounds[page]) {
        body.style.backgroundImage = pageBackgrounds[page];
        body.style.backgroundSize = "cover";
    }

    // Mythology Page Interactions
    if (page === "mythology") {
        document.querySelectorAll(".myth-card").forEach(card => {
            card.addEventListener("mouseover", function() {
                this.style.transform = "scale(1.05)";
                this.style.transition = "transform 0.3s ease-in-out";
            });

            card.addEventListener("mouseout", function() {
                this.style.transform = "scale(1)";
            });

            // Smooth fade-in effect
            card.style.opacity = "0";
            card.style.transform = "translateY(20px)";
            setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
                card.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
            }, 200);
        });
    }
});


console.log("JavaScript Loaded"); // Debug line

// Select elements
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const changeBtn = document.getElementById("changeBtn");
const toggleBtn = document.getElementById("toggleBtn");

// Change Content Button by using changeBtn
if (changeBtn) {
    changeBtn.addEventListener("click", () => {
        console.log("Change button clicked");

        if (title) title.textContent = "Welcome to My Personal-Profile Webpage";
        if (subtitle) subtitle.textContent = "Web Developer";
    });
}

//  Toggle Style Button by using toggleBtn
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        console.log("Toggle button clicked");

        document.body.classList.toggle("highlight");
    });
}
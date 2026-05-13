function showDetails() {
    const details = document.getElementById("details");
    const resume = document.getElementById("resume");

    details.style.display = "block";
    resume.style.display = "none";
}

function showResume() {
    const details = document.getElementById("details");
    const resume = document.getElementById("resume");

    resume.style.display = "block";
    details.style.display = "none";
}
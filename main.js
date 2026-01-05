var typed = new Typed(".text", {
    strings: ["Student", "Writer", "Reader", "AI Enthusiast", "Web Developer","UI/UX Designer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});


const progressBars = document.querySelectorAll('.progress-line span');

function animateBars() {
    progressBars.forEach(bar => {
        const value = bar.getAttribute('data-progress');
        bar.style.width = value;
    });
}

// Detect when Skills section is in viewport
const skillsSection = document.getElementById('Skills');
window.addEventListener('scroll', () => {
    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;
    if(sectionPos < screenPos) {
        animateBars();
    }
});
// Redirect to Tally.so form when clicking Request Strategy Session
document.getElementById("requestSessionBtn").addEventListener("click", function(){
    // Replace the URL with your actual Tally.so form link
    window.open("https://tally.so/r/GxpLpQ", "_blank");
});
// Hero CTA button opens Tally.so form
document.getElementById("heroCTA").addEventListener("click", function() {
    // Replace with your actual Tally.so form URL
    window.open("https://tally.so/r/GxpLpQ", "_blank");
});

// Scroll Animation
const sections = document.querySelectorAll('.section');

function revealSections() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom){
      section.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections); // Reveal on load if in viewport
// Show / hide Back to Top button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if(window.scrollY > 300){
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

// Scroll to top on click
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// Highlight selected package when clicked
const packageButtons = document.querySelectorAll('.package-card .primary-btn');

packageButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove highlight from all cards
    document.querySelectorAll('.package-card').forEach(card => card.classList.remove('selected'));
    // Highlight the clicked card
    btn.closest('.package-card').classList.add('selected');
  });
});

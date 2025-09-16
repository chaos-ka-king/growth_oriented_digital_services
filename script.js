// Ensure fade-in animation applies when page loads
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '';
    section.style.transform = '';
    section.style.animation = '';
    // re-trigger the animation
    section.classList.remove('fade-in-up');
    void section.offsetWidth; // force reflow
    section.classList.add('fade-in-up');
  });
});
// Define the fade-in-up class to use with CSS keyframes (if needed)
const style = document.createElement('style');
style.innerHTML = `
.fade-in-up {
  animation: fadeInUp 1s forwards;
}
`;
document.head.appendChild(style);

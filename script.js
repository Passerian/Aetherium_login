document.addEventListener('DOMContentLoaded', function() {
    const glow = document.querySelector('.background-glow');

    document.addEventListener('mousemove', (e) => {
        // This makes the background glow follow the mouse
        glow.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    });
});
// Fade-in animation for sections
window.addEventListener('DOMContentLoaded', () => {
    const fadeEls = document.querySelectorAll('.fade-in');
    fadeEls.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 300 * i);
    });

    // Animate skill bars
    const skillBars = document.querySelectorAll('.skill-bar');
    skillBars.forEach(bar => {
        const skill = bar.getAttribute('data-skill');
        const level = bar.getAttribute('data-level');
        // Create skill name element
        const skillName = document.createElement('span');
        skillName.className = 'skill-bar-name';
        skillName.textContent = skill;
        bar.appendChild(skillName);
        // Create fill element
        const fill = document.createElement('div');
        fill.className = 'skill-bar-fill';
        fill.style.width = '0%';
        bar.appendChild(fill);
        // Create level label
        const label = document.createElement('span');
        label.className = 'skill-bar-level';
        label.textContent = level + '%';
        bar.appendChild(label);
        // Animate fill
        setTimeout(() => {
            fill.style.width = level + '%';
        }, 800);
    });
}); 
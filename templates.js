document.addEventListener('DOMContentLoaded', () => {
    const templateCards = document.querySelectorAll('.template-card');

    templateCards.forEach(card => {
        card.addEventListener('click', () => {
            const templateName = card.dataset.template;
            localStorage.setItem('selectedTemplate', templateName);
            window.location.href = 'resume-builder.html';
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    console.log('Resume "Insta Resume" UI is ready!');

    // --- Navigation ---
    const navigateTo = (page) => {
        window.location.href = page;
    };

    // --- Modal Functionality ---
    const openModal = (modalId) => {
        // In a real app, you'd have a modal element to show.
        // For this example, we'll just use an alert.
        alert(`Opening ${modalId} modal...`);
    };

    // --- Event Listeners for Buttons ---

    // Header Buttons
    const signInButton = document.querySelector('.btn-signin');
    if (signInButton) {
        signInButton.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('Sign In');
        });
    }

    // "Get Started" buttons
    const getStartedButtons = document.querySelectorAll('.get-started, .create-resume, .btn[href="resume-builder.html"]');
    getStartedButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo('resume-builder.html');
        });
    });
    
    // "Check ATS Score" button
    const checkScoreButton = document.querySelector('.check-score');
    if (checkScoreButton) {
        checkScoreButton.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo('ats-checker.html');
        });
    }

    // "View All Templates" button
    const viewTemplatesButton = document.querySelector('.btn-view-templates');
    if (viewTemplatesButton) {
        viewTemplatesButton.addEventListener('click', (e) => {
            e.preventDefault();
            // This could navigate to a dedicated templates page or scroll to a section
            alert('Navigating to view all templates...');
        });
    }

    // --- Dynamic functionality for other pages could be added below ---

    // Example for resume-builder.html
    if (window.location.pathname.includes('resume-builder.html')) {
        const saveButton = document.querySelector('.save-btn');
        if (saveButton) {
            saveButton.addEventListener('click', () => {
                alert('Saving your resume...');
                // Here you would add logic to collect form data and save it
            });
        }
    }

    // Example for ats-checker.html
    if (window.location.pathname.includes('ats-checker.html')) {
        const selectFileButton = document.querySelector('.select-file-btn');
        if (selectFileButton) {
            selectFileButton.addEventListener('click', () => {
                // This would trigger a file input
                alert('Opening file selector...');
            });
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const resumePreview = document.getElementById('resume-preview-content');

    // Personal Info
    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');
    const summaryInput = document.getElementById('summary');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const linkedinInput = document.getElementById('linkedin');

    // Education
    const schoolNameInput = document.getElementById('school-name');
    const degreeInput = document.getElementById('degree');
    const fieldInput = document.getElementById('field-of-study');
    const gradYearInput = document.getElementById('grad-year');
    const gpaInput = document.getElementById('gpa');
    const honorsInput = document.getElementById('honors-activities');

    // Containers for dynamic sections
    const techSkillsContainer = document.getElementById('tech-skills-container');
    const softSkillsContainer = document.getElementById('soft-skills-container');
    const languagesContainer = document.getElementById('languages-container');

    // --- State ---
    let zoomLevel = 1;

    // --- Update Preview Function ---
    const updatePreview = () => {
        // Gather Personal Info
        const firstName = firstNameInput.value || 'Alexander';
        const lastName = lastNameInput.value || 'Hamilton';
        const summary = summaryInput.value || 'Briefly describe your career goals and key achievements...';
        const email = emailInput.value || 'alex.h@lumina.com';
        const phone = phoneInput.value || '+1 (555) 000-0000';
        const linkedin = linkedinInput.value || 'linkedin.com/in/alexanderhamilton';

        const professionalTitle = "FULL STACK DEVELOPER";
        const location = "New York, NY";

        // Gather Education
        const school = schoolNameInput.value;
        const degree = degreeInput.value;
        const field = fieldInput.value;
        const gradYear = gradYearInput.value;
        const gpa = gpaInput.value;
        const honors = honorsInput ? honorsInput.value : '';

        // Gather Experience (Multiple Items)
        let experienceHTML = '';
        document.querySelectorAll('.experience-item').forEach(item => {
            const title = item.querySelector('.job-title').value;
            const company = item.querySelector('.company').value;
            const jobLocation = item.querySelector('.job-location').value;
            const start = item.querySelector('.job-start').value;
            const end = item.querySelector('.job-end').value || 'Present';
            const desc = item.querySelector('.job-description').value;

            if (title || company) {
                experienceHTML += `
                    <div class="project">
                        <p class="project-title">${title} | ${company} <span class="project-date">${start} - ${end}</span></p>
                        <p class="project-role">${jobLocation}</p>
                        <div class="job-description-text">${desc ? desc.replace(/\n/g, '<br>') : ''}</div>
                    </div>`;
            }
        });

        if (!experienceHTML) {
            experienceHTML = `<div class="project-placeholder"><p class="project-title">Your Experience...</p></div>`;
        }

        // Gather Projects (Multiple Items)
        let projectsHTML = '';
        document.querySelectorAll('.project-item').forEach(item => {
            const title = item.querySelector('.project-title').value;
            const role = item.querySelector('.project-role').value;
            const link = item.querySelector('.project-link').value;
            const desc = item.querySelector('.project-description').value;

             if (title) {
                projectsHTML += `
                    <div class="project">
                        <p class="project-title">${title} <span class="project-date"></span></p>
                        <p class="project-role">${role} | ${link}</p>
                        <div class="project-description-text">${desc ? desc.replace(/\n/g, '<br>') : ''}</div>
                    </div>`;
            }
        });
        
         if (!projectsHTML) {
            projectsHTML = `<div class="project-placeholder"><p class="project-title">Your Projects...</p></div>`;
        }

        // Gather Skills
        let skillsHTML = '<div class="flex flex-wrap gap-2">';
        // Tech
        if (techSkillsContainer) {
            // Check for span tags (skills) inside the container
            const skillSpans = techSkillsContainer.querySelectorAll('span');
            // If we have spans, use them, otherwise check if there are input values (from old implementation)
            if (skillSpans.length > 0) {
                 skillSpans.forEach(span => {
                     // Extract text, remove 'x' if present
                     let text = span.textContent.replace(/\s*x\s*$/, '');
                     skillsHTML += `<span class="px-2 py-0.5 bg-slate-100 text-slate-700 text-[9px] font-bold rounded">${text}</span>`;
                 });
            } else {
                // Fallback or handle direct text input if implemented that way
                // For now, let's assume the add button creates spans
            }
        }
        
        skillsHTML += '</div>';


        // Render HTML
        resumePreview.innerHTML = `
            <div class="w-full bg-white shadow-2xl rounded-sm aspect-[1/1.41] p-10 flex flex-col gap-6 transform origin-top transition-transform" style="transform: scale(${zoomLevel});">
                <header class="border-b-[3px] border-primary pb-4">
                    <h2 class="text-2xl font-bold text-slate-900 tracking-tight">${firstName.toUpperCase()} ${lastName.toUpperCase()}</h2>
                    <div class="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500 font-medium mt-2">
                        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">mail</span> ${email}</span>
                        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">phone</span> ${phone}</span>
                        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">location_on</span> ${location}</span>
                        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[12px]">link</span> ${linkedin}</span>
                    </div>
                </header>
                
                <section>
                    <h3 class="text-xs font-extrabold text-primary mb-2 uppercase tracking-widest">Professional Summary</h3>
                    <p class="text-[11px] text-slate-700 leading-relaxed">${summary.replace(/\n/g, '<br>')}</p>
                </section>
                
                <section>
                    <h3 class="text-xs font-extrabold text-primary mb-3 uppercase tracking-widest">Experience</h3>
                    <div class="space-y-4">
                        ${experienceHTML}
                    </div>
                </section>

                <section>
                    <h3 class="text-xs font-extrabold text-primary mb-3 uppercase tracking-widest">Education</h3>
                    <div class="flex justify-between items-start">
                        <div>
                            <h4 class="text-[11px] font-bold text-slate-900">${degree || 'Degree'} in ${field || 'Major'}</h4>
                            <p class="text-[10px] text-slate-600">${school || 'University Name'} | GPA: ${gpa || 'N/A'}</p>
                        </div>
                        <span class="text-[9px] text-slate-500 font-bold uppercase">${gradYear || ''}</span>
                    </div>
                </section>

                <section>
                    <h3 class="text-xs font-extrabold text-primary mb-2 uppercase tracking-widest">Skills</h3>
                    ${skillsHTML}
                </section>
                
                <section>
                     <h3 class="text-xs font-extrabold text-primary mb-3 uppercase tracking-widest">Projects</h3>
                     <div class="space-y-4">
                        ${projectsHTML}
                     </div>
                </section>
            </div>
        `;
    };

    // --- Event Listeners ---
    
    // Global Input Listener for auto-update
    document.addEventListener('input', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
            updatePreview();
        }
    });

    // Add Position Button
    const addPosBtn = document.getElementById('add-position-btn');
    if (addPosBtn) {
        addPosBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const form = document.getElementById('experience-form');
            const firstItem = form.querySelector('.experience-item');
            const newItem = firstItem.cloneNode(true);
            // Clear inputs
            newItem.querySelectorAll('input, textarea').forEach(input => input.value = '');
            form.appendChild(newItem);
            // Re-bind input listeners to new elements?
            // Since we use a global 'input' listener on document, it should work automatically for new elements.
        });
    }

    // Add Project Button
    const addProjBtn = document.getElementById('add-project-btn');
    if (addProjBtn) {
        addProjBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const form = document.getElementById('projects-form');
            const firstItem = form.querySelector('.project-item');
            const newItem = firstItem.cloneNode(true);
            newItem.querySelectorAll('input, textarea').forEach(input => input.value = '');
            form.appendChild(newItem);
        });
    }
    
    // Add Tech Skill
    const addTechBtn = document.getElementById('add-tech-skill');
    if (addTechBtn) {
        addTechBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const input = document.getElementById('skill-input');
            const val = input.value.trim();
            if(val && techSkillsContainer) {
                // Create skill tag UI
                const span = document.createElement('span');
                // Styling to match Tailwind look
                span.className = 'px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full flex items-center gap-2 cursor-pointer hover:bg-primary/20 transition-colors';
                span.innerHTML = `${val} <span class="material-symbols-outlined text-[16px]">close</span>`;
                
                // Add click to remove
                span.onclick = function() { 
                    this.remove(); 
                    updatePreview(); 
                };
                
                techSkillsContainer.appendChild(span);
                input.value = '';
                updatePreview();
            }
        });
    }


    // Add Language
    const addLangBtn = document.getElementById('add-language-btn');
    if (addLangBtn) {
        addLangBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const firstItem = languagesContainer.querySelector('.language-item');
            const newItem = firstItem.cloneNode(true);
            newItem.querySelector('input').value = '';
            languagesContainer.appendChild(newItem);
            updatePreview();
        });
    }

    // Add Suggested Skills
    const addSuggestedBtn = document.getElementById('add-suggested-skills');
    if(addSuggestedBtn) {
         addSuggestedBtn.addEventListener('click', (e) => {
            e.preventDefault();
            ['GraphQL', 'Agile Methodology'].forEach(skill => {
                 const span = document.createElement('span');
                span.className = 'skill-tag';
                span.innerHTML = `${skill} x`;
                span.onclick = function() { this.remove(); updatePreview(); };
                techSkillsContainer.appendChild(span);
            });
            updatePreview();
        });
    }

    // Export PDF
    const exportPdfBtn = document.querySelector('aside .px-4 button'); // Select the export button in sidebar
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', () => {
             window.print();
        });
    }

    // Zoom Buttons
    const zoomInBtns = document.querySelectorAll('.material-symbols-outlined');
    // We need to target the specific zoom buttons more accurately since class selection is generic.
    // In HTML: <button class="p-2 ..."><span class="material-symbols-outlined">zoom_in</span></button>
    // Let's add IDs to HTML for easier selection or select by icon text content.

    const zoomInBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText.includes('zoom_in'));
    const zoomOutBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText.includes('zoom_out'));

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            zoomLevel += 0.1;
            updatePreview();
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            zoomLevel = Math.max(0.5, zoomLevel - 0.1);
            updatePreview();
        });
    }

    // Discard Draft
    const discardBtn = document.querySelector('.discard-btn');
    if(discardBtn) {
        discardBtn.addEventListener('click', () => {
            if(confirm('Are you sure you want to discard your changes?')) {
                location.reload();
            }
        });
    }

    // Sign In / Get Started / Change Template (Placeholders)
    const alertFeature = (name) => {
        alert(`${name} feature is coming soon!`);
    };

    const signInBtn = document.querySelector('nav button:first-of-type');
    const getStartedBtn = document.querySelector('nav button:last-of-type');
    const changeTemplateBtn = document.querySelector('.mt-8 button');

    if(signInBtn && signInBtn.innerText.includes('Sign In')) {
        signInBtn.addEventListener('click', () => alertFeature('Sign In'));
    }
    if(getStartedBtn && getStartedBtn.innerText.includes('Get Started')) {
        getStartedBtn.addEventListener('click', () => alertFeature('Get Started'));
    }
    if(changeTemplateBtn && changeTemplateBtn.innerText.includes('Change Template')) {
        changeTemplateBtn.addEventListener('click', () => alertFeature('Change Template'));
    }

    // Initial preview update
    updatePreview();

    // Navigation Logic
    const sections = {
        'Personal Info': document.getElementById('personal-info-section'),
        'Education': document.getElementById('education-section'),
        'Experience': document.getElementById('experience-section'),
        'Skills': document.getElementById('skills-section'),
        'Projects': document.getElementById('projects-section')
    };

    // Helper to hide all sections
    const hideAllSections = () => {
         // Since sections might be missing in DOM initially or if not fully implemented in HTML yet, we check.
         // In a full implementation, all section DIVs should exist in the HTML.
         // Currently, the HTML only shows Personal Info structure explicitly.
         // We should probably ensure the HTML has these containers.
         // But assuming we want to switch visibility:
         Object.values(sections).forEach(section => {
             if(section) section.style.display = 'none';
         });
    };

    const navItems = document.querySelectorAll('aside nav div'); 
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
             // Extract text content excluding the icon
             let text = '';
             item.childNodes.forEach(node => {
                 if (node.nodeType === 3 && node.textContent.trim()) {
                     text = node.textContent.trim();
                 }
             });
             
             // Visual active state for sidebar
             navItems.forEach(nav => {
                 nav.classList.remove('bg-white', 'dark:bg-slate-800', 'text-[#0050d4]', 'dark:text-blue-300', 'shadow-sm', 'font-semibold');
                 nav.classList.add('text-[#555881]', 'dark:text-slate-500', 'hover:bg-[#e7e6ff]', 'dark:hover:bg-slate-800');
             });
             item.classList.remove('text-[#555881]', 'dark:text-slate-500', 'hover:bg-[#e7e6ff]', 'dark:hover:bg-slate-800');
             item.classList.add('bg-white', 'dark:bg-slate-800', 'text-[#0050d4]', 'dark:text-blue-300', 'shadow-sm', 'font-semibold');

             // Logic to show/hide sections
             // Note: In the current HTML, only 'personal-info-section' (implicitly the main content) seems fully fleshed out.
             // You would need to add <div id="education-section">...</div> etc. to the HTML to make this fully work.
             // For now, let's just log.
             console.log('Switched to:', text);
             
             if (sections[text]) {
                 hideAllSections();
                 sections[text].style.display = 'block';
             }
        });
    });

});

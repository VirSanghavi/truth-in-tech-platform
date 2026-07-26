document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar and Section Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    const prevBtn = document.getElementById('prev-section-btn');
    const nextBtn = document.getElementById('next-section-btn');
    const currentSectionTitle = document.getElementById('current-section-title');

    let activeSectionIndex = 0;

    // Map section IDs to index for easy lookup
    const sectionList = Array.from(sections);

    function showSection(index) {
        if (index < 0 || index >= sectionList.length) return;

        // Hide all sections, remove active class from all links
        sections.forEach(sec => sec.classList.remove('active'));
        navLinks.forEach(link => link.classList.remove('active'));

        // Show selected section and activate corresponding sidebar link
        const targetSection = sectionList[index];
        targetSection.classList.add('active');
        
        const targetLink = document.querySelector(`.nav-link[data-target="${targetSection.id}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
            // Scroll sidebar active link into view smoothly if needed
            targetLink.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }

        activeSectionIndex = index;
        
        // Update section title in mobile view
        if (currentSectionTitle) {
            currentSectionTitle.textContent = targetLink ? targetLink.querySelector('span').textContent : 'Proposal';
        }

        // Update navigation buttons
        if (index === 0) {
            prevBtn.style.visibility = 'hidden';
        } else {
            prevBtn.style.visibility = 'visible';
            prevBtn.querySelector('.btn-text').textContent = sectionList[index - 1].dataset.title;
        }

        if (index === sectionList.length - 1) {
            nextBtn.style.visibility = 'hidden';
        } else {
            nextBtn.style.visibility = 'visible';
            nextBtn.querySelector('.btn-text').textContent = sectionList[index + 1].dataset.title;
        }

        // Scroll main content window to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const mainContent = document.querySelector('.main-content');
        if (mainContent) mainContent.scrollTop = 0;
    }

    // Sidebar link click events
    navLinks.forEach((link, idx) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            const targetIndex = sectionList.findIndex(sec => sec.id === targetId);
            showSection(targetIndex);
            
            // Close mobile menu if open
            const sidebar = document.querySelector('.sidebar');
            if (sidebar && sidebar.classList.contains('mobile-open')) {
                sidebar.classList.remove('mobile-open');
            }
        });
    });

    // Previous / Next button click events
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSection(activeSectionIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSection(activeSectionIndex + 1);
        });
    }

    // Initialize first section
    showSection(0);

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });
    }

    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 2. TRANSPARENT Standard Risk Calculator
    const calcForm = document.getElementById('calculator-form');
    const calcResultCard = document.getElementById('calc-result-card');
    const calcScoreValue = document.getElementById('calc-score-value');
    const calcResultStatus = document.getElementById('calc-result-status');
    const calcResultDesc = document.getElementById('calc-result-desc');
    const calcMitigationTips = document.getElementById('calc-mitigation-tips');

    const dimensions = ['truth', 'rep', 'access', 'safe', 'acc', 'eq', 'trust'];

    if (calcForm) {
        calcForm.addEventListener('input', () => {
            let totalScore = 0;
            let answeredCount = 0;

            dimensions.forEach(dim => {
                const checkedRadio = document.querySelector(`input[name="${dim}"]:checked`);
                if (checkedRadio) {
                    totalScore += parseInt(checkedRadio.value, 10);
                    answeredCount++;
                }
            });

            // Display live score preview
            if (answeredCount > 0) {
                calcResultCard.style.display = 'block';
                calcScoreValue.textContent = `${totalScore} / 35`;

                let status = '';
                let statusClass = '';
                let desc = '';
                let tips = [];

                if (totalScore >= 30) {
                    status = 'GREEN (Approved for Deployment)';
                    statusClass = 'status-green';
                    desc = 'The automated system meets the highest ethical, legal, and transparency benchmarks under the TRANSPARENT standard. Deployment is approved with standard logging and annual audits.';
                    tips = [
                        'Proceed with deployment under standard logging policies.',
                        'Schedule the first annual algorithmic audit for 12 months post-deployment.',
                        'Publish the Model Card and completed AIA directly to the Houston Algorithmic Registry.'
                    ];
                } else if (totalScore >= 20) {
                    status = 'YELLOW (Conditional / Active Mitigation Required)';
                    statusClass = 'status-yellow';
                    desc = 'The system exhibits moderate risks or compliance gaps under the standard. Deployment is restricted and requires manual override safeguards, active monitoring, and a 6-month review cycle.';
                    tips = [
                        'Configure mandatory human-in-the-loop validation for all outputs.',
                        'Draft a targeted algorithmic mitigation plan addressing lower-scoring dimensions.',
                        'Re-evaluate bias metrics (disparate impact ratio) using localized sandboxed datasets before final release.',
                        'Schedule a follow-up review with the Chief AI Officer in 6 months.'
                    ];
                } else {
                    status = 'RED (High Risk - Deployment Prohibited)';
                    statusClass = 'status-red';
                    desc = 'The system presents significant ethical, legal, or fairness issues, violating core standards of civil liberties, public trust, or algorithmic accountability. Procurement and deployment are blocked.';
                    tips = [
                        'Halt procurement immediately.',
                        'Do not deploy or integrate this system into any city departments.',
                        'Consult with the vendor to determine if the model can be completely retrained with diverse, verified datasets.',
                        'Evaluate alternative vendors or develop a low-risk manual process to replace the automated utility.'
                    ];
                }

                calcResultStatus.textContent = status;
                // Add custom classes or color highlights directly to styles
                calcResultStatus.style.background = totalScore >= 30 ? 'rgba(16,185,129,0.1)' : (totalScore >= 20 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)');
                calcResultStatus.style.borderColor = totalScore >= 30 ? 'var(--primary-glow)' : (totalScore >= 20 ? 'var(--warning)' : '#ef4444');
                calcResultStatus.style.color = totalScore >= 30 ? '#10b981' : (totalScore >= 20 ? '#f59e0b' : '#ef4444');
                calcResultDesc.textContent = desc;

                // Render mitigation lists
                calcMitigationTips.innerHTML = '';
                tips.forEach(tip => {
                    const li = document.createElement('li');
                    li.textContent = tip;
                    calcMitigationTips.appendChild(li);
                });
            } else {
                calcResultCard.style.display = 'none';
            }
        });
    }

    // 3. Print current view
    const printBtn = document.getElementById('print-proposal-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
});

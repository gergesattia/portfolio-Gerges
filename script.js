document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Logic ---
    const header = document.querySelector('header');
    const navLinksOriginal = document.querySelector('.nav-links');
    
    // Create mobile menu button if it doesn't exist
    let mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (!mobileMenuBtn) {
        mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.setAttribute('aria-label', 'Toggle navigation');
        header.appendChild(mobileMenuBtn);
    }
    
    // Create mobile menu container if it doesn't exist
    let mobileMenu = document.querySelector('.mobile-menu');
    if (!mobileMenu) {
        mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        document.body.appendChild(mobileMenu);
        
        // Clone navigation links for consistency
        // We create a new UL for the mobile menu
        const mobileNavUl = document.createElement('ul');
        mobileNavUl.className = 'nav-links';
        
        // Copy list items from original nav
        if (navLinksOriginal) {
            Array.from(navLinksOriginal.children).forEach(li => {
                const clonedLi = li.cloneNode(true);
                mobileNavUl.appendChild(clonedLi);
            });
        }
        
        mobileMenu.appendChild(mobileNavUl);
    }

    // Toggle Mobile Menu
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
            document.body.style.overflow = '';
        }
    }

    // Close function
    function closeMobileMenu() {
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
            document.body.style.overflow = '';
        }
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });
    }

    // Close when clicking links in mobile menu
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Handle Resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });


    // --- Scroll & Header Effects ---
    const scrollTopBtn = document.querySelector('.scroll-top-btn');

    window.addEventListener('scroll', () => {
        // Header shadow
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Show/Hide Scroll to top button
        if (window.scrollY > 500) {
            if (scrollTopBtn) scrollTopBtn.classList.add('show');
        } else {
            if (scrollTopBtn) scrollTopBtn.classList.remove('show');
        }

        updateActiveNav();
    });

    // Scroll to Top Action
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // --- Intersection Observer for Fade-in ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));


    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Active Link Highlight Logic ---
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const headerHeight = header.offsetHeight;
            
            if (scrollY >= (sectionTop - headerHeight - 50)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    // --- Dynamic Year ---
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Certificate Data (Embedded) ---
    const certificateData = {
        "owner": {
            "name": "Gerges Attia Wakem",
            "age": 20,
            "email": "gergesattiawakem@gmail.com",
            "phone": "01204329720",
            "address": "Egypt, Cairo",
            "linkedin": "www.linkedin.com/in/gerges-attia-",
            "github": "https://github.com/gergesattia"
        },
        "files": [
            {
                "file_name": "___.pdf",
                "title": "Practical Machine Learning for Data Scientists",
                "description": "Completion certificate for Practical Machine Learning for Data Scientists course from Mahara-Tech platform under the Egyptian Information Technology Institute (ITI). Course duration: 13 hours and 40 minutes. Completion date: December 23, 2025."
            },
            {
                "file_name": "CS50x.pdf",
                "title": "CS50x Certificate - Harvard University",
                "description": "CS50x certificate from Harvard University under Professor David J. Malan. Demonstrates successful completion of the entire CS50x course including ten problem sets and a final project. Issued in 2025."
            },
            {
                "file_name": "cv.pdf",
                "title": "Curriculum Vitae",
                "description": "Curriculum Vitae of Gerges Attia Wakem - Junior Data Engineer. Computer Science major (2024-2028) with cumulative GPA of 3.9/4.0, ranked 2nd in the graduating class. Proficiency in Python, SQL, ETL, Machine Learning, and Deep Learning."
            },
            {
                "file_name": "Huawei-NTI-Certification.pdf",
                "title": "Huawei - NTI AI Certification",
                "description": "Certification from the National Telecommunications Institute (NTI) in collaboration with Huawei - Egyptian Talent Academy Track in Artificial Intelligence (AI). Course period: September 4-18, 2025. Total hours: 80 hours. Grade: 88%."
            },
            {
                "file_name": "python.pdf",
                "title": "Introduction to Python - DataCamp",
                "description": "DataCamp - Statement of Accomplishment #43,447,618 for Introduction to Python course. Course duration: 4 hours. Completion date: October 22, 2025."
            },
            {
                "file_name": "photo.png",
                "title": "Presentation Photo",
                "description": "Photo of Gerges Attia Wakem presenting in a classroom setting, wearing a gray t-shirt, in front of a blue presentation screen.",
                "type": "image"
            },
            {
                "file_name": "promit.pdf",
                "title": "Understanding Prompt Engineering - DataCamp",
                "description": "DataCamp - Statement of Accomplishment #45,258,062 for Understanding Prompt Engineering course. Course duration: 1 hour. Completion date: December 26, 2025."
            },
            {
                "file_name": "sql.pdf",
                "title": "Introduction to SQL - DataCamp",
                "description": "DataCamp - Statement of Accomplishment #43,456,387 for Introduction to SQL course. Course duration: 2 hours. Completion date: November 11, 2025."
            },
            {
                "file_name": "SQL_level2.pdf",
                "title": "Intermediate SQL - DataCamp",
                "description": "DataCamp - Statement of Accomplishment #44,463,066 for Intermediate SQL course. Course duration: 4 hours. Completion date: December 26, 2025."
            },
            {
                "file_name": "WhatsApp.jpeg",
                "title": "AAST Honor Recognition for Academic Excellence",
                "description": "Honor recognition from AAST for achieving outstanding academic performance with a cumulative GPA of 3.83. This certificate acknowledges exceptional academic achievement and dedication to excellence throughout the academic program.",
                "type": "certificate_image"
            }
        ]
    };

    // --- Load Certificates from Embedded Data ---
    function loadCertificates() {
        try {
            const data = certificateData;
            const certGrid = document.getElementById('cert-grid');
            
            if (!certGrid) {
                console.error('Certificate grid element not found');
                return;
            }
            
            if (!data.files || data.files.length === 0) {
                console.warn('No certificates found in data');
                certGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1; text-align: center;">No certificates found.</p>';
                return;
            }

            certGrid.innerHTML = ''; // Clear existing content

            const certificates = data.files.filter(file => file.file_name);

            if (certificates.length === 0) {
                certGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1; text-align: center;">No certificates found.</p>';
                return;
            }

            certificates.forEach((cert, index) => {
                const fileName = cert.file_name;
                const fileExt = fileName.split('.').pop().toLowerCase();
                const isImage = ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileExt);
                const isPdf = fileExt === 'pdf';

                const certCard = document.createElement('div');
                certCard.className = 'cert-card';
                certCard.setAttribute('data-cert-index', index);

                // Create header/image section
                const headerSection = document.createElement('div');
                
                if (isImage) {
                    // Display actual image
                    headerSection.className = 'cert-image-wrapper';
                    const img = document.createElement('img');
                    img.src = fileName;
                    img.alt = cert.title || fileName;
                    img.className = 'cert-image';
                    img.loading = 'lazy';
                    
                    // Add error handling for images
                    img.onerror = function() {
                        this.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'cert-header';
                        fallback.innerHTML = '<i class="fas fa-image cert-icon"></i>';
                        this.parentElement.appendChild(fallback);
                    };
                    
                    headerSection.appendChild(img);
                } else if (isPdf) {
                    // Show PDF icon
                    headerSection.className = 'cert-header pdf-header';
                    headerSection.innerHTML = '<i class="fas fa-file-pdf cert-icon pdf-icon"></i>';
                } else {
                    // Default icon
                    headerSection.className = 'cert-header';
                    headerSection.innerHTML = '<i class="fas fa-certificate cert-icon"></i>';
                }

                certCard.appendChild(headerSection);

                // Title
                const titleEl = document.createElement('h3');
                titleEl.className = 'cert-title';
                titleEl.textContent = cert.title || fileName;
                certCard.appendChild(titleEl);

                // Description
                const descEl = document.createElement('p');
                descEl.className = 'cert-desc';
                descEl.textContent = cert.description || '';
                certCard.appendChild(descEl);

                // Download button for all certificates
                if (isPdf) {
                    const downloadBtn = document.createElement('div');
                    downloadBtn.className = 'cert-download';
                    downloadBtn.innerHTML = '<i class="fas fa-download"></i> View Document';
                    certCard.appendChild(downloadBtn);
                } else {
                    // Add view button for images
                    const viewBtn = document.createElement('div');
                    viewBtn.className = 'cert-download';
                    viewBtn.innerHTML = '<i class="fas fa-external-link-alt"></i> View Image';
                    certCard.appendChild(viewBtn);
                }

                // Wrap in link for all files (images and PDFs)
                const certCardLink = document.createElement('a');
                certCardLink.href = fileName;
                certCardLink.target = '_blank';
                certCardLink.rel = 'noopener noreferrer';
                certCardLink.style.textDecoration = 'none';
                certCardLink.style.color = 'inherit';
                certCardLink.className = 'cert-card-link';
                certCardLink.appendChild(certCard);
                certGrid.appendChild(certCardLink);
            });

            console.log(`Successfully loaded ${certificates.length} certificates`);
        } catch (error) {
            console.error('Error loading certificates:', error);
            const certGrid = document.getElementById('cert-grid');
            if (certGrid) {
                certGrid.innerHTML = '<p style="color: #e74c3c; grid-column: 1/-1; text-align: center;">⚠️ Error loading certificates: ' + error.message + '</p>';
            }
        }
    }

    // Load certificates when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadCertificates);
    } else {
        loadCertificates();
    }
});

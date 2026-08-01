/* ==========================================================================
   MILLIONSWORTH JAVASCRIPT ARCHITECTURE
   ========================================================================== */

const MillionsworthApp = {
    
    /* ==========================================
       1. INITIALIZATION
       ========================================== */
    init() {
        this.initHeaderAndScroll();
        this.initMobileMenu();
        this.initHeroCarousel();
        this.initScrollspy();
        this.initTestimonials();
        this.initRevealAnimations();
        this.initAccordion();
        this.initCounters();
        this.initBookingForm();
    },

    /* ==========================================
       2. HEADER & SCROLL PROGRESS
       ========================================== */
    initHeaderAndScroll() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress-bar';
        document.body.prepend(progressBar);

        const navbar = document.querySelector('.navbar');
        const docEl = document.documentElement;
        const body = document.body;

        window.addEventListener('scroll', () => {
            if (navbar) {
                if (window.scrollY > 50) {
                    navbar.classList.add('is-scrolled');
                } else {
                    navbar.classList.remove('is-scrolled');
                }
            }

            const winScroll = body.scrollTop || docEl.scrollTop;
            const height = docEl.scrollHeight - docEl.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = `${scrolled}%`;
        }, { passive: true });
    },

    /* ==========================================
       3. MOBILE MENU
       ========================================== */
    initMobileMenu() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (menuToggle && navLinks) {
            if (!navLinks.id) navLinks.id = 'primary-navigation';
            menuToggle.setAttribute('aria-controls', navLinks.id);
            menuToggle.setAttribute('aria-expanded', 'false');

            menuToggle.addEventListener('click', () => {
                const isOpen = menuToggle.classList.toggle('active');
                navLinks.classList.toggle('active', isOpen);
                document.body.classList.toggle('no-scroll');
                menuToggle.setAttribute('aria-expanded', String(isOpen));
            });

            const links = navLinks.querySelectorAll('a');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                    menuToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }
    },

    /* ==========================================
       4. HERO CAROUSEL
       ========================================== */
    initHeroCarousel() {
        const slides = document.querySelectorAll(".hero-carousel-img");
        if (slides.length > 0) {
            let currentSlide = 0;
            setInterval(() => {
                slides[currentSlide].style.opacity = "0";
                slides[currentSlide].style.zIndex = "1";

                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].style.opacity = "1";
                slides[currentSlide].style.zIndex = "2";
            }, 4000); 
        }
    },

    /* ==========================================
       5. SCROLLSPY (NAVIGATION HIGHLIGHTING)
       ========================================== */
    initScrollspy() {
        const navLinkItems = document.querySelectorAll(".nav-links a");
        const sections = document.querySelectorAll("section[id]");
        
        if (sections.length > 0 && navLinkItems.length > 0) {
            const observerOptions = {
                root: null,
                rootMargin: "-35% 0px -45% 0px",
                threshold: 0
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const currentId = entry.target.getAttribute("id");
                        
                        navLinkItems.forEach((link) => {
                            const href = link.getAttribute("href");
                            if (href && (href === `#${currentId}` || href.endsWith(`#${currentId}`))) {
                                link.classList.add("active");
                            } else {
                                link.classList.remove("active");
                            }
                        });
                    }
                });
            }, observerOptions);

            sections.forEach((section) => {
                const id = section.getAttribute("id");
                if (id && document.querySelector(`.nav-links a[href*="#${id}"]`)) {
                    observer.observe(section);
                }
            });
        }
    },

    /* ==========================================
       6. TESTIMONIALS CAROUSEL
       ========================================== */
    initTestimonials() {
        const trackHome = document.getElementById('reviewTrackHome');
        const containerWrapper = document.getElementById('reviewCarouselWrapper');
        const btnPrev = document.getElementById('btn-review-prev');
        const btnNext = document.getElementById('btn-review-next');
        
        if (!trackHome || !containerWrapper) return;

        const gLink = "https://www.google.com/maps/place/Millionsworth+Financial+Services/@19.1468404,73.071481,17z/data=!4m8!3m7!1s0x3be7bfa67020a59f:0x7179da5cf8b879e!8m2!3d19.1468405!4d73.0763519!9m1!1b1!16s%2Fg%2F11y2gzgfqv?entry=ttu&g_ep=EgoyMDI2MDcwNi4wIKXMDSoASAFQAw%3D%3D";
        const readMoreHTML = `... <a href="${gLink}" target="_blank" rel="noopener noreferrer" class="review-read-more">Read More</a>`;

        const homeReviewData = [
            { name: "Anil Kumar Shrivastava", text: `I am consulting Mr. Vinod right since the start of my investment journey in 2018. In last 5-6 years our relationship has grown multifold and its much more than only “Investment Advisory Role”${readMoreHTML}` },
            { name: "Nikita Saini", text: `I highly recommend Millionsworth. I am hugely satisfied with the services offered by Vinod. His advices have been very helpful. The best part is he takes complete care without us having to track portfolio.` },
            { name: "Sameer Malgundkar", text: `I have known Vinod for over 12 years now and since we met he has been very helpful, committed and honest in his approach. Vinod has helped me in Financial Planning and continuously advising on my portfolio.` },
            { name: "Ajit Gupta", text: `In brief, I am pleased to say that my experience with M/s Millionsworth Financial Services n particular with Mr Vinod, is very satisfactory n pleasant. Best wishes.` },
            { name: "KY Philip", text: `My experience with Millionsworth Financial Services was quite positive. Thanks to the knowledge and expertise of their financial consultant, Mr. Vinod Prajapathi, my investments${readMoreHTML}` },
            { name: "Milton Martis", text: `I’ve been using the services of Millionsworth for a few months now. Vinod is knowledgeable and provides a holistic approach to investments. Looking forward to a rewarding experience.` },
            { name: "Shibani Nair", text: `Mr. Vinod Prajapati has been my Financial Advisor For the Past 7 Years. He has in-depth knowledge about Investments, is extremely professional & a very humble person to deal with.` },
            { name: "Shubham", text: `I can't thank Vinod Prajapati enough for his outstanding financial services at Millionsworth Financial Services. Vinod is not just a financial advisor; he's a dear friend who genuinely cares${readMoreHTML}` },
            { name: "Jude Zaccheus", text: `Vinod Prajapati of Millionsworth Financial Services is a very intelligent, savvy and professional financial advisor with extremely good knowledge and judgment of the financial markets.` },
            { name: "Jayshree Shah", text: `My all Mutual fund investment/ redemption for 3 members of family is managed by Mr. Vinod Prajapati. He takes effort to understand client’s profile, investment appetite etc${readMoreHTML}` }
        ];

        // Generate DOM Elements
        homeReviewData.forEach((r) => {
            const div = document.createElement('div');
            div.className = 'review-card-home';
            div.innerHTML = `
                <div class="review-card-stars">⭐⭐⭐⭐⭐</div>
                <p class="review-card-text">"${r.text}"</p>
                <div class="review-card-author-info">
                    <h4 class="review-card-name">${r.name}</h4>
                    <span class="review-card-verified">Verified Google Review</span>
                </div>
            `;
            trackHome.appendChild(div);
        });

        let indexHome = 0;
        let autoPlayHome;

        function getMaxIndex() {
            if (window.innerWidth <= 768) return homeReviewData.length - 1; 
            if (window.innerWidth <= 992) return homeReviewData.length - 2; 
            return homeReviewData.length - 3; 
        }

        function updateCarousel() {
            const maxIndex = getMaxIndex();
            if (indexHome > maxIndex) indexHome = 0;
            if (indexHome < 0) indexHome = maxIndex;

            const cardWidth = trackHome.children[0].offsetWidth;
            const shiftAmount = (cardWidth + 30) * indexHome; 
            trackHome.style.transform = `translateX(-${shiftAmount}px)`;
        }

        function moveManual(direction) {
            indexHome += direction;
            const maxIndex = getMaxIndex();
            if (indexHome > maxIndex) indexHome = 0;
            if (indexHome < 0) indexHome = maxIndex;
            updateCarousel();
            
            clearInterval(autoPlayHome);
            autoPlayHome = setInterval(() => moveManual(1), 5000);
        }

        // Secure Event Listeners (No inline onclick)
        if (btnPrev) btnPrev.addEventListener('click', () => moveManual(-1));
        if (btnNext) btnNext.addEventListener('click', () => moveManual(1));

        setTimeout(updateCarousel, 100);
        autoPlayHome = setInterval(() => moveManual(1), 5000); 
        
        window.addEventListener('resize', updateCarousel);
        containerWrapper.addEventListener('mouseenter', () => clearInterval(autoPlayHome));
        containerWrapper.addEventListener('mouseleave', () => {
            clearInterval(autoPlayHome);
            autoPlayHome = setInterval(() => moveManual(1), 5000);
        });
    },

    /* ==========================================
       7. REVEAL ANIMATIONS (Shared inner-pages)
       ========================================== */
    initRevealAnimations() {
        const animateElements = document.querySelectorAll('.animate-up, .animate-slide-right, .animate-slide-left, .animate-fade-in, .animate-check');
        
        if (animateElements.length > 0) {
            const cinematicObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target); 
                    }
                });
            }, { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

            animateElements.forEach(el => cinematicObserver.observe(el));
        }
    },

    /* ==========================================
       8. FAQ ACCORDION (Shared inner-pages)
       ========================================== */
    initAccordion() {
        const accordionHeaders = document.querySelectorAll('.accordion-header');
        if (accordionHeaders.length > 0) {
            accordionHeaders.forEach((header, index) => {
                const item = header.parentElement;
                const body = item.querySelector('.accordion-body, .accordion-content');
                const bodyId = body?.id || `accordion-panel-${index + 1}`;

                if (body) {
                    body.id = bodyId;
                    header.setAttribute('aria-controls', bodyId);
                }
                header.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');

                header.addEventListener('click', () => {
                    const item = header.parentElement;
                    const body = item.querySelector('.accordion-body, .accordion-content');
                    
                    document.querySelectorAll('.accordion-item').forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                            const otherHeader = otherItem.querySelector('.accordion-header');
                            const otherBody = otherItem.querySelector('.accordion-body, .accordion-content');
                            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
                            if (otherBody) otherBody.style.maxHeight = null;
                        }
                    });

                    if (item.classList.contains('active')) {
                        item.classList.remove('active');
                        header.setAttribute('aria-expanded', 'false');
                        if (body) body.style.maxHeight = null;
                    } else {
                        item.classList.add('active');
                        header.setAttribute('aria-expanded', 'true');
                        if (body) body.style.maxHeight = `${body.scrollHeight}px`;
                    }
                });
            });
        }
    },

    /* ==========================================
       9. COUNTERS (Shared inner-pages)
       ========================================== */
    initCounters() {
        const counters = document.querySelectorAll('.counter-value');
        if (counters.length > 0) {
            const statsObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const target = parseFloat(counter.getAttribute('data-target'));
                        const isFloat = target % 1 !== 0; 
                        const duration = 2000; 
                        const start = performance.now();

                        function updateCounter(currentTime) {
                            const elapsed = currentTime - start;
                            const progress = Math.min(elapsed / duration, 1);
                            
                            const easeProgress = progress * (2 - progress);
                            const current = easeProgress * target;
                            
                            if (isFloat) {
                                counter.innerText = current.toFixed(1);
                            } else {
                                counter.innerText = Math.floor(current);
                            }

                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.innerText = target; 
                            }
                        }
                        
                        requestAnimationFrame(updateCounter);
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.3 }); 

            counters.forEach(counter => {
                statsObserver.observe(counter);
            });
        }
    },

    /* ==========================================
       10. AJAX BOOKING FORM (WEB3FORMS)
       ========================================== */
    initBookingForm() {
        const form = document.getElementById('appointment-form');
        const submitBtn = document.getElementById('submit-btn');
        const statusDiv = document.getElementById('form-status');
        const successState = document.getElementById('success-state');
        const dateInput = document.getElementById('date');

        // Prevent selecting past dates based on user's local time
        if (dateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
        }

        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Prepare button for submission state
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Submitting...';
            submitBtn.disabled = true;
            statusDiv.style.display = 'none';

            // Convert FormData to JSON (Web3Forms Recommended API Method)
            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                const jsonResponse = await response.json();
                if (response.status === 200) {
                    // Hide form, show success state & clear inputs
                    form.style.display = 'none';
                    successState.style.display = 'block';
                    form.reset();
                } else {
                    // Show API error message
                    statusDiv.style.display = 'block';
                    statusDiv.style.color = '#d9534f'; 
                    statusDiv.innerText = jsonResponse.message || 'Something went wrong. Please try again.';
                }
            })
            .catch(error => {
                // Show Network error message
                statusDiv.style.display = 'block';
                statusDiv.style.color = '#d9534f';
                statusDiv.innerText = 'Network error. Please check your connection and try again.';
            })
            .finally(() => {
                // Restore button state
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    }
};

/* ==========================================================================
   APP LAUNCHER (Single Entry Point)
   ========================================================================== */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => MillionsworthApp.init());
} else {
    MillionsworthApp.init();
}

/**
 * app.js
 * Interactivity and Dynamics for Pratiksha Shekhawat Portfolio
 * Features: Eased custom cursor, Section router, Modal case study engine, Custom video controls, Form dynamics.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Custom Cursor with Elastic Lag Physics
       ========================================================================== */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorCircle = document.getElementById('cursor-circle');
    
    let mouseX = 0;
    let mouseY = 0;
    let circleX = 0;
    let circleY = 0;
    const easeFactor = 0.15; // Speed factor for the lag effect (0.15 = smooth lag)
    
    // Track mouse movement
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant position for the center dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Physics loop to animate the outer cursor ring with ease-out lag
    function animateCursor() {
        // Linear interpolation formula: current = current + (target - current) * ease
        circleX += (mouseX - circleX) * easeFactor;
        circleY += (mouseY - circleY) * easeFactor;
        
        cursorCircle.style.left = `${circleX}px`;
        cursorCircle.style.top = `${circleY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Add hover behaviors to interactive elements
    const interactiveElements = 'a, button, .project-card, input, select, textarea, .overlay-close-btn, .progress-bar-container, .play-ring-button';
    
    function updateCursorHoverListeners() {
        const hoverables = document.querySelectorAll(interactiveElements);
        hoverables.forEach(el => {
            // Remove first to prevent double listeners if called multiple times
            el.removeEventListener('mouseenter', addHoverClass);
            el.removeEventListener('mouseleave', removeHoverClass);
            
            el.addEventListener('mouseenter', addHoverClass);
            el.addEventListener('mouseleave', removeHoverClass);
        });
    }
    
    function addHoverClass() {
        document.body.classList.add('cursor-hovering');
    }
    
    function removeHoverClass() {
        document.body.classList.remove('cursor-hovering');
    }
    
    // Click scaling animation
    window.addEventListener('mousedown', () => {
        document.body.classList.add('cursor-clicking');
    });
    
    window.addEventListener('mouseup', () => {
        document.body.classList.remove('cursor-clicking');
    });
    
    // Initialize listeners
    updateCursorHoverListeners();

    /* ==========================================================================
       2. Simple Hash Router & Nav Bar Activation
       ========================================================================== */
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    
    // Open/Close Mobile Nav
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });
    
    // Function to navigate between sections
    function navigateToSection(targetId) {
        // Default to home if target is empty or invalid
        const validId = ['home', 'works', 'about', 'contact'].includes(targetId) ? targetId : 'home';
        
        // Deactivate all sections and nav links
        sections.forEach(sec => {
            sec.classList.remove('active');
            sec.style.display = 'none';
        });
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Activate target section
        const activeSection = document.getElementById(validId);
        if (activeSection) {
            activeSection.style.display = 'flex';
            // Trigger browser reflow to enable CSS transition
            activeSection.offsetHeight;
            activeSection.classList.add('active');
            
            // Scroll back to top of the section
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Activate corresponding nav link
        const activeLink = document.querySelector(`.nav-link[data-section="${validId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Close mobile menu if open
        menuToggle.classList.remove('open');
        navLinksContainer.classList.remove('open');
        
        // Trigger scroll reveal animations in the newly active section
        triggerScrollReveal();
    }
    
    // Router listener
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.substring(1);
        navigateToSection(hash);
    });
    
    // Initial page load navigation
    const initialHash = window.location.hash.substring(1);
    navigateToSection(initialHash);

    /* ==========================================================================
       3. Intersection Observer Scroll Reveal Engine
       ========================================================================== */
    function triggerScrollReveal() {
        const reveals = document.querySelectorAll('.scroll-reveal');
        
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before the item reaches viewport center
        };
        
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Reveal once
                }
            });
        }, observerOptions);
        
        reveals.forEach(rev => {
            revealObserver.observe(rev);
        });
    }
    
    // Run observer setup
    triggerScrollReveal();

    /* ==========================================================================
       4. Case Studies Data & Dynamic Injection Engine
       ========================================================================== */
    const projectsData = {
        scifi: {
            title: "Echoes of Mars",
            category: "Sci-Fi Documentary",
            synopsis: "Echoes of Mars profiles the scientists, isolates, and engineers volunteering for the first simulated Martian colonization in a secluded hyper-arid environment. The documentary interrogates the deep psychological fissures that emerge in human minds when separated from Earth's ecosystems, exploring the tension between technological advancement and organic survival.",
            perspective: "We shot Echoes of Mars on location in the high deserts of Utah using anamorphic primes to create a sense of scale and visual alienation. I wanted the lighting to contrast severe, cool daylight with simulated artificial neon structures inside the habitat—signifying the mechanical warmth humans create to replace natural sunlight. The pacing is deliberately slow, allowing landscapes to weigh on the characters.",
            videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054f4d8d85f6777196608f7fc4e2e6c&profile_id=165&oauth2_token_id=57447761",
            credits: [
                { role: "Director / Editor", name: "Pratiksha Shekhawat" },
                { role: "Executive Producer", name: "Marcus Thorne" },
                { role: "Director of Photography", name: "Elena Rostov" },
                { role: "Sound Design & Score", name: "Kaelen Voss" },
                { role: "Visual Effects Lead", name: "Devon Chen" }
            ],
            btsStills: [
                "still_scifi.png",
                "still_narrative.png",
                "still_brand.png"
            ]
        },
        narrative: {
            title: "Neon Whisper",
            category: "Moody Narrative Short",
            synopsis: "In a rain-drenched cybernetic metropolis, a cyber-detective seeks a fugitive who possesses the only remaining digital copy of a childhood memory. Neon Whisper is a neo-noir short exploring the monetization of nostalgia, the fragility of identity, and the quiet human connections forged in the shadows of high-tech capitalism.",
            perspective: "Neon Whisper was an exercise in chromatic storytelling. We shot entirely at night, utilizing wet pavements and smoke machines to diffuse local neon glare. Our camera rig was built for mobility, utilizing wide-angle lenses close to the actors to emphasize physical claustrophobia and emotional distance. Color grading focused on cold greens, deep blues, and single pops of amber.",
            videoUrl: "https://player.vimeo.com/external/549301140.sd.mp4?s=6a45c381c81fb39f6004909a47b3117498c8c7d8&profile_id=165&oauth2_token_id=57447761",
            credits: [
                { role: "Director / Writer", name: "Pratiksha Shekhawat" },
                { role: "Producer", name: "Siddharth Sen" },
                { role: "Lead Actor ('Kael')", name: "Lucas Vance" },
                { role: "Director of Photography", name: "Pratiksha Shekhawat" },
                { role: "Gaffer", name: "Arjun Mehta" }
            ],
            btsStills: [
                "still_narrative.png",
                "still_scifi.png",
                "still_brand.png"
            ]
        },
        brand: {
            title: "Silent Speed",
            category: "Brand Storytelling",
            synopsis: "Commissioned by electric performance marque AETHER, Silent Speed is a short-form brand experience focusing on the transition between total absolute stillness and roaring silent acceleration. The piece details the craftsmanship of electric mechanics through macro-lensing and explores the philosophy of motion without noise.",
            perspective: "For Silent Speed, the core objective was translating mechanical engineering into pure kinetic poetry. We shot on ultra-high-speed cinema cameras at 1000fps to dissect mechanical micro-motions, flowing aerodynamics, and particle droplets. We avoided corporate branding tropes, focusing instead on structural abstractions and rich, low-frequency atmospheric sound design.",
            videoUrl: "https://player.vimeo.com/external/459389137.sd.mp4?s=87201c107e3a1953d5a40a3b2b0ac373e35a12f3&profile_id=165&oauth2_token_id=57447761",
            credits: [
                { role: "Director", name: "Pratiksha Shekhawat" },
                { role: "Agency Producer", name: "Chloe Henderson" },
                { role: "Creative Director", name: "Hassan Al-Jamil" },
                { role: "Editor", name: "Pratiksha Shekhawat" },
                { role: "Sound Design", name: "Synapse Sound Labs" }
            ],
            btsStills: [
                "still_brand.png",
                "still_scifi.png",
                "still_narrative.png"
            ]
        }
    };

    const overlay = document.getElementById('case-study-overlay');
    const overlayClose = document.getElementById('overlay-close-btn');
    const caseVideo = document.getElementById('case-study-video');
    const playOverlay = document.getElementById('case-video-play-overlay');
    
    // Open case study overlay
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectKey = card.getAttribute('data-project');
            const data = projectsData[projectKey];
            
            if (data) {
                // Populate text details
                document.getElementById('case-tag').textContent = data.category.toUpperCase();
                document.getElementById('case-title').textContent = data.title;
                document.getElementById('case-synopsis').textContent = data.synopsis;
                document.getElementById('case-perspective').textContent = data.perspective;
                
                // Populate credits
                const creditsList = document.getElementById('case-credits');
                creditsList.innerHTML = '';
                data.credits.forEach(credit => {
                    const li = document.createElement('li');
                    li.innerHTML = `<span class="credit-role">${credit.role}</span><span class="credit-name">${credit.name}</span>`;
                    creditsList.appendChild(li);
                });
                
                // Populate BTS Gallery
                const gallery = document.getElementById('case-bts-gallery');
                gallery.innerHTML = '';
                data.btsStills.forEach(stillSrc => {
                    const item = document.createElement('div');
                    item.className = 'bts-item';
                    item.innerHTML = `
                        <img src="${stillSrc}" alt="Behind the scenes">
                        <div class="bts-reticle-overlay"></div>
                    `;
                    gallery.appendChild(item);
                });
                
                // Load video source
                caseVideo.src = data.videoUrl;
                caseVideo.load();
                
                // Reset Video Player overlay controls
                playOverlay.classList.remove('fade-out');
                videoProgress.style.width = '0%';
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
                
                // Open overlay
                overlay.style.display = 'block';
                // Trigger reflow
                overlay.offsetHeight;
                overlay.classList.add('open');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
                
                // Set hover listeners on newly injected items (like BTS gallery or links)
                updateCursorHoverListeners();
            }
        });
    });
    
    // Close overlay function
    function closeCaseStudy() {
        overlay.classList.remove('open');
        caseVideo.pause();
        caseVideo.src = ""; // Unload video
        document.body.style.overflow = 'auto'; // Restore background scrolling
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 500); // Wait for transition out
    }
    
    overlayClose.addEventListener('click', closeCaseStudy);
    
    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeCaseStudy();
        }
    });

    /* ==========================================================================
       5. Custom HTML5 Video Player Controls
       ========================================================================== */
    const playPauseBtn = document.getElementById('play-pause-btn');
    const muteBtn = document.getElementById('mute-btn');
    const videoProgress = document.getElementById('video-progress');
    const playIcon = playPauseBtn.querySelector('.icon-play');
    const pauseIcon = playPauseBtn.querySelector('.icon-pause');
    const unmuteIcon = muteBtn.querySelector('.icon-unmute');
    const muteIcon = muteBtn.querySelector('.icon-mute');
    
    // Big Overlay play action
    playOverlay.addEventListener('click', togglePlay);
    
    // Small controls bar actions
    playPauseBtn.addEventListener('click', togglePlay);
    
    function togglePlay() {
        if (caseVideo.paused) {
            caseVideo.play();
            playOverlay.classList.add('fade-out');
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        } else {
            caseVideo.pause();
            playOverlay.classList.remove('fade-out');
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    }
    
    // Mute/Unmute
    muteBtn.addEventListener('click', () => {
        caseVideo.muted = !caseVideo.muted;
        if (caseVideo.muted) {
            unmuteIcon.style.display = 'none';
            muteIcon.style.display = 'block';
        } else {
            unmuteIcon.style.display = 'block';
            muteIcon.style.display = 'none';
        }
    });
    
    // Update progress bar
    caseVideo.addEventListener('timeupdate', () => {
        const percentage = (caseVideo.currentTime / caseVideo.duration) * 100;
        videoProgress.style.width = `${percentage}%`;
    });
    
    // Allow clicking on progress bar to seek
    const progressBarContainer = document.querySelector('.progress-bar-container');
    progressBarContainer.addEventListener('click', (e) => {
        const rect = progressBarContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const clickRatio = clickX / width;
        caseVideo.currentTime = clickRatio * caseVideo.duration;
    });
    
    // Reset video on completion
    caseVideo.addEventListener('ended', () => {
        playOverlay.classList.remove('fade-out');
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        videoProgress.style.width = '0%';
    });

    // Homepage Reel Button trigger
    const playReelBtn = document.getElementById('play-reel-btn');
    if (playReelBtn) {
        playReelBtn.addEventListener('click', () => {
            // Treat reel play by clicking the first project card
            const firstCard = document.querySelector('.project-card[data-project="scifi"]');
            if (firstCard) {
                firstCard.click();
            }
        });
    }

    /* ==========================================================================
       6. Booking Contact Form Handling
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect fields
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const projectType = document.getElementById('form-project-type').value;
            const message = document.getElementById('form-message').value.trim();
            
            // Simple validation
            if (!name || !email || !projectType || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'PLEASE FILL OUT ALL FIELDS.';
                return;
            }
            
            // Disable button during submit
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = 'SENDING...';
            
            // Send payload to Express backend API
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, projectType, message })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = data.message.toUpperCase();
                    contactForm.reset();
                } else {
                    formStatus.className = 'form-status error';
                    formStatus.textContent = data.message.toUpperCase();
                }
            })
            .catch(error => {
                console.error('Error submitting form:', error);
                formStatus.className = 'form-status error';
                formStatus.textContent = 'A NETWORK ERROR OCCURRED. PLEASE TRY AGAIN.';
            })
            .finally(() => {
                // Re-enable button
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = `SEND MESSAGE <svg class="btn-icon-right" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>`;
                formStatus.style.display = 'block';
                
                // Hide status after 5s
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
                
                updateCursorHoverListeners();
            });
        });
    }
});

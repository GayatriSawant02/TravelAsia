
        document.addEventListener('DOMContentLoaded', () => {
            // Initialize Lucide Icons
            lucide.createIcons();

            const menuButton = document.getElementById('mobile-menu-button');
            const closeButton = document.getElementById('close-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            // Toggle Mobile Menu
            const toggleMenu = () => {
                mobileMenu.classList.toggle('-translate-x-full');
            };

            if (menuButton) {
                menuButton.addEventListener('click', toggleMenu);
            }
            if (closeButton) {
                closeButton.addEventListener('click', toggleMenu);
            }

            // Simple intersection observer for header scroll effect (optional, but nice)
            const header = document.querySelector('header');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    // If the element is NOT intersecting (i.e., we are scrolling down past the hero)
                    if (!entry.isIntersecting && window.scrollY > 100) {
                        header.classList.remove('absolute');
                        header.classList.add('fixed', 'bg-gray-900', 'shadow-2xl');
                    } else {
                        header.classList.remove('fixed', 'bg-gray-900', 'shadow-2xl');
                        header.classList.add('absolute');
                    }
                });
            }, { 
                threshold: [0.1], // Trigger when 10% of the element is visible
                rootMargin: '-50px 0px 0px 0px' 
            });

            // Target the hero section to observe
            const hero = document.getElementById('home');
            if (hero) {
                 observer.observe(hero);
            }
        });

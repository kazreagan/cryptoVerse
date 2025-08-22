document.addEventListener('DOMContentLoaded', function() {
    // ===== Bootstrap Modal Instance for Registration =====
    const registerModalElement = document.getElementById('registerModal');
    const registerModal = registerModalElement ? new bootstrap.Modal(registerModalElement) : null;

    // ===== Contact Form Handling =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const subject = document.getElementById('subject')?.value.trim();
            const message = document.getElementById('message')?.value.trim();
            if (!name || !email || !message) {
                alert('Please fill in all required fields');
                return;
            }
            alert('Message sent successfully! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // ===== Newsletter Form Handling =====
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput ? emailInput.value.trim() : '';
            if (!email) {
                alert('Please enter your email address');
                return;
            }
            alert('Thank you for subscribing to our newsletter!');
            this.reset();
        });
    }

    // ===== Navbar Scroll Effect =====
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // ===== Place Bid Functionality =====
    const placeBidButtons = document.querySelectorAll('.place-bid-btn');
    placeBidButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const isRegistered = localStorage.getItem('registered') === 'true';
            if (!isRegistered) {
                if (registerModal) {
                    registerModal.show();
                } else {
                    alert('Please register or login first.');
                }
                return;
            }
            const nftCard = this.closest('.nft-card');
            if (!nftCard) return alert('NFT card not found.');

            const currentBidElem = nftCard.querySelector('.current-bid .value');
            const nftNameElem = nftCard.querySelector('h3');

            if (!currentBidElem || !nftNameElem) return alert('Required NFT info missing.');

            const currentBid = currentBidElem.innerText;
            const nftName = nftNameElem.innerText;

            const bidAmount = prompt(`Current bid for ${nftName}: ${currentBid}\nEnter your bid in ETH:`);
            if (bidAmount) {
                const currentBidValue = parseFloat(currentBid.replace(' ETH', ''));
                const newBid = parseFloat(bidAmount);

                if (!isNaN(newBid) && newBid > currentBidValue) {
                    currentBidElem.innerText = `${newBid.toFixed(2)} ETH`;
                    alert(`Bid placed successfully! You are now the highest bidder for ${nftName}.`);
                } else {
                    alert('Your bid must be higher than the current bid.');
                }
            }
        });
    });

    // ===== Register Button Opens Modal =====
    const registerBtn = document.querySelector('.register-btn');
    if (registerBtn && registerModal) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.show();
        });
    }

    // ===== Registration Form Handling =====
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('registerName')?.value.trim();
            const email = document.getElementById('registerEmail')?.value.trim();
            const password = document.getElementById('registerPassword')?.value.trim();
            const walletAddress = document.getElementById('walletAddress')?.value.trim();

            if (!name || !email || !password) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulated form submission - replace with actual API call here
            console.log('Form submitted:', { name, email, password, walletAddress });

            registerModal.hide();
            registerForm.reset();
            alert('Registration successful! Welcome to CryptoVerse.');

            // Optionally set localStorage to simulate user registration
            localStorage.setItem('registered', 'true');
        });
    }

    // ===== Countdown Timer =====
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
    };

    function updateCountdown() {
        const eventDate = new Date('2025-12-30T00:00:00').getTime();
        const now = Date.now();
        const timeRemaining = eventDate - now;

        if (timeRemaining > 0) {
            const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            if (countdownElements.days) countdownElements.days.innerText = days.toString().padStart(2, '0');
            if (countdownElements.hours) countdownElements.hours.innerText = hours.toString().padStart(2, '0');
            if (countdownElements.minutes) countdownElements.minutes.innerText = minutes.toString().padStart(2, '0');
            if (countdownElements.seconds) countdownElements.seconds.innerText = seconds.toString().padStart(2, '0');
        } else {
            ['days', 'hours', 'minutes', 'seconds'].forEach(id => {
                if (countdownElements[id]) countdownElements[id].innerText = '00';
            });
        }
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ===== Testimonial Slider =====
    const testimonialTrack = document.querySelector('.testimonial-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevButton = document.querySelector('.testimonial-control.prev');
    const nextButton = document.querySelector('.testimonial-control.next');
    const indicators = document.querySelectorAll('.testimonial-indicators .indicator');

    if (testimonialTrack && testimonialCards.length && prevButton && nextButton && indicators.length) {
        let currentSlide = 0;
        const slideWidth = 100; // Percent width for each slide
        const totalSlides = testimonialCards.length;

        function updateSliderPosition() {
            testimonialTrack.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentSlide);
            });
            prevButton.disabled = currentSlide === 0;
            nextButton.disabled = currentSlide === totalSlides - 1;
        }

        prevButton.addEventListener('click', () => {
            if (currentSlide > 0) {
                currentSlide--;
                updateSliderPosition();
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateSliderPosition();
            }
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                updateSliderPosition();
            });
        });

        let autoSlideInterval = setInterval(() => {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
            } else {
                currentSlide = 0;
            }
            updateSliderPosition();
        }, 5000);

        testimonialTrack.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        testimonialTrack.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(() => {
                if (currentSlide < totalSlides - 1) {
                    currentSlide++;
                } else {
                    currentSlide = 0;
                }
                updateSliderPosition();
            }, 5000);
        });

        updateSliderPosition();
    }

    // ===== Auction Timers =====
    function updateAuctionTimers() {
        const auctionTimers = document.querySelectorAll('.auction-timer');
        auctionTimers.forEach(timer => {
            const endTimeAttr = timer.getAttribute('data-end');
            if (!endTimeAttr) return;

            const endTime = new Date(endTimeAttr).getTime();
            const now = Date.now();
            const timeRemaining = endTime - now;

            if (timeRemaining > 0) {
                const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

                timer.innerText = `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
            } else {
                timer.innerText = 'Auction ended';
                const nftCard = timer.closest('.nft-card');
                if (nftCard) nftCard.classList.add('auction-ended');
            }
        });
    }
    updateAuctionTimers();
    setInterval(updateAuctionTimers, 1000);

    // ===== View All NFTs Button =====
    const viewAllBtn = document.querySelector('.view-all-btn');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('This would load more NFTs in a complete implementation.');
        });
    }
});
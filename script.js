/**
 * Pricing Page Interactive Features
 * 
 * This script adds interactivity to our pricing page:
 * 1. Button animations and trial signup
 * 2. Hover effects on features
 * 3. Price animation on hover
 * 4. Card click effects
 * 5. Keyboard navigation support
 */

// SECTION 1: Main Functions

/**
 * Handles the trial signup process when user clicks the button
 * Shows loading state, simulates API call, then shows success message
 */
function startTrial() {
    // Step 1: Find the button on the page
    const button = document.querySelector('.btn');
    if (!button) return; // Safety check: if button not found, stop here
    
    const originalText = button.textContent || 'Start Trial';

    // Step 2: Show loading state
    button.classList.add('loading');         // Add pulsing animation
    button.textContent = 'Starting Trial...'; // Change button text
    button.disabled = true;                  // Prevent multiple clicks
    button.style.opacity = '0.8';           // Make button look disabled

    // Step 3: Simulate sending data to server (takes 1.5 seconds)
    setTimeout(() => {
        // Show success message
        alert('Trial started! You will be redirected to the signup page.');

        // Step 4: Reset button back to normal
        button.classList.remove('loading');
        button.textContent = originalText;
        button.disabled = false;
        button.style.opacity = '1';

        // In a real website, we would redirect to signup:
        // window.location.href = '/signup?plan=basic';
    }, 1500); // Wait 1.5 seconds
}

// SECTION 2: Setup When Page Loads

// Wait for the page to fully load before setting up interactions
document.addEventListener('DOMContentLoaded', function() {
    setupCardAnimation();
    setupKeyboardSupport();
    setupButtonAccessibility();
    setupLoadingAnimation();
    setupFeatureHighlighting();
    setupPriceAnimation();
});

// SECTION 3: Setup Functions

/**
 * Makes the pricing card slightly shrink when clicked
 */
function setupCardAnimation() {
    const pricingCard = document.querySelector('.pricing');
    if (pricingCard) {
        pricingCard.addEventListener('click', function() {
            // Shrink card slightly when clicked
            this.style.transform = 'scale(0.99)';
            
            // Return to normal size after 120ms
            setTimeout(() => {
                this.style.transform = '';
            }, 120);
        });
    }
}

/**
 * Allows users to activate the trial button using keyboard
 */
function setupKeyboardSupport() {
    document.addEventListener('keydown', function(event) {
        // Check if Enter or Space key was pressed
        if (event.key === 'Enter' || event.key === ' ') {
            const button = document.querySelector('.btn');
            // If button is focused, start trial
            if (document.activeElement === button) {
                event.preventDefault(); // Prevent page scroll on space
                startTrial();
            }
        }
    });
}

/**
 * Adds visual feedback when button is focused using keyboard
 */
function setupButtonAccessibility() {
    const button = document.querySelector('.btn');
    if (button) {
        // Add focus highlight
        button.addEventListener('focus', function() {
            this.classList.add('focused');
        });
        // Remove focus highlight
        button.addEventListener('blur', function() {
            this.classList.remove('focused');
        });
    }
}

/**
 * Creates the loading animation style for the button
 */
function setupLoadingAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }
        .loading {
            animation: pulse 1.5s infinite;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Adds hover effects to the feature list items
 */
function setupFeatureHighlighting() {
    const features = document.querySelectorAll('.features li');
    if (features.length) {
        features.forEach(feature => {
            // When mouse enters feature
            feature.addEventListener('mouseenter', function() {
                this.classList.add('feature-hover');
            });
            // When mouse leaves feature
            feature.addEventListener('mouseleave', function() {
                this.classList.remove('feature-hover');
            });
        });
    }
}

/**
 * Makes the price grow slightly when hovered
 */
function setupPriceAnimation() {
    const priceElement = document.querySelector('.price');
    if (priceElement) {
        let isAnimating = false;

        priceElement.addEventListener('mouseenter', function() {
            if (!isAnimating) {
                isAnimating = true;
                // Grow and change color
                this.style.transform = 'scale(1.07)';
                this.style.color = '#2ecc71';
                
                // Return to normal after 220ms
                setTimeout(() => {
                    this.style.transform = '';
                    this.style.color = '';
                    isAnimating = false;
                }, 220);
            }
        });
    }
}

// SECTION 4: Error Handling

// Catch and log any errors that occur
window.addEventListener('error', function(error) {
    console.error('An error occurred:', error.error);
    // In a real website, you would send this error to a logging service
});

// SECTION 5: Advanced Features (Optional)

// Support for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // To enable offline support, uncomment these lines:
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

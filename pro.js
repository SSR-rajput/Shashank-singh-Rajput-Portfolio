// Simple Fade-in effect on load
document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateX(-20px)';
    heroImage.style.opacity = '0';
    
    setTimeout(() => {
        heroContent.style.transition = 'all 0.8s ease-out';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateX(0)';
        
        heroImage.style.transition = 'all 1s ease-out';
        heroImage.style.opacity = '1';
    }, 200);
});

/*next part*/
window.addEventListener('scroll', () => {
    const section = document.querySelector('.about-right');
    const sectionPos = section.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        // Set the widths for the animation
        document.querySelector('.java-bar').style.width = "90%";
        document.querySelector('.firebase-bar').style.width = "85%";
        document.querySelector('.js-bar').style.width = "80%";
        document.querySelector('.html-css-bar').style.width = "95%";
    }
});

//Skills Section (Modern Card Style)

const observerOptions = {
    threshold: 0.2
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add a delay based on the card's index
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 150); 
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    skillObserver.observe(card);
});

//Projects Section (Most Important 🚀)


const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
});

//Experience / Journey Section

const timelineItems = document.querySelectorAll('.timeline-item');

const revealOnScroll = () => {
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < window.innerHeight - 100) {
            item.style.opacity = "1";
            item.style.transform = "translateX(0)";
        }
    });
};

// Initial state
timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transition = "all 0.6s ease-out";
    item.style.transform = index % 2 === 0 ? "translateX(-50px)" : "translateX(50px)";
});

window.addEventListener('scroll', revealOnScroll);


//Contact Section (Clean & Trustworthy)


document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.querySelector('.btn-submit');
    
    // Change button text to show "Sending..."
    btn.innerHTML = "Sending...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    // Simulate a successful send
    setTimeout(() => {
        btn.innerHTML = "Message Sent! ✅";
        btn.style.background = "#10b981"; // Success Green
        btn.style.opacity = "1";
        
        // Reset form
        e.target.reset();
    }, 2000);
});


//recomended

// Add a spotlight effect that follows the mouse
document.addEventListener('mousemove', (e) => {
    const body = document.querySelector('body');
    const x = e.clientX;
    const y = e.clientY;
    
    // Creates a subtle blue glow behind the content
    body.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.08), #0f172a 100%)`;
});
// Main JavaScript for Airport International School

// Slideshow functionality
let currentSlide = 0;
let slides = [];
let slideInterval;
const slideDuration = 5000; // 5 seconds per slide

// Image paths - you can modify these to match your actual image files
const imageFiles = [
    'images/campus-1.jpg',
    'images/students-learning.jpg',
    'images/logo2.png', 
    'images/classroom-tech.jpg',
    'images/science-lab.jpg',
    'images/arts-program.jpg',
    'images/sports-activities.jpg',
    'images/logo1.png',
    'images/library-study.jpg',
    'images/graduation-ceremony.jpg'
];

// Fallback images for demo purposes
const fallbackImages = [
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23667eea"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Campus Overview</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23764ba2"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Students Learning</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23764ba2"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">School Logo1</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%2338a169"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Modern Technology</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%239f7aea"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Science Laboratory</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%2348bb78"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Arts Programs</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23805ad5"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Sports Activities</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23764ba2"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">School Logo2</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%232f855a"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Library Resources</text></svg>',
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23b794f6"/><text x="600" y="400" text-anchor="middle" fill="white" font-size="48" font-family="Arial">Graduation Day</text></svg>'
];

function initializeSlideshow() {
    const slideshowContainer = document.querySelector('.slideshow-container');
    const navContainer = document.getElementById('slideshowNav');
    const loader = document.getElementById('slideLoader');

    // Create slides
    imageFiles.forEach((imagePath, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.dataset.slideIndex = index;

        // If logo image, use <img> tag centered and sized
        if (imagePath.includes('logo1.png') || imagePath.includes('logo2.png')) {
            slide.style.background = 'none';
            slide.style.display = 'flex';
            slide.style.justifyContent = 'center';
            slide.style.alignItems = 'center';
            slide.innerHTML = `<img src='${imagePath}' alt='Logo' style='max-height: 180px; max-width: 80vw; object-fit: contain; background: none;'>`;
            loader.style.display = 'none';
        } else {
            // Try to load actual image, fallback to demo image
            const img = new Image();
            img.onload = function() {
                slide.style.backgroundImage = `url('${imagePath}')`;
                if (index === 0) {
                    loader.style.display = 'none';
                }
            };
            img.onerror = function() {
                slide.style.backgroundImage = `url('${fallbackImages[index]}')`;
                if (index === 0) {
                    loader.style.display = 'none';
                }
            };
            img.src = imagePath;
        }

        slideshowContainer.appendChild(slide);
        slides.push(slide);

        // Create navigation dot
        const dot = document.createElement('div');
        dot.className = 'nav-dot';
        dot.dataset.slideIndex = index;
        dot.onclick = () => goToSlide(index);
        navContainer.appendChild(dot);
    });

    // Show first slide
    if (slides.length > 0) {
        slides[0].classList.add('active');
        document.querySelectorAll('.nav-dot')[0].classList.add('active');
        startSlideshow();
    }
}

function goToSlide(index) {
    if (index === currentSlide) return;

    // Remove active classes
    slides[currentSlide].classList.remove('active');
    slides[currentSlide].classList.add('fade-out');
    document.querySelectorAll('.nav-dot')[currentSlide].classList.remove('active');

    // Update current slide
    currentSlide = index;

    // Add active classes to new slide
    setTimeout(() => {
        slides.forEach(slide => slide.classList.remove('fade-out'));
        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.nav-dot')[currentSlide].classList.add('active');
    }, 100);

    // Restart slideshow timer
    resetSlideshow();
}

function changeSlide(direction) {
    let newIndex = currentSlide + direction;
    
    if (newIndex >= slides.length) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = slides.length - 1;
    }
    
    goToSlide(newIndex);
}

function nextSlide() {
    changeSlide(1);
}

function startSlideshow() {
    slideInterval = setInterval(nextSlide, slideDuration);
}

function resetSlideshow() {
    clearInterval(slideInterval);
    startSlideshow();
}

// Pause slideshow on hover
document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero');
    
    heroSection.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    heroSection.addEventListener('mouseleave', () => {
        startSlideshow();
    });
});

// Initialize slideshow when page loads
document.addEventListener('DOMContentLoaded', initializeSlideshow);
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.feature-card, .step, .contact-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
    observer.observe(element);
});

// Gallery Modal Functions
const galleryData = {
    classroom: {
        title: "Modern Classrooms",
        description: "Interactive learning spaces equipped with smart boards, comfortable seating, and natural lighting to create the perfect learning environment."
    },
    science: {
        title: "Science Laboratory",
        description: "State-of-the-art science labs where students conduct experiments and explore scientific concepts through hands-on learning."
    },
    library: {
        title: "Learning Resource Center",
        description: "A comprehensive library with digital resources, quiet study areas, and collaborative spaces for research and learning."
    },
    sports: {
        title: "Sports Complex",
        description: "Modern athletic facilities including gymnasiums, playing fields, and fitness areas promoting physical wellness and teamwork."
    },
    arts: {
        title: "Arts Studio",
        description: "Creative spaces equipped for visual arts, music practice rooms, and performance areas to nurture artistic talents."
    },
    playground: {
        title: "Campus Grounds",
        description: "Beautiful landscaped campus with recreational areas, gardens, and outdoor learning spaces for a complete educational experience."
    }
};

function openModal(galleryId) {
    const modal = document.getElementById('galleryModal');
    const caption = document.getElementById('modalCaption');
    const modalImage = document.getElementById('modalImage');
    const data = galleryData[galleryId];

    // Map galleryId to image src and alt
    const galleryImages = {
        classroom: {
            src: 'images/classroom-tech.jpg',
            alt: 'Modern Classrooms'
        },
        science: {
            src: 'images/science-lab.jpg',
            alt: 'Science Laboratory'
        },
        library: {
            src: 'images/library-study.jpg',
            alt: 'Learning Resource Center'
        },
        sports: {
            src: 'images/sports-activities.jpg',
            alt: 'Sports Complex'
        },
        arts: {
            src: 'images/arts-program.jpg',
            alt: 'Arts Studio'
        },
        playground: {
            src: 'images/campus-1.jpg',
            alt: 'Campus Grounds'
        }
    };

    if (data && galleryImages[galleryId]) {
        modalImage.src = galleryImages[galleryId].src;
        modalImage.alt = galleryImages[galleryId].alt;
        caption.innerHTML = `<h3>${data.title}</h3><p>${data.description}</p>`;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('galleryModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('galleryModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Show success message (in real implementation, this would send to server)
    const submitBtn = this.querySelector('.form-submit');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.style.background = 'var(--green)';
    
    setTimeout(() => {
        submitBtn.textContent = 'Message Sent! ✓';
        submitBtn.style.background = 'var(--green)';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'linear-gradient(135deg, var(--mauve) 0%, var(--green) 100%)';
            this.reset();
        }, 3000);
    }, 1500);
});
// Contact Form Submission with Fetch API
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
      });

      if (res.ok) {
        alert("Message sent successfully. Thank you!");
        form.reset();
      } else {
        const payload = await res.json().catch(() => ({}));
        alert(payload?.error || "Message could not be sent. Please try again.");
      }
    } catch (err) {
      alert("Network error. Please try again.");
    }
  });
}


// Add smooth scroll offset for fixed header
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    const headerHeight = document.querySelector('.header').offsetHeight;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

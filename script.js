// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth scrolling untuk anchor links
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

// Menu filter functionality (untuk halaman menu)
function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.category-btn');
    
    buttons.forEach(btn => {
        if (btn.textContent.toLowerCase() === category || 
            (category === 'all' && btn.textContent === 'Semua')) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    menuItems.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else {
            if (item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

// Format WhatsApp message
function formatWAOrder(itemName, price) {
    const message = `Halo Kopi Nusantara, saya ingin memesan:\n\n*${itemName}*\nHarga: Rp ${price.toLocaleString('id-ID')}\n\nMohon informasi lebih lanjut.`;
    return encodeURIComponent(message);
}

// Order via WhatsApp
function orderViaWA(itemName, price) {
    const phoneNumber = '6281234567890'; // Ganti dengan nomor WA Anda
    const message = formatWAOrder(itemName, price);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// Gallery lightbox
function openLightbox(imgSrc, imgAlt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <span class="close-lightbox">&times;</span>
        <img src="${imgSrc}" alt="${imgAlt}">
    `;
    
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.className === 'close-lightbox') {
            lightbox.remove();
        }
    });
}

// Load more items (untuk menu & galeri)
let currentPage = 1;
function loadMoreItems(type) {
    // Simulasi loading more items
    console.log(`Loading more ${type}... Page ${currentPage + 1}`);
    // Implementasi AJAX bisa ditambahkan disini
    currentPage++;
}

// Form validation (untuk kontak)
function validateContactForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let isValid = true;
    
    if (!name.value.trim()) {
        showError(name, 'Nama harus diisi');
        isValid = false;
    } else {
        clearError(name);
    }
    
    if (!email.value.trim()) {
        showError(email, 'Email harus diisi');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, 'Email tidak valid');
        isValid = false;
    } else {
        clearError(email);
    }
    
    if (!message.value.trim()) {
        showError(message, 'Pesan harus diisi');
        isValid = false;
    } else {
        clearError(message);
    }
    
    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message') || document.createElement('div');
    error.className = 'error-message';
    error.style.color = 'red';
    error.style.fontSize = '0.8rem';
    error.style.marginTop = '5px';
    error.textContent = message;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(error);
    }
    
    input.style.borderColor = 'red';
}

function clearError(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message');
    if (error) {
        error.remove();
    }
    input.style.borderColor = '';
}

// Initialize when DOM loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Initialize menu filter buttons
    const filterButtons = document.querySelectorAll('.category-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.textContent.toLowerCase();
            filterMenu(category === 'semua' ? 'all' : category);
        });
    });
    
    // Initialize gallery click events
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            openLightbox(img.src, img.alt);
        });
    });
    
    // Initialize order buttons
    const orderBtns = document.querySelectorAll('.order-btn');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.querySelector('h3').textContent;
            const priceText = menuItem.querySelector('.price').textContent;
            const price = parseInt(priceText.replace(/[^0-9]/g, ''));
            
            orderViaWA(itemName, price);
        });
    });
    
    // Initialize contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateContactForm()) {
                // Submit form via AJAX
                alert('Pesan Anda telah terkirim!');
                this.reset();
            }
        });
    }
});
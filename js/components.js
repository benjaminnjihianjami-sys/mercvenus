// ===================================
// Shared Components for All Pages
// ===================================

// Get current page for active state
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    return page;
}

// Generate Navigation Bar
function generateNavbar() {
    const currentPage = getCurrentPage();
    
    const navLinks = [
        { name: 'Home', href: 'index.html', id: 'index.html' },
        { name: 'Packages', href: 'packages.html', id: 'packages.html' },
        { name: 'Security & CCTV', href: 'services.html', id: 'services.html' },
        { name: 'About Us', href: 'about.html', id: 'about.html' },
        { name: 'Contact', href: 'contact.html', id: 'contact.html' },
    ];

    return `
        <nav class="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <!-- Logo Area -->
                    <a href="index.html" class="flex items-center gap-2 cursor-pointer">
                        <div class="bg-rose-600 text-white p-2 rounded-lg">
                            <i class="ph-fill ph-wifi-high text-2xl"></i>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xl font-bold tracking-tight text-blue-900 leading-none">MERCVENUS</span>
                            <span class="text-xs font-semibold text-rose-600 tracking-wider">HOME FIBER</span>
                        </div>
                    </a>

                    <!-- Desktop Nav -->
                    <div class="hidden md:flex items-center space-x-8">
                        ${navLinks.map(link => `
                            <a href="${link.href}" 
                               class="text-sm font-medium transition-colors hover:text-rose-600 nav-link ${currentPage === link.id ? 'active text-rose-600' : 'text-gray-600'}">
                                ${link.name}
                            </a>
                        `).join('')}
                        <a href="contact.html" class="bg-blue-800 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-900 transition shadow-lg shadow-blue-800/20">
                            Get Connected
                        </a>
                    </div>

                    <!-- Mobile Menu Button -->
                    <div class="md:hidden flex items-center">
                        <button onclick="toggleMobileMenu()" class="text-gray-600 hover:text-rose-600 p-2" id="mobile-menu-btn">
                            <i class="ph ph-list text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                <div class="px-4 pt-2 pb-6 space-y-2">
                    ${navLinks.map(link => `
                        <a href="${link.href}" 
                           class="block w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-lg ${currentPage === link.id ? 'text-rose-600 bg-rose-50' : ''}">
                            ${link.name}
                        </a>
                    `).join('')}
                    <a href="contact.html" class="block w-full mt-4 bg-rose-600 text-center text-white px-5 py-3 rounded-lg font-bold">
                        Get Connected Now
                    </a>
                </div>
            </div>
        </nav>
    `;
}

// Generate Footer
function generateFooter() {
    return `
        <footer class="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div class="col-span-1 md:col-span-2">
                        <div class="flex items-center gap-2 mb-4 text-white">
                            <i class="ph-fill ph-wifi-high text-2xl text-rose-500"></i>
                            <span class="text-xl font-bold tracking-tight">MERCVENUS</span>
                        </div>
                        <p class="max-w-xs text-sm leading-relaxed">
                            Dedicated to keeping you connected. High-speed fiber internet, CCTV, and security solutions for your home and business.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-white font-bold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="packages.html" class="hover:text-rose-500 transition">Packages</a></li>
                            <li><a href="services.html" class="hover:text-rose-500 transition">Services</a></li>
                            <li><a href="about.html" class="hover:text-rose-500 transition">About Us</a></li>
                            <li><a href="contact.html" class="hover:text-rose-500 transition">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-white font-bold mb-4">Contact</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="tel:0734665641" class="hover:text-rose-500">0734 665 641</a></li>
                            <li><a href="tel:0723795356" class="hover:text-rose-500">0723 795 356</a></li>
                            <li><a href="mailto:info@mercvenus.com" class="hover:text-rose-500">info@mercvenus.com</a></li>
                        </ul>
                        <div class="flex gap-4 mt-4">
                            <a href="#" class="text-gray-400 hover:text-white transition"><i class="ph-fill ph-facebook-logo text-xl"></i></a>
                            <a href="#" class="text-gray-400 hover:text-white transition"><i class="ph-fill ph-twitter-logo text-xl"></i></a>
                            <a href="#" class="text-gray-400 hover:text-white transition"><i class="ph-fill ph-instagram-logo text-xl"></i></a>
                        </div>
                    </div>
                </div>
                <div class="border-t border-gray-800 pt-8 text-center text-xs">
                    &copy; 2026 Mercvenus Home Fiber. All Rights Reserved.
                </div>
            </div>
        </footer>
    `;
}

// Generate WhatsApp Float Button
function generateWhatsAppFloat() {
    return `
        <a href="https://wa.me/254734665641?text=Hi%20Mercvenus%2C%20I%20saw%20your%20website%20and%20I%20am%20interested%20in%20an%20internet%20connection." 
           target="_blank"
           class="whatsapp-float bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all animate-bounce hover:animate-none flex items-center justify-center"
           title="Chat on WhatsApp">
            <i class="ph-fill ph-whatsapp-logo text-3xl"></i>
        </a>
    `;
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = btn.querySelector('i');
    
    menu.classList.toggle('hidden');
    
    if (menu.classList.contains('hidden')) {
        icon.className = 'ph ph-list text-2xl';
    } else {
        icon.className = 'ph ph-x text-2xl';
    }
}

// Initialize components on page load
document.addEventListener('DOMContentLoaded', function() {
    // Insert Navbar
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        navbarContainer.innerHTML = generateNavbar();
    }
    
    // Insert Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = generateFooter();
    }
    
    // Insert WhatsApp Float - append directly to body for proper fixed positioning
    const whatsappHTML = generateWhatsAppFloat();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = whatsappHTML;
    document.body.appendChild(tempDiv.firstElementChild);
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const menu = document.getElementById('mobile-menu');
        const btn = document.getElementById('mobile-menu-btn');
        
        if (menu && !menu.classList.contains('hidden') && !menu.contains(event.target) && !btn.contains(event.target)) {
            toggleMobileMenu();
        }
    });
});

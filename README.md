# Mercvenus Home Fiber Website

A modern, multi-page website for Mercvenus Home Fiber - an Internet Service Provider offering fast, affordable internet and security solutions in Thika, Kenya.

## 🌐 Project Overview

This website showcases:
- **Home Internet Packages** - 6 MBPS to 20 MBPS fiber connections
- **CCTV Installation** - Professional security camera systems
- **Electric Fencing** - Perimeter security solutions
- **LAN & Networking** - Professional cabling and Wi-Fi setup

## 📁 Project Structure

```
mercvenussolutions/
│
├── index.html              # Homepage with hero section
├── packages.html           # Internet packages and pricing
├── services.html           # Security services (CCTV, Fencing)
├── about.html              # Company information
├── contact.html            # Contact form and information
│
├── css/
│   └── style.css           # Custom styles and animations
│
├── js/
│   ├── components.js       # Reusable navbar, footer components
│   └── utils.js            # Helper functions and utilities
│
└── assets/
    └── images/
        └── mercvenus-flyer.jpg  # Promotional flyer (add your image here)
```

## 🚀 Getting Started

### Option 1: Simple Local Server (Python)

```bash
# Navigate to project directory
cd mercvenussolutions

# Start Python HTTP server
python -m http.server 8000

# Open browser to http://localhost:8000
```

### Option 2: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Direct File Opening

Simply double-click any HTML file to open in your browser.

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - No framework dependencies
- **Phosphor Icons** - Beautiful icon library
- **Google Fonts** - Outfit font family

## 📱 Features

### Multi-Page Architecture
- Separate HTML pages for easy content management
- Shared navigation and footer via JavaScript components
- Consistent design across all pages

### Mobile Responsive
- Fully responsive design
- Touch-friendly mobile navigation
- Optimized for all screen sizes

### Interactive Elements
- Smooth scrolling and animations
- WhatsApp integration for instant contact
- Interactive pricing cards
- FAQ accordions
- Form validation

### SEO Optimized
- Proper meta tags on each page
- Semantic HTML structure
- Alt text for images
- Clean URLs

## 🎨 Customization Guide

### Updating Content

#### 1. **Company Information**
Edit contact details in all pages:
- Phone numbers: `0734 665 641` and `0723 795 356`
- Email: `info@mercvenus.com`
- Location: Update in contact.html

#### 2. **Packages & Pricing**
Edit `packages.html`:
- Update speeds and prices in the pricing cards
- Modify package features
- Change promotional offers

#### 3. **Services**
Edit `services.html`:
- Update service descriptions
- Modify pricing
- Add/remove services

#### 4. **Colors & Branding**

Main colors used:
- Primary Blue: `#1e3a8a` (blue-900)
- Accent Rose: `#e11d48` (rose-600)
- Success Green: `#16a34a` (green-600)

To change colors, update Tailwind classes throughout HTML files.

#### 5. **Images**

Add your promotional flyer:
```
assets/images/mercvenus-flyer.jpg
```

The about page will automatically display it.

### Adding New Pages

1. Create new HTML file (e.g., `blog.html`)
2. Copy header structure from existing page
3. Add navigation link in `js/components.js`:

```javascript
const navLinks = [
    { name: 'Home', href: 'index.html', id: 'index.html' },
    { name: 'Packages', href: 'packages.html', id: 'packages.html' },
    { name: 'Blog', href: 'blog.html', id: 'blog.html' }, // Add this
    // ... other links
];
```

## 📞 WhatsApp Integration

The site includes WhatsApp integration for instant customer contact:

- Floating WhatsApp button on all pages
- Contact form submits via WhatsApp
- Package selection buttons open WhatsApp chat

To update WhatsApp number, edit in `js/utils.js`:
```javascript
function sendWhatsApp(message, phone = '254734665641') {
    // Change default phone number here
}
```

## 🎯 Key Functions

### Navigation (js/components.js)
- `generateNavbar()` - Creates responsive navigation
- `generateFooter()` - Creates footer with links
- `toggleMobileMenu()` - Handles mobile menu

### Utilities (js/utils.js)
- `sendWhatsApp(message)` - Opens WhatsApp with pre-filled message
- `handleContactForm(event)` - Processes contact form
- `selectPackage(speed, price)` - Handles package selection

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Content Management

### Regular Updates Needed:
1. **Pricing** - Check packages.html monthly
2. **Promotions** - Update special offers in index.html
3. **Contact Info** - Verify phone numbers work
4. **Coverage Areas** - Update location lists in about.html

### Adding Testimonials:
Add to any page:
```html
<div class="bg-white p-6 rounded-xl shadow-sm">
    <p class="text-gray-600 mb-4">"Great service!"</p>
    <div class="font-bold text-gray-900">Customer Name</div>
    <div class="text-sm text-gray-500">Location</div>
</div>
```

## 🚀 Deployment

### Deploy to Web Hosting:
1. Upload all files to your web server via FTP/cPanel
2. Ensure folder structure is maintained
3. Set index.html as default page

### Deploy to GitHub Pages:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

Enable GitHub Pages in repository settings.

### Deploy to Netlify:
1. Drag and drop project folder to Netlify
2. Or connect GitHub repository
3. Site will be live instantly

## 🐛 Common Issues

**Issue: Styles not loading**
- Check CDN links are accessible
- Verify style.css path is correct
- Clear browser cache

**Issue: Navigation not working**
- Check components.js is loaded
- Verify navbar-container div exists
- Check console for JavaScript errors

**Issue: WhatsApp button not working**
- Verify phone number format (254...)
- Check utils.js is loaded
- Test on mobile device

## 📈 Future Enhancements

Suggestions for expansion:
- Add blog/news section
- Customer portal for account management
- Online payment integration
- Live chat widget
- Service area map with interactive features
- Customer testimonials slider
- Speed test integration

## 📄 License

This project is proprietary software for Mercvenus Home Fiber.

## 👨‍💻 Developer Notes

Built with:
- Pure vanilla JavaScript (no build tools required)
- CDN-hosted dependencies for easy updates
- Modular component architecture
- Mobile-first responsive design
- Accessible markup and ARIA labels

## 📞 Support

For technical support or questions about this website:
- Email: info@mercvenus.com
- Phone: 0734 665 641

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Developed for:** Mercvenus Home Fiber

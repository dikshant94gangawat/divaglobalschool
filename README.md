# Diva Global School Website

A modern, responsive website for Diva Global School, designed with authentic Indian school aesthetics and built for Pre-K to Class 8th education.

## 🌟 Features

- **Modern Design**: Beautiful, responsive design with Indian color scheme (saffron, green, white)
- **Mobile Responsive**: Fully optimized for all devices (desktop, tablet, mobile)
- **Interactive Elements**: Smooth scrolling, animated counters, mobile navigation
- **Contact Integration**: Phone numbers, address, and contact forms
- **Academic Sections**: Detailed information about classes Pre-K to 8th
- **Facilities Showcase**: Comprehensive facilities information
- **Admission Process**: Clear admission guidelines and inquiry form

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Basic text editor (VS Code, Sublime Text, etc.)
- Web server (for local development - optional)

### Installation

1. **Clone or Download** this repository to your local machine
2. **Open `index.html`** in your web browser to view the website
3. **Customize** the content as needed (see customization section below)

### File Structure
```
diva-global-school/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Customization Guide

### 1. Adding Real Images

Replace the image placeholders with actual school photos:

**Recommended Images:**
- **Hero Section**: School building exterior (400x300px)
- **About Section**: Classroom teaching scene (400x300px)
- **Facilities**: Individual photos for each facility
- **Background**: Students in uniforms, cultural activities

**How to Add Images:**
1. Create an `images/` folder
2. Add your images with descriptive names
3. Replace image placeholders in HTML:

```html
<!-- Replace this: -->
<div class="image-placeholder">
    <i class="fas fa-school"></i>
    <p>School Building Image</p>
</div>

<!-- With this: -->
<img src="images/school-building.jpg" alt="Diva Global School Building">
```

### 2. Updating School Information

**Contact Details** (in `index.html`):
- Phone number: Currently set to +91 97829 75850
- Address: Currently set to Govindpura, Jaipur
- Email: Update info@divaglobalschool.com to actual email

**Academic Information**:
- Modify grade levels and subjects in the academics section
- Update fee structure if needed
- Add specific program details

**Faculty Information**:
- Add teacher profiles
- Include qualifications and experience
- Add photos of staff members

### 3. Color Scheme Customization

The website uses Indian-inspired colors. To modify:

**Primary Colors** (in `styles.css`):
```css
:root {
    --primary-orange: #FF6B35;
    --primary-green: #2E7D32;
    --accent-gold: #FFD700;
    --gradient-start: #FF6B35;
    --gradient-end: #F7931E;
}
```

### 4. Content Updates

**School Statistics** (Hero section):
- Update student count, teacher count, years of excellence
- Modify success rate percentage

**Facilities**:
- Add/remove facility cards as needed
- Update descriptions to match actual facilities

**Admission Information**:
- Update admission dates
- Modify required documents list
- Change fee structure

## 📱 Mobile Optimization

The website is fully responsive with:
- Mobile-first design approach
- Touch-friendly navigation
- Optimized images for mobile
- Fast loading times

## 🌐 SEO & Performance

**Included SEO Features:**
- Meta descriptions and keywords
- Structured HTML with semantic elements
- Fast loading optimized CSS and JS
- Mobile-friendly design
- Local business schema (ready to implement)

**Performance Optimizations:**
- Minified CSS and JS (for production)
- Optimized images (when added)
- Lazy loading for images
- Efficient animations

## 📧 Contact Form Integration

The inquiry form currently shows success/error messages. To make it functional:

1. **Backend Integration**: Connect to PHP, Node.js, or other backend
2. **Email Service**: Use services like EmailJS, Formspree, or Netlify Forms
3. **Database**: Store inquiries in a database for follow-up

**Example EmailJS Integration:**
```javascript
// Add to script.js
emailjs.send("service_id", "template_id", formObject)
    .then(() => {
        showNotification('Thank you! We will contact you soon.', 'success');
    });
```

## 🚀 Deployment Options

### 1. Static Hosting (Recommended)
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **GitHub Pages**: Free hosting for public repos
- **Firebase Hosting**: Google's hosting service

### 2. Traditional Web Hosting
- Upload files to your web hosting provider
- Ensure all files maintain their relative paths

### 3. Local Development Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

## 🛡️ Security Considerations

When deploying:
- Remove any sensitive information from code
- Use HTTPS for production
- Implement proper form validation on backend
- Consider adding CAPTCHA to forms

## 📊 Analytics Integration

Add Google Analytics for visitor tracking:

```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🎯 Future Enhancements

**Suggested Additions:**
1. **Online Fee Payment**: UPI, Net Banking integration
2. **Student Portal**: Login system for students/parents
3. **Event Calendar**: School events and holidays
4. **Photo Gallery**: School activities and achievements
5. **News Section**: Updates and announcements
6. **Online Admission**: Complete online application process
7. **Virtual Tour**: 360° school campus tour
8. **Multi-language Support**: Hindi and English options

## 🤝 Support

For technical support or customization:
- Review this README file
- Check browser console for any errors
- Ensure all files are properly uploaded
- Verify mobile responsiveness on multiple devices

## 📄 License

This website template is created for Diva Global School. Feel free to modify and customize according to your needs.

---

**Built with ❤️ for Quality Education**

*Diva Global School - Nurturing Young Minds with Excellence & Values* 
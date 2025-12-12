# Professional React Landing Page

A modern, responsive landing page built with React and Vite featuring a beautiful hero section, features showcase, testimonials, and contact form.

## Features

- 🎨 **Modern Design** - Beautiful gradients, animations, and transitions
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎭 **Smooth Animations** - Elegant fade-in and hover effects
- 📧 **Contact Form** - Functional contact form with validation
- 🌐 **Easy to Customize** - Clean, well-organized code

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Customization

### Colors
Edit the CSS variables in `src/index.css` to change the color scheme:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  /* ... */
}
```

### Content
- Update the brand name in `src/components/Navbar.jsx` and `src/components/Footer.jsx`
- Modify features in `src/components/Features.jsx`
- Update testimonials in `src/components/Testimonials.jsx`
- Change contact information in `src/components/Contact.jsx`

## Structure

```
src/
├── components/
│   ├── Navbar.jsx/css      # Navigation bar
│   ├── Hero.jsx/css        # Hero section
│   ├── Features.jsx/css    # Features showcase
│   ├── Testimonials.jsx/css # Customer testimonials
│   ├── Contact.jsx/css     # Contact form
│   └── Footer.jsx/css      # Footer
├── App.jsx                 # Main app component
├── App.css                 # Global styles
├── main.jsx               # App entry point
└── index.css              # CSS variables and reset
```

## Technologies Used

- React 18
- Vite
- CSS3 with modern features
- Google Fonts (Inter)

## License

MIT License - Feel free to use this template for your projects!

# 🏆 Seed Track 2025 - Event Registration Website

![Seed Track 2025](https://img.shields.io/badge/Event-Seed%20Track%202025-gold?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

> **South India's Biggest Arts and Sports Festival**  
> December 6-8, 2025 | 600+ Students | 20+ Colleges

A modern, fully responsive event registration website featuring smooth GSAP animations, dynamic modal registration system, and seamless user experience.

---

## 📋 Table of Contents

- [Features](#-features)
- [Live Demo](#-live-demo)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Event Categories](#-event-categories)
- [Animation Details](#-animation-details)
- [Responsive Design](#-responsive-design)
- [Customization](#-customization)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## ✨ Features

### 🎨 **Modern UI/UX**

- Clean, professional design with dark theme
- 19 uniquely colored event cards
- Floating modals with colored borders and shadows
- Hidden scrollbars with smooth scrolling
- Custom favicon with trophy icon

### 🎬 **GSAP Animations**

- 120+ professional animations throughout the site
- Scroll-triggered entrance animations
- Smooth hover interactions
- Card lift effects with icon rotation
- Modal entrance/exit animations
- Form field cascade animations
- 60fps performance with GPU acceleration

### 📱 **Fully Responsive**

- Mobile-first design approach
- 3 responsive breakpoints (≤480px, ≤768px, ≥769px)
- Event cards: 1 column (mobile) → 2 columns (tablet/desktop)
- Optimized typography and spacing for all devices
- Touch-friendly interactions

### 🎫 **Dynamic Registration System**

- Color-coordinated modals for each event
- QR code payment integration
- Real-time form validation
- Accommodation add-on option (₹399)
- Transaction ID tracking
- Non-participant registration form

### ⚡ **Performance Optimized**

- Hardware-accelerated animations
- Optimized asset loading
- Smooth 60fps scrolling
- Minimal dependencies
- Fast page load times

---

## 🌐 Live Demo

[**View Live Demo**](#) _(Add your deployed URL here)_

**Preview Screenshots:**

| Hero Section                   | Event Cards                      | Registration Modal               |
| ------------------------------ | -------------------------------- | -------------------------------- |
| ![Hero](docs/hero-preview.png) | ![Cards](docs/cards-preview.png) | ![Modal](docs/modal-preview.png) |

---

## 🛠️ Tech Stack

| Technology            | Purpose                           |
| --------------------- | --------------------------------- |
| **HTML5**             | Semantic markup and structure     |
| **CSS3**              | Styling, Grid layout, Animations  |
| **JavaScript (ES6+)** | Dynamic interactions and logic    |
| **GSAP 3.12.5**       | Professional-grade animations     |
| **ScrollTrigger**     | Scroll-based animation triggers   |
| **ScrollToPlugin**    | Smooth anchor link scrolling      |
| **Google Fonts**      | Josefin Sans & Manrope typography |

---

## 📦 Installation

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Local server (Python, Node.js, or Live Server)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/seed-track-2025.git
   cd seed-track-2025
   ```

2. **Start a local server**

   **Using Python:**

   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Using Node.js (http-server):**

   ```bash
   npx http-server -p 8000
   ```

   **Using VS Code Live Server:**

   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

3. **Open in browser**
   ```
   http://localhost:8000
   ```

---

## 🚀 Usage

### For Event Participants

1. **Browse Events**: Scroll through 19 available events
2. **Click "REGISTER NOW"**: Opens color-coordinated modal
3. **Scan QR Code**: Complete payment via QR code
4. **Fill Form**: Enter team/participant details
5. **Submit**: Receive confirmation message

### For Non-Participants

1. **Scroll to Bottom**: Find non-participant registration form
2. **Choose Type**: With/Without accommodation
3. **Complete Payment**: Follow QR code instructions
4. **Submit Form**: Get instant confirmation

---

## 📂 Project Structure

```
seed-track-2025/
├── index.html              # Main HTML file
├── style.css               # All CSS styles and responsive design
├── script.js               # JavaScript logic and GSAP animations
├── favicon.svg             # Custom trophy favicon
├── Images/                 # Hero section images
│   ├── seed track.png
│   ├── seed circle.png
│   ├── seed trophy.png
│   └── SEED LOGO.png
├── placeholders/           # QR code payment images (19 events)
│   ├── qr-football.png
│   ├── qr-volleyball.png
│   ├── qr-throwball.png
│   └── ... (16 more)
├── GSAP-ANIMATIONS-README.md    # Animation documentation
├── RESPONSIVE-DESIGN-README.md  # Responsive design guide
└── README.md               # This file
```

---

## 🎯 Event Categories

### 🏅 Sports Events (12)

| Event            | Entry Fee | Prize Pool                 | Teams |
| ---------------- | --------- | -------------------------- | ----- |
| **Football**     | ₹2,500    | 1st: ₹13,000 / 2nd: ₹6,000 | 16    |
| **Volleyball**   | ₹1,500    | 1st: ₹6,000 / 2nd: ₹3,000  | 8     |
| **Throwball**    | ₹1,500    | 1st: ₹6,000 / 2nd: ₹3,000  | 8     |
| **3's Football** | ₹1,000    | 1st: ₹4,000 / 2nd: ₹2,500  | 8     |
| **Badminton**    | ₹1,000    | 1st: ₹3,000 / 2nd: ₹2,000  | 8     |
| **Tug of War**   | ₹1,000    | 1st: ₹3,000 / 2nd: ₹2,000  | 8     |
| **Carroms**      | ₹250      | ₹1,000                     | 8     |
| **Chess**        | ₹250      | ₹1,000                     | -     |
| **Quiz**         | ₹250      | ₹1,000                     | -     |
| **Ballout**      | ₹250      | 1st: ₹1,000 / 2nd: ₹750    | -     |
| **Shootout**     | ₹250      | 1st: ₹1,000 / 2nd: ₹750    | -     |
| **E-Sports**     | ₹250      | ₹750                       | 8     |

### 🎨 Arts Events (7)

| Event              | Entry Fee | Prize Pool                | Teams |
| ------------------ | --------- | ------------------------- | ----- |
| **Dance Trophy**   | ₹3,000    | 1st: ₹6,000 / 2nd: ₹4,000 | 8     |
| **Fashion Trophy** | ₹4,000    | 1st: ₹7,500 / 2nd: ₹5,000 | 8     |
| **Product Design** | ₹2,500    | ₹10,000                   | 16    |
| **Face Painting**  | ₹1,000    | 1st: ₹3,000 / 2nd: ₹2,000 | 8     |
| **Clay Modelling** | ₹750      | 1st: ₹2,500 / 2nd: ₹1,500 | 8     |
| **Sketching**      | ₹250      | 1st: ₹1,000 / 2nd: ₹750   | 8     |
| **Pixography**     | ₹250      | -                         | -     |

---

## 🎬 Animation Details

### Hero Section

- Logo: Elastic bounce with rotation
- Text: Staggered back.out animation
- Duration: 1.2-1.5s

### Event Cards (19 cards)

- **Entrance**: Scroll-triggered slide + scale + rotation
- **Hover Effects**:
  - Card lifts 10px with enhanced shadow
  - Icon spins 360° with scale 1.2
  - Button arrow slides right 5px
- **Stagger**: 0.1s per group of 4 cards

### Registration Modal

- **Opening**:
  - Scale 0.5 → 1.0
  - Rotation -10° → 0°
  - Back.out(1.7) easing
- **QR Code**: Smooth fade + scale (0.9 → 1.0)
- **Form Fields**: Cascade with 0.1s stagger
- **Submit Success**: Green color transition + scale pulse

### Micro-Interactions

- Prize badges: Lift 3px on hover
- Form inputs: Scale 1.02 + enhanced shadow on focus
- Modal close: Rotate 90° + scale 1.2 on hover
- Smooth scroll: 1.5s with power3.inOut easing

**See [GSAP-ANIMATIONS-README.md](GSAP-ANIMATIONS-README.md) for complete documentation**

---

## 📱 Responsive Design

### Breakpoints

| Device            | Width   | Layout            |
| ----------------- | ------- | ----------------- |
| **Mobile**        | ≤480px  | 1 column grid     |
| **Tablet**        | ≤768px  | 2 column grid     |
| **Desktop**       | ≥769px  | 2 column grid     |
| **Large Desktop** | ≥1024px | Optimized spacing |

### Responsive Features

- Fluid typography (2rem → 1.4rem on mobile)
- Proportional spacing and padding
- Touch-optimized buttons (min 44px)
- Adaptive modal sizing (98% width on mobile)
- Reduced animations on smaller screens

**See [RESPONSIVE-DESIGN-README.md](RESPONSIVE-DESIGN-README.md) for detailed guide**

---

## 🎨 Customization

### Update Event Details

Edit the `eventData` array in `script.js`:

```javascript
const eventData = [
  { name: "YOUR_EVENT", fee: "AMOUNT", qr: "qr-yourEvent.png" },
  // ... add more events
];
```

### Change Colors

Event cards use 19 unique colors in `style.css`:

```css
.box-1 {
  /* Football - Red */
}
.box-2 {
  /* Volleyball - Orange */
}
/* ... modify colors as needed */
```

### Replace QR Codes

1. Generate your event QR codes
2. Replace files in `placeholders/` folder
3. Name them matching the `eventData` array (e.g., `qr-football.png`)

### Customize Animations

Modify timing and effects in `script.js`:

```javascript
gsap.from(".element", {
  duration: 1, // Change duration
  ease: "power2", // Change easing
  delay: 0.5, // Add delay
});
```

---

## 🌍 Browser Support

| Browser       | Version | Support |
| ------------- | ------- | ------- |
| Chrome        | ≥90     | ✅ Full |
| Firefox       | ≥88     | ✅ Full |
| Safari        | ≥14     | ✅ Full |
| Edge          | ≥90     | ✅ Full |
| Mobile Safari | ≥14     | ✅ Full |
| Chrome Mobile | ≥90     | ✅ Full |

**Note:** GSAP 3.12.5 provides excellent cross-browser compatibility

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Commit your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. Push to branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. Open a Pull Request

### Contribution Guidelines

- Follow existing code style
- Test on multiple browsers
- Update documentation if needed
- Add comments for complex logic

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Seed Track 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 📞 Contact

**Seed Track 2025 Team**

- 📧 Email: seedtrack2025@example.com _(Update with actual email)_
- 🌐 Website: [www.seedtrack2025.com](#) _(Update with actual URL)_
- 📱 Instagram: [@seedtrack2025](#) _(Update with actual handle)_
- 📘 Facebook: [Seed Track 2025](#) _(Update with actual page)_

---

## 🙏 Acknowledgments

- **GSAP** by GreenSock for amazing animation library
- **Google Fonts** for Josefin Sans and Manrope typography
- Event organizers and participants of Seed Track 2025
- All contributors and supporters

---

## 📊 Statistics

- **19** Event Categories
- **120+** GSAP Animations
- **600+** Expected Participants
- **20+** Participating Colleges
- **3** Days of Festival Fun
- **60fps** Smooth Performance

---

## 🚀 Deployment

### Deploy to GitHub Pages

1. Push code to GitHub
2. Go to Repository Settings → Pages
3. Select branch: `main` / folder: `root`
4. Click Save
5. Access at: `https://yourusername.github.io/seed-track-2025/`

### Deploy to Netlify

1. Connect GitHub repository
2. Build command: (leave empty for static site)
3. Publish directory: `/`
4. Click Deploy

### Deploy to Vercel

1. Import GitHub repository
2. Framework Preset: Other
3. Click Deploy

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

Made with ❤️ by the Seed Track 2025 Team

**[Back to Top](#-seed-track-2025---event-registration-website)**

</div>

# 🎓 Ocean Academy High School Website

Modern, responsive, and feature-rich website for Ocean Academy High School, located in Caye Caulker, Belize, Central America.

![Ocean Academy](https://img.shields.io/badge/React-18.3-blue?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap)

---

## 🌟 Features

- ✅ **Hero Slider** - Animated image carousel with smooth transitions and overlay text effects
- ✅ **Animated Statistics** - Counter animation from 0 to target numbers (students, teachers, staff, years)
- ✅ **Admissions Section** - Integrated Google Forms modal for online applications
- ✅ **Academic Programs** - Form I-IV course listings with transparent glassmorphism cards
- ✅ **Contact Page** - Interactive Google Maps integration with contact form
- ✅ **Smooth Scroll Navigation** - One-page design with smooth scrolling between sections
- ✅ **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- ✅ **Modern UI/UX** - Framer Motion animations and Bootstrap components

---

## 🛠️ Technologies Used

### Core

- **React 18.3** - JavaScript library for building user interfaces
- **Vite 5.4** - Next-generation frontend tooling
- **Bootstrap 5.3** - CSS framework for responsive design
- **React Bootstrap** - Bootstrap components as React components

### Libraries & Tools

- **Framer Motion** - Animation library for smooth transitions
- **React Icons** - Icon library (Font Awesome icons)
- **Google Maps Embed API** - Interactive map integration
- **Google Forms** - Embedded application forms

---

## 📂 Project Structure

```
ocean-academy/
├── public/
│   └── Images/              # Slider images and logo
│       ├── Ocean_Academy_High_School_logo.png
│       ├── Ocean_Academy_High_School_Slider_1.jpg
│       ├── Ocean_Academy_High_School_Slider_2.jpg
│       └── Ocean_Academy_High_School_Slider_3.jpg
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx       # Navigation bar with smooth scroll
│   │   ├── Hero.jsx         # Hero slider section
│   │   ├── Hero.css         # Hero slider styles
│   │   ├── Stats.jsx        # Animated statistics section
│   │   ├── Admissions.jsx   # Admissions info + Google Form modal
│   │   ├── Academics.jsx    # Academic programs (Form I-IV)
│   │   ├── Contact.jsx      # Contact form + Google Maps
│   │   └── Footer.jsx       # Footer with social links
│   ├── App.jsx              # Main application component
│   ├── App.css              # Global styles
│   ├── main.jsx             # Application entry point
│   └── index.css            # Base CSS
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
└── vite.config.js           # Vite configuration
```

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**

```bash
   git clone https://github.com/yourusername/ocean-academy-website.git
   cd ocean-academy-website
```

2. **Install dependencies**

```bash
   npm install
```

3. **Run development server**

```bash
   npm run dev
```

4. **Open in browser**

```
   http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

---

## 📱 Sections Overview

### 1. **Hero / Home**

- Animated slider with 3 slides
- Overlay text with Framer Motion animations
- Automatic slide transition (5 seconds)
- Custom navigation arrows and indicators

### 2. **Statistics**

- Animated counter from 0 to target value
- 4 stat cards: Students, Teachers, Staff, Years
- Gradient background with glassmorphism effect
- Hover animations (card lifts on hover)

### 3. **Admissions**

- Online application form (Google Forms modal)
- Embedded YouTube video
- Application deadlines and scholarship info
- Contact information

### 4. **Academics**

- Course listings for Form I through Form IV
- Transparent cards with glassmorphism
- Comprehensive subject lists
- Elective programs (P.E., Talent)

### 5. **Contact**

- Interactive Google Maps (Ocean Academy location)
- Contact form (Name, Email, Comments)
- School address and phone number
- Form validation

### 6. **Footer**

- Facebook social link
- Copyright information
- Hover effect on social icon

---

## 🎨 Key Features Explained

### Animated Hero Slider

```jsx
// Framer Motion animation on slide change
initial={{ opacity: 0, x: -100 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8 }}
```

### Counter Animation

```javascript
// Animates from 0 to target value (e.g., 130 students)
// Uses setInterval with 60 steps over 2 seconds
// IntersectionObserver triggers animation when section is visible
```

### Modal for Google Forms

```jsx
// Bootstrap Modal opens on click
<Modal show={showModal} onHide={handleClose} size="xl">
  <iframe src="google-forms-url" />
</Modal>
```

### Smooth Scroll Navigation

```javascript
// Scrolls smoothly to section on nav link click
element.scrollIntoView({ behavior: "smooth" });
```

---

## 📸 Screenshots

### Desktop View

![Desktop Hero](screenshots/desktop-hero.png)
![Desktop Stats](screenshots/desktop-stats.png)

### Mobile View

![Mobile](screenshots/mobile-view.png)

---

## 🌐 Live Demo

Visit the live website: [Ocean Academy High School](https://your-domain.com)

---

## 📝 Configuration

### Update School Information

- **Logo**: Replace `/public/Images/Ocean_Academy_High_School_logo.png`
- **Slider Images**: Replace `/public/Images/Ocean_Academy_High_School_Slider_*.jpg`
- **Statistics**: Edit `targetCounts` in `Stats.jsx`
- **Google Form**: Update `src` URL in `Admissions.jsx`
- **Google Maps**: Update `src` URL in `Contact.jsx`

### Update Content

- **School Name**: Search and replace "Ocean Academy" in all files
- **Contact Info**: Edit `Contact.jsx` (address, phone)
- **Facebook Link**: Edit `Footer.jsx`

---

## 🐛 Known Issues

- None currently reported

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Developer

Developed with ❤️ by **Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🏫 About Ocean Academy High School

Ocean Academy High School is located in Caye Caulker, Belize, Central America. Established in 1993, the school provides quality education to students from Form I through Form IV.

**Contact Information:**

- 📍 Ocean Academy Drive, Caye Caulker, Belize
- 📞 (501) 226-0321
- 🌐 Facebook: [Ocean Academy Belize](https://www.facebook.com/oceanacademybelize)

---

## ⭐ Acknowledgments

- Bootstrap team for the amazing CSS framework
- Framer Motion for smooth animations
- React Icons for the icon library
- Unsplash for placeholder images (if used)

---

**Made with React ⚛️ | Powered by Vite ⚡**

```

---

## 📸 Screenshots Klasörü Oluştur (Opsiyonel)

Projenin kök klasöründe `screenshots` klasörü oluştur ve ekran görüntüleri ekle:
```

ocean-academy/
├── screenshots/
│ ├── desktop-hero.png
│ ├── desktop-stats.png
│ └── mobile-view.png
└── README.md

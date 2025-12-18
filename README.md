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

<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 40 24" src="https://github.com/user-attachments/assets/b72ab904-c182-4e78-a9c8-5b4af0dea07a" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 40 44" src="https://github.com/user-attachments/assets/bb85681e-5dfb-4e6f-9444-df2b067cc6a1" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 41 17" src="https://github.com/user-attachments/assets/867a1e63-dff2-44ff-8ec7-11a500d284c6" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 41 01" src="https://github.com/user-attachments/assets/ff7db739-5691-4cf9-b598-79e2aaea64aa" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 41 51" src="https://github.com/user-attachments/assets/8ac56c5a-e2fe-443f-8c64-82dfc1f2de06" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 42 08" src="https://github.com/user-attachments/assets/e2e64b69-b50d-4825-a809-6e0a288c588f" />
<img width="1906" height="1002" alt="Ekran Resmi 2025-12-18 01 42 20" src="https://github.com/user-attachments/assets/d1f575f0-b268-4ac8-af5f-4b768ece8627" />


### Mobile View

<img width="1206" height="2622" alt="IMG_2239" src="https://github.com/user-attachments/assets/ad2e597c-6fa3-4e4b-bc43-1b8f5189bfc4" />
<img width="1206" height="2622" alt="IMG_2240" src="https://github.com/user-attachments/assets/eb1d918f-41fc-4576-93eb-0e8eb3698003" />
<img width="1206" height="2622" alt="IMG_2241" src="https://github.com/user-attachments/assets/2993d85c-4858-44c9-ac81-e6fbb7c86c4b" />
<img width="1206" height="2622" alt="IMG_2242" src="https://github.com/user-attachments/assets/cc0768c0-8a87-4cca-8ee0-15221690820c" />
<img width="1206" height="2622" alt="IMG_2243" src="https://github.com/user-attachments/assets/22fe6f8e-05fc-4c8d-96c8-5cff8b866449" />
<img width="1206" height="2622" alt="IMG_2244" src="https://github.com/user-attachments/assets/a0c605bd-ac15-45e1-ad2d-3fa8b97e8bbf" />
<img width="1206" height="2622" alt="IMG_2245" src="https://github.com/user-attachments/assets/f4174e4e-8289-445c-ba6c-6867fe6464f1" />
<img width="1206" height="2622" alt="IMG_2248" src="https://github.com/user-attachments/assets/ba0b8226-3876-4739-8a86-d474616476fc" />
<img width="1206" height="2622" alt="IMG_2249" src="https://github.com/user-attachments/assets/6eef3ebf-8bd9-4dd5-aae1-8900487267e7" />
<img width="1206" height="2622" alt="IMG_2250" src="https://github.com/user-attachments/assets/a377f7ea-6b8a-4d2e-a341-ed929f736fb4" />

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

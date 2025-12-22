Sable Landing Page (Frontend)

A modern, responsive landing page inspired by Sable, built using HTML, CSS, JavaScript, GSAP, ScrollTrigger, and Swiper.js.
This project focuses on advanced scroll-based animations, smooth interactions, and clean UI/UX with full mobile responsiveness.

🚀 Live Preview
https://

📌 Features

Fully responsive layout (desktop, tablet, mobile)
GSAP animations (letter, word & card animations)
ScrollTrigger pin & scrub animations (desktop only)
Mobile-optimized experience (no pinning on small screens)
Swiper.js slider with:
Centered slides
Partial previous/next slide visibility
Auto-slide with hover pause
Smooth scrolling for desktop
Clean semantic HTML structure
Optimized animation performance

🛠️ Tech Stack

HTML5
CSS3
JavaScript (ES6)
GSAP 3
ScrollTrigger
Swiper.js
Font Awesome
CDN-based setup (no build tools required)

📂 Project Structure
/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── (all assets)
└── README.md

🎬 Animations Overview

Text Animations
Letter-by-letter animation for numeric headings
Word-by-word animation for descriptive text
Staggered fade-up effects
Scroll Animations

Desktop:
Section pinning
Scrub-based motion
Slow scrolling effect

Mobile:
Animations disabled
Clean static UI
Card Animations
Left cards slide from left
Right cards slide from right
Icons animate after card settles
Slider
Swiper slider with drag support
Centered active slides
Auto-play enabled
Pauses on hover
Fully responsive

📱 Responsive Behavior
Device	Behavior
Desktop	Full GSAP animations, pinning, smooth scroll
Tablet	Reduced motion
Mobile	No pin, no heavy animation, static UI

Implemented using:

ScrollTrigger.matchMedia({
  "(min-width: 1024px)": () => {
    // animations
  }
});

⚡ Smooth Scrolling (Desktop Only)

Implemented using GSAP ticker or native CSS:

html {
  scroll-behavior: smooth;
}


OR GSAP-based smooth scroll logic for advanced control.

📦 External Libraries (CDN)
<!-- GSAP -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

<!-- Swiper -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">

🧠 Best Practices Used
No animation on mobile for performance
will-change usage minimized
Images optimized
Scripts loaded at end of body
Clean class naming (_ instead of -)
Reusable animation logic

🔮 Future Improvements

Convert to React / Next.js
Add Lazy Loading
Improve accessibility (ARIA)
SEO optimization
Lighthouse performance tuning

📜 License

This project is for educational and portfolio purposes only.
All brand assets belong to their respective owners.

👤 Author

Zubeir Ali
Frontend Developer
2+ years experience
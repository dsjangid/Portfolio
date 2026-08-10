# Emergent AI Master Prompt: Light-Themed Engineering Portfolio Website

Copy and paste the exact prompt below into **Emergent AI** (or any AI web generator like Bolt, v0, or Lovable) to generate a state-of-the-art, feature-packed personal engineering portfolio website.

---

```markdown
Role & System Instructions:
You are an expert Principal Frontend Engineer and UX Developer. Build a modern, light-themed, feature-rich personal engineering portfolio website for a Full-Stack Systems Developer & Embedded Firmware Engineer.

Design Aesthetic (LIGHT THEME FIRST):
- Background: Soft, clean light neutral palette (#F8FAFC, #FFFFFF, with subtle slate gradients #F1F5F9).
- Text: Crisp, high-contrast dark slate (#0F172A primary, #475569 secondary).
- Accents: Dynamic Indigo/Blue (#2563EB), Emerald Green (#10B981) for live status/verified badges, and Violet (#7C3AED).
- Glassmorphism & UI: Subtle frosted glass borders (1px solid rgba(226, 232, 240, 0.8)), soft elevated drop-shadows (0 10px 30px -10px rgba(0,0,0,0.05)), micro-hover animations, rounded pill tags, and sleek typography (Inter / Plus Jakarta Sans).
- Dark Mode: Default theme is LIGHT mode, but include a smooth dark mode toggle switch in the navbar.

Data & Content Architecture (IMPORTANT FOR EASY EDITING):
- Separate all user content (Bio, Skills, Projects, Experience, Services, Contact info) into a clean, modular JSON schema (`portfolio_data.json`) or structured config object so that personal details can be updated easily at any time without changing layout code.

Required Interactive Sections & Features:

1. Navigation Bar (Sticky & Frosted Glass):
   - Logo / Name mark (`<DJ />`) + Live status indicator dot (Emerald green "Available for Hire").
   - Navigation links: About, Skills, Projects, Hardware Lab, Services & Estimator, Experience, Contact.
   - Quick Action: "GitHub" link, "Download Resume" CTA button, and Light/Dark theme toggle.

2. Hero Section (Light & Impactful):
   - Auto-rotating role badge ("Full-Stack Systems Developer", "Embedded Firmware Engineer", "IoT Developer").
   - Headline: "Hi, I'm Divyansh Jangid. I build high-performance web applications & intelligent MCU firmware."
   - Quick tech stack pills (React, Next.js, Bare-Metal C/C++, ESP32, STM32, Python FastAPI, PostgreSQL).
   - Dynamic Call-To-Action buttons ("Explore Projects" smooth scroll & "Chat on WhatsApp").
   - Live metrics row: 6+ Verified Repos, 8.4 CGPA, 100+ B2B Prospects Reached, 100% Tested Code.

3. Tech Stack Matrix (Filterable):
   - Filter pills: [All Skills, Web & Frontend, Backend & APIs, Embedded & IoT, Dev Tools].
   - Cards display skill icon, proficiency progress bar, level tag, and hardware/software protocol tooltips.

4. Projects Showcase (Filterable Grid + Interactive Modal):
   - Filter pills: [All, Embedded & IoT, Full-Stack Web, PWA & Mobile, Automation & Tools].
   - Cards include project thumbnail, tech chips, live metric badge, GitHub link, Live/Wokwi demo link, and a "View Details" button.
   - Project Details Modal: Pop-up overlay with deep architectural summary, problem-solution breakdown, and embedded preview placeholder.

5. Standout Feature: Live Hardware Telemetry Simulator:
   - Live interactive widget simulating an ESP32 MQTT Telemetry Hub.
   - Real-time animated canvas chart for Temperature, Humidity, and Voltage readings.
   - Control buttons: Toggle Virtual Relay #1, change sample rate (1s vs 3s), trigger test alarm.
   - Live JSON stream box displaying raw formatted MQTT payloads.

6. Client Services & Interactive Project Estimator:
   - Service cards: Custom Business Websites, Full-Stack SaaS Apps, IoT Firmware & Hardware Prototypes.
   - Interactive Cost & Timeline Estimator: Select category & optional add-ons (WhatsApp Integration, Admin Dashboard, PWA Offline Support) to dynamically compute budget range & delivery timeframe with a "Request Quote on WhatsApp" button.

7. Experience & Credentials Timeline:
   - Cards for JECRC Foundation B.Tech ECE (8.4 CGPA), Cisco Networking Academy Certification, IBM Cloud Certification, and Google Gemini Certification.

8. Contact & Connect Section:
   - Direct contact info (Jaipur, India; Email: dsj654@gmail.com; Direct WhatsApp: +91 9828284838).
   - Contact form pre-configured to open direct WhatsApp chat with structured subject lines.

9. Mobile Responsiveness:
   - 100% responsive for all mobile, tablet, and desktop viewports.
```

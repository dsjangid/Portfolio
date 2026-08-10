# Personal Portfolio Technical Specification & Blueprint

## 🌟 Overview
This document outlines the architectural blueprint, design system, component breakdown, and feature matrix for Divyansh Jangid's personal portfolio website.

The website is engineered with a **Light-Theme First** aesthetic, featuring clean typography, glassmorphic card elements, subtle shadows, and interactive components showcasing both **Full-Stack Web Engineering** and **Embedded Systems / IoT Firmware Architecture**.

---

## 🎨 Design System & Color Palette (Light Theme Primary)

| Element | Color Code / Value | Usage Description |
| :--- | :--- | :--- |
| **Primary Background** | `#F8FAFC` (Slate 50) | Clean, bright, low-strain main page background |
| **Card & Container BG** | `#FFFFFF` (Pure White) | Elevated surfaces with subtle border shadow |
| **Frosted Glass Header** | `rgba(255, 255, 255, 0.85)` | Sticky header with `backdrop-filter: blur(12px)` |
| **Borders & Dividers** | `#E2E8F0` (Slate 200) | Crisp 1px borders defining section cards |
| **Primary Text** | `#0F172A` (Slate 900) | High contrast, legible headings & titles |
| **Secondary Text** | `#475569` (Slate 600) | Body paragraphs, descriptions, metadata |
| **Accent Primary (Blue)** | `#2563EB` (Blue 600) | Buttons, active filters, primary branding |
| **Accent Success (Emerald)**| `#10B981` (Emerald 500) | "Available for Hire" status dot, verified badges |
| **Accent Purple (Violet)** | `#7C3AED` (Violet 600) | Code tags, hardware chip highlights, special metrics |

---

## 🧩 Component & Feature Matrix

### 1. Header & Navigation Component
- **Left**: Logo mark (`<DJ />`) + Live status dot (`🟢 Available for Remote Roles / Freelance`).
- **Center**: Navigation Links (About, Skills, Projects, Hardware Lab, Services, Contact).
- **Right**: Light/Dark Theme Switcher + "Resume" PDF button.

### 2. Hero Section
- **Dynamic Role Badge**: Auto-rotating text (e.g. `Full-Stack Systems Developer`, `Embedded Firmware Engineer`, `IoT Developer`).
- **Bio Tagline**: Highlighting dual expertise in scalable web architectures and bare-metal MCU firmware.
- **Key Metrics Row**:
  - `6+` Verified Repositories
  - `8.4` CGPA (ECE '26)
  - `100+` Outreach Prospects Reached
  - `100%` Tested & Verified Code
- **CTA Actions**: "View Projects" (Scrolls to `#projects`) + "Chat on WhatsApp" (Direct launch).

### 3. Interactive Tech Stack Matrix
- **Category Filter Pills**: `All`, `Full-Stack & Web`, `Embedded Systems & IoT`, `Databases & APIs`, `Dev Tools`.
- **Skill Cards**: Displays icon, proficiency percentage bar, experience level, and key protocols (MQTT, I2C, SPI, REST, JWT, FreeRTOS).

### 4. Interactive Projects Showcase & Detail Modal
- **Filter Pills**: `All`, `Embedded & IoT`, `Full-Stack Web`, `PWA & Mobile`, `Automation`.
- **Card Elements**:
  - Project Title & Category Badge
  - High-resolution screenshot / diagram placeholder
  - Metric Tag (e.g., "94.4% Accuracy", "100% Mobile Optimized")
  - Concise Description & Tech Stack Chips
  - Interactive Action Links: `GitHub Repo`, `Live Demo / Wokwi`, and `View Details`.
- **Project Modal**: Displays complete architectural overview, challenges overcome, code snippets, and embedded preview iframe placeholder.

### 5. Standout Feature: Live Hardware & IoT Telemetry Simulator
- An interactive component allowing visitors to test Divyansh's firmware logic right in the browser!
- **Features**:
  - Simulated ESP32 telemetry feed (Live updating SVG chart for Temp/Humidity/Voltage).
  - Control Panel: Toggle virtual relays, change sensor poll rate (1s to 5s), trigger emergency stop.
  - Live JSON Stream Inspector: Real-time window showing formatted MQTT/WebSocket payload packets.

### 6. Service & Freelance Project Estimator
- Interactive calculator where prospective B2B clients or recruiters can select:
  - **Project Category**: Business Website, Custom SaaS Application, IoT Hardware Prototype.
  - **Add-on Options**: Custom Admin Dashboard, WhatsApp Automation, API Integration.
  - **Output**: Instant estimated budget range & delivery timeline + "Request Official Quote" button.

### 7. Experience & Education Timeline
- Switchable tabs between **Education & Certifications** and **Key Achievements**.
- Cards for JECRC B.Tech ECE, Cisco Networking Academy Certification, IBM Cloud Certification, and Google Gemini Certification.

### 8. Contact & Social Hub
- Pre-filled message contact form.
- Direct WhatsApp chat link pre-configured with personalized greetings.
- Social links: GitHub, LinkedIn, Email.

---

## 📁 File Structure

```
Desktop/port_web/
├── EMERGENT_PROMPT.md    # Master Prompt to generate in Emergent / Bolt / v0
├── PORTFOLIO_SPEC.md     # Technical Specification (This File)
├── portfolio_data.json   # 🔑 Editable Personal Data File (Bio, Projects, Skills, Links)
├── index.html            # Main HTML layout
├── styles.css            # Light-Theme First CSS Styling System
├── app.js                # Interactive logic (Filtering, Telemetry Simulator, Modal, Estimator)
└── README.md             # Setup & Customization Guide
```

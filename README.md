# 🚀 Modern Full-Stack Portfolio

A high-end, responsive portfolio website built for **Sameer Sahu**, a Full-Stack Developer specializing in React, AI/ML tools, and polished web experiences. This project features a sleek "Electric Blue & Charcoal" aesthetic with smooth animations and a focus on performance.

## ✨ Features

- **Terminal Preloader**: A developer-centric typing animation that simulates a system boot-up sequence.
- **Dynamic Theming**: Custom "Electric Blue" (`#00f2ff`) color palette with dark charcoal backgrounds.
- **Interactive UI**: Powered by **Framer Motion** for scroll-triggered animations, SVG path drawing, and smooth transitions.
- **Responsive Design**: Optimized for mobile, tablet, and desktop using Tailwind's mobile-first utility classes.
- **Project Showcase**: Detailed grid displaying full-stack and AI projects with live demos and GitHub links.
- **Direct Contact**: Integrated contact form and quick-action links for Email, Phone, LinkedIn, and GitHub.
- **Optimized Performance**: Built with **Vite** for lightning-fast development and optimized production builds.

## 🛠️ Tech Stack

- **Frontend**: React (Vite + SWC), Tailwind CSS, Framer Motion
- **Icons**: Lucide React
- **Typography**: Syne (Headers), Architects Daughter (Decorative Handwriting)
- **Deployment**: GitHub Actions (CI/CD) to GitHub Pages

## 📂 Project Structure

- `src/components/`: Modular React components (Hero, About, Projects, Contact, Footer, etc.)
- `src/data.js`: Central source of truth for all portfolio content (Personal info, projects, skills).
- `src/index.css`: Global styles and Tailwind custom variables.
- `tailwind.config.js`: Custom theme extensions (fonts, colors, animations).

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/sameer-sahu25/portfolio-web.git
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 📧 Contact Form Setup

The contact form is powered by **EmailJS**. To enable email forwarding to your Gmail:

1.  **Sign up** at [EmailJS](https://www.emailjs.com/).
2.  **Add a Service**: Link your Gmail account.
3.  **Create a Template**:
    -   Use `{{user_name}}`, `{{user_email}}`, and `{{message}}` as variables in your template.
4.  **Update `.env`**: Copy your `SERVICE_ID`, `TEMPLATE_ID`, and `PUBLIC_KEY` into the `.env` file in the root directory.

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## 📬 Connect

- **Email**: sameer.sahu989826@gmail.com
- **LinkedIn**: [Sameer Sahu](https://www.linkedin.com/in/sameer-sahu-303449354)
- **GitHub**: [@sameer-sahu25](https://github.com/sameer-sahu25)
- **Phone**: +91 8962553446

---
Built with ❤️ by Sameer Sahu

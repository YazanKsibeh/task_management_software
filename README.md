# Task Management Software - Landing Page

A clean, modern landing page for a task management software built with React.

## 🌐 Live Demo

Visit the live site: [https://yazanksibeh.github.io/task_management_software/](https://yazanksibeh.github.io/task_management_software/)

## Technologies Used

### React + Vite
I chose React because it allows for clean, component-based architecture that makes the code maintainable and scalable.
Each section is its own component, which makes it easy to update or modify individual parts without affecting the rest of the page.

Vite was selected as the build tool because it's fast for development and produces optimized production builds. The hot module replacement makes development a breeze, and the build output is clean and efficient.

### React Icons
For the icons, I'm using `react-icons` which gives access to a wide variety of icon libraries. It's lightweight, easy to use, and provides consistent icon styling across the project.

### CSS3 (Custom Properties, Grid, Flexbox)
I went with plain CSS instead of a CSS framework to have full control over the styling and keep the bundle size small. CSS custom properties (variables) make it easy to maintain consistent colors and spacing throughout the project. Grid and Flexbox handle all the responsive layouts.

## Project Structure

```
task-management-software/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero section with headline, CTA, and dashboard mockup
│   │   ├── Features.jsx       # Three feature cards with circular icon backgrounds
│   │   ├── HowItWorks.jsx     # Three-step process with modern icon design
│   │   ├── Testimonial.jsx    # Customer testimonial with star rating
│   │   └── Footer.jsx         # Footer with links and copyright
│   ├── styles/
│   │   ├── variables.css      # CSS custom properties (colors, shadows, spacing)
│   │   ├── global.css         # Base styles and typography
│   │   ├── layout.css         # Grid and Flexbox layout structures
│   │   └── components.css     # Component-specific styles
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── index.html                 # HTML entry with SEO meta tags
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```



## Design Decisions

### Color Strategy
I used a Deep Indigo (#4C51BF) as the primary color because it conveys trust and professionalism. The color palette is simple and accessible, with high contrast ratios that meet WCAG AA standards.
All colors are defined as CSS custom properties, making it easy to adjust or extend the theme in the future.

### Accessibility Focus
Accessibility was a priority from the start. All interactive elements have proper focus states, icons include descriptive `aria-label` attributes, and the page is fully navigable using just the keyboard. Semantic HTML elements are used throughout to ensure screen readers can properly understand the page structure.

### Responsive Design
The layout uses a mobile-first approach with CSS Grid and Flexbox. Breakpoints are set at 768px (tablet) and 1024px (desktop), ensuring the page looks great on all devices.

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YazanKsibeh/task_management_software.git
```

2. Navigate to the project directory:
```bash
cd task-management-software
```

3. Install dependencies:
```bash
npm install
```

### Running Locally

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` 

## License

MIT License

## Author

Yazan Ksibeh
- Email: yazan_ksibeh@outlook.com
- GitHub: [YazanKsibeh](https://github.com/YazanKsibeh)

---
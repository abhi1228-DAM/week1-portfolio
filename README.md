# Personal Portfolio Website

A responsive portfolio website built with semantic HTML5, CSS3, JavaScript and Three.js. The visual direction uses a light industrial product-design layout with an interactive exploded-view robotics assembly.

## Project goals

- Introduce my background as an Artificial Intelligence and Robotics student.
- Present selected projects accurately, without unsupported performance or research claims.
- Demonstrate semantic HTML, organized CSS, responsive layouts and accessible navigation.
- Add a lightweight interactive 3D robotics scene using Three.js.
- Practice client-side form validation.

## Features

- Semantic HTML5 structure: header, navigation, main, sections and footer.
- Responsive layouts for desktop, tablet and mobile screens.
- Mobile navigation with an accessible expanded state, outside-click and Escape-key handling.
- CSS Grid and Flexbox layouts.
- Three.js exploded-view autonomous rover concept with chassis, wheel modules, drive motors, compute board, battery, camera array, ultrasonic sensors and LiDAR; pointer-based inspection and a CSS fallback.
- Original CSS illustrations for project cards.
- Keyboard-visible focus styles, skip-to-content link and reduced-motion support.
- Contact form with built-in browser validation.

> The contact form is a front-end demonstration. It validates input in the browser but does not send or store messages because no backend service is connected.

> The 3D robot and project graphics are illustrative visualizations, not photographs, project screenshots or claims about measured system performance.

## Technologies

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries and animations)
- JavaScript (navigation, form demonstration and Three.js scene)
- Three.js 0.160.0 (loaded from jsDelivr CDN)
- Google Fonts (Manrope and DM Mono; system-font fallbacks are included)
- Git and GitHub

## Project structure

\`\`\`text
week1-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── variables.css
├── js/
│   ├── navigation.js
│   └── hero-scene.js
├── images/
│   └── .gitkeep
├── README.md
└── .gitignore
\`\`\`

## Run locally

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Start a local web server from the project root, for example:

   \`\`\`bash
   python3 -m http.server 8000
   \`\`\`

4. Visit \`http://localhost:8000\` in a modern browser.

A local server is recommended because the 3D scene uses an ES module. The Three.js library and Google Fonts are loaded from their public CDNs. When the Three.js CDN is unavailable, the hero keeps a CSS illustration fallback.

## Implementation notes

- \`index.html\` contains the page content and semantic structure.
- \`css/variables.css\` stores reusable colors, fonts and layout values.
- \`css/style.css\` contains the main styles, visual system and reusable components.
- \`css/responsive.css\` adjusts navigation, grids, spacing and typography for smaller screens.
- \`js/navigation.js\` controls the mobile menu and contact-form demonstration.
- \`js/hero-scene.js\` creates the interactive 3D robotics scene. Rendering is skipped when reduced motion is preferred.

## Testing checklist

- [ ] Run using the local server instructions above.
- [ ] Open the page in Safari.
- [ ] Test in Chrome or Firefox if available.
- [ ] Resize to desktop, tablet and phone widths.
- [ ] On a narrow screen, open and close the navigation menu.
- [ ] Confirm a navigation link and an outside click close the mobile menu.
- [ ] Press Escape while the mobile menu is open.
- [ ] Move the pointer over the hero scene and confirm the model responds.
- [ ] Test the page with reduced motion enabled.
- [ ] Submit the empty form and confirm browser validation appears.
- [ ] Enter a valid name, email and message, then test the form demonstration.
- [ ] Navigate using the keyboard and check visible focus indicators.
- [ ] Check that all project and social links open the expected pages.

## Screenshots

Add screenshots of the desktop layout and mobile layout to the \`images/\` folder before submission, then update this section with their filenames.

## Project accuracy

Project descriptions are summaries of the work and learning areas. The hero rover is a conceptual 3D assembly inspired by autonomous robotics system architecture. It is not a physical build, exact bill of materials or hardware specification. Project-card artwork is illustrative. No performance results, physical robot builds or research novelty claims are implied.


## Project Documentation

The full assignment documentation, including project overview, objectives, setup instructions, code structure, technical requirement mapping and working screenshots:

[Open Project Documentation](docs/PROJECT_DOCUMENTATION.md)

## Application Screenshots

- [Desktop screenshot](images/portfolio-desktop-final.png)
- [Mobile screenshot](images/portfolio-mobile.png)

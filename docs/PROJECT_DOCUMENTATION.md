# Personal Portfolio Website

## Project Description

A responsive personal portfolio website showcasing skills, projects, and contact information. Built with HTML5, CSS3, and responsive design principles.

The portfolio introduces an Artificial Intelligence and Robotics student, presents selected projects, and links to professional profiles. Its hero section includes an interactive Three.js exploded-view concept of an autonomous mobile robotics platform.

## Project Overview and Objectives

The objective was to build a professional, responsive and accessible personal portfolio that works across desktop, tablet and mobile screens.

The project objectives are to:
- Present education, technical interests, skills and selected projects.
- Demonstrate semantic HTML5 and maintainable external CSS.
- Use CSS Grid, Flexbox and media queries for responsive layouts.
- Provide accessible navigation and visible keyboard focus.
- Include a contact form with browser-side validation.
- Add an interactive 3D robotics visualization using Three.js.

## Features

- Responsive design for mobile, tablet and desktop.
- Semantic HTML5 structure.
- CSS Grid and Flexbox layouts.
- Accessible navigation with a responsive mobile menu.
- Contact form with browser validation.
- Hover effects, transitions and interface animations.
- Interactive Three.js robotics assembly with pointer-based inspection.
- Reduced-motion support and a CSS fallback for the 3D scene.

## Technologies Used

- HTML5
- CSS3 (custom properties, media queries, Grid, Flexbox and transitions)
- JavaScript (navigation, form-validation demonstration and Three.js scene)
- Three.js 0.160.0
- Git and GitHub for version control

## Setup and Installation

1. Install Python 3 and a modern web browser.
2. Clone the repository:

   ```bash
   git clone https://github.com/abhi1228-DAM/week1-portfolio.git
   ```

3. Open the project directory:

   ```bash
   cd week1-portfolio
   ```

4. Start a local HTTP server:

   ```bash
   python3 -m http.server 8000
   ```

5. Open [http://localhost:8000](http://localhost:8000) in a browser.

The 3D scene imports Three.js from jsDelivr and the typography uses Google Fonts. An internet connection is needed for these external resources. A CSS fallback remains available if the Three.js module cannot initialize.

## Code Structure

```text
week1-portfolio/
├── index.html
├── css/
│   ├── variables.css
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── navigation.js
│   └── hero-scene.js
├── images/
│   ├── portfolio-desktop-final.png
│   └── portfolio-mobile.png
├── docs/
│   └── PROJECT_DOCUMENTATION.md
├── README.md
└── .gitignore
```

- `index.html`: semantic page structure and portfolio content.
- `css/variables.css`: shared colors, typography and layout variables.
- `css/style.css`: main visual styles, page components, cards and hero layout.
- `css/responsive.css`: tablet and mobile layout adjustments.
- `js/navigation.js`: mobile navigation and contact-form validation demonstration.
- `js/hero-scene.js`: Three.js model construction, materials, lighting, camera, resizing and pointer interaction.
- `images/`: screenshots of the working application.
- `README.md`: project summary and quick-start notes.

## Screenshots of the Working Application

### Desktop view

Captured at 1440 × 1050 pixels after the desktop layout adjustment.

![Portfolio desktop screenshot](../images/portfolio-desktop-final.png)

### Mobile view

Captured at 390 × 844 pixels.

![Portfolio mobile screenshot](../images/portfolio-mobile.png)

## How the Technical Requirements Were Met

| Requirement | Implementation |
|---|---|
| HTML5 semantic elements | The page uses `header`, `nav`, `main`, `section`, `article`, `form` and `footer`. |
| External CSS | Styles are separated into three external files in `css/`. |
| Responsive design | Media queries adjust navigation, typography, spacing and layout for smaller viewports. |
| CSS Grid and Flexbox | Grid is used for major content layouts; Flexbox is used for navigation, buttons, tags and alignment. |
| Accessible navigation | The mobile menu uses button state attributes, an accessible label, Escape-key handling and link-based closing behaviour. |
| Contact form validation | Required fields, email input type and minimum lengths use browser validation. JavaScript calls the browser validity APIs. |
| Hover effects and animations | Buttons and cards use transitions; the 3D assembly responds to pointer movement. |
| Version control | Project source files are tracked in Git and published in the public GitHub repository. |

## Testing and Verification

The following checks were performed during project preparation:

- JavaScript syntax checks for `js/navigation.js` and `js/hero-scene.js`.
- HTML parser check.
- Duplicate HTML ID check.
- Check for missing local assets referenced by the HTML.
- Local HTTP checks for the homepage, JavaScript module and stylesheets.
- Desktop screenshot capture at 1440 × 1050.
- Mobile screenshot capture at 390 × 844.

These checks verify that the files parse and are served locally. They do not claim complete cross-browser certification or a formal accessibility audit.

## Implementation Notes and Known Limitations

- The contact form is a front-end demonstration. It validates input in the browser but does not send or store messages because no backend service is connected.
- The 3D rover is a conceptual engineering visualization inspired by autonomous mobile robotics architecture. It is not a physical robot build, exact bill of materials or hardware specification.
- Project-card artwork is illustrative, not a measurement or performance claim.
- The Three.js scene and web fonts load from public CDNs.

## Remarks

The main implementation challenge was combining a responsive editorial layout with an interactive 3D scene while preserving usability on smaller screens. Separate CSS and JavaScript files keep the page structure, responsive rules, navigation and 3D model organized.

## Repository

[Open the public GitHub repository](https://github.com/abhi1228-DAM/week1-portfolio)

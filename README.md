# Personal Portfolio Website

A responsive personal portfolio website built with HTML5, CSS3 and a small amount of JavaScript. It introduces my background, technical interests, selected projects and ways to connect.

## Project goals

- Present my background as an Artificial Intelligence and Robotics student.
- Showcase selected learning and development projects.
- Demonstrate semantic HTML, organized CSS, responsive layouts and accessible navigation.
- Practice client-side form validation.

## Features

- Semantic HTML5 structure: header, navigation, main, sections and footer.
- Responsive layouts for desktop, tablet and mobile screens.
- Mobile navigation menu with an accessible expanded state and Escape-key support.
- CSS Grid and Flexbox layouts.
- Keyboard-visible focus styles and a skip-to-content link.
- Contact form with built-in browser validation.
- Reduced-motion preference support.

> The contact form is a front-end demonstration. It validates input in the browser but does not send or store messages because no backend service is connected.

## Technologies

- HTML5
- CSS3 (custom properties, Grid, Flexbox and media queries)
- JavaScript (navigation interaction and form demonstration)
- Git and GitHub

## Project structure

```text
week1-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── variables.css
├── js/
│   └── navigation.js
├── images/
│   └── .gitkeep
├── README.md
└── .gitignore
```

## Run locally

1. Download or clone this repository.
2. Open the `week1-portfolio` folder.
3. Open `index.html` in a modern web browser.

No package installation or build step is required.

## Implementation notes

- `index.html` contains the page content and semantic structure.
- `css/variables.css` stores reusable colors, fonts and layout values.
- `css/style.css` contains the main desktop styles and shared components.
- `css/responsive.css` adjusts navigation, grids, spacing and typography for smaller screens.
- `js/navigation.js` controls the mobile menu and the contact-form demonstration.

## Testing checklist

- [ ] Open the page in Safari.
- [ ] Open the page in Chrome or Firefox if available.
- [ ] Resize the browser to desktop, tablet and phone widths.
- [ ] On a narrow screen, open and close the navigation menu.
- [ ] Confirm a navigation link closes the mobile menu.
- [ ] Press Escape while the mobile menu is open.
- [ ] Submit the empty form and confirm browser validation appears.
- [ ] Enter a valid name, email and message, then test the form demonstration.
- [ ] Navigate using the keyboard and check visible focus indicators.
- [ ] Check that all project and social links open the expected pages.

## Screenshots

Add screenshots of the desktop layout and mobile layout to the repository before submission. Save them in the `images/` folder and update this section with their filenames.

## Project accuracy

Project descriptions are summaries of the work and learning areas. No performance results or research claims are implied.

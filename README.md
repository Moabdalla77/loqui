# Loqui

Loqui is a React-based landing page for a mental wellness and social anxiety support platform. The project presents the product vision, feature highlights, screenshots, testimonials, and contact information through a responsive single-page experience.

Originally built as a static HTML, CSS, and JavaScript website, the application has been migrated to a Vite-powered React codebase while preserving the original visual identity and user-facing behavior.

## Overview

The site is structured as a marketing landing page for the Loqui mobile application. It includes:

- A hero section with product messaging and download call-to-actions
- Product feature and specialty sections
- A screenshots gallery with lightbox preview
- Rotating testimonials
- A contact section and branded footer
- A full-screen overlay navigation menu

## Tech Stack

- React 18
- Vite
- Bootstrap 3
- React Bootstrap
- Custom CSS assets reused from the original project

## Project Structure

```text
.
|-- public/
|   |-- css/
|   |-- fonts/
|   |-- img/
|   `-- data.json
|-- src/
|   |-- components/
|   |-- hooks/
|   |-- styles/
|   |-- App.jsx
|   `-- main.jsx
|-- index.html
|-- package.json
|-- vite.config.js
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

By default, Vite will start a local development server and print the active URL in the terminal.

## Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Creates a production build in the `dist/` directory.

```bash
npm run preview
```

Serves the production build locally for preview.

## Data and Assets

- Static content is stored in `public/data.json`
- Images, fonts, and legacy CSS assets are served from `public/`
- React components consume the JSON data and render the page sections dynamically

## Notes

- The project keeps the original design language while replacing direct DOM manipulation with React state and effects
- Existing styling has been preserved as much as possible to avoid visual regressions during the migration

## License

This project is provided as-is for development and educational use unless a separate license is defined by the project owner.

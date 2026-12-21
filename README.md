# Karlyn's Portfolio

This is the source code for my personal portfolio website, with my projects, work experience and skills.

[Demo](https://karlyn-portfolio.netlify.app/)

## What's on the page

*   **Intro:** Who I am, what I do and how to reach me, next to previews of two projects.
*   **Projects:** A card per project with a poster image, an optional short clip on hover, the stack and a details window with a gallery.
*   **Experience:** A timeline of each role with what I did and the stack I used.
*   **Skills:** Grouped lists, each with one line that points to a project where it's used.
*   **About and Contact:** A short background, email with a copy button, LinkedIn and the CV.

All the text lives in `src/config.ts`, so updating the site usually means editing that one file. Each project there takes a poster image, an optional clip (mp4) and a gallery. Images go in `public/projects/<project>` and the config holds each file's width and height so the page doesn't jump while they load.

## Technologies Used

*   **Framework:** React 19
*   **Build Tool:** Vite
*   **Language:** TypeScript
*   **Styling:** Plain CSS in `src/index.css`, with the colors, fonts and spacing as CSS variables at the top
*   **Animation:** Motion (`framer-motion`). Everything stays still when the system asks for reduced motion
*   **Icons:** Lucide (`lucide-react`)
*   **Fonts:** Bricolage Grotesque, Geist and Geist Mono, self-hosted through `@fontsource`

## Checks

```bash
npm run lint
npm run build
```

A GitHub Actions workflow (`.github/workflows/ci.yml`) runs both on every pull request. Netlify builds and publishes the site from `main`.

## Getting Started

To run this project locally:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/KarlynG/Portfolio.git
    cd Portfolio
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    This will start the Vite development server, usually at `http://localhost:5173`.


# Madelin S. Resulta | Personal IT Portfolio

A responsive, black-and-purple portfolio website for an aspiring software engineer. Built with plain HTML, CSS and JavaScript, with no frameworks or build step.

**Live site:** _add your GitHub Pages / Netlify / Vercel link here_

## Sections

- **Hero:** name, target role, short bio, links to GitHub, LinkedIn and resume
- **Projects:** Point-of-Sale Menu System, Coffee Ordering System, Visitor Log Book System, Hotel Reservation System (problem, tech stack, my role, links). Source code for three of them is in the `projects/` folder
- **Technical skills:** grouped by programming, web development, tools, IT fundamentals, security awareness and professional skills
- **Experience & credentials:** education, work experience, and two cybersecurity webinar certificates
- **Contact:** email and phone

## Features

- Mobile-first responsive layout with a collapsible menu
- Keyboard accessible: skip link, visible focus, semantic landmarks, alt text
- Interactive: expandable project cards, typing effect, cursor spotlight, photo tilt, scroll reveal, certificate viewer, copy-email button, and a contact form that opens the visitor's email app
- Respects `prefers-reduced-motion`
- No API keys, no `.env` files, no backend

## Project structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── projects/        source code of group projects
│   ├── potato-fries-menu-system/   (Java)
│   ├── coffee-ordering-system/     (Python)
│   └── visitor-log-book-system/    (HTML, CSS, JavaScript; also the live demo)
├── assets/
│   ├── images/      portrait and certificates
│   └── docs/        resume.pdf
├── .gitignore
└── README.md
```

## Run locally

Open `index.html` in a browser, or use the **Live Server** extension in VS Code (right-click `index.html` > Open with Live Server).

## Deploy with GitHub Pages

1. Push this folder to a public GitHub repository.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

## Author

Madelin S. Resulta, madelinresulta@gmail.com, [GitHub](https://github.com/Meow02-tech), [LinkedIn](https://www.linkedin.com/in/madelin-resulta-44ba78454)

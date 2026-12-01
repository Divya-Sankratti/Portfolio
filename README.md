# Divya K Sankratti — Portfolio

A responsive personal portfolio for Divya K Sankratti, a backend-focused developer and MCA student based in Bengaluru. The site presents her background, skills, projects, education, and ways to get in touch in a dark, atmospheric interface.

## Built with

- **HTML5** for page structure and accessible content.
- **CSS3** for layout, responsive styling, colors, gradients, animations, and interactive states.
- **Vanilla JavaScript** for the mobile menu, scroll reveals, and portfolio assistant.
- **Browser Web Speech API** (`speechSynthesis`) for optional spoken assistant introductions and replies.
- Inline **SVG** for social and robot icons.
- **DM Sans**, **DM Mono**, and **Manrope** from Google Fonts, with local font fallbacks.

There is no framework, build step, or runtime package dependency. The assistant does not connect to a hosted AI model or send questions to a server; it uses local, curated answers based on portfolio information.

## Features

- Responsive single-page layout with anchor navigation and a collapsible mobile menu.
- Hero section with Divya’s portrait, introduction, location, and GitHub and LinkedIn links.
- About section describing her background and interests.
- Skills grouped by languages, backend engineering, data fundamentals, frontend, tools, and areas of exploration.
- Featured Spring Boot multi-LLM gateway project with a request-flow diagram and technical highlights.
- Additional project cards for a Hostel Management System and Online Voting System.
- Education timeline, certifications, languages, soft skills, and contact links.
- Scroll-triggered reveal effects, reduced-motion support, responsive layouts, and visible keyboard focus styles.
- Floating animated robot assistant with an introductory message, suggested questions, text input, reset and close controls, and links to relevant portfolio sections.
- Optional voice playback for the assistant introduction and answers, with a speaker toggle. Voice availability and sound depend on the browser, installed system voices, and device audio settings.

### Assistant behavior

The assistant answers common portfolio questions using locally defined keyword-matched responses about Divya’s projects, skills, education, certifications, languages, and contact details. If it cannot match a question, it says it does not have enough information rather than inventing an answer. This is a lightweight local Q&A feature, not a generative AI chatbot.

Voice is enabled by default where the browser supports the Web Speech API. Open the assistant to hear its introduction; submitted questions are also spoken. Use the speaker control to mute or enable speech. Text chat remains available when voice is unsupported or muted.

## Run locally

No dependencies need to be installed. Open `index.html` in a browser, or serve the project through a local static server. In VS Code, the Live Server extension can serve the project from its root folder.

The Google Fonts stylesheet requires an internet connection; system font fallbacks are used when the fonts cannot be fetched.

## Project files

```text
Portfolio/
├── index.html       # Portfolio content and page structure
├── styles.css       # Theme, layout, responsive rules, and animations
├── script.js        # Navigation, scroll reveals, assistant Q&A, and speech
├── itsME.jpeg       # Portfolio portrait
├── README.md        # Project documentation
├── LICENSE
└── .gitignore
```

## Updating the portfolio

- Edit section content and links in `index.html`.
- Change colors, spacing, responsive behavior, and visual effects in `styles.css`.
- Update assistant answers and interaction behavior in `script.js`.
- Replace `itsME.jpeg` with another portrait if desired, keeping the filename or updating the image URL in `index.html`.

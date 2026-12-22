# 🌿 Edenia

Edenia is a private, gentle space to plan, track habits, take notes and reflect, all in one place. There are no rigid hourly schedules and no guilt for missed days. It is meant to feel like stepping into your own garden: calm, unhurried and yours.

> *Feel at home in your life.*

**🌐 Live:** [samcodex-405.github.io/edenia](https://samcodex-405.github.io/edenia/v1/)

## Why Edenia?

The name comes from the Garden of Eden: a first home, a private garden where nothing is rushed and nothing is hidden. The *-ia* ending makes it a place, a small world of your own.

Edenia is also my full-stack learning project. I am building it in stages, from plain HTML, CSS and JavaScript up to React, Node, Express, a database, authentication and deployment.

## Status

🚧 **Work in progress.** Currently building **version 1** (plain HTML, CSS and JavaScript). You can already add habits and tick them off for today. Saving data in the browser is next.

## MVP (first milestone)

- **Habits with streaks:** add habits, tick them off each day, and see how many days in a row you have done them.
- **Simple notes:** write quick notes and keep them in a list.
- **In-app reminders:** set a reminder and get a pop-up when the time comes.

Progress so far:

- [x] Set up the v1 files
- [x] Show a random welcome message
- [x] Add a habit
- [x] Tick a habit as done for today
- [ ] Save habits in the browser
- [ ] Show the streak count
- [ ] Add simple notes
- [ ] Add an in-app reminder

See [docs/mvp-plan.md](docs/mvp-plan.md) for the task breakdown. Progress is tracked in the [Issues](../../issues) tab.

## Planned features

- Goals with progress tracking and reviews
- Journal with text, photos, voice notes and video
- Library for books, articles, podcasts and more
- Planner (daily to yearly) without hourly time slots
- Writing workspace for drafts
- Vision board
- Challenges and a focus timer
- Accounts and login, calendar sync, and optional AI help

The full plan is in [docs/project-vision.md](docs/project-vision.md).

## Tech

| Stage | Stack |
|---|---|
| Version 1 | HTML, CSS, JavaScript |
| Version 2 | React (Vite) |
| Version 3 | Node.js and Express API, tested with Postman |
| Version 4 | Database and authentication |
| Version 5 | Deployment, file storage and integrations |

## Project structure

```
edenia/
├── docs/
│   ├── project-vision.md
│   └── mvp-plan.md
├── v1/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
├── index.html        (redirects the live site to v1)
├── README.md
├── .gitignore
└── LICENSE
```

## Getting started

Version 1 has no build step.
**Try it online:** open the [live site](https://samcodex-405.github.io/edenia/v1/).

**Or run it locally:**

1. Clone the repo:
   ```bash
   git clone https://github.com/Samcodex-405/edenia.git
   ```
2. Open `v1/index.html` in your browser.

## Roadmap

- [ ] Version 1: habits, notes and reminders
- [ ] Version 2: rebuild in React
- [ ] Version 3: Express API
- [ ] Version 4: database and authentication
- [ ] Version 5: deployment

## Author

**Shaniz Ann Mumbua (Yueren)**, web developer in the making, based in Nairobi, Kenya.

## License

This project is licensed under the [MIT License](LICENSE).

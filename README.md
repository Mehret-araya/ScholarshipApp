# ScholarPath

ScholarPath is a responsive, front-end scholarship discovery demo. It helps students explore sample opportunities, narrow results, review illustrative eligibility notes, and save favorites in their browser. All scholarship records are fictional examples for demonstrating the interface; this project does not submit applications or connect to institutions.

## Features

- Responsive landing page, navigation, and scholarship discovery section.
- Search across scholarship titles, descriptions, countries, levels, fields, and funding types.
- Filters for country, study level, field of study, and funding type.
- Expandable sample eligibility details and a saved scholarships view.
- Favorites stored locally with `localStorage` (in the current browser only).
- Empty states, live result announcements, keyboard search shortcut (`/`), and reduced-motion support.
- No backend, account, or external application submission.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (DM Sans and Manrope; system fallbacks are provided)

## Project structure

```text
sholar/
├── scholar.html   # Page structure and content
├── scholar.css    # Responsive layout and visual styles
├── scholar.js     # Sample data, search, filters, and saved items
└── README.md      # Project documentation
```

## Setup and run locally

No package installation or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Mehret-araya/ScholarshipApp.git
   cd ScholarshipApp
   ```

2. Open `scholar.html` in a modern browser, or serve the folder locally. For example, if Python is installed:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000/scholar.html`.

Saved scholarships remain in the same browser profile and are not synced across devices. Clearing browser site data removes them.

## Screenshots

Screenshots are not included yet. Add desktop and mobile captures to a `screenshots/` folder when available.

## Future improvements

- Connect to a verified scholarship data source with source attribution and update dates.
- Add real application links, eligibility rules, and deadlines only after verification.
- Add user-controlled reminders and exportable saved lists.
- Add automated accessibility and cross-browser checks.
- Consider a secure backend only if user accounts or real applications are later required.

## Author and repository

- Author: Mehret Araya
- GitHub: [Mehret-araya/ScholarshipApp](https://github.com/Mehret-araya/ScholarshipApp)

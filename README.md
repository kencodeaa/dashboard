# LongLe Dev — Liquid Glass Developer Portfolio (V3)

A dark Liquid Glass personal developer portfolio and product showcase built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript** — designed for effortless customization and zero-build deployment on **GitHub Pages**.

## Project Structure

```text
longle-dev/
├── index.html            # Overview (Hero, Live Stats, Featured Projects, Currently Building, Recent Updates)
├── products.html         # My Projects (Filterable & searchable product showcase)
├── about.html            # About Me (Portrait placeholder, Personal Info, Story, Skills, Interests, Journey)
├── contact.html          # Contact (4-card Social Hub: Facebook, TikTok, Telegram, Email)
├── assets/
│   ├── images/           # Place your personal portrait (e.g. portrait.jpg) here
│   └── icons/
│       └── favicon.svg   # Brand SVG icon
├── css/
│   ├── style.css         # Liquid Glass design tokens, ambient backdrop, typography, motion
│   ├── components.css    # Sidebar, topbar, glass cards, pills, filters, timeline, toast
│   └── responsive.css    # Tablet & mobile drawer layout rules
├── js/
│   ├── config.js         # Centralized profile, About Me fields, recent updates & contact links
│   ├── products.js       # Centralized project catalog & automatic stats calculation
│   └── main.js           # Shared shell renderer, navigation, search, filters & reveal animations
└── README.md
```

## Easy Customization

1. **Add or update projects (`js/products.js`)**
   Edit the `products` array in `js/products.js`. The Overview statistics (`Total Projects`, `Available Projects`, `In Development`), Sidebar project links, Featured Projects, Currently Building list, and My Projects filters all update automatically.
2. **Add your portrait & personal info (`js/config.js`)**
   - Drop your image into `assets/images/portrait.jpg` and set `profile.portraitSrc = "assets/images/portrait.jpg"`.
   - Fill in `nickname`, `location`, `education`, `mainInterests`, `skills`, `journey`, and `recentUpdates`.
3. **Add your social & email links (`js/config.js`)**
   Fill in the `url` field for `facebook`, `tiktok`, `telegram`, and `email` (e.g., `"mailto:you@example.com"`). Empty values automatically render a clean `"Link coming soon"` state with no broken links.

## Local Setup & Run

No build step or dependencies required.

```bash
# Option 1: Python built-in server
cd longle-dev
python3 -m http.server 8000
# Open http://localhost:8000

# Option 2: VS Code Live Server
# Right-click index.html -> "Open with Live Server"
```

## Deploy to GitHub Pages

1. Push the contents of `longle-dev/` to your GitHub repository (e.g. `username.github.io` or a project repo).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select your branch (e.g. `main`) and folder `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/` (or `https://<your-username>.github.io/<repo-name>/`).

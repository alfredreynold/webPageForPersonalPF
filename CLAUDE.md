# CLAUDE.md - AI Assistant Guide for webPageForPersonalPF

## Project Overview

**ARFotoPortfolio** - A personal portfolio website for photographer Alfred Reynold. This is a static, client-side-only site built with early 2010s web technologies. There is no backend, no build system, and no package manager beyond Bower.

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Package Manager | Bower | - |
| Web Components | Polymer | 0.5 |
| CSS Framework | Bootstrap | 3.3.5 |
| DOM Library | jQuery | 1.11.3 |
| Material Design | Paper Elements (Polymer) | ~0.5.6 |

**No build tools** (no webpack, vite, gulp, grunt). Files are served directly to the browser.

## Repository Structure

```
webPageForPersonalPF/
├── index.html              # Main entry point - portfolio page with fixed sidebar
├── ma.html                 # Alternative layout variant using Bootstrap grid
├── bower.json              # Bower dependency manifest
├── js/
│   ├── reno.js             # Custom app JS (scroll navigation, ~20 lines)
│   ├── bootstrap.js        # Bootstrap 3.3.5 (unminified)
│   ├── bootstrap.min.js    # Bootstrap 3.3.5 (minified)
│   ├── jquery-1.11.3.js    # jQuery library (unminified)
│   └── npm.js              # CommonJS wrapper for Bootstrap (unused legacy)
├── css/
│   ├── myCSS.css           # Custom styles (sidebar, sections, animations)
│   ├── bootstrap.css       # Bootstrap CSS (unminified)
│   ├── bootstrap.min.css   # Bootstrap CSS (minified)
│   ├── bootstrap-theme.css # Bootstrap theme (unminified)
│   └── bootstrap-theme.min.css
├── bower_components/       # Bower-managed dependencies (22 packages)
│   ├── polymer/
│   ├── paper-button/
│   ├── paper-input/
│   ├── paper-item/
│   └── ... (core-*, webcomponentsjs, font-roboto, etc.)
└── CLAUDE.md               # This file
```

## Key Source Files

### Custom Code (what you'll typically edit)

- **`index.html`** - Main page. Fixed left sidebar with Polymer `<paper-item>` navigation links, main content area with 4 sections. Uses Polymer HTML imports for web components.
- **`ma.html`** - Alternate layout using Bootstrap grid (`col-md-2`/`col-md-10`) instead of custom CSS positioning.
- **`js/reno.js`** - Only custom JavaScript. Handles smooth scroll-to-section on sidebar menu clicks using jQuery `.animate()`. Toggles `.active` class on navigation items.
- **`css/myCSS.css`** - Custom styles. Defines `.iSidebar` (fixed left sidebar), `.iSection` (main content), `.papBut` (button styles), and a `@keyframes dropShadow` hover animation.

### Vendor Files (do not edit)

- `js/bootstrap.js`, `js/bootstrap.min.js` - Bootstrap framework JS
- `js/jquery-1.11.3.js` - jQuery library
- `css/bootstrap*.css` - Bootstrap framework CSS
- `bower_components/` - All Bower-managed dependencies

## Architecture & Patterns

### Layout Pattern
- Fixed-position left sidebar (`position: fixed`, 150px wide) with navigation
- Main content area offset by sidebar width (`padding-left: 200px`)
- Float-based layout (not flexbox/grid)

### JavaScript Patterns
- jQuery for DOM manipulation and event handling
- `window.onload` for initialization
- CSS selector-based click handlers (`$('.item').click(...)`)
- Smooth scroll via `$('html, body').animate({ scrollTop: ... })`

### CSS Naming Conventions
- camelCase for custom classes: `.alfaBgCol`, `.papBut`, `.mySideBar`
- `i`-prefix for layout classes: `.iSidebar`, `.iSection`
- Bootstrap utility classes used alongside custom ones

### Web Components
- Polymer 0.5 HTML imports (`<link rel="import">`) for Material Design paper elements
- `<paper-item>`, `<paper-shadow>` used in navigation

## Development Workflow

### Running Locally
No build step required. Open `index.html` directly in a browser or use any static file server:
```bash
# Python 3
python3 -m http.server 8000

# Node.js (if http-server is installed)
npx http-server .
```

### Installing Dependencies
```bash
bower install
```

### No Testing, Linting, or CI/CD
This project has no:
- Test framework or test files
- Linting or formatting configuration
- CI/CD pipelines
- Deployment scripts
- `.gitignore` file

## Guidelines for AI Assistants

### When Making Changes
1. **Custom code only** - Only modify `index.html`, `ma.html`, `js/reno.js`, and `css/myCSS.css`. Never edit vendor files in `js/bootstrap*`, `js/jquery*`, or `bower_components/`.
2. **Keep it simple** - This is a basic static site. Don't introduce build tools, transpilers, or modern frameworks unless explicitly requested.
3. **Preserve the stack** - Maintain compatibility with jQuery 1.11.3, Bootstrap 3.3.5, and Polymer 0.5 patterns already in use.
4. **Browser compatibility** - The Polymer 0.5 HTML imports and webcomponentsjs polyfills target older browsers. Keep this in mind.
5. **No `.gitignore` exists** - The `bower_components/` directory is tracked in git. Do not add a `.gitignore` that would remove it without asking.

### Common Tasks
- **Add a new section**: Add HTML in `index.html` inside the `.iSection` container, add a corresponding `<paper-item>` link in the sidebar, and update `css/myCSS.css` for any new styles.
- **Modify navigation behavior**: Edit `js/reno.js` - it contains all custom scroll/nav logic.
- **Change styling**: Edit `css/myCSS.css` for custom styles. Use Bootstrap 3 classes where possible.

### Things to Avoid
- Upgrading Polymer (0.5 to 1.x+ is a breaking rewrite)
- Replacing jQuery with vanilla JS unless asked (the codebase relies on jQuery patterns)
- Adding npm/package.json alongside Bower without discussion
- Modifying Bootstrap source files (use `css/myCSS.css` for overrides)

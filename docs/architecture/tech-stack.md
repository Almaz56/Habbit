# High Level Architecture

### Technical Summary

**Application Type**: Single Page Application (SPA) - Progressive Web App (PWA)

**Architecture Pattern**: Component-based with Context API for state management

**Data Persistence**: Browser localStorage (client-side only, no backend)

**Deployment**: Static site hosting (Vite build produces static files)

### Actual Tech Stack (from package.json)

| Category        | Technology      | Version | Notes                                    |
| --------------- | --------------- | ------- | ---------------------------------------- |
| Runtime         | Node.js        | ≥18     | Required for development                 |
| Framework       | React          | 18.2.0  | Modern React with hooks                  |
| Language        | TypeScript     | 5.0.2   | Strict mode enabled                      |
| Build Tool      | Vite           | 4.4.5   | Fast build and HMR                       |
| Styling         | Tailwind CSS   | 3.3.3   | Utility-first CSS framework               |
| Animations      | Framer Motion  | 10.16.4 | Animation library                        |
| Icons           | Lucide React   | 0.263.1 | Icon library                             |
| Date Handling   | date-fns       | 2.30.0  | Date manipulation library                |
| Mobile          | Capacitor      | 7.4.3   | PWA to native app conversion             |
| Code Quality    | ESLint         | 8.45.0  | Linting                                  |
| Type Checking   | TypeScript ESLint | 6.0.0 | TypeScript-specific linting              |

### Repository Structure Reality Check

- **Type**: Monorepo (single package)
- **Package Manager**: npm
- **Notable**: 
  - Multiple unused App component variants in root `src/` directory
  - Test HTML files in root (`check-habits.html`, `test-*.html`) - likely for manual testing
  - Webhook server for Telegram integration (`webhook-server.js`)
  - Separate `web-bundles/` directory for BMAD agent bundles (not part of app)


<p align="right"><a href="Home"><img src="https://raw.githubusercontent.com/TheVicky1/Hema/main/public/hema-logo.png" alt="HEMA Logo" width="28" height="28" align="left" /></a> <a href="Home">Wiki Home</a> &gt; <strong>03. System Architecture</strong></p>

# System Architecture & Data Flow

**HEMA** follows a clean, zero-backend **React 19 + Vite 7** Single-Page Application (SPA) architecture with route-based code splitting, centralized Context state, and an isolated Toast event bus.

---

## 🏛️ High-Level Component Architecture

```mermaid
flowchart TB
    Main["main.jsx"] --> App["App.jsx (Theme State + ErrorBoundary)"]
    App --> Router["BrowserRouter + DonorProvider"]
    Router --> Shell["AppShell"]
    Shell --> Nav["Navbar (Theme Toggle + Clickable Live Count)"]
    Shell --> Boundary["RouteErrorBoundary + Suspense"]
    Boundary --> Routes["Lazy Route Pages (Home, Donors, BecomeDonor, HowItWorks, About, 404)"]
    Shell --> Footer["Footer"]
    Shell --> Toast["ToastContainer (Global Event Bus)"]
    Routes --> Ctx["useDonors() -> DonorContext"]
    Routes --> Utils["src/utils/ (compatibility, donorCounts, topCities, searchShortcut, toast)"]
```

---

## 🔄 Key Architectural Patterns

1. **Route-Based Code Splitting (`src/App.jsx`):**
   - All 6 route pages are loaded via `React.lazy(() => import(...))` inside `<Suspense fallback={<RouteFallback />}>` and guarded by `RouteErrorBoundary` for network/chunk-load failures.
2. **Global State (`src/context/DonorContext.jsx`):**
   - Fetches and augments donor records on mount, exposes `donors`, `loading`, `requestDonor`, `cancelRequest`, `addDonor`, `savedIds` (`localStorage`), and `toggleSaveDonor`.
3. **Decoupled Event Bus (`src/utils/toast.js`):**
   - Allows any page, hook, or context action to trigger notifications (`addToast(...)`) without prop drilling or wrapping everything in a Toast context.
4. **Token-Driven Styling (`src/index.css` & `src/App.css`):**
   - CSS Custom Properties switch seamlessly between Light Mode and OLED Dark Mode (`#0C0C0C`) via `data-theme` on `<html>`, with global `:focus-visible` outlines and themed scrollbars.

---

**Keywords:** React 19 architecture, Vite 7 code splitting, React.lazy Suspense, Context API, Event Bus pattern, CSS Design Tokens, SPA routing.

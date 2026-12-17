# FindIt — Campus Lost & Found

FindIt is a web application that helps university students and staff report and find lost items on campus. Users can browse lost and found items, search and filter them by category, view item details with photos, and report a new item after logging in.

Web Programming 2026 Final Project.

**GitHub repository:** https://github.com/Melisaakbal/findit

## Features

- Home page with search bar and statistic cards (lost and found items)
- Lost Items and Found Items listing pages
- Search by keyword and filter by category
- Item Details page with photo preview
- Report Item form with photo upload (JPG/PNG, max 2 MB)
- User registration, login and logout
- Light and dark theme
- About Us, How It Works and FAQ pages
- Responsive (mobile-first) design

## Technologies

- React (Vite)
- React Router
- Context API + useReducer
- Firebase Authentication
- Cloud Firestore
- Cloudinary (image upload)
- CSS (custom variables, mobile-first)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Setup and Run

```bash
git clone https://github.com/Melisaakbal/findit.git
cd findit
```

Create a `.env.local` file in the project root by copying `.env.example`, and fill in the values. The values are shared with the instructor separately and are not stored in the repository.

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
src/
  components/   Reusable UI components (Navbar, Footer, ItemCard, SearchBar...)
  context/      AuthContext and ThemeContext
  data/         Categories
  pages/        Application pages
  services/     Firestore and image upload functions
  styles/       Global styles and CSS variables
```

## Team

- **Melisa Akbal:** Home, About Us, How It Works, FAQ, Navbar, Footer, theme, statistic cards, shared CSS
- **Ceren Gündoğdu:** Lost Items, Found Items, Item Details, search, category filter, photo preview
- **Asya Nehrin Çekinmez:** Login, Register, Log Out, Report Item, Firebase
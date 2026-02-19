# Netflix Clone (Frontend) 🎬

A React-based Netflix-style movie browsing app that fetches data from the [OMDb API](http://www.omdbapi.com/).  
This is the **frontend-only version** of the project, designed to mimic the Netflix landing page UI.

---

## Features

- Browse movies by categories (Action, Comedy, Drama, etc.)  
- Featured hero banner for highlighted movies  
- Movie rows with poster cards  
- Responsive Netflix-style layout  
- Fetches movie data dynamically from OMDb API  

---

## Demo

Open locally at [http://localhost:3000](http://localhost:3000) after following the setup steps below.

---

## Tech Stack

- React 19.x  
- Axios for API requests  
- OMDb API for movie data  
- CSS for styling (Netflix-style UI)  

---

## Getting Started

### Prerequisites

- Node.js >= 18  
- npm >= 9  
- OMDb API key (get it for free [here](http://www.omdbapi.com/apikey.aspx))  

### Installation

1. Clone the repo:

```bash
git clone https://github.com/viviie4/netflix-clone.git
cd netflix-clone
``` 
2. Install dependencies:

```bash
npm install
``` 

3. Create a .env.local file in the root folder:

``` env
REACT_APP_OMDB_API_KEY=YOUR_OMDB_API_KEY
```
Replace YOUR_OMDB_API_KEY with your actual OMDb API key

4. Start the development server:

 ``` bash
 npm start
 ```
   Open http://localhost:3000 in your browser.

## Project Structure
```
netflix-clone/
├─ node_modules/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ MovieRow.jsx
│  │  └─ MovieCard.jsx
│  ├─ omdb.js
│  ├─ App.js
│  └─ styles.css
├─ .env.local
├─ package.json
└─ README.md
```


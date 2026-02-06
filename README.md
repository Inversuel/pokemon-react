# PokeApp

A simple React application to search and browse Pokémon. Start typing a Pokémon name to filter results and view details with images.

## Features

- Search Pokémon by name in real-time
- Display up to 5 matching results
- Show Pokémon images and names
- Dark/Light theme toggle
- Built with React + TypeScript + Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
cd /Users/karol/Documents/sand/pokemon
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```
VITE_POKEAPI=https://pokeapi.co/api/v2/pokemon?limit=1302
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Technologies

- **React 18** with TypeScript
- **Vite** - Fast build tool
- **SCSS** - Styling
- **PokeAPI** - Pokémon data source

## Notes

- React Compiler is enabled for better performance

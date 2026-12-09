# Setlet – Frontend

## Overview

Setlet is a web-based study application developed as part of the CSCI 6397 – Software Engineering and AI course at the University of Central Arkansas.

The frontend provides a user-friendly interface for creating study sets, managing flashcards, browsing public study materials, converting notes into flashcards, and reviewing study materials.

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Vitest
- React Testing Library

## Main Features

- User login and registration
- Study set creation, editing, and deletion
- Flashcard management and reordering
- Public study sets with search and filtering
- Flashcard review and study sessions
- Note-to-flashcard conversion
- Study history and user feedback

## Getting Started

### 1. Install Dependencies

Navigate to the `frontend` directory and install the required dependencies:

```bash
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` in the `frontend` directory:

```bash
cp .env.example .env
```

The `.env` file should contain the backend API URL:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Make sure the backend server is running on the configured port before starting the frontend.

### 3. Run the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Testing

The frontend uses Vitest and React Testing Library to test components, user interactions, and application behavior.

To run the frontend tests:

```bash
npx vitest run
```

## Production Build

To create a production build:

```bash
npm run build
```

## Code Quality

To check the code for linting issues:

```bash
npm run lint
```

## Development Approach

The frontend was developed incrementally throughout the semester using GitHub issues, pull requests, automated testing, and manual testing.

GitHub Copilot was used to support feature implementation, debugging, test generation, and code improvements. Generated changes were reviewed and tested before integration.

## Project Team

- **Tugba Agdas** – Frontend Development
- **Isaiah** – Backend Development

University of Central Arkansas  
Fall 2026

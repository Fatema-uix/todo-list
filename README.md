# Todo List Application

A responsive Todo List application built with React and Vite. Users can manage daily tasks, organize their work, and track their progress through a simple interface.

## Features

- Create, edit, complete, and delete todo items.
- Validate todo titles and limit them to 100 characters.
- Search todos by title.
- Filter todos by status: all, active, and completed.
- Sort and paginate todo lists.
- User authentication with login and logout.
- Protected routes for authenticated users.
- Profile page with task statistics.
- Responsive layout for desktop and mobile screens.
- Accessible navigation and keyboard-friendly controls.

## Technologies Used

- React
- React Router
- Vite
- JavaScript
- CSS
- Context API
- useReducer
- ESLint-compatible linting with Oxlint

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Fatema-uix/todo-list
   ```

2. Navigate to the project folder:

   ```bash
   cd todo-list
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks the code for linting issues |

## Design Decisions

- Used React components to organize the application into reusable pieces.
- Used Context API to manage authentication state.
- Used useReducer to manage todo state.
- Used React Router for navigation and protected pages.
- Used CSS to create a consistent color scheme and responsive layout.
- Added input validation to prevent empty or overly long todo titles.
- Added visible focus styles to support keyboard navigation.

## Future Improvements

- Add automated component and integration tests.
- Add additional customization options.
- Improve task organization with categories and due dates.
- Deploy the application for public access.

## Screenshots

### Desktop

![Todo List desktop screenshot](screenshots/desktop.png)

### Mobile

![Todo List mobile screenshot](screenshots/mobile.png)

## License

All rights reserved by the copyright holder.

## Contact

GitHub: [Fatema-uix](https://github.com/Fatema-uix/fatema-intro-26.3)
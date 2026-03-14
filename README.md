# The Ultimate React Course - Part 1

This repository contains all of the code examples and exercise solutions for the first part of my Ultimate React course.

I have designed this course to teach you everything you need to know to become a proficient React developer. This course is the first part of a two-part series, covering the fundamentals. You'll learn how to:

- Build front-end apps with React and TypeScript 
- Build reusable function components 
- Style your components using vanilla CSS, CSS modules, and CSS-in-JS
- Manage component state
- Build forms with React Hook Forms 
- Implement form validation using Zod 
- Connect your React apps to the backend
- Deploy your React apps  
- Use VSCode shortcuts to increase your productivity 
- Write clean code like a pro
- Apply best practices 

By the end of this course, you'll have a solid understanding of React and be able to build real-world applications with React and TypeScript.

You can find the full course at: 

https://codewithmosh.com

## Development

### Prerequisites

- Node.js 18.x or 20.x
- npm

### Installation

```bash
npm install
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (includes type checking)
- `npm run preview` - Preview production build
- `npm run test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Lint TypeScript and TSX files
- `npm run lint:fix` - Lint and auto-fix issues
- `npm run typecheck` - Run TypeScript type checking

### Testing

This project uses [Vitest](https://vitest.dev/) for unit testing and [React Testing Library](https://testing-library.com/react) for component testing.

Run tests:
```bash
npm run test
```

Run tests with UI:
```bash
npm run test:ui
```

### CI/CD

GitHub Actions automatically runs the following on every push and pull request:
- ESLint checks
- TypeScript type checking
- Unit tests
- Production build validation

The workflow tests against Node.js versions 18.x and 20.x to ensure compatibility.

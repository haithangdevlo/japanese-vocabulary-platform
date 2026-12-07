# Japanese Vocabulary Learning Platform (NPL)

A modern Japanese vocabulary learning platform designed to help learners study, memorize, practice, and review Japanese vocabulary effectively.

## Project Overview

NPL provides multiple learning methods through a unified platform, supporting JLPT vocabulary levels from N5 to N1 and Minna no Nihongo textbooks.

### Core Features

- JLPT vocabulary learning (N5, N4, N3, N2, N1).
- Minna no Nihongo courses.
- Flashcard learning.
- Vocabulary quizzes and tests.
- Spaced repetition.
- Listening practice.
- Learning progress tracking.
- Personal vocabulary collections.
- User authentication and account management.
- Cross-device data synchronization.
- Offline learning.
- Progressive Web Application (PWA).

### Future Enhancements

- Interactive 3D learning environments.
- Vocabulary quests and gamification.
- Interactive 3D objects and learning scenarios.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Zustand
- TanStack Query
- React Router
- vite-plugin-pwa

### Backend

- Node.js
- TypeScript
- NestJS
- REST API
- Prisma ORM

### Database and Storage

- SQLite (MVP)
- IndexedDB (offline client-side storage)
- PostgreSQL (potential future migration)

### Authentication and Security

- JWT
- Refresh Token
- Argon2

### Testing

- Jest
- React Testing Library
- Supertest
- Playwright

### Future 3D Technologies

- Three.js
- React Three Fiber
- Drei
- Blender
- GLB/glTF

## Architecture

The application follows a Frontend-Backend separation architecture.

- Frontend: User interface, API communication, PWA, offline learning, and local storage.
- Backend: Business logic, authentication, vocabulary management, quizzes, learning progress, and synchronization.
- Database: User information, vocabulary datasets, courses, learning progress, and review schedules.

## Development Environment

Supported operating systems:

- Ubuntu Linux
- Windows
- macOS

Development tools:

- Node.js 24 LTS
- npm
- Git
- Visual Studio Code
- SQLite
- Prisma ORM
- DBeaver Community
- Postman
- SourceGit

Docker is not required for the MVP development environment.

## Getting Started

Development setup instructions will be added during project initialization.

## Project Management

- Methodology: Scrum
- Project Management: Jira
- Source Code Management: GitHub
- Repository Visibility: Public

## Git Workflow

Main branches:

- `main`: Production-ready code.
- `develop`: Integration branch.

Supporting branches:

- `feature/NPL-XX-description`
- `fix/NPL-XX-description`
- `hotfix/NPL-XX-description`

All changes should be submitted through Pull Requests and reviewed before merging.

## Coding Standards

- TypeScript is the primary programming language.
- UTF-8 encoding.
- LF line endings for source files.
- Two-space indentation.
- Single quotes.
- Semicolons.
- Conventional Commits.

Refer to `.editorconfig`, `.gitattributes`, and `.gitignore` for repository standards.

## Project Status

Currently in the Foundation and Architecture phase.

## License

License has not been selected yet.

# Japanese Vocabulary Learning Platform – Backend

Backend API service for the Japanese Vocabulary Learning Platform (NPL).

Built with NestJS and TypeScript, following a modular architecture. The backend provides REST APIs and business logic for Japanese vocabulary learning, practice, review, and progress tracking.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js 24 LTS | JavaScript runtime |
| TypeScript | Programming language |
| NestJS | Backend framework |
| REST API | Client-server communication |
| Prisma ORM | Database access |
| SQLite | MVP database |
| Jest | Testing framework |
| Supertest | HTTP endpoint testing |

## Prerequisites

- Node.js 24 LTS
- npm
- Git

NVM is recommended for managing Node.js versions.

## Installation

Run from the `backend/` directory:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run start:dev
```

Default application URL:

```text
http://localhost:3000
```

## Build

Compile the application:

```bash
npm run build
```

Run the production build:

```bash
npm run start:prod
```

## Testing

Run unit tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run test coverage:

```bash
npm run test:cov
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## Code Quality

Format source files:

```bash
npm run format
```

Run Oxlint:

```bash
npm run lint
```

## Project Structure

```text
backend/
├── .agents/
│   └── skills/             # NestJS agent skills
├── src/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── test/                   # End-to-end tests
├── AGENTS.md               # AI coding agent instructions
├── nest-cli.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

The structure will evolve as backend modules are implemented.

## Architecture

The backend follows a modular architecture based on NestJS.

Planned business modules:

- Authentication and Authorization
- User Management
- Vocabulary Management
- JLPT Learning
- Minna no Nihongo Courses
- Flashcard Learning
- Spaced Repetition
- Quiz and Testing
- Learning Progress
- Personal Vocabulary
- Data Synchronization

Modules will be introduced incrementally according to the approved product backlog.

## Database

The MVP database will use SQLite with Prisma ORM.

Prisma schema, migrations, and seed data will be maintained within the backend project.

**Implementation status:** Prisma and SQLite configuration are pending.

## Development Principles

- Use TypeScript consistently.
- Follow modular and maintainable architecture.
- Design RESTful APIs.
- Validate incoming requests.
- Implement centralized error handling.
- Follow secure authentication and authorization practices.
- Write unit and integration tests.
- Maintain consistent formatting and linting.
- Never commit secrets, credentials, or sensitive user data.

## Project Governance

- Project management: Jira.
- Source code management: GitHub.
- Workflow: Simplified Git Flow.
- Commit convention: Conventional Commits.
- Changes to `main` and `develop` must go through Pull Requests.

Refer to the repository root documentation and `AGENTS.md` for additional development standards.
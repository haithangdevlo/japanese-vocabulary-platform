# AGENTS.md

## Project Overview

Project: Japanese Vocabulary Learning Platform (NPL).

This directory contains the backend application of NPL.

The backend is responsible for:
- Authentication and authorization.
- User management.
- Japanese vocabulary management.
- JLPT and Minna no Nihongo learning content.
- Flashcard learning.
- Spaced repetition.
- Quiz and testing.
- Learning progress tracking.
- Personal vocabulary collections.
- Client data synchronization.

Implement features incrementally according to approved requirements and Jira backlog items.

## Approved Technology Stack

- Runtime: Node.js 24 LTS.
- Language: TypeScript.
- Framework: NestJS.
- API: REST.
- ORM: Prisma.
- MVP database: SQLite.
- Authentication: JWT and Refresh Tokens.
- Password hashing: Argon2.
- Testing: Jest and Supertest.

Do not introduce alternative frameworks, ORMs, databases, or major dependencies without explaining the trade-offs and obtaining project owner approval.

## Architecture

Follow a modular NestJS architecture.

Architecture principles:
- Separate controllers, services, modules, and data access responsibilities.
- Keep business logic out of controllers.
- Use dependency injection.
- Avoid unnecessary coupling between modules.
- Prefer reusable services and clear module boundaries.
- Validate all external input.
- Implement centralized exception handling.
- Use DTOs for request and response contracts where appropriate.

Do not implement future-phase features before the MVP is stable.

## Coding Standards

- Use TypeScript consistently.
- Use 2 spaces for indentation.
- Use single quotes.
- Always include semicolons.
- Use UTF-8 encoding.
- Use LF line endings.
- Include a final newline.
- Remove trailing whitespace.
- Follow the repository root `.editorconfig` and `.gitattributes`.
- Use Prettier for formatting.
- Use Oxlint for linting.
- Prefer clear names and small, focused functions.
- Avoid unnecessary abstractions and premature optimization.

## Security

- Never hardcode secrets, credentials, API keys, or tokens.
- Never commit `.env` files.
- Use `.env.example` for documenting required environment variables.
- Hash passwords using Argon2.
- Validate and sanitize external input.
- Enforce authorization on protected resources.
- Do not expose internal errors, stack traces, or sensitive information through API responses.
- Do not log passwords, tokens, or sensitive user data.

The GitHub repository is public. Treat all committed source code and files as publicly accessible.

## Database and Prisma

- Use Prisma ORM.
- Use SQLite for the MVP.
- Keep the Prisma schema maintainable and normalized.
- Use migrations for schema changes.
- Avoid duplicate vocabulary records.
- Keep vocabulary reusable across JLPT levels, courses, and personal collections.
- Never modify production data or delete existing data without explicit approval.

## API Standards

- Follow RESTful resource naming.
- Use appropriate HTTP methods and status codes.
- Maintain consistent request and response structures.
- Validate request parameters, query strings, and bodies.
- Document API behavior when introducing endpoints.
- Avoid breaking existing API contracts without approval.

## Testing

Write tests for changed behavior.

Testing tools:
- Jest for unit tests.
- Supertest for HTTP integration tests.
- NestJS testing utilities for module and service tests.

Before considering a task complete:
1. Run relevant unit tests.
2. Run integration or e2e tests when applicable.
3. Run `npm run lint`.
4. Run `npm run build`.
5. Report actual results.

Never claim tests passed unless they were executed successfully.

## Git Workflow

The repository uses simplified Git Flow.

Branches:
- `main`
- `develop`
- `feature/NPL-XX-description`
- `fix/NPL-XX-description`
- `hotfix/NPL-XX-description`

Follow Conventional Commits.

Examples:
- `feat(vocabulary): add vocabulary search`
- `fix(auth): handle expired refresh tokens`
- `test(user): add profile service tests`
- `refactor(database): simplify vocabulary queries`

Never push directly to `main` or `develop`.

All changes must go through Pull Requests and receive at least one reviewer.

Use the actual Jira issue key provided by the project owner. Never invent issue keys.

## Dependencies

Before adding a dependency:
1. Check whether the existing stack already provides the capability.
2. Explain why the dependency is necessary.
3. Consider security, maintenance, and bundle/runtime impact.
4. Avoid duplicate or unnecessary packages.

Do not run automatic major dependency upgrades without approval.

## AI Agent Behavior

- Read relevant source files before modifying them.
- Follow existing project conventions.
- Do not overwrite user changes without permission.
- Do not invent requirements or project decisions.
- Explain important technical trade-offs.
- Identify files that will be created or modified.
- Prefer small, reviewable changes.
- Provide Ubuntu-compatible commands.
- Ask for clarification when requirements are ambiguous.
- Do not claim implementation, testing, deployment, or Jira operations are complete without evidence.

## Documentation

Keep documentation consistent with the implemented code and approved architecture.

Update relevant documentation when changing:
- API contracts.
- Database schema.
- Environment variables.
- Installation and execution procedures.
- Architecture or module responsibilities.
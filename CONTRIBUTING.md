# Contributing to RRYO Technologies

Thank you for your interest in contributing to RRYO Technologies! We welcome contributions from the community.

## Code of Conduct

Be respectful, inclusive, and professional. We're building a lending platform for financial institutions—code quality and reliability matter.

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally: `git clone https://github.com/your-username/rryo.git`
3. **Create a branch** for your feature: `git checkout -b feature/amazing-feature`
4. **Make your changes** with clear, descriptive commits
5. **Push** to your fork and **create a Pull Request**

## Development Guidelines

### Code Style

- Use **TypeScript** for type safety
- Follow **ESLint** rules (run `npm run lint`)
- Use **meaningful variable and function names**
- Add **JSDoc comments** for complex logic
- Keep functions **small and focused**

### Commit Messages

Follow semantic commit messages:

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Format code
refactor: Refactor code structure
perf: Improve performance
test: Add tests
chore: Update dependencies
```

Example:
```
feat: Add KYC verification API endpoint

- Implement KYC validation logic
- Add Prisma schema updates
- Create unit tests
```

### Pull Requests

- **One feature per PR** (easier to review)
- **Clear description** of what and why
- **Link related issues** using `#123`
- **Include tests** for new features
- **Update documentation** if needed
- **Keep PRs focused** and manageable

### Testing

- Write **unit tests** for services
- Write **integration tests** for APIs
- Test **edge cases** and error scenarios
- Maintain **> 80% code coverage**

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Code Review Process

1. CI/CD checks must pass
2. Code review from maintainers
3. Address feedback and update PR
4. Approval and merge

## Architecture Guidelines

### Backend

- Use **repository pattern** for data access
- Use **services** for business logic
- Use **controllers** for request handling
- Use **middleware** for cross-cutting concerns
- **Validate input** with Zod schemas
- **Log important operations**

### Frontend

- Use **functional components** with hooks
- Keep components **small and reusable**
- Use **TypeScript** for props and state
- **Optimize performance** with React.memo, useMemo
- Use **custom hooks** for logic extraction

## Database Changes

- Create migrations with descriptive names
- Update Prisma schema
- Run migrations: `npm run prisma:migrate`
- Seed test data: `npm run prisma:seed`
- Document schema changes

## Security Considerations

- **Never commit secrets** (.env files)
- **Validate all inputs** (use Zod)
- **Sanitize outputs**
- **Hash passwords** properly
- **Use HTTPS** for APIs
- **Implement rate limiting**
- **Log security events**

## Performance

- Optimize **database queries**
- Use **indexes** appropriately
- Implement **caching** where needed
- **Monitor performance metrics**
- Profile with tools before optimizing

## Documentation

- Update **README.md** if adding features
- Add **inline comments** for complex logic
- Document **API endpoints**
- Update **CHANGELOG.md**

## Common Tasks

### Adding a New API Endpoint

1. Create a **validator** schema in `src/validators/`
2. Create a **repository** method in `src/repositories/`
3. Create a **service** method in `src/services/`
4. Create a **controller** method in `src/controllers/`
5. Add **routes** in `src/routes/`
6. Update **Prisma schema** if needed
7. Write **tests**
8. Update **API documentation**

### Adding a New Frontend Page

1. Create a new folder in `app/`
2. Create `page.tsx` for the page
3. Create `layout.tsx` if needed
4. Add **components**
5. Add **styles**
6. Test **responsiveness**

## Reporting Issues

- Use **GitHub Issues**
- Include **reproduction steps**
- Provide **error logs**
- Mention your **environment** (OS, Node version, etc.)

## Questions?

- Check **existing issues** and discussions
- Read the **documentation**
- Ask in **GitHub Discussions**

---

Thank you for contributing! 🚀

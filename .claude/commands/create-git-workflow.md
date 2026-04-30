# Create Git Workflow

Set up and document the Git workflow for the CommerceCore project.

## Branch Strategy

```
main      → Protected. Production-ready code only. Never commit directly.
develop   → Integration branch. All feature branches merge here first.
feature/* → New feature development. Branch from develop.
fix/*     → Bug fixes. Branch from develop (hotfixes from main).
chore/*   → Deps, config, refactoring.
```

## Branch Naming Examples
- `feature/product-search`
- `feature/cart-module`
- `fix/cart-quantity-bug`
- `chore/update-express-v5`

## Conventional Commit Format

```
type(optional-scope): short description (max 72 chars)
```

| Type | When to use |
|------|-------------|
| `feat` | New feature or user-facing functionality |
| `fix` | Bug fix |
| `chore` | Maintenance, deps, config (no production change) |
| `docs` | Documentation only |
| `refactor` | Code restructure (no feature/bug change) |
| `test` | Tests only |
| `style` | Formatting, whitespace |
| `perf` | Performance improvement |

## Valid Commit Examples
```
feat: add product search with ILIKE query
feat(auth): add JWT token expiry validation
fix: resolve cart item not removing on DELETE
chore: update express to v5.2.1
docs: add API endpoint table to README
```

## Invalid Commits (Never Do These)
```
update code    ❌
fix bug        ❌
WIP            ❌
final version  ❌
changes        ❌
```

## .gitignore (both repos must include)
```
node_modules/
.env
.env.local
dist/
build/
.DS_Store
*.log
.vite/
coverage/
```

## Must Always Be Committed
```
.env.example      (placeholder values, never real secrets)
README.md
package.json
package-lock.json
CLAUDE.md
```

## PR Guidelines
- PR title follows commit convention: `feat: add order module`
- Target branch: `develop` (never directly to `main`)
- Keep PRs small and focused — one concern per PR
- Review for: no hardcoded secrets, no console.logs in prod code

## Quick Workflow
```bash
# Start new feature
git checkout develop
git pull origin develop
git checkout -b feature/category-module

# Commit
git add .
git commit -m "feat: add category module with GET /api/v1/categories"

# Push and open PR → develop
git push origin feature/category-module
```

## After Setting Up
Confirm: both .gitignore files have required exclusions, .env.example files are committed.

## Examples
- Set up the git workflow for both projects
- Show me the correct commit message format
- What branches should I use for a new feature?

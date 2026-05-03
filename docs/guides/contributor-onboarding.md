# Contributor Onboarding Guide

Welcome to Hussh Research! This guide will help you get started as a contributor in 10-15 minutes.

## Quick Checklist (First-Time Contributors)

- [ ] Fork the repository at https://github.com/hushh-labs/hushh-research
- [ ] Clone your fork: `git clone https://github.com/YOUR_USERNAME/hushh-research.git`
- [ ] Read the [contributing.md](../../contributing.md) file
- [ ] Understand the [Product Contract](#product-contract) below
- [ ] Complete [Local Development Setup](#local-development-setup)
- [ ] Pick a [Recommended First Issue](#recommended-first-issues)
- [ ] Create your first PR with `git commit -s` signoff
- [ ] Wait for review and iterate

## Product Contract (Know Before You Code)

Hussh is built on **four non-negotiable invariants**. Every PR must respect these:

### 1. **Consent + Scoped Access** 🔐
- Sensitive access is **never implicit**
- Every operation requires explicit user consent
- Scope defines what agents/apps can do
- All changes must be auditable

### 2. **BYOK** (Bring Your Own Key) 🔑
- Users hold the key boundary
- Vault keys **never** become ordinary backend state
- Never assume the server holds plaintext keys

### 3. **Zero-Knowledge** 🤐
- Server stores **ciphertext and metadata only**
- Never store plaintext user data
- Encryption keys stay on the user side

### 4. **Tri-Flow Parity** 📱
- Web, iOS, and Android must stay aligned
- Shared product capabilities = consistent contracts
- Test across all platforms when relevant

**If your PR violates any of these, it won't merge.**

---

## Local Development Setup

### Prerequisites (5 minutes)

Required:
```bash
git --version          # v2.x+
node --version         # v20+
npm --version          # v10+
python3 --version      # v3.13+
jq --version           # any recent version
uv --version           # v0.1.0+
```

Don't have these? Install from:
- [Node.js](https://nodejs.org/) (includes npm)
- [Python 3.13](https://www.python.org/downloads/)
- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- [jq](https://stedolan.github.io/jq/download/)

**Optional** (for advanced work):
- `gcloud` CLI (for cloud-backed profiles)
- Xcode (for iOS native work)
- Android Studio (for Android native work)

### Step-by-Step Setup (10 minutes)

#### 1. Clone and Bootstrap
```bash
git clone https://github.com/YOUR_USERNAME/hushh-research.git
cd hushh-research
./bin/hushh bootstrap
```

This command:
- Installs frontend + backend dependencies
- Hydrates runtime profiles (with gcloud access)
- Activates the local profile
- Runs environment validation

**Troubleshooting:**
- If bootstrap fails, run: `./bin/hushh doctor --mode local`
- Clear cache: `rm -rf node_modules consent-protocol/.venv && ./bin/hushh bootstrap`

#### 2. Start the Backend
```bash
./bin/hushh terminal backend --mode local --reload
```

This starts the FastAPI server on http://localhost:8000.

**Troubleshooting:**
- Port 8000 already in use? Kill it: `lsof -ti:8000 | xargs kill -9`
- Database error? Check `consent-protocol/.env` file exists

#### 3. Start the Frontend (New Terminal)
```bash
./bin/hushh web
```

This starts the Next.js app on http://localhost:3000.

Open http://localhost:3000 in your browser.

**Troubleshooting:**
- Port 3000 already in use? Run: `./bin/hushh web --port 3001`

#### 4. Verify Setup
```bash
./bin/hushh doctor --mode local
```

Should show green checkmarks ✅. If not, scroll down to [Common Issues](#common-issues).

---

## Understanding the Monorepo Structure

```
hushh-research/
├── hushh-webapp/           # Next.js frontend (TypeScript)
│   ├── app/                # Next.js pages and layouts
│   ├── components/         # Reusable React components
│   ├── tests/              # Frontend tests
│   └── package.json
│
├── consent-protocol/       # FastAPI backend (Python)
│   ├── api/                # API routes and middleware
│   ├── hushh_mcp/          # Core consent service
│   ├── db/                 # Database schema + migrations
│   ├── tests/              # Backend tests
│   └── pyproject.toml      # Python dependencies
│
└── docs/                   # Architecture, operations, guides
    ├── guides/             # Getting started, environments
    └── reference/          # Deep-dive documentation
```

---

## Choosing Your Contribution Lane

### 🎨 Frontend Only
- Work in `hushh-webapp/` only
- Use: `./bin/hushh web --mode uat` (connects to live UAT backend)
- No backend setup needed

### 🔧 Backend Only
- Work in `consent-protocol/` only
- Use: `./bin/hushh terminal backend --mode local --reload`
- No frontend setup needed

### 📦 Full Stack
- Work in both folders
- Use: 
  ```bash
  ./bin/hushh terminal backend --mode local --reload
  ./bin/hushh web
  ```

### 📚 Documentation Only
- Work in `docs/` only
- No setup needed
- Preview locally: `python3 -m http.server 8080` in `docs/`

---

## Branch Naming Convention

**Use clear, semantic branch names:**

```bash
# Feature (new capability)
git checkout -b feat/your-feature-name

# Bug fix
git checkout -b fix/issue-number-or-description

# Documentation
git checkout -b docs/what-you-added

# Refactor (no feature/bug change)
git checkout -b refactor/what-changed

# Test/CI improvement
git checkout -b test/what-improved
```

**Example:**
```bash
git checkout -b feat/add-indian-market-support
git checkout -b fix/consent-token-expiry-bug
git checkout -b docs/contributor-onboarding
```

---

## Before You Commit: Code Quality Checklist

### TypeScript (Frontend)
```bash
cd hushh-webapp
npm run lint        # Check linting
npm run type-check  # Type check
npm run test        # Run tests
```

### Python (Backend)
```bash
cd consent-protocol
uv run pytest                    # Run tests
uv run mypy hushh_mcp/          # Type check
uv run ruff check --fix         # Fix linting
```

### All Code
```bash
# Check file for trailing whitespace, large files, etc.
./bin/hushh doctor --mode local
```

---

## Making Your First Commit

### 1. Stage Your Changes
```bash
git add path/to/files
```

### 2. Commit with Signoff (⚠️ Required)
```bash
git commit -s -m "feat: add new feature"
```

The `-s` flag adds your signature: `Signed-off-by: Your Name <email@example.com>`

**Why?** Apache-2.0 license requires DCO (Developer Certificate of Origin).

### 3. Push to Your Fork
```bash
git push origin feat/your-feature-name
```

### 4. Create a Pull Request
Go to https://github.com/hushh-labs/hushh-research/pulls and click "New Pull Request".

**PR Title Template:**
```
[TYPE] Brief description

Examples:
feat: add Indian market support
fix: resolve session token 401 error
docs: add contributor onboarding guide
```

**PR Description Template:**
```markdown
## Description
Brief description of what this PR does.

## Closes
Fixes #[issue number]

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
How did you test this?

## Checklist
- [ ] Code is linted and type-checked
- [ ] Tests pass locally
- [ ] PR commits are signed (`git commit -s`)
- [ ] Documentation updated (if needed)
```

---

## Testing Requirements

### When to Write Tests
- **Always:** Bug fixes (test reproduces the bug first)
- **Always:** New public APIs
- **Usually:** Feature code paths
- **Optional:** UI components (frontend tests are slower)

### Frontend Testing
```bash
cd hushh-webapp
npm test              # Run test suite
npm test -- --watch  # Watch mode
```

### Backend Testing
```bash
cd consent-protocol
uv run pytest                        # All tests
uv run pytest tests/test_file.py    # Single file
uv run pytest -v -k test_name       # Single test
```

---

## Recommended First Issues

### 🟢 Easy (2-3 hours) - Perfect for First PR
- [#543](https://github.com/hushh-labs/hushh-research/issues/543) - Documentation improvements
- [#542](https://github.com/hushh-labs/hushh-research/issues/542) - Onboarding guide (you're reading it!)
- README.md typos and clarifications
- Add missing docstrings to Python functions
- Missing type hints in consent service

### 🟡 Medium (4-6 hours) - Good Second PR
- [#485](https://github.com/hushh-labs/hushh-research/issues/485) - Add Indian market support
- [#545](https://github.com/hushh-labs/hushh-research/issues/545) - Expand RIA voice support
- Add integration tests for voice agent flow
- Implement type hints for consent service layer

### 🔴 Hard (8+ hours) - For Experienced Contributors
- [#547](https://github.com/hushh-labs/hushh-research/issues/547) - Metrics dashboard
- [#430](https://github.com/hushh-labs/hushh-research/issues/430) - Dual-layer PKM security
- [#567](https://github.com/hushh-labs/hushh-research/issues/567) - RIA flow verification

---

## Common Issues & Fixes

### Q: `./bin/hushh bootstrap` fails with "Python not found"
**A:** Ensure Python 3.13+ is installed and in PATH:
```bash
python3 --version
which python3
```

### Q: Frontend won't start, says port 3000 in use
**A:** Kill existing process or use different port:
```bash
./bin/hushh web --port 3001
```

### Q: Backend starts but database connection fails
**A:** Check `.env` file exists in `consent-protocol/`:
```bash
ls -la consent-protocol/.env
cat consent-protocol/.env | head -5
```

### Q: Tests fail locally but pass in CI
**A:** Clear cache and reinstall:
```bash
# Frontend
cd hushh-webapp && npm ci && npm test

# Backend
cd consent-protocol && uv sync && uv run pytest
```

### Q: "Signed-off-by line missing" error in PR
**A:** Amend your commit:
```bash
git commit --amend -s
git push origin feat/branch-name --force-with-lease
```

### Q: Getting type checking errors that seem wrong
**A:** Regenerate type stubs:
```bash
cd consent-protocol
uv run mypy --install-types
uv run mypy hushh_mcp/
```

---

## Code Style Guide (TL;DR)

### Python
- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/)
- Use type hints (`def func(x: str) -> int:`)
- Max line length: 100 characters
- Run: `uv run ruff check --fix` before committing

### TypeScript
- Use `const` by default, `let` if needed
- Add explicit return types to functions
- Use interfaces over types (for consistency)
- Run: `npm run lint --fix` before committing

### All Code
- Meaningful variable/function names
- Comments for "why", not "what"
- Avoid console.log (use logger instead)
- One logical change per commit

---

## Getting Help

### Can't Find an Answer?
1. Check [docs/guides/README.md](../../docs/guides/README.md) - Index of all guides
2. Check existing [GitHub Issues](https://github.com/hushh-labs/hushh-research/issues)
3. Ask in [GitHub Discussions](https://github.com/hushh-labs/hushh-research/discussions)
4. Reach out to maintainers in PR comments

### Want to Contribute Documentation?
Great! Start with:
- [docs/guides/README.md](../../docs/guides/README.md)
- [docs/reference/architecture/architecture.md](../../docs/reference/architecture/architecture.md)

---

## You're Ready! 🎉

You now have:
- ✅ Development environment running
- ✅ Understanding of the product contract
- ✅ Branch naming convention
- ✅ PR submission checklist
- ✅ Testing requirements
- ✅ First issue recommendations

**Next steps:**
1. Pick an issue from [Recommended First Issues](#recommended-first-issues)
2. Create a branch: `git checkout -b feat/your-feature`
3. Make your changes
4. Run lint + tests locally
5. Commit with signoff: `git commit -s`
6. Push and create a PR
7. Iterate based on review feedback

---

## Additional Resources

- **Guides:** [docs/guides/](../../docs/guides/)
- **Architecture:** [docs/reference/architecture/](../../docs/reference/architecture/)
- **Operations:** [docs/reference/operations/](../../docs/reference/operations/) (maintainers only)
- **Contributing:** [contributing.md](../../contributing.md)

Welcome aboard! 🚀

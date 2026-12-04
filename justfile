# Show all recipes
default:
    @just --list

# Format all code
fmt: fmt-backend fmt-frontend

# Check formatting without changing files (used by CI)
fmt-check: fmt-check-backend fmt-check-frontend

# Lint + typecheck everything
lint: lint-backend lint-frontend

# Run all tests
test: test-backend test-frontend

# Everything CI runs
check: fmt-check lint test

# Format, then lint and test (run before committing)
ready: fmt lint test

[working-directory: 'backend']
fmt-backend:
    cargo fmt

[working-directory: 'frontend']
fmt-frontend:
    pnpm exec prettier --write .

[working-directory: 'backend']
fmt-check-backend:
    cargo fmt --check

[working-directory: 'frontend']
fmt-check-frontend:
    pnpm exec prettier --check .

[working-directory: 'backend']
lint-backend:
    cargo clippy --all-targets -- -D warnings

[working-directory: 'frontend']
lint-frontend:
    pnpm lint
    pnpm exec tsc -b

[working-directory: 'backend']
test-backend:
    cargo test

[working-directory: 'frontend']
test-frontend:
    pnpm test

# Regenerate the frontend's TypeScript API types from the Rust types (ts-rs).
# Deletes the folder first, so types removed in Rust don't leave stale files behind.
# Also writes generated/index.ts which re-exports every type.
[working-directory: 'backend']
types:
    rm -rf ../frontend/src/model/generated
    cargo test export_bindings
    for f in ../frontend/src/model/generated/*.ts; do n=$(basename "$f" .ts); [ "$n" = index ] || echo "export type * from \"./$n\";"; done > ../frontend/src/model/generated/index.ts

# Backend (bacon, auto-restart) and frontend (Vite) together, output labelled per process.
# Ctrl+C is the normal way to stop this, so `[continue]` tells just not to treat it as a failure.
[continue]
[working-directory: 'frontend']
dev:
    pnpm exec concurrently --kill-others --names api,web --prefix-colors blue,green "cd ../backend && bacon --headless api" "pnpm dev"

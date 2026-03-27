# Quick Start: Build Verification

This guide walks you through reviewing the rn-typography package and verifying it builds correctly.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git (for cloning)

## Step 1: Review Current Structure

Check what exists in the project:

```bash
# List all directories
ls -la

# Check dist/ contents
ls -la dist/

# Verify tsup.config.ts
cat tsup.config.ts
```

## Step 2: Identify Issues

Common issues to look for:

1. **Source files in wrong location**: Should be in `src/`, not `dist/`
2. **Missing tsconfig.json**: Required for TypeScript compilation
3. **Wrong file extensions**: JSX files should be `.tsx`
4. **Build configuration errors**: Entry points must exist

## Step 3: Fix Structure

### Create src/ directory and move files:

```bash
# Create directory structure
mkdir -p src/components src/hooks src/utils

# Move source files from dist/ to src/
mv dist/components/Typography.ts src/components/Typography.tsx
mv dist/hooks/* src/hooks/
mv dist/utils/* src/utils/
mv dist/types.ts src/
mv dist/index.ts src/
```

### Create tsconfig.json:

Create `tsconfig.json` in project root:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022"],
    "jsx": "react-native",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Fix tsup.config.ts:

Update to remove jsx option (handled by tsconfig):

```typescript
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-native"],
  treeshake: true,
});
```

## Step 4: Install Dependencies

```bash
npm install
```

## Step 5: Run Build

```bash
npm run build
```

## Step 6: Verify Output

Check the build succeeded:

```bash
# Verify dist/ was created
ls -la dist/

# Check for required files
ls dist/*.js dist/*.mjs dist/*.d.ts

# Check bundle size
du -sh dist/
```

Expected output:
- `dist/index.js` (CommonJS)
- `dist/index.mjs` (ESM)
- `dist/index.d.ts` (TypeScript declarations)

## Step 7: Test Exports

Verify the built package exports correctly:

```bash
# Test CommonJS
node -e "const pkg = require('./dist/index.js'); console.log(Object.keys(pkg));"

# Test ESM
node --input-type=module -e "import * as pkg from './dist/index.mjs'; console.log(Object.keys(pkg));"
```

## Troubleshooting

### Build fails with "Cannot find entry"

**Cause**: Source files not in `src/` directory

**Fix**: Move files from `dist/` to `src/` as shown in Step 3

### TypeScript errors about JSX

**Cause**: `.ts` files containing JSX

**Fix**: Rename to `.tsx` extension

### Module resolution errors

**Cause**: Missing tsconfig.json or incorrect paths

**Fix**: Create tsconfig.json with proper settings

### Import errors in built output

**Cause**: Relative imports broken after file move

**Fix**: Update import paths in source files if needed

## Success Criteria

You've successfully verified the build when:

1. ✅ `npm run build` completes without errors
2. ✅ `dist/` contains .js, .mjs, and .d.ts files
3. ✅ Built package exports all public APIs
4. ✅ Package size is under 50KB
5. ✅ No TypeScript errors in strict mode

## Next Steps

Once build is verified:

1. Run tests: `npm test` (when configured)
2. Check code coverage: `npm run test:coverage`
3. Lint code: `npm run lint`
4. Format code: `npm run format`

See the project Constitution for development workflow requirements.

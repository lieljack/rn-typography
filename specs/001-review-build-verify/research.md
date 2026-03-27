# Research: Build System Analysis and Fixes

**Feature**: Review Application and Verify Build  
**Date**: 2026-03-27  
**Researcher**: opencode  

## Executive Summary

The rn-typography package has source files incorrectly located in the `dist/` directory, while the build configuration expects them in `src/`. This structural mismatch prevents the build from succeeding. The fix involves reorganizing files and creating proper TypeScript configuration.

## Findings

### Issue 1: Source File Location

**Problem**: All source files are in `dist/` instead of `src/`

**Evidence**:
```
dist/
├── components/Typography.ts
├── hooks/useTypographyStyle.ts
├── hooks/useTypographyTheme.tsx
├── utils/createTypography.ts
├── utils/defaultTheme.ts
├── utils/styleUtils.ts
├── types.ts
└── index.ts
```

**Impact**: tsup.config.ts specifies `entry: ["src/index.ts"]` but this file doesn't exist

**Decision**: Move all source files to `src/` directory

**Rationale**: 
- `dist/` should contain build output only
- `src/` is the standard convention for TypeScript source files
- Build tools expect this separation

---

### Issue 2: Missing tsconfig.json

**Problem**: No tsconfig.json file exists in the project root

**Evidence**: `ls -la` shows no tsconfig.json

**Impact**: 
- TypeScript compiler has no configuration
- IDE features may not work properly
- Build may fail with default settings

**Decision**: Create tsconfig.json with strict mode enabled

**Rationale**:
- Constitution mandates `strict: true`
- Required for proper type checking
- Enables modern TypeScript features

---

### Issue 3: JSX File Extension

**Problem**: `Typography.ts` contains JSX but has `.ts` extension

**Evidence**: Component files should use `.tsx` extension when containing JSX

**Impact**:
- TypeScript may not properly parse JSX
- Build errors possible

**Decision**: Rename `Typography.ts` to `Typography.tsx`

**Rationale**:
- TypeScript convention for JSX files
- Enables proper JSX parsing

---

### Issue 4: tsup Configuration

**Problem**: tsup.config.ts has `jsx: "react"` option which may not be needed

**Evidence**: Line 10 in tsup.config.ts

**Impact**:
- tsup handles JSX transformation automatically when entry files are .tsx
- Explicit jsx option may cause issues

**Decision**: Remove `jsx: "react"` from tsup.config.ts

**Rationale**:
- tsup detects JSX automatically
- Configuration should be minimal
- Let tsconfig handle TypeScript settings

## Technical Decisions

### Decision 1: Directory Structure

**Chosen**: Standard npm package structure with `src/` for source and `dist/` for output

```
src/
├── components/
│   └── Typography.tsx      # Renamed from .ts
├── hooks/
│   ├── useTypographyStyle.ts
│   └── useTypographyTheme.tsx
├── utils/
│   ├── createTypography.ts
│   ├── defaultTheme.ts
│   └── styleUtils.ts
├── types.ts
└── index.ts
```

**Alternatives considered**:
- Keep files in `dist/`: Rejected because `dist/` should be build output only
- Use different build tool: Rejected - tsup is already configured and appropriate

---

### Decision 2: TypeScript Configuration

**Chosen**: Create comprehensive tsconfig.json with strict mode

**Key settings**:
- `strict: true` (Constitution requirement)
- `module: ESNext` (for ESM output)
- `moduleResolution: bundler` (modern resolution)
- `jsx: react-native` (React Native JSX transform)
- `declaration: true` (for .d.ts generation)

**Alternatives considered**:
- Minimal tsconfig: Rejected - need full strict mode per Constitution
- Different JSX setting: Rejected - react-native is correct for RN projects

---

### Decision 3: Build Verification

**Chosen**: Run actual build and verify output

**Verification steps**:
1. Run `npm run build`
2. Check dist/ for .js, .mjs, and .d.ts files
3. Verify exports are accessible
4. Check bundle size

**Success criteria**:
- Build completes without errors
- All three output formats present
- Package size <50KB

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|---------|-----------|
| Import paths broken after move | Medium | High | Update all relative imports in source files |
| TypeScript errors in strict mode | High | Medium | Fix any type errors that surface |
| Peer dependency issues | Low | Medium | Ensure react/react-native are peer deps only |

## Recommendations

1. **Immediate**: Move source files to `src/` directory
2. **Immediate**: Create tsconfig.json with strict settings
3. **Immediate**: Fix file extensions (.tsx for JSX files)
4. **Verify**: Run build and confirm success
5. **Future**: Add tests to prevent regression (per Constitution)

## References

- Constitution: Type Safety First principle requires strict mode
- Constitution: Universal Compatibility requires peer dependencies only
- npm best practices: src/ vs dist/ separation
- TypeScript handbook: JSX file extensions

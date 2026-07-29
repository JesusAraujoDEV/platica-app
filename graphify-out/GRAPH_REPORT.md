# Graph Report - .  (2026-07-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 583 nodes · 1336 edges · 16 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.57)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01473600`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useTheme
- ThemeContext.tsx
- apiClient
- kiro-guard-code-quality.js
- BudgetsScreen.tsx
- dependencies
- AuthContext.tsx
- RatesScreen.tsx
- debts.ts
- RecurringForm.tsx
- transactions.ts
- expo
- package.json
- compilerOptions

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 63 edges
2. `apiClient()` - 42 edges
3. `useRemoteData()` - 27 edges
4. `MoneyCurrency` - 17 edges
5. `expo` - 15 edges
6. `RemoteState()` - 14 edges
7. `Money()` - 14 edges
8. `Button()` - 13 edges
9. `TextField()` - 12 edges
10. `fetchCategories()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `TabsLayout()` --calls--> `useTheme()`  [EXTRACTED]
  app/(tabs)/_layout.tsx → src/theme/ThemeContext.tsx
- `RootNavigator()` --calls--> `useTheme()`  [EXTRACTED]
  app/_layout.tsx → src/theme/ThemeContext.tsx
- `RootNavigator()` --calls--> `useAuth()`  [EXTRACTED]
  app/_layout.tsx → src/auth/AuthContext.tsx
- `CurrencyProvider()` --references--> `react`  [EXTRACTED]
  src/lib/CurrencyContext.ts → package.json
- `RateProvider()` --references--> `react`  [EXTRACTED]
  src/services/rates.ts → package.json

## Import Cycles
- None detected.

## Communities (16 total, 0 thin omitted)

### Community 0 - "useTheme"
Cohesion: 0.07
Nodes (41): IoniconsName, TabsLayout(), DebtRow(), PayDebtForm(), PayDebtFormProps, PayDebtValues, styles, today() (+33 more)

### Community 1 - "ThemeContext.tsx"
Cohesion: 0.07
Nodes (44): ComparativeCard(), styles, ForecastCard(), styles, NetCashFlowCard(), styles, StatBar(), StatBarProps (+36 more)

### Community 2 - "apiClient"
Cohesion: 0.07
Nodes (44): CategoryForm(), CategoryFormProps, styles, CategoryGroupForm(), CategoryGroupFormProps, styles, ChangePasswordSheet(), EditNameSheet() (+36 more)

### Community 3 - "kiro-guard-code-quality.js"
Cohesion: 0.07
Nodes (43): { configFor }, { dirname }, { violation, isExempt, findRoot }, {
  WRITE_TOOLS,
  filePath,
  readHookInput,
  respond,
  resultingContent,
  toolName,
}, { configFor }, { existsSync, readFileSync }, {
  WRITE_TOOLS,
  filePath,
  readHookInput,
  respond,
  resultingContent,
  toolName,
}, { configFor } (+35 more)

### Community 4 - "BudgetsScreen.tsx"
Cohesion: 0.07
Nodes (41): BudgetForm(), BudgetFormProps, styles, styles, DashboardData, DashboardScreen(), loadDashboard(), styles (+33 more)

### Community 5 - "dependencies"
Cohesion: 0.04
Nodes (49): expo, expo-constants, expo-font, expo-linking, expo-localization, @expo/metro-runtime, expo-router, expo-secure-store (+41 more)

### Community 6 - "AuthContext.tsx"
Cohesion: 0.08
Nodes (29): plugins, RootNavigator(), styles, expo-localization, expo-router, expo-secure-store, AuthContext, AuthContextValue (+21 more)

### Community 7 - "RatesScreen.tsx"
Cohesion: 0.10
Nodes (31): react, react, CurrencySwitch(), OPTIONS, format(), Money(), MoneyProps, CurrencyContext (+23 more)

### Community 8 - "debts.ts"
Cohesion: 0.08
Nodes (30): CURRENCIES, DebtForm(), DebtFormProps, DebtFormValues, styles, DebtRowProps, styles, Card() (+22 more)

### Community 9 - "RecurringForm.tsx"
Cohesion: 0.13
Nodes (28): initialDraft(), RecurringDraft, RecurringErrors, RecurringField, saveDraft(), validateDraft(), CURRENCIES, FREQUENCIES (+20 more)

### Community 10 - "transactions.ts"
Cohesion: 0.12
Nodes (25): Props, today(), TransactionForm(), msg(), styles, TransactionsScreen(), buildListQuery(), confirmTransaction() (+17 more)

### Community 11 - "expo"
Cohesion: 0.07
Nodes (26): backgroundColor, foregroundImage, adaptiveIcon, package, projectId, typedRoutes, expo, android (+18 more)

### Community 12 - "package.json"
Cohesion: 0.10
Nodes (20): @babel/core, babel-plugin-module-resolver, devDependencies, @babel/core, babel-plugin-module-resolver, @types/react, typescript, main (+12 more)

### Community 13 - "compilerOptions"
Cohesion: 0.13
Nodes (14): expo-env.d.ts, expo/tsconfig.base, .expo/types/**/*.ts, src/*, **/*.ts, **/*.tsx, compilerOptions, baseUrl (+6 more)

## Knowledge Gaps
- **183 isolated node(s):** `name`, `slug`, `version`, `orientation`, `icon` (+178 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `package.json`, `RatesScreen.tsx`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Why does `react` connect `RatesScreen.tsx` to `dependencies`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Why does `RateProvider()` connect `RatesScreen.tsx` to `useTheme`, `AuthContext.tsx`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **What connects `name`, `slug`, `version` to the rest of the system?**
  _183 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useTheme` be split into smaller, more focused modules?**
  _Cohesion score 0.06829488919041157 - nodes in this community are weakly interconnected._
- **Should `ThemeContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07402597402597402 - nodes in this community are weakly interconnected._
- **Should `apiClient` be split into smaller, more focused modules?**
  _Cohesion score 0.07012987012987013 - nodes in this community are weakly interconnected._
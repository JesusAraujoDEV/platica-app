# Graph Report - platica-app  (2026-12-01)

## Corpus Check
- 194 files · ~71,435 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1107 nodes · 2598 edges · 84 communities (61 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.57)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5a64dfc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AccountsScreen.tsx
- useTheme
- TransactionForm.tsx
- kiro-guard-code-quality.js
- dates.ts
- dependencies
- AuthContext.tsx
- RatesScreen.tsx
- apiClient
- RecurringScreen.tsx
- TransactionsScreen.tsx
- expo
- devDependencies
- compilerOptions
- savingsGoals.ts
- AGENTS.md — platica-app IA Entry
- What You Must Do When Invoked
- UpcomingSection.tsx
- syncReminders.ts
- RecurringForm.tsx
- Screen.tsx
- Incidencias del APK y preparación móvil — 2026-07-17
- app/_layout.tsx
- StatsScreen.tsx
- theme/index.ts
- 001 — iOS-style redesign, consultation charge and savings goals
- The circuit
- El circuito
- graphify reference: extra exports and benchmark
- Architectural Decision Records (ADRs)
- Documentation Maintenance Rules
- Briefs — Project manifestos
- NNNN — {Decision title in imperative}
- 2026-07-30 — Accounts CRUD (create/edit/delete)
- 2026-07-30 — Crew standard scaffolded into platica-app + cross-repo parity rule
- 2026-07-30 — Show payment progress percentage on debt rows
- 2026-07-30 — Login, dashboard totals, and stats NaN fixes
- 2026-07-30 — Rate calculator on the Rates screen
- 2026-07-30 — Fix RateProvider stuck at null rate (auth race on cold start)
- 2026-12-01 — iOS-style redesign, consultation charge, savings goals
- package.json
- graphify reference: query, path, explain
- Requirements — Technical work items
- Stories — Functional work items
- Work — Historical log (evidence, never truth)
- ChargeSheet.tsx
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- Accepted deviations from the crew documentation standard
- Documentation Index
- ThemeContext.tsx
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- Proposals — Ownerless ideas
- CLAUDE.md
- .claude/CLAUDE.md
- extraction-spec.md
- expo-font
- GoalsScreen.tsx
- expo-localization
- HomeScreen.tsx
- expo-secure-store
- expo-splash-screen
- expo-status-bar
- expo-system-ui
- ProfileScreen.tsx
- 2026-12-01 — Local reminders and native date picker
- react-native
- react-native-safe-area-context
- react-native-screens
- react-native-web
- react-native-worklets
- @react-navigation/bottom-tabs
- @react-navigation/native
- expo-constants
- @expo/metro-runtime
- expo-notifications
- react-native-gesture-handler
- react-native-reanimated
- DateChips.tsx

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 109 edges
2. `apiClient()` - 48 edges
3. `useRemoteData()` - 29 edges
4. `today()` - 26 edges
5. `formatAmount()` - 26 edges
6. `spacing` - 26 edges
7. `Button()` - 21 edges
8. `MoneyCurrency` - 20 edges
9. `TextField()` - 18 edges
10. `Account` - 18 edges

## Surprising Connections (you probably didn't know these)
- `TabsLayout()` --calls--> `useTheme()`  [EXTRACTED]
  app/(tabs)/_layout.tsx → src/theme/ThemeContext.tsx
- `RootNavigator()` --calls--> `useTheme()`  [EXTRACTED]
  app/_layout.tsx → src/theme/ThemeContext.tsx
- `RootNavigator()` --calls--> `useAuth()`  [EXTRACTED]
  app/_layout.tsx → src/auth/AuthContext.tsx
- `RootNavigator()` --calls--> `useNotificationRouting()`  [EXTRACTED]
  app/_layout.tsx → src/hooks/useNotificationRouting.ts
- `CurrencyProvider()` --references--> `react`  [EXTRACTED]
  src/lib/CurrencyContext.ts → package.json

## Import Cycles
- None detected.

## Communities (84 total, 23 thin omitted)

### Community 0 - "AccountsScreen.tsx"
Cohesion: 0.18
Nodes (15): AccountForm(), AccountFormProps, AccountFormValues, styles, AccountsScreen(), byCurrency(), TYPE_KEY, AccountCurrency (+7 more)

### Community 1 - "useTheme"
Cohesion: 0.23
Nodes (14): ComparativeCard(), styles, ForecastCard(), styles, NetCashFlowCard(), styles, StatBar(), StatBarProps (+6 more)

### Community 2 - "TransactionForm.tsx"
Cohesion: 0.18
Nodes (15): ChargeLineRow(), ContributeSheet(), CURRENCIES, GoalSheet(), TransactionForm(), AmountInput(), AmountInputProps, styles (+7 more)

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

### Community 4 - "dates.ts"
Cohesion: 0.26
Nodes (16): InstallmentPreview(), PER_KEY, DateField(), styles, validate(), addDays(), isIsoDate(), pad() (+8 more)

### Community 5 - "dependencies"
Cohesion: 0.12
Nodes (17): expo, expo-linking, expo-router, @expo/vector-icons, i18next, dependencies, expo, expo-linking (+9 more)

### Community 6 - "AuthContext.tsx"
Cohesion: 0.16
Nodes (16): AuthContext, AuthContextValue, AuthProfileResponse, AuthProvider(), AuthSessionResponse, AuthStatus, AuthUser, API_BASE_URL (+8 more)

### Community 7 - "RatesScreen.tsx"
Cohesion: 0.09
Nodes (38): react, react, CurrencySwitch(), OPTIONS, ALL_CURRENCIES, CalcCurrency, format(), RateCalculator() (+30 more)

### Community 8 - "apiClient"
Cohesion: 0.05
Nodes (57): CategoryGroupForm(), CategoryGroupFormProps, styles, DebtForm(), DebtFormValues, PayDebtValues, ChangePasswordSheet(), EditNameSheet() (+49 more)

### Community 9 - "RecurringScreen.tsx"
Cohesion: 0.07
Nodes (44): CategoryForm(), CategoryFormProps, styles, defaultCategory(), initialDraft(), RecurringDraft, RecurringErrors, RecurringField (+36 more)

### Community 10 - "TransactionsScreen.tsx"
Cohesion: 0.11
Nodes (28): MovementRow(), MovementRowProps, styles, useTransactionsFeed(), groupByDay(), loadRefs(), styles, TransactionsScreen() (+20 more)

### Community 11 - "expo"
Cohesion: 0.07
Nodes (26): backgroundColor, foregroundImage, adaptiveIcon, package, projectId, typedRoutes, expo, android (+18 more)

### Community 12 - "devDependencies"
Cohesion: 0.22
Nodes (9): @babel/core, babel-plugin-module-resolver, devDependencies, @babel/core, babel-plugin-module-resolver, @types/react, typescript, @types/react (+1 more)

### Community 13 - "compilerOptions"
Cohesion: 0.15
Nodes (12): expo-env.d.ts, expo/tsconfig.base, .expo/types/**/*.ts, **/*.ts, **/*.tsx, compilerOptions, baseUrl, ignoreDeprecations (+4 more)

### Community 16 - "savingsGoals.ts"
Cohesion: 0.08
Nodes (42): ContributeSheetProps, GoalRowProps, GoalSheetProps, InstallmentPreviewProps, message(), useGoalDetail(), GoalFrequency, many (+34 more)

### Community 17 - "AGENTS.md — platica-app IA Entry"
Cohesion: 0.05
Nodes (36): Agent rules, AGENTS.md — platica-app IA Entry, Architecture rules, Business & Discovery, Code quality rules (MANDATORY), Common commands, Communication (MANDATORY), Cross-repo parity rule (MANDATORY) (+28 more)

### Community 18 - "What You Must Do When Invoked"
Cohesion: 0.07
Nodes (26): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+18 more)

### Community 19 - "UpcomingSection.tsx"
Cohesion: 0.23
Nodes (9): BalancesSection(), CURRENCY_ICON, UpcomingSection(), GroupedList(), GroupedListProps, styles, ListRow(), ListRowProps (+1 more)

### Community 20 - "syncReminders.ts"
Cohesion: 0.15
Nodes (24): plugins, expo-localization, expo-secure-store, @react-native-community/datetimepicker, useReminders(), warn(), useRemindersSetting(), askPermissionOnce() (+16 more)

### Community 21 - "RecurringForm.tsx"
Cohesion: 0.10
Nodes (29): styles, CURRENCIES, DebtFormProps, styles, DebtRowProps, PayDebtForm(), PayDebtFormProps, styles (+21 more)

### Community 22 - "Screen.tsx"
Cohesion: 0.20
Nodes (8): BackLink(), styles, LargeTitle(), LargeTitleProps, styles, Screen(), ScreenProps, styles

### Community 23 - "Incidencias del APK y preparación móvil — 2026-07-17"
Cohesion: 0.12
Nodes (14): Autenticación móvil actual, Build local reproducible en Windows, CORS, Evidencia histórica, Gates antes de entregar otro APK, Incidencias confirmadas, Incidencias del APK y preparación móvil — 2026-07-17, Paridad web–móvil (+6 more)

### Community 24 - "app/_layout.tsx"
Cohesion: 0.17
Nodes (9): RootNavigator(), styles, useAuth(), PasswordField(), styles, useNotificationRouting(), LoginScreen(), styles (+1 more)

### Community 25 - "StatsScreen.tsx"
Cohesion: 0.07
Nodes (47): BudgetForm(), BudgetFormProps, BudgetsScreen(), styles, iso(), loadStats(), monthEnd(), monthStart() (+39 more)

### Community 26 - "theme/index.ts"
Cohesion: 0.14
Nodes (17): DebtRow(), progressOf(), styles, GoalSummary(), styles, Card(), CardProps, styles (+9 more)

### Community 27 - "001 — iOS-style redesign, consultation charge and savings goals"
Cohesion: 0.11
Nodes (16): 001 — iOS-style redesign, consultation charge and savings goals, Acceptance criteria, Changes, Edge cases, Estimation, Narrative, Open questions, Test scenarios (+8 more)

### Community 28 - "The circuit"
Cohesion: 0.18
Nodes (11): 0. Sponsor gate (when applicable), 1. Intent, 2. Analysis, 3. Implementation, 4. Validation, 5. Closure, Chaining policy — when to run the next role, when to stop, Delivery circuit — from intent to closure (+3 more)

### Community 29 - "El circuito"
Cohesion: 0.18
Nodes (11): 0. Compuerta del sponsor (cuando aplica), 1. Intención, 2. Análisis, 3. Implementación, 4. Validación, 5. Cierre, Circuito de entrega — de la intención al cierre, Economía de tokens — reglas para agentes (+3 more)

### Community 30 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 32 - "Architectural Decision Records (ADRs)"
Cohesion: 0.25
Nodes (6): Architectural Decision Records (ADRs), Convention, Index, Status values, When to write an ADR, Why ADRs

### Community 33 - "Documentation Maintenance Rules"
Cohesion: 0.25
Nodes (8): ADR lifecycle, Core principles, Doc styling, Documentation Maintenance Rules, Drift detection (manual checklist), What does NOT belong in docs, When to update which doc, Work item lifecycle (stories and requirements)

### Community 34 - "Briefs — Project manifestos"
Cohesion: 0.29
Nodes (7): Briefs — Project manifestos, Chaining, Convention, Frontmatter, Hard rules, How it reads, Lifecycle

### Community 35 - "NNNN — {Decision title in imperative}"
Cohesion: 0.29
Nodes (7): Consequences, Considered alternatives, Context, Decision, Migration notes, NNNN — {Decision title in imperative}, Open coordination points

### Community 36 - "2026-07-30 — Accounts CRUD (create/edit/delete)"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Accounts CRUD (create/edit/delete), Follow-ups, How, Promoted knowledge, What changed, Why

### Community 37 - "2026-07-30 — Crew standard scaffolded into platica-app + cross-repo parity rule"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Crew standard scaffolded into platica-app + cross-repo parity rule, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 38 - "2026-07-30 — Show payment progress percentage on debt rows"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Show payment progress percentage on debt rows, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 39 - "2026-07-30 — Login, dashboard totals, and stats NaN fixes"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Login, dashboard totals, and stats NaN fixes, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 40 - "2026-07-30 — Rate calculator on the Rates screen"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Rate calculator on the Rates screen, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 41 - "2026-07-30 — Fix RateProvider stuck at null rate (auth race on cold start)"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Fix RateProvider stuck at null rate (auth race on cold start), Follow-ups, How, Promoted knowledge, What changed, Why

### Community 42 - "2026-12-01 — iOS-style redesign, consultation charge, savings goals"
Cohesion: 0.29
Nodes (6): 2026-12-01 — iOS-style redesign, consultation charge, savings goals, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 43 - "package.json"
Cohesion: 0.17
Nodes (11): main, name, private, scripts, android, android:apk, ios, start (+3 more)

### Community 44 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 45 - "Requirements — Technical work items"
Cohesion: 0.40
Nodes (5): Lifecycle, Requirement template, Requirements — Technical work items, Rules, Structure

### Community 46 - "Stories — Functional work items"
Cohesion: 0.40
Nodes (5): Lifecycle, Rules, Stories — Functional work items, Story template, Structure

### Community 47 - "Work — Historical log (evidence, never truth)"
Cohesion: 0.40
Nodes (4): Authority contract, Convention, Entry format, Work — Historical log (evidence, never truth)

### Community 48 - "ChargeSheet.tsx"
Cohesion: 0.17
Nodes (17): ChargeLineRowProps, styles, ChargeSheetProps, styles, RecurringFormProps, Props, Props, blankLine() (+9 more)

### Community 49 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 50 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 51 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 52 - "Accepted deviations from the crew documentation standard"
Cohesion: 0.50
Nodes (4): Accepted deviations from the crew documentation standard, Code-quality exemptions (machine-readable), Convention, Registry

### Community 53 - "Documentation Index"
Cohesion: 0.50
Nodes (4): Documentation Index, Documentation trees, Layer-specific entry points, Routing table

### Community 54 - "ThemeContext.tsx"
Cohesion: 0.16
Nodes (14): GoalRow(), styles, statusColor(), styles, ProgressBar(), ProgressBarProps, styles, GoalStatus (+6 more)

### Community 57 - "Proposals — Ownerless ideas"
Cohesion: 0.67
Nodes (3): Convention, Lifecycle, Proposals — Ownerless ideas

### Community 62 - "GoalsScreen.tsx"
Cohesion: 0.17
Nodes (8): IoniconsName, TabsLayout(), expo-router, HeaderButton(), HeaderButtonProps, useReloadOnFocus(), GoalsScreen(), styles

### Community 64 - "HomeScreen.tsx"
Cohesion: 0.20
Nodes (8): ChargeSheet(), ChargeCallout(), ChargeCalloutProps, styles, GoalsSection(), MonthSection(), HomeScreen(), Sheet

### Community 69 - "ProfileScreen.tsx"
Cohesion: 0.32
Nodes (5): SUPPORTED_LANGUAGES, IconName, ProfileScreen(), styles, TOOLS

### Community 70 - "2026-12-01 — Local reminders and native date picker"
Cohesion: 0.29
Nodes (6): 2026-12-01 — Local reminders and native date picker, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 83 - "DateChips.tsx"
Cohesion: 0.24
Nodes (9): DateChipsProps, Quick, styles, DateField(), DateFieldProps, styles, longDate(), DateLimits (+1 more)

## Knowledge Gaps
- **439 isolated node(s):** `name`, `slug`, `version`, `orientation`, `icon` (+434 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `RatesScreen.tsx`, `package.json`, `expo-font`, `expo-localization`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `react-native`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-native-worklets`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `expo-constants`, `@expo/metro-runtime`, `expo-notifications`, `react-native-gesture-handler`, `react-native-reanimated`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Why does `react` connect `RatesScreen.tsx` to `dependencies`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `RateProvider()` connect `RatesScreen.tsx` to `app/_layout.tsx`, `apiClient`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `name`, `slug`, `version` to the rest of the system?**
  _439 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `kiro-guard-code-quality.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07329462989840348 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `RatesScreen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08776595744680851 - nodes in this community are weakly interconnected._
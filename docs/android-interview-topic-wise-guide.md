# Android Development — Complete Topic-Wise Interview Study Guide

> **100% Coverage:** All **18 Topic Groups**, **123 Topics**, and **1,119 Subtopics** from [`topics.txt`](./topics.txt), expanded with **Group 19 (AI for Android Developers)** and missing subtopics so every single interview question & answer across [`doc-1.docx`](./doc-1.docx) (`Q1–Q70`), [`doc-2.docx`](./doc-2.docx) (`Q71–Q104` + Machine Coding + Extra DSA), and [`doc-3.docx`](./doc-3.docx) (`Q105–Q127`) is covered topic-wise with zero gaps.

## How This Guide Is Organized

- **One self-contained study file:** Each Topic Group (`GROUP 01` through `GROUP 19`) starts with its complete **Topics & Subtopics Checklist** (with clickable `[Q#]` badges directly on the matching subtopics), followed immediately by **all Interview Questions & Answers** mapped to that group.
- **Zero missed or duplicated answers:** Every numbered question (`Q1–Q127`) has one canonical home Group where its full answer, Kotlin code, comparison tables, and Senior-level trade-offs live. Related subtopics in other groups carry a clickable `*(Related: [Q#])*` cross-link.
- **Docx additions cleanly marked:** Topics and subtopics required by `doc-1.docx`, `doc-2.docx`, or `doc-3.docx` that were not listed in `topics.txt` are tagged `*(Added from docx)*`.

## Preparation Priority & Recommended Study Order

### Priority Tiers (from `doc-1.docx`)

| Priority | Focus Area | Groups Covered |
|---|---|---|
| **1. Critical** | Kotlin, Coroutines & Flow (language internals, cancellation, structured concurrency, Flow operators, concurrency bugs) | Group 01, Group 02 |
| **2. Critical** | Architecture & Android Internals (MVVM, Clean Architecture, lifecycle, process death, DI, modularization) | Group 03, Group 04, Group 05 |
| **3. Critical** | Jetpack Compose & Performance (recomposition, state management, Compose phases, rendering, startup, memory, ANRs) | Group 09, Group 11, Group 16 |
| **4. High** | Networking, Storage & Testing (Retrofit/OkHttp, Room, caching, offline-first design, security, test strategy) | Group 06, Group 07, Group 08, Group 10, Group 12 |
| **5. High** | System Design, Machine Coding, DSA, AI & Leadership (checkout, image loading, downloads, SDUI, architecture & incident debugging) | Group 13, Group 14, Group 15, Group 17, Group 18, Group 19 |

### Recommended Preparation Order (from `doc-2.docx`)

**First: AI — 1–2 days**

LLM fundamentals, RAG, secure integration, AI coding agents and production evaluation.

**Second: DSA — 2–3 weeks**

Solve 2–3 problems daily, grouped by pattern. Explain your approach and complexity aloud.

**Third: Machine coding — 1–2 weeks**

Practise complete solutions under time limits, followed by code review, edge cases and tests.

These durations are a suggested starting plan; adjust them based on your interview date and current comfort level.

**My recommendation:** For your 8–10 years of Android experience, keep Android internals, Kotlin/Coroutines, Compose and architecture as your main preparation areas. Use DSA to clear coding rounds, machine coding to demonstrate implementation skills, and AI preparation to show that you can use modern engineering tools responsibly and build AI-enabled features when needed.

### Three-Level Answer Framework (from `doc-1.docx`)

For every critical topic, avoid memorizing answers word for word. Prepare three levels:
- **30-second answer:** Crisp definition and purpose.
- **2-minute answer:** How it works internally, with a concrete Kotlin/Android example.
- **Senior-level follow-up:** Trade-offs, failure scenarios, debugging steps, and why you chose one approach over another.

## Topic Groups Quick Navigation

| Group | Title | Priority | Subtopics | Questions Mapped |
|---|---|---|---|---|
| [GROUP 01](#group-01-kotlin-programming) | KOTLIN PROGRAMMING | Critical | 65 | [Q1](#q1-what-is-the-difference-between-val-var-and-const-val), [Q2](#q2-what-is-the-difference-between-and), [Q3](#q3-explain-inline-noinline-crossinline-and-reified), [Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface), [Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also), [Q6](#q6-what-are-extension-functions-and-can-they-override-member-functions), [Q7](#q7-what-is-the-difference-between-lateinit-and-lazy), [Q8](#q8-what-are-kotlin-delegates) |
| [GROUP 02](#group-02-multithreading-coroutines-and-flow) | MULTITHREADING, COROUTINES AND FLOW | Critical | 79 | [Q9](#q9-what-is-the-difference-between-a-thread-and-a-coroutine), [Q10](#q10-what-is-the-difference-between-launch-and-async), [Q11](#q11-what-is-structured-concurrency), [Q12](#q12-explain-suspend-withcontext-launch-and-runblocking), [Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope), [Q14](#q14-how-does-coroutine-cancellation-work), [Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow), [Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest), [Q17](#q17-what-is-the-difference-between-collect-and-collectlatest), [Q18](#q18-how-do-you-handle-errors-in-kotlin-flow), [Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate), [Q20](#q20-how-do-you-combine-multiple-network-requests) |
| [GROUP 03](#group-03-dependency-injection-dagger-and-hilt) | DEPENDENCY INJECTION – DAGGER AND HILT | Critical | 50 | [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt) |
| [GROUP 04](#group-04-android-fundamentals-and-internals) | ANDROID FUNDAMENTALS AND INTERNALS | Critical | 74 | [Q21](#q21-explain-the-activity-lifecycle), [Q22](#q22-what-happens-during-configuration-changes-and-process-death), [Q23](#q23-why-should-you-use-the-default-fragment-constructor), [Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment), [Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread), [Q27](#q27-what-are-anrs-and-how-do-you-debug-them), [Q28](#q28-explain-handler-looper-and-messagequeue), [Q30](#q30-how-does-an-android-app-start), [Q50](#q50-how-would-you-implement-pagination) |
| [GROUP 05](#group-05-android-architecture-and-design-patterns) | ANDROID ARCHITECTURE AND DESIGN PATTERNS | Critical | 89 | [Q31](#q31-explain-mvvm-why-do-we-use-it), [Q32](#q32-explain-clean-architecture-and-its-dependency-rule), [Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose), [Q34](#q34-what-is-solid-give-an-android-example), [Q36](#q36-why-use-multi-module-architecture), [Q37](#q37-how-do-you-handle-ui-state-and-one-time-events), [Q105](#q105-what-are-design-patterns-and-why-do-we-use-them), [Q106](#q106-explain-the-three-categories-of-design-patterns), [Q107](#q107-what-is-the-factory-pattern), [Q108](#q108-implement-a-simple-factory-in-kotlin), [Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory), [Q110](#q110-what-is-factory-method), [Q111](#q111-what-is-abstract-factory), [Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference), [Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle), [Q114](#q114-explain-singleton-pattern), [Q115](#q115-explain-builder-pattern), [Q116](#q116-explain-strategy-pattern), [Q117](#q117-explain-observer-pattern), [Q118](#q118-explain-adapter-pattern), [Q119](#q119-explain-decorator-pattern), [Q120](#q120-explain-state-pattern), [Q121](#q121-explain-command-pattern), [Q122](#q122-explain-chain-of-responsibility), [Q123](#q123-explain-facade-pattern), [Q124](#q124-explain-repository-pattern), [Q125](#q125-which-design-patterns-would-you-use-in-a-real-android-shopping-app), [Q126](#q126-what-are-the-most-common-mistakes-when-applying-design-patterns), [Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations) |
| [GROUP 06](#group-06-database-and-offline-first-architecture) | DATABASE AND OFFLINE-FIRST ARCHITECTURE | High | 55 | [Q47](#q47-how-do-you-design-an-offline-first-application), [Q48](#q48-how-would-you-design-caching) |
| [GROUP 07](#group-07-networking-and-api-integration) | NETWORKING AND API INTEGRATION | High | 66 | [Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp), [Q49](#q49-how-do-you-handle-authentication-and-token-refresh), [Q51](#q51-how-do-you-avoid-duplicate-payment-requests) |
| [GROUP 08](#group-08-background-processing-and-workmanager) | BACKGROUND PROCESSING AND WORKMANAGER | Critical / High | 33 | [Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine) |
| [GROUP 09](#group-09-jetpack-compose) | JETPACK COMPOSE | Critical | 96 | [Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views), [Q39](#q39-what-is-recomposition-is-it-expensive), [Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel), [Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow), [Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope), [Q43](#q43-explain-composes-composition-layout-and-drawing-phases), [Q44](#q44-what-is-derivedstateof-when-should-you-use-it), [Q45](#q45-how-do-you-optimize-a-slow-compose-screen) |
| [GROUP 10](#group-10-android-security-and-apk-optimization) | ANDROID SECURITY AND APK OPTIMIZATION | High | 42 | [Q55](#q55-how-do-you-reduce-apkaab-size), [Q56](#q56-what-android-security-practices-do-you-follow) |
| [GROUP 11](#group-11-memory-management-and-leak-detection) | MEMORY MANAGEMENT AND LEAK DETECTION | Critical | 38 | [Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror), [Q53](#q53-how-does-garbage-collection-work-in-android), [Q54](#q54-how-do-you-investigate-excessive-memory-usage) |
| [GROUP 12](#group-12-testing-and-code-quality) | TESTING AND CODE QUALITY | High | 48 | [Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow), [Q58](#q58-what-is-your-testing-pyramid-for-android), [Q59](#q59-how-do-you-make-code-testable) |
| [GROUP 13](#group-13-machine-coding-and-hands-on-projects) | MACHINE CODING AND HANDS-ON PROJECTS | High | 44 | [Q65](#q65-how-do-you-approach-an-android-machine-coding-round), [Q85](#q85-how-do-you-structure-a-machine-coding-solution), [Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen), [Q87](#q87-how-do-you-design-an-extensible-payment-manager), [Q88](#q88-how-do-you-implement-an-lru-cache), [Q89](#q89-how-do-you-handle-failures-in-machine-coding-solutions) + [MC-1..5](#frequently-asked-machine-coding-problems-doc-2docx-group-12a) & [Product Listing Spec](#practice-exercise-product-listing-doc-2docx-group-12c) |
| [GROUP 14](#group-14-android-system-design) | ANDROID SYSTEM DESIGN | High | 135 | [Q60](#q60-design-an-image-loading-library-for-android), [Q61](#q61-design-a-file-downloader-that-survives-process-death), [Q62](#q62-design-a-scalable-checkoutpayment-module), [Q64](#q64-how-would-you-design-an-analytics-sdk) |
| [GROUP 15](#group-15-advanced-android-engineering) | ADVANCED ANDROID ENGINEERING | High | 40 | [Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server) |
| [GROUP 16](#group-16-android-performance-optimization) | ANDROID PERFORMANCE OPTIMIZATION | Critical | 61 | [Q52](#q52-how-do-you-reduce-android-app-startup-time) |
| [GROUP 17](#group-17-data-structures-and-algorithms) | DATA STRUCTURES AND ALGORITHMS | High (2–3 weeks practice) | 65 | [Q90](#q90-what-are-time-and-space-complexity), [Q91](#q91-arraylist-vs-linkedlist-what-is-the-complexity-difference), [Q92](#q92-two-sum-find-two-indices-whose-values-equal-the-target), [Q93](#q93-find-the-first-non-repeating-character-in-a-string), [Q94](#q94-valid-parentheses), [Q95](#q95-binary-search-in-a-sorted-array), [Q96](#q96-maximum-sum-of-a-contiguous-subarray), [Q97](#q97-longest-substring-without-repeating-characters), [Q98](#q98-merge-overlapping-intervals), [Q99](#q99-reverse-a-linked-list), [Q100](#q100-detect-a-cycle-in-a-linked-list), [Q101](#q101-find-the-maximum-depth-of-a-binary-tree), [Q102](#q102-explain-bfs-vs-dfs), [Q103](#q103-what-is-dynamic-programming), [Q104](#q104-what-is-the-difference-between-greedy-and-dynamic-programming) + [12 Extra DSA Problems](#12-more-dsa-questions-you-should-practise-doc-2docx-group-13c) |
| [GROUP 18](#group-18-career-resume-and-interview-preparation) | CAREER, RESUME AND INTERVIEW PREPARATION | High (Lead/Staff differentiator) | 63 | [Q66](#q66-describe-the-architecture-of-your-current-application), [Q67](#q67-tell-me-about-a-difficult-production-issue-you-solved), [Q68](#q68-how-do-you-decide-whether-to-refactor-or-rewrite-a-legacy-module), [Q69](#q69-how-do-you-handle-disagreements-about-architecture), [Q70](#q70-how-do-you-review-code-as-a-senior-engineer) + [30-Item Checklist](#final-interview-revision-checklist-doc-1docx) |
| [GROUP 19](#group-19-ai-for-android-developers) | AI FOR ANDROID DEVELOPERS *(Added from doc-2.docx Group 11)* | Modern Essential (1–2 days prep) | 14 | [Q71](#q71-what-is-an-llm-and-how-does-it-work), [Q72](#q72-what-is-the-difference-between-ai-ml-deep-learning-and-generative-ai), [Q73](#q73-what-is-a-prompt-and-how-do-you-write-a-good-one), [Q74](#q74-what-is-rag-and-when-would-you-use-it), [Q75](#q75-what-is-the-difference-between-rag-and-fine-tuning), [Q76](#q76-what-are-hallucinations-and-how-do-you-reduce-them), [Q77](#q77-how-would-you-integrate-an-llm-into-an-android-app), [Q78](#q78-how-would-you-implement-streaming-ai-responses), [Q79](#q79-what-is-function-calling-or-tool-calling-in-llms), [Q80](#q80-how-do-you-evaluate-an-ai-feature-before-release), [Q81](#q81-how-do-you-use-ai-coding-assistants-in-android-development), [Q82](#q82-how-would-you-use-an-ai-agent-to-debug-a-production-crash), [Q83](#q83-what-is-the-difference-between-an-ai-assistant-and-an-ai-agent), [Q84](#q84-how-do-you-protect-company-code-and-data-when-using-ai-tools) |

---

## GROUP 01: KOTLIN PROGRAMMING

> **Priority:** Critical | **Source:** doc-1.docx (Group 1) | **Topics:** 6 | **Subtopics:** 65 | **Questions:** [Q1](#q1-what-is-the-difference-between-val-var-and-const-val), [Q2](#q2-what-is-the-difference-between-and), [Q3](#q3-explain-inline-noinline-crossinline-and-reified), [Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface), [Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also), [Q6](#q6-what-are-extension-functions-and-can-they-override-member-functions), [Q7](#q7-what-is-the-difference-between-lateinit-and-lazy), [Q8](#q8-what-are-kotlin-delegates)

### Topics & Subtopics

#### 1.1 Kotlin Fundamentals

- Introduction to Kotlin
- Kotlin vs Java
- Variables: val and var — **[Q1](#q1-what-is-the-difference-between-val-var-and-const-val)**
- Data Types
- Type Inference
- Operators and Expressions — **[Q2](#q2-what-is-the-difference-between-and)**
- Null Safety
- Type Casting and Smart Casts
- Control Flow
- Loops and Ranges
- Arrays and Collections
- Strings and String Templates

#### 1.2 Object-Oriented Programming

- Classes and Objects
- Constructors
- Primary and Secondary Constructors
- Inheritance
- Polymorphism
- Abstraction
- Encapsulation
- Abstract Classes vs Interfaces
- Visibility Modifiers
- Data Classes
- Enum Classes — **[Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface)**
- Sealed Classes and Interfaces — **[Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface)**
- Object and Companion Objects

#### 1.3 Functional Programming

- Lambda Expressions
- Higher-Order Functions
- Function Types
- Extension Functions — **[Q6](#q6-what-are-extension-functions-and-can-they-override-member-functions)**
- Inline Functions — **[Q3](#q3-explain-inline-noinline-crossinline-and-reified)**
- Noinline and Crossinline — **[Q3](#q3-explain-inline-noinline-crossinline-and-reified)**
- Local Functions
- Anonymous Functions
- Function References
- Closures

#### 1.4 Advanced Kotlin

- Generics
- Variance: In, Out and Invariant
- Reified Types — **[Q3](#q3-explain-inline-noinline-crossinline-and-reified)**
- Delegation — **[Q8](#q8-what-are-kotlin-delegates)**
- Delegated Properties — **[Q8](#q8-what-are-kotlin-delegates)**
- Lazy Initialization — **[Q7](#q7-what-is-the-difference-between-lateinit-and-lazy)**
- Lateinit — **[Q7](#q7-what-is-the-difference-between-lateinit-and-lazy)**
- Scope Functions — **[Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also)**
- let, run, with, apply, also — **[Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also)**
- Operator Overloading
- Destructuring Declarations
- Type Aliases
- Annotations
- Reflection
- Sequences vs Collections

#### 1.5 Kotlin Internals

- Kotlin Compiler Internals
- Kotlin to JVM Bytecode
- JVM Fundamentals
- Kotlin-Java Interoperability
- Data Class Internals
- Inline Function Internals — *Related: [Q3](#q3-explain-inline-noinline-crossinline-and-reified)*
- Suspend Function Compilation
- Memory Allocation in Kotlin
- equals() and hashCode() Internals — *Related: [Q2](#q2-what-is-the-difference-between-and)*

#### 1.6 Kotlin Interview Preparation

- Basic Kotlin Interview Questions — *Related: [Q1](#q1-what-is-the-difference-between-val-var-and-const-val), [Q2](#q2-what-is-the-difference-between-and), [Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also), [Q6](#q6-what-are-extension-functions-and-can-they-override-member-functions), [Q7](#q7-what-is-the-difference-between-lateinit-and-lazy)*
- Intermediate Kotlin Interview Questions — *Related: [Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface), [Q8](#q8-what-are-kotlin-delegates)*
- Advanced Kotlin Interview Questions — *Related: [Q3](#q3-explain-inline-noinline-crossinline-and-reified)*
- Kotlin Output-Based Questions
- Kotlin Coding Problems
- Kotlin Tricky Questions

### GROUP 01 — Interview Questions & Answers

#### Q1. What is the difference between `val`, `var`, and `const val`?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.1 Kotlin Fundamentals → Variables: val and var*

**Best answer:**

- `val` is a read-only reference: it cannot be reassigned after initialization.
- `var` is a mutable reference: it can be reassigned.
- `const val` is a compile-time constant. It must be a top-level or `object`/`companion object` property of a supported primitive or `String` type and cannot have a custom getter.

```kotlin
val user = User("A")
user.name = "B"       // Allowed if name is mutable

var count = 1
count = 2              // Allowed

const val BASE_URL = "https://api.example.com"
```

**Senior-level insight:** `val` does not make an object immutable. It only prevents reassignment of the reference. Also, `const val` values can be inlined into consuming code, so changing a library constant may require recompiling consumers.

#### Q2. What is the difference between `==` and `===`?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.1 Kotlin Fundamentals → Operators and Expressions*

- `==` checks structural equality, equivalent to a null-safe equality check using `equals()`.
- `===` checks referential equality: whether two references point to the same object.

```kotlin
val a = String(charArrayOf('a', 'b'))
val b = String(charArrayOf('a', 'b'))

println(a == b)   // true
println(a === b)  // false
```

Use `==` for business-value comparisons. Use `===` only when object identity matters.

#### Q3. Explain `inline`, `noinline`, `crossinline`, and `reified`.

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.3 Functional Programming → Inline Functions; 1.3 Functional Programming → Noinline and Crossinline; 1.4 Advanced Kotlin → Reified Types*

**Best answer:**

`inline` asks the compiler to inline a function's body and eligible lambda arguments at the call site. This can reduce lambda-related allocation overhead and enable non-local returns from eligible lambdas.

- `noinline`: prevents a particular lambda parameter from being inlined.
- `crossinline`: allows inlining but prohibits non-local returns from the lambda.
- `reified`: makes a generic type parameter available at runtime inside an inline function.

```kotlin
inline fun <reified T> Any?.isType(): Boolean = this is T

val result = "hello".isType<String>() // true
```

**Trade-off:** Excessive inlining increases bytecode size and can hurt instruction-cache behavior. I use it where it solves a concrete problem, especially for reified APIs and small higher-order functions.

#### Q4. What is the difference between `sealed class`, `enum class`, and a regular interface?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.2 Object-Oriented Programming → Enum Classes; 1.2 Object-Oriented Programming → Sealed Classes and Interfaces*

| Type | Best use case |
| --- | --- |
| `enum class` | A fixed set of singleton constants |
| `sealed class` / `sealed interface` | A restricted hierarchy with different data or behavior per subtype |
| Regular interface | An extensible contract that unrelated types can implement |

```kotlin
sealed interface PaymentState {
    data object Loading : PaymentState
    data class Success(val transactionId: String) : PaymentState
    data class Error(val message: String) : PaymentState
}

fun render(state: PaymentState) = when (state) {
    PaymentState.Loading -> "Loading"
    is PaymentState.Success -> "Paid: ${state.transactionId}"
    is PaymentState.Error -> state.message
}
```

The exhaustive `when` expression makes missing states easier to catch at compile time when the hierarchy is fully known.

#### Q5. Explain Kotlin scope functions: `let`, `run`, `with`, `apply`, `also`.

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.4 Advanced Kotlin → Scope Functions; 1.4 Advanced Kotlin → let, run, with, apply, also*

| Function | Receiver inside lambda | Returns | Common use |
| --- | --- | --- | --- |
| `let` | `it` | Lambda result | Transform nullable values |
| `run` | `this` | Lambda result | Compute a result using a receiver |
| `with` | `this` | Lambda result | Group operations on an existing object |
| `apply` | `this` | Original object | Configure an object |
| `also` | `it` | Original object | Logging, debugging, side effects |

```kotlin
val user = User().apply {
    name = "Alex"
    age = 30
}.also {
    log("Created user: ${it.name}")
}
```

**Senior-level insight:** Scope functions are not inherently better code. Deeply nested chains make control flow difficult to understand. Choose based on receiver, return value, and readability.

#### Q6. What are extension functions, and can they override member functions?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.3 Functional Programming → Extension Functions*

Extension functions provide convenient syntax without modifying the original class.

```kotlin
fun String.isValidEmail(): Boolean = contains("@")
```

They are resolved statically based on the declared receiver type. They do not actually add members to the class and cannot override existing member functions. A member function takes precedence over an extension with the same applicable signature.

#### Q7. What is the difference between `lateinit` and `lazy`?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.4 Advanced Kotlin → Lazy Initialization; 1.4 Advanced Kotlin → Lateinit*

- `lateinit var`: initialization is deferred and assigned later; accessing it before initialization throws `UninitializedPropertyAccessException`.
- `val x by lazy { ... }`: initializes on first access and caches the result.

```kotlin
lateinit var repository: Repository

val config by lazy {
    loadConfig()
}
```

Use `lateinit` when the lifecycle or framework supplies a value later. Use `lazy` for deferred computation.

On Android, avoid retaining an Activity or Fragment view inside an object whose lifetime exceeds that UI.

#### Q8. What are Kotlin delegates?

*Source: `doc-1.docx` (Group 1 — Kotlin: language fundamentals and internals) | Mapped to: 1.4 Advanced Kotlin → Delegation; 1.4 Advanced Kotlin → Delegated Properties*

Delegation lets a property or interface behavior be implemented by another object.

```kotlin
var name: String by Delegates.observable("") { _, old, new ->
    println("$old -> $new")
}
```

Common examples include `lazy`, `observable`, `vetoable`, and interface delegation with `by`.

**Senior-level angle:** Delegates reduce boilerplate, but property delegates can hide synchronization, allocation or lifecycle behavior. Understand what the delegate actually does before using it in performance-sensitive paths.

---

## GROUP 02: MULTITHREADING, COROUTINES AND FLOW

> **Priority:** Critical | **Source:** doc-1.docx (Group 2) | **Topics:** 6 | **Subtopics:** 79 | **Questions:** [Q9](#q9-what-is-the-difference-between-a-thread-and-a-coroutine), [Q10](#q10-what-is-the-difference-between-launch-and-async), [Q11](#q11-what-is-structured-concurrency), [Q12](#q12-explain-suspend-withcontext-launch-and-runblocking), [Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope), [Q14](#q14-how-does-coroutine-cancellation-work), [Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow), [Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest), [Q17](#q17-what-is-the-difference-between-collect-and-collectlatest), [Q18](#q18-how-do-you-handle-errors-in-kotlin-flow), [Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate), [Q20](#q20-how-do-you-combine-multiple-network-requests)

### Topics & Subtopics

#### 2.1 Threading Fundamentals

- Process vs Thread
- Main Thread and Background Thread
- Thread Lifecycle
- ThreadPool
- ExecutorService
- Runnable and Callable
- Synchronization
- Locks and Mutex
- Race Conditions
- Deadlocks
- Volatile Variables
- Atomic Variables
- Thread Safety

#### 2.2 Kotlin Coroutines Fundamentals

- Introduction to Coroutines
- Coroutines vs Threads — **[Q9](#q9-what-is-the-difference-between-a-thread-and-a-coroutine)**
- Suspend Functions — **[Q12](#q12-explain-suspend-withcontext-launch-and-runblocking)**
- Coroutine Builders — **[Q12](#q12-explain-suspend-withcontext-launch-and-runblocking)**
- Launch vs Async — **[Q10](#q10-what-is-the-difference-between-launch-and-async)**
- CoroutineScope — **[Q11](#q11-what-is-structured-concurrency)**
- GlobalScope
- Dispatchers
- Job and Deferred — **[Q10](#q10-what-is-the-difference-between-launch-and-async)**
- CoroutineContext
- withContext — **[Q12](#q12-explain-suspend-withcontext-launch-and-runblocking)**
- Structured Concurrency — **[Q11](#q11-what-is-structured-concurrency)**
- Coroutine Cancellation — **[Q14](#q14-how-does-coroutine-cancellation-work)**
- Exception Handling — **[Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope)**
- SupervisorJob — *Related: [Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope)*
- SupervisorScope — **[Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope)**
- Timeout Handling

#### 2.3 Coroutines Internals

- How Suspend Functions Work Internally
- Continuation Passing Style (CPS)
- State Machine Transformation
- Continuation Interface
- Coroutine Lifecycle Internals
- CoroutineContext Internals
- CoroutineDispatcher Internals
- Job Internals
- Cancellation Internals — *Related: [Q14](#q14-how-does-coroutine-cancellation-work)*
- Exception Propagation — *Related: [Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope)*
- Structured Concurrency Internals — *Related: [Q11](#q11-what-is-structured-concurrency)*
- Coroutine Scheduling

#### 2.4 Flow API

- Introduction to Flow — **[Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow)**
- Cold Flow vs Hot Flow — **[Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow)**
- Flow Builders
- Flow Operators
- Intermediate and Terminal Operators
- map, filter, transform
- flatMapConcat — **[Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest)**
- flatMapMerge — **[Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest)**
- flatMapLatest — **[Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest)**
- combine and zip — **[Q20](#q20-how-do-you-combine-multiple-network-requests)**
- merge — **[Q20](#q20-how-do-you-combine-multiple-network-requests)**
- catch and retry — **[Q18](#q18-how-do-you-handle-errors-in-kotlin-flow)**
- flowOn — **[Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate)**
- buffer — **[Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate)**
- conflate — **[Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate)**
- collectLatest — **[Q17](#q17-what-is-the-difference-between-collect-and-collectlatest)**
- StateFlow — **[Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow)**
- SharedFlow — **[Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow)**
- stateIn and shareIn
- Channels vs Flow
- Backpressure Handling — *Related: [Q17](#q17-what-is-the-difference-between-collect-and-collectlatest), [Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate)*

#### 2.5 Coroutines and Flow Practical Implementation

- API Calls Using Coroutines
- Parallel API Calls — **[Q20](#q20-how-do-you-combine-multiple-network-requests)**
- Sequential API Calls — **[Q20](#q20-how-do-you-combine-multiple-network-requests)**
- Multiple API Calls with Async — **[Q10](#q10-what-is-the-difference-between-launch-and-async)**, **[Q20](#q20-how-do-you-combine-multiple-network-requests)**
- Cancellation on Screen Exit
- Retry Mechanism
- Search Using Debounce — *Related: [Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest), [Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen)*
- Pagination Using Flow — *Related: [Q50](#q50-how-would-you-implement-pagination)*
- State Management Using StateFlow — *Related: [Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow), [Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)*
- Event Handling Using SharedFlow — *Related: [Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow), [Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)*

#### 2.6 Coroutines and Flow Interview Preparation

- Basic Interview Questions — *Related: [Q9](#q9-what-is-the-difference-between-a-thread-and-a-coroutine), [Q10](#q10-what-is-the-difference-between-launch-and-async), [Q12](#q12-explain-suspend-withcontext-launch-and-runblocking)*
- Advanced Interview Questions — *Related: [Q11](#q11-what-is-structured-concurrency), [Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope), [Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow), [Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest), [Q17](#q17-what-is-the-difference-between-collect-and-collectlatest), [Q18](#q18-how-do-you-handle-errors-in-kotlin-flow), [Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate), [Q20](#q20-how-do-you-combine-multiple-network-requests)*
- Internal Working Questions — *Related: [Q14](#q14-how-does-coroutine-cancellation-work)*
- Output-Based Questions
- Real-World Scenarios
- Coding Problems

### GROUP 02 — Interview Questions & Answers

#### Q9. What is the difference between a thread and a coroutine?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → Coroutines vs Threads*

A thread is an operating-system execution resource. A coroutine is a lightweight unit of work managed by a coroutine runtime.

Coroutines can suspend without blocking their underlying thread, allowing many concurrent operations to share a relatively small number of threads.

```kotlin
viewModelScope.launch {
    val user = repository.getUser()
    _uiState.value = UiState.Success(user)
}
```

The coroutine does not automatically make blocking code non-blocking. If `getUser()` blocks a thread, it must be implemented or invoked appropriately.

#### Q10. What is the difference between `launch` and `async`?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → Launch vs Async; 2.2 Kotlin Coroutines Fundamentals → Job and Deferred; 2.5 Coroutines and Flow Practical Implementation → Multiple API Calls with Async*

- `launch` starts a coroutine and returns a `Job`. It is generally used for work whose result is communicated through state or side effects.
- `async` returns a `Deferred<T>` and exposes its result through `await()`.

```kotlin
coroutineScope {
    val profile = async { api.getProfile() }
    val orders = async { api.getOrders() }

    show(profile.await(), orders.await())
}
```

The two requests can run concurrently, assuming their implementations and dispatchers permit it.

**Senior-level insight:** `async` is not a fire-and-forget replacement for `launch`. An uncaught exception in a child `async` coroutine can cancel its parent even if nobody calls `await()`. Use structured concurrency and choose the correct failure policy.

#### Q11. What is structured concurrency?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → CoroutineScope; 2.2 Kotlin Coroutines Fundamentals → Structured Concurrency*

Structured concurrency means child coroutines belong to a defined parent scope, and the parent controls their lifetime and completion.

**Benefits:**

- Cancellation propagates through the job hierarchy.
- Parent scopes wait for children to finish.
- Errors can propagate according to the chosen coroutine structure.
- Work is less likely to outlive the screen or operation that started it.

For Android, use `viewModelScope` for ViewModel-owned work and `lifecycleScope` for lifecycle-owned work. Use application-owned scopes only for work that genuinely needs an application-level lifetime.

#### Q12. Explain `suspend`, `withContext`, `launch`, and `runBlocking`.

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → Suspend Functions; 2.2 Kotlin Coroutines Fundamentals → Coroutine Builders; 2.2 Kotlin Coroutines Fundamentals → withContext*

| API | Purpose |
| --- | --- |
| `suspend` | Marks a function that can suspend; does not itself select a thread |
| `withContext` | Changes coroutine context, commonly the dispatcher, and returns a result |
| `launch` | Starts a child coroutine without a direct result value |
| `runBlocking` | Blocks the calling thread until its coroutine completes |

```kotlin
suspend fun loadData(): Data = withContext(Dispatchers.IO) {
    blockingDataSource.load()
}
```

`runBlocking` is useful in certain tests and command-line entry points, but generally should not be used from Android UI code because it blocks the calling thread.

**Important:** `Dispatchers.IO` is appropriate for blocking I/O; suspending network APIs do not necessarily need to be wrapped in `withContext(IO)`.

#### Q13. What is the difference between `coroutineScope` and `supervisorScope`?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → Exception Handling; 2.2 Kotlin Coroutines Fundamentals → SupervisorScope*

Both wait for their children to complete, but their failure behavior differs.

- `coroutineScope`: a child failure normally cancels the scope and its other children.
- `supervisorScope`: a child failure does not automatically cancel sibling children.

Use `supervisorScope` when independent operations should be allowed to fail separately. It does not handle exceptions automatically; you still need an exception-handling strategy.

#### Q14. How does coroutine cancellation work?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.2 Kotlin Coroutines Fundamentals → Coroutine Cancellation*

Cancellation is cooperative. Suspending functions such as cancellable delay and many library operations respond to cancellation. CPU-bound loops must periodically check cancellation.

```kotlin
while (isActive) {
    processNextBatch()
}
```

Avoid swallowing `CancellationException`:

```kotlin
try {
    repository.refresh()
} catch (e: CancellationException) {
    throw e
} catch (e: Exception) {
    reportError(e)
}
```

**Interview follow-up:** Why can a cancelled coroutine continue running? Because its code may be executing non-cooperative blocking or CPU-bound work that never checks cancellation.

#### Q15. What is the difference between `StateFlow`, `SharedFlow`, and `Flow`?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → Introduction to Flow; 2.4 Flow API → Cold Flow vs Hot Flow; 2.4 Flow API → StateFlow; 2.4 Flow API → SharedFlow*

| Property | `Flow` | `StateFlow` | `SharedFlow` |
| --- | --- | --- | --- |
| Nature | Usually cold | Hot | Hot |
| Current value | Not inherently | Always has one | Not inherently |
| New collector | Starts upstream collection for a cold flow | Gets current state | Gets replayed values, if configured |
| Typical use | Data pipelines | UI state | Broadcasts and shared events |

For UI state, `StateFlow` is usually a strong default because it exposes the latest state to new collectors.

`SharedFlow` can broadcast values to multiple collectors, but event delivery depends on replay, buffering and active subscribers. Neither flow type automatically guarantees that a one-time UI event is consumed exactly once.

#### Q16. Explain `flatMapConcat`, `flatMapMerge`, and `flatMapLatest`.

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → flatMapConcat; 2.4 Flow API → flatMapMerge; 2.4 Flow API → flatMapLatest*

- `flatMapConcat`: collects inner flows sequentially.
- `flatMapMerge`: collects multiple inner flows concurrently, subject to concurrency settings.
- `flatMapLatest`: cancels the previous inner flow when a newer upstream value arrives.

Example: search-as-you-type.

```kotlin
queryFlow
    .debounce(300)
    .distinctUntilChanged()
    .flatMapLatest { query ->
        repository.search(query)
    }
```

`flatMapLatest` prevents outdated searches from continuing as active flow work when the query changes, provided cancellation is respected by the underlying operation.

#### Q17. What is the difference between `collect` and `collectLatest`?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → collectLatest*

`collect` processes each emitted value sequentially. `collectLatest` cancels the previous collector action when a new value arrives.

Use `collectLatest` for replaceable work, such as rendering an expensive preview or processing the latest search result. Avoid it for non-interruptible work that must complete for every emission.

#### Q18. How do you handle errors in Kotlin Flow?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → catch and retry*

`catch` handles upstream exceptions, not exceptions thrown downstream of its position. It also does not generally turn cancellation into an ordinary error.

```kotlin
repository.observeProducts()
    .map { products -> UiState.Success(products) }
    .catch { error ->
        emit(UiState.Error(error.message ?: "Unknown error"))
    }
    .collect { state ->
        updateUi(state)
    }
```

In production, define whether a failure should be retried, represented as UI state, propagated to a parent, or logged. Use bounded retries and backoff for transient failures, rather than retrying indefinitely.

#### Q19. What is the difference between `flowOn`, `buffer`, and `conflate`?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → flowOn; 2.4 Flow API → buffer; 2.4 Flow API → conflate*

- `flowOn`: changes the coroutine context of the upstream flow.
- `buffer`: allows upstream emissions and downstream collection to proceed with a channel between them.
- `conflate`: allows the consumer to skip intermediate values when it cannot keep up, retaining the latest available value.

For example, `flowOn(Dispatchers.IO)` can move upstream data loading off the main dispatcher. It does not change the context of downstream collection.

#### Q20. How do you combine multiple network requests?

*Source: `doc-1.docx` (Group 2 — Coroutines and Flow) | Mapped to: 2.4 Flow API → combine and zip; 2.4 Flow API → merge; 2.5 Coroutines and Flow Practical Implementation → Parallel API Calls; 2.5 Coroutines and Flow Practical Implementation → Sequential API Calls; 2.5 Coroutines and Flow Practical Implementation → Multiple API Calls with Async*

Use sequential execution when the second request depends on the first. Use concurrent execution when requests are independent.

```kotlin
suspend fun loadDashboard(): Dashboard = coroutineScope {
    val profile = async { api.getProfile() }
    val orders = async { api.getOrders() }
    val offers = async { api.getOffers() }

    Dashboard(
        profile = profile.await(),
        orders = orders.await(),
        offers = offers.await()
    )
}
```

**Senior-level insight:** Parallel execution improves latency only when backend capacity, network constraints and error handling permit it. Decide whether one failure should fail the entire dashboard or whether partial results are acceptable.

---

## GROUP 03: DEPENDENCY INJECTION – DAGGER AND HILT

> **Priority:** Critical | **Source:** doc-1.docx (Group 4) | **Topics:** 5 | **Subtopics:** 50 | **Questions:** [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)

### Topics & Subtopics

#### 3.1 Dependency Injection Fundamentals

- What is Dependency Injection? — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Why Dependency Injection? — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Tight vs Loose Coupling
- Inversion of Control
- Constructor Injection
- Field Injection
- Method Injection
- Manual Dependency Injection
- Dependency Injection vs Service Locator

#### 3.2 Dagger

- Dagger Introduction — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Components
- Modules
- @Provides
- @Binds — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- @Inject
- @Qualifier
- @Scope — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Singleton Scope — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Component Dependencies
- Subcomponents
- Multibindings
- Lazy and Provider
- Assisted Injection
- Dagger Code Generation
- Dagger Internals

#### 3.3 Dagger Hilt

- Hilt Architecture — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Hilt Components
- Hilt Scopes — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Hilt Modules — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**
- Hilt EntryPoints
- Qualifiers
- ViewModel Injection
- Application Injection
- Assisted Injection
- Hilt Testing
- Custom Components
- Dagger vs Hilt — **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)**

#### 3.4 DI Practical Implementation

- Implement Manual DI
- Implement Dagger in Android
- Implement Hilt in MVVM
- Inject Retrofit
- Inject Room Database
- Inject Repositories
- Inject ViewModels
- Multi-Module Dependency Injection

#### 3.5 DI Interview Preparation

- Dagger Interview Questions — *Related: [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt), [Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference)*
- Hilt Interview Questions — *Related: [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt), [Q114](#q114-explain-singleton-pattern), [Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations)*
- Scope-Based Questions — *Related: [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt), [Q114](#q114-explain-singleton-pattern)*
- Internal Working Questions
- Dependency Graph Problems

### GROUP 03 — Interview Questions & Answers

#### Q35. How does dependency injection work? Dagger vs Hilt?

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 3.1 Dependency Injection Fundamentals → What is Dependency Injection?; 3.1 Dependency Injection Fundamentals → Why Dependency Injection?; 3.2 Dagger → Dagger Introduction; 3.2 Dagger → @Binds; 3.2 Dagger → @Scope; 3.2 Dagger → Singleton Scope; 3.3 Dagger Hilt → Hilt Architecture; 3.3 Dagger Hilt → Hilt Scopes; 3.3 Dagger Hilt → Hilt Modules; 3.3 Dagger Hilt → Dagger vs Hilt*

Dependency injection supplies an object with its dependencies rather than having it construct all of them itself.

Dagger generates dependency wiring at compile time using a dependency graph. Hilt builds on Dagger and provides standard Android component scopes and integration.

```kotlin
@Module
@InstallIn(SingletonComponent::class)
abstract class PaymentModule {

    @Binds
    abstract fun bindPaymentRepository(
        impl: PaymentRepositoryImpl
    ): PaymentRepository
}
```

`@Singleton` means one instance per relevant component instance, not one universal instance across every process.

**Senior-level considerations:** scope dependencies according to their required lifetime, avoid retaining Activity references in application-scoped objects, and keep the dependency graph understandable. Dependency injection helps manage construction; it does not automatically make the architecture clean.

---

## GROUP 04: ANDROID FUNDAMENTALS AND INTERNALS

> **Priority:** Critical | **Source:** doc-1.docx (Group 3, 6) | **Topics:** 7 | **Subtopics:** 74 | **Questions:** [Q21](#q21-explain-the-activity-lifecycle), [Q22](#q22-what-happens-during-configuration-changes-and-process-death), [Q23](#q23-why-should-you-use-the-default-fragment-constructor), [Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment), [Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread), [Q27](#q27-what-are-anrs-and-how-do-you-debug-them), [Q28](#q28-explain-handler-looper-and-messagequeue), [Q30](#q30-how-does-an-android-app-start), [Q50](#q50-how-would-you-implement-pagination)

### Topics & Subtopics

#### 4.1 Android Fundamentals

- Android Architecture
- Android OS Architecture
- Linux Kernel
- Android Runtime
- Dalvik vs ART
- Zygote Process — **[Q30](#q30-how-does-an-android-app-start)**
- Application Process — **[Q30](#q30-how-does-an-android-app-start)**
- Android Application Structure
- Android Manifest
- Resources and Assets

#### 4.2 Android Application Components

- Activity — **[Q21](#q21-explain-the-activity-lifecycle)**, **[Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment)**
- Activity Lifecycle — **[Q21](#q21-explain-the-activity-lifecycle)**
- Fragment — **[Q23](#q23-why-should-you-use-the-default-fragment-constructor)**, **[Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment)**
- Fragment Lifecycle — **[Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment)**
- Service — **[Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)**
- Started vs Bound Service — **[Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)**
- Broadcast Receiver
- Content Provider
- Intent
- Intent Filters
- Explicit vs Implicit Intent
- PendingIntent
- Application Class

#### 4.3 Android OS Internals

- How Android Starts an Application — **[Q30](#q30-how-does-an-android-app-start)**
- How Android Launches an Activity
- ActivityManagerService
- WindowManagerService
- PackageManagerService
- Binder IPC
- AIDL
- Handler — **[Q28](#q28-explain-handler-looper-and-messagequeue)**
- Looper — **[Q28](#q28-explain-handler-looper-and-messagequeue)**
- MessageQueue — **[Q28](#q28-explain-handler-looper-and-messagequeue)**
- Choreographer
- Main Thread Internals — **[Q27](#q27-what-are-anrs-and-how-do-you-debug-them)**, **[Q28](#q28-explain-handler-looper-and-messagequeue)**
- Process Death — **[Q22](#q22-what-happens-during-configuration-changes-and-process-death)**
- Configuration Changes — **[Q22](#q22-what-happens-during-configuration-changes-and-process-death)**
- Application Lifecycle Internals

#### 4.4 Android UI Fundamentals

- View and ViewGroup
- View Hierarchy
- Measure, Layout and Draw
- Custom Views
- Canvas and Paint
- Touch Event Dispatch
- View Event Handling
- RecyclerView
- Adapter and ViewHolder
- DiffUtil
- ViewBinding
- DataBinding

#### 4.5 Android Jetpack Components

- ViewModel — *Related: [Q21](#q21-explain-the-activity-lifecycle), [Q22](#q22-what-happens-during-configuration-changes-and-process-death), [Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)*
- Lifecycle
- LiveData
- Navigation Component
- Paging 3 — **[Q50](#q50-how-would-you-implement-pagination)**
- WorkManager — *Related: [Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)*
- Room
- DataStore
- SavedStateHandle — *Related: [Q21](#q21-explain-the-activity-lifecycle), [Q22](#q22-what-happens-during-configuration-changes-and-process-death)*
- ViewModelStore
- LifecycleOwner

#### 4.6 Android Internals Practical Implementation

- Implement Custom View
- Implement Custom LiveData
- Implement Custom Lifecycle Observer
- Implement Custom ViewModel
- Implement Custom Handler
- Handle Process Death — *Related: [Q22](#q22-what-happens-during-configuration-changes-and-process-death)*
- Handle Configuration Changes — *Related: [Q22](#q22-what-happens-during-configuration-changes-and-process-death)*

#### 4.7 Android Interview Preparation

- Android Fundamentals Questions
- Activity and Fragment Lifecycle — *Related: [Q21](#q21-explain-the-activity-lifecycle), [Q23](#q23-why-should-you-use-the-default-fragment-constructor), [Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment)*
- Android OS Internals — *Related: [Q27](#q27-what-are-anrs-and-how-do-you-debug-them), [Q30](#q30-how-does-an-android-app-start)*
- Handler and Looper Questions — *Related: [Q28](#q28-explain-handler-looper-and-messagequeue)*
- Output-Based Questions
- Real-World Debugging Scenarios

### GROUP 04 — Interview Questions & Answers

#### Q21. Explain the Activity lifecycle.

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.2 Android Application Components → Activity; 4.2 Android Application Components → Activity Lifecycle*

The main callbacks are:

- `onCreate()` — initialize the Activity and restore available saved state.
- `onStart()` — the Activity becomes visible.
- `onResume()` — it enters the foreground interactive state.
- `onPause()` — it loses the resumed state.
- `onStop()` — it is no longer visible.
- `onDestroy()` — the Activity instance is being destroyed, though this does not guarantee every process-shutdown scenario will deliver it.

A common sequence is:

`onCreate → onStart → onResume → onPause → onStop → onDestroy`

However, lifecycle callbacks vary with navigation, configuration changes and system behavior.

**Senior-level answer:** I separate UI lifecycle from data lifecycle. I use ViewModels for screen state that should survive configuration changes, `SavedStateHandle` for small restorable state, and persistent storage for durable data. I never rely on `onDestroy()` to save critical business data.

#### Q22. What happens during configuration changes and process death?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.3 Android OS Internals → Process Death; 4.3 Android OS Internals → Configuration Changes*

Configuration change: Android may destroy and recreate the Activity, such as after a rotation. A ViewModel associated with the retained `ViewModelStore` generally survives the Activity recreation.

Process death: The entire app process can be killed. In-memory objects, including ViewModels, disappear.

To restore correctly:

- Keep screen state in a ViewModel where appropriate.
- Use saved state for small UI restoration values.
- Persist important data in a database or other durable storage.
- Reload data when necessary.

Do not treat `SavedStateHandle` as a database for large objects or durable business records.

#### Q23. Why should you use the default Fragment constructor?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.2 Android Application Components → Fragment*

Android's FragmentManager may need to recreate a Fragment after configuration changes or process recreation. It expects to instantiate the Fragment using its class and restore its arguments and saved state.

Use `arguments` or a supported Fragment factory for initialization, and use a dependency injection mechanism to supply dependencies.

Avoid storing required runtime parameters exclusively in a custom constructor because framework recreation may not be able to call it.

#### Q24. What is the difference between an Activity and a Fragment?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.2 Android Application Components → Activity; 4.2 Android Application Components → Fragment; 4.2 Android Application Components → Fragment Lifecycle*

An Activity is an Android application component that participates in system-level lifecycle and task management. A Fragment is a reusable UI/controller component hosted by an Activity or another supported Fragment host.

A Fragment has its own lifecycle and a separate view lifecycle. This distinction matters because a Fragment instance can outlive its view.

Clear view binding in `onDestroyView()` and observe view-related state with `viewLifecycleOwner` when appropriate.

#### Q25. What is a Service, and does it run on a background thread?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.2 Android Application Components → Service; 4.2 Android Application Components → Started vs Bound Service*

A Service is an Android component for certain ongoing operations; it does not automatically run on a background thread.

By default, its callbacks execute on the application's main thread. Long-running blocking work must be dispatched appropriately.

Choose the mechanism based on the requirement:

- `WorkManager`: deferrable, persistent work with constraints and retry policies.
- Foreground service: eligible ongoing work that must be noticeable to the user and complies with current platform restrictions.
- Coroutines: asynchronous work tied to an appropriate scope.
- `JobScheduler`: system-managed scheduled jobs when its APIs fit the use case.

A Service alone does not guarantee uninterrupted execution.

#### Q27. What are ANRs, and how do you debug them?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.3 Android OS Internals → Main Thread Internals*

An Application Not Responding event occurs when the application fails to respond to certain system interactions within the applicable time limits.

**Common causes include:**

- Blocking network or disk I/O on the main thread.
- Expensive computation or layout work.
- Lock contention or deadlocks.
- Synchronous binder calls or initialization on the main thread.

**My debugging approach:**

- Inspect Play Console / Crashlytics ANR reports and main-thread traces.
- Identify the blocked thread and the work or lock it is waiting on.
- Reproduce the scenario, where possible.
- Move blocking work off the main thread and reduce expensive UI work.
- Add instrumentation and verify the fix with representative workloads.

Avoid claiming every ANR is fixed by moving code to `Dispatchers.IO`; lock contention and main-thread rendering can still be the root cause.

#### Q28. Explain Handler, Looper and MessageQueue.

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.3 Android OS Internals → Handler; 4.3 Android OS Internals → Looper; 4.3 Android OS Internals → MessageQueue; 4.3 Android OS Internals → Main Thread Internals*

- `Looper` runs a message-processing loop for a thread.
- `MessageQueue` stores messages and scheduled callbacks.
- `Handler` posts work to a Looper's queue.

The main thread has a Looper that processes UI-related messages. A `HandlerThread` is a thread with its own Looper.

For new asynchronous app logic, coroutines are often easier to manage. Handlers remain useful for APIs and workflows that specifically require message queues or thread-affine callbacks.

#### Q30. How does an Android app start?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 4.1 Android Fundamentals → Zygote Process; 4.1 Android Fundamentals → Application Process; 4.3 Android OS Internals → How Android Starts an Application*

At a high level, Android's Zygote process preloads framework classes and resources. The system requests app process creation, and the app process initializes its runtime and application components.

Startup can be expensive because of:

- Process creation and class loading.
- Application initialization.
- Dependency injection graph creation.
- Synchronous disk or network operations.
- Layout inflation or Compose composition.
- Image decoding and other main-thread work.

For optimization, measure cold, warm and hot startup separately; use startup tracing and baseline profiles where appropriate; and defer noncritical initialization.

#### Q50. How would you implement pagination?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 4.5 Android Jetpack Components → Paging 3*

I would use the server's pagination contract—page numbers, offsets or continuation tokens—and expose results through a repository.

For a conventional Android implementation, Paging 3 can handle incremental loading, load states and integration with Room.

Important production considerations include request cancellation, duplicate items, refresh behavior, retry UI, stable keys and whether data updates invalidate previously loaded pages.

---

## GROUP 05: ANDROID ARCHITECTURE AND DESIGN PATTERNS

> **Priority:** Critical | **Source:** doc-1.docx (Group 4) + doc-3.docx (Groups 14–17) | **Topics:** 9 | **Subtopics:** 89 | **Questions:** [Q31](#q31-explain-mvvm-why-do-we-use-it), [Q32](#q32-explain-clean-architecture-and-its-dependency-rule), [Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose), [Q34](#q34-what-is-solid-give-an-android-example), [Q36](#q36-why-use-multi-module-architecture), [Q37](#q37-how-do-you-handle-ui-state-and-one-time-events), [Q105](#q105-what-are-design-patterns-and-why-do-we-use-them), [Q106](#q106-explain-the-three-categories-of-design-patterns), [Q107](#q107-what-is-the-factory-pattern), [Q108](#q108-implement-a-simple-factory-in-kotlin), [Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory), [Q110](#q110-what-is-factory-method), [Q111](#q111-what-is-abstract-factory), [Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference), [Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle), [Q114](#q114-explain-singleton-pattern), [Q115](#q115-explain-builder-pattern), [Q116](#q116-explain-strategy-pattern), [Q117](#q117-explain-observer-pattern), [Q118](#q118-explain-adapter-pattern), [Q119](#q119-explain-decorator-pattern), [Q120](#q120-explain-state-pattern), [Q121](#q121-explain-command-pattern), [Q122](#q122-explain-chain-of-responsibility), [Q123](#q123-explain-facade-pattern), [Q124](#q124-explain-repository-pattern), [Q125](#q125-which-design-patterns-would-you-use-in-a-real-android-shopping-app), [Q126](#q126-what-are-the-most-common-mistakes-when-applying-design-patterns), [Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations)

### Topics & Subtopics

#### 5.1 Software Design Principles

- SOLID Principles — **[Q34](#q34-what-is-solid-give-an-android-example)** | *Related: [Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle)*
- DRY Principle
- KISS Principle
- YAGNI Principle
- Separation of Concerns
- Dependency Inversion — **[Q34](#q34-what-is-solid-give-an-android-example)**
- Composition vs Inheritance

#### 5.2 Design Patterns

- Design Pattern Fundamentals and Three Categories (Creational, Structural, Behavioral) *(Added from docx)* — **[Q105](#q105-what-are-design-patterns-and-why-do-we-use-them)**, **[Q106](#q106-explain-the-three-categories-of-design-patterns)**
- Singleton — **[Q114](#q114-explain-singleton-pattern)**
- Factory — **[Q107](#q107-what-is-the-factory-pattern)**
- Simple Factory *(Added from docx)* — **[Q108](#q108-implement-a-simple-factory-in-kotlin)**, **[Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory)**, **[Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle)**
- Factory Method *(Added from docx)* — **[Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory)**, **[Q110](#q110-what-is-factory-method)**
- Abstract Factory — **[Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory)**, **[Q111](#q111-what-is-abstract-factory)**
- Factory Pattern vs Dependency Injection *(Added from docx)* — **[Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference)**
- Builder — **[Q115](#q115-explain-builder-pattern)**
- Observer — **[Q117](#q117-explain-observer-pattern)**
- Strategy — **[Q116](#q116-explain-strategy-pattern)**
- Adapter — **[Q118](#q118-explain-adapter-pattern)**
- Decorator — **[Q119](#q119-explain-decorator-pattern)**
- Chain of Responsibility *(Added from docx)* — **[Q122](#q122-explain-chain-of-responsibility)**
- Facade — **[Q123](#q123-explain-facade-pattern)**
- Proxy
- State *(Added from docx)* — **[Q120](#q120-explain-state-pattern)**
- Command — **[Q121](#q121-explain-command-pattern)**
- Repository — **[Q124](#q124-explain-repository-pattern)**
- Dependency Injection — *Related: [Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt), [Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference)*

#### 5.3 Android Architecture Patterns

- MVC — **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)**
- MVP — **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)**
- MVVM — **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)**
- MVI — **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)**
- Clean Architecture — *Related: [Q32](#q32-explain-clean-architecture-and-its-dependency-rule)*
- Redux Architecture
- Unidirectional Data Flow — *Related: [Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose), [Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow)*
- Architecture Comparison — **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)**

#### 5.4 MVVM Architecture

- Model
- View
- ViewModel — **[Q31](#q31-explain-mvvm-why-do-we-use-it)**
- Repository Pattern — *Related: [Q31](#q31-explain-mvvm-why-do-we-use-it), [Q124](#q124-explain-repository-pattern)*
- UI State Management — **[Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)**
- State and Events — **[Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)**
- One-Time Events — **[Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)**
- Lifecycle-Aware UI
- ViewModel Scope

#### 5.5 Clean Architecture

- Clean Architecture Fundamentals — **[Q32](#q32-explain-clean-architecture-and-its-dependency-rule)**
- Presentation Layer
- Domain Layer
- Data Layer
- Use Cases — **[Q32](#q32-explain-clean-architecture-and-its-dependency-rule)**
- Repository Interfaces
- Data Sources
- DTO vs Entity vs Domain Model
- Dependency Rule — **[Q32](#q32-explain-clean-architecture-and-its-dependency-rule)**
- Dependency Inversion
- Error Handling
- Result Wrappers
- Architecture Trade-Offs

#### 5.6 Multi-Module Architecture

- Why Modularization? — **[Q36](#q36-why-use-multi-module-architecture)**
- Feature Modules — **[Q36](#q36-why-use-multi-module-architecture)**
- Core Modules — **[Q36](#q36-why-use-multi-module-architecture)**
- Dependency Graph
- Module Boundaries
- Build Time Optimization
- Dynamic Feature Modules
- Gradle Module Configuration
- Dependency Management

#### 5.7 ViewModel Internals

- How ViewModel Works Internally
- ViewModelProvider
- ViewModelStore
- ViewModelStoreOwner
- ViewModel Lifecycle
- ViewModel Retention
- SavedStateHandle — *Related: [Q22](#q22-what-happens-during-configuration-changes-and-process-death)*
- ViewModel with Coroutines
- ViewModel with Compose

#### 5.8 Architecture Practical Projects

- Build MVVM Application
- Build Clean Architecture Application
- Build Multi-Module Application
- Implement Repository Pattern
- Implement Use Cases
- Implement UI State Management

#### 5.9 Architecture Interview Preparation

- Architecture Comparison Questions — *Related: [Q31](#q31-explain-mvvm-why-do-we-use-it), [Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)*
- SOLID Questions — *Related: [Q34](#q34-what-is-solid-give-an-android-example), [Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle)*
- Design Pattern Questions — *Related: [Q105](#q105-what-are-design-patterns-and-why-do-we-use-them), [Q106](#q106-explain-the-three-categories-of-design-patterns), [Q107](#q107-what-is-the-factory-pattern), [Q108](#q108-implement-a-simple-factory-in-kotlin), [Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory), [Q110](#q110-what-is-factory-method), [Q111](#q111-what-is-abstract-factory), [Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference), [Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle), [Q114](#q114-explain-singleton-pattern), [Q115](#q115-explain-builder-pattern), [Q116](#q116-explain-strategy-pattern), [Q117](#q117-explain-observer-pattern), [Q118](#q118-explain-adapter-pattern), [Q119](#q119-explain-decorator-pattern), [Q120](#q120-explain-state-pattern), [Q121](#q121-explain-command-pattern), [Q122](#q122-explain-chain-of-responsibility), [Q123](#q123-explain-facade-pattern), [Q124](#q124-explain-repository-pattern)*
- Real-World Android Shopping App Pattern Mapping *(Added from docx)* — **[Q125](#q125-which-design-patterns-would-you-use-in-a-real-android-shopping-app)**
- Common Design Pattern Mistakes *(Added from docx)* — **[Q126](#q126-what-are-the-most-common-mistakes-when-applying-design-patterns)**
- Refactoring Large when Statements (Multi-SDK Payment Integration) *(Added from docx)* — **[Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations)**
- Clean Architecture Questions — *Related: [Q32](#q32-explain-clean-architecture-and-its-dependency-rule)*
- Project Architecture Discussion
- Architecture Trade-Off Scenarios

### GROUP 05 — Interview Questions & Answers

#### Q31. Explain MVVM. Why do we use it?

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.4 MVVM Architecture → ViewModel*

MVVM separates UI rendering from UI state and business/data operations.

```text
View (Activity / Fragment / Compose) — Renders state and forwards user actions
   ↓
ViewModel                           — Owns screen state and coordinates UI actions
   ↓
Repository / Use cases              — Business rules and data coordination
   ↓
Data sources                        — API, Room, preferences, local cache
```

Best interview answer: I use MVVM to make UI state independently testable and to keep business and data concerns out of Activities, Fragments and composables. The ViewModel exposes observable state, while repositories coordinate data sources.

MVVM is a presentation architecture, not a complete guarantee of clean separation. A ViewModel that contains networking, database code and hundreds of unrelated decisions can still be poorly designed.

#### Q32. Explain Clean Architecture and its dependency rule.

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.5 Clean Architecture → Clean Architecture Fundamentals; 5.5 Clean Architecture → Use Cases; 5.5 Clean Architecture → Dependency Rule*

Clean Architecture separates responsibilities into layers, commonly:

- Presentation: UI, ViewModels and UI state.
- Domain: business rules and use cases, where justified.
- Data: repositories, remote/local data sources and mapping.

The key principle is that dependencies point inward toward policies and abstractions, rather than allowing business rules to depend directly on frameworks or infrastructure.

Example: a checkout use case depends on a payment repository interface. The data layer provides the implementation using the chosen payment SDK.

**Trade-off:** I don't introduce a use case and several mapping layers for every trivial operation. I use boundaries where they improve independent testing, business-rule isolation or change management.

#### Q33. MVVM vs MVP vs MVC vs MVI — what would you choose?

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.3 Android Architecture Patterns → MVC; 5.3 Android Architecture Patterns → MVP; 5.3 Android Architecture Patterns → MVVM; 5.3 Android Architecture Patterns → MVI; 5.3 Android Architecture Patterns → Architecture Comparison*

| Architecture | Main idea | Main trade-off |
| --- | --- | --- |
| MVC | Controller coordinates model and view | Can accumulate UI responsibilities |
| MVP | Presenter coordinates view through an explicit contract | More interfaces and manual view management |
| MVVM | View observes state exposed by ViewModel | State and side effects still need disciplined design |
| MVI | Unidirectional state flow, often with intents and reducers | Can add boilerplate for simple screens |

I would choose based on team familiarity, complexity, testing needs and existing codebase conventions. MVVM with unidirectional data flow is a practical default for many Android applications; MVI-style reducers can be particularly useful for complex, state-heavy screens.

#### Q34. What is SOLID? Give an Android example.

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.1 Software Design Principles → SOLID Principles; 5.1 Software Design Principles → Dependency Inversion*

- S — Single Responsibility: a class has one cohesive reason to change.
- O — Open/Closed: extend behavior without repeatedly modifying stable code.
- L — Liskov Substitution: implementations must honor their abstractions' contracts.
- I — Interface Segregation: clients should not depend on methods they don't need.
- D — Dependency Inversion: high-level policies depend on abstractions, not concrete infrastructure.

For example, I would separate payment orchestration from PayU, Juspay or Razorpay SDK integrations. A payment coordinator works against a stable gateway interface, while each SDK adapter implements it.

This makes it easier to add a provider, test failure paths and keep provider-specific details out of checkout UI.

#### Q36. Why use multi-module architecture?

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.6 Multi-Module Architecture → Why Modularization?; 5.6 Multi-Module Architecture → Feature Modules; 5.6 Multi-Module Architecture → Core Modules*

Multi-module architecture can provide:

- Clear ownership and dependency boundaries.
- Better isolation for feature development.
- Improved testability and reuse.
- More targeted build and compilation work in suitable project structures.
- Reduced accidental coupling between teams.

A reasonable structure might include `:app`, `:core:network`, `:core:database`, `:core:designsystem`, `:feature:cart` and `:feature:payment`.

**Trade-off:** More modules introduce Gradle configuration, API-boundary and dependency-management overhead. I split by meaningful capabilities and ownership rather than creating a module for every class.

#### Q37. How do you handle UI state and one-time events?

*Source: `doc-1.docx` (Group 4 — Android architecture, SOLID and dependency injection) | Mapped to: 5.4 MVVM Architecture → UI State Management; 5.4 MVVM Architecture → State and Events; 5.4 MVVM Architecture → One-Time Events*

I model persistent screen state with a state holder, commonly `StateFlow<UiState>`, and expose it read-only.

```kotlin
data class CartUiState(
    val isLoading: Boolean = false,
    val itemCount: Int = 0,
    val total: Money? = null,
    val error: String? = null
)
```

I distinguish state from actions:

- State describes what the UI should currently display.
- Actions express user intent, such as applying a coupon.
- Effects represent operations such as navigation or showing a message.

For important operations, I avoid assuming that emitting an event once guarantees exactly-once delivery to the UI. I use lifecycle-aware collection and choose a delivery or acknowledgement strategy appropriate to the operation.

#### Q105. What are design patterns, and why do we use them?

*Source: `doc-3.docx` (Group 14 — Design Patterns for Senior Android Developers) | Mapped to: 5.2 Design Patterns → Design Pattern Fundamentals and Three Categories (Creational, Structural, Behavioral)*

Design patterns are reusable approaches to common software design problems. They provide a shared vocabulary and help make code easier to extend, test and maintain.

I don't apply patterns just to make code look sophisticated. I use them when they reduce coupling, isolate change, or clarify responsibilities.

For example, a payment module with multiple SDK providers can benefit from Factory and Strategy patterns, while a screen observing `StateFlow` uses an observer-style mechanism.

#### Q106. Explain the three categories of design patterns.

*Source: `doc-3.docx` (Group 14 — Design Patterns for Senior Android Developers) | Mapped to: 5.2 Design Patterns → Design Pattern Fundamentals and Three Categories (Creational, Structural, Behavioral)*

| Category | Purpose | Examples |
| --- | --- | --- |
| Creational | Control object creation | Factory Method, Abstract Factory, Builder, Singleton |
| Structural | Organize relationships between objects | Adapter, Decorator, Facade, Proxy |
| Behavioral | Organize communication and behavior | Strategy, Observer, State, Command, Chain of Responsibility |

These categories come from classic object-oriented design. Android architecture also uses patterns such as Repository, MVVM and Dependency Injection, which don't all belong to the original Gang of Four catalog.

#### Q107. What is the Factory Pattern?

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Factory*

The Factory pattern encapsulates object creation so the calling code does not need to know which concrete implementation to instantiate.

Instead of scattering `if/else`, constructors and SDK-specific dependencies throughout the app, I centralize creation behind a clear API.

Android example: Creating a payment gateway based on the selected payment provider.

```text
CheckoutViewModel / Coordinator
   ↓
PaymentGatewayFactory
   ├── PayU Adapter
   ├── Juspay Adapter
   └── Razorpay Adapter
```

The caller works with a common interface, while the factory decides which implementation to create.

#### Q108. Implement a Simple Factory in Kotlin.

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Simple Factory*

```kotlin
enum class PaymentProvider {
    PAYU, JUSPAY, RAZORPAY
}

interface PaymentGateway {
    suspend fun pay(request: PaymentRequest): PaymentResult
}

class PayUPaymentGateway : PaymentGateway {
    override suspend fun pay(
        request: PaymentRequest
    ): PaymentResult {
        TODO("Integrate PayU SDK")
    }
}

class JuspayPaymentGateway : PaymentGateway {
    override suspend fun pay(
        request: PaymentRequest
    ): PaymentResult {
        TODO("Integrate Juspay SDK")
    }
}

class RazorpayPaymentGateway : PaymentGateway {
    override suspend fun pay(
        request: PaymentRequest
    ): PaymentResult {
        TODO("Integrate Razorpay SDK")
    }
}

class PaymentGatewayFactory {
    fun create(provider: PaymentProvider): PaymentGateway =
        when (provider) {
            PaymentProvider.PAYU -> PayUPaymentGateway()
            PaymentProvider.JUSPAY -> JuspayPaymentGateway()
            PaymentProvider.RAZORPAY -> RazorpayPaymentGateway()
        }
}
```

**Usage:**

```kotlin
val gateway = factory.create(PaymentProvider.JUSPAY)
val result = gateway.pay(request)
```

`PaymentRequest` and `PaymentResult` are domain types assumed to be defined elsewhere.

**Why this is useful:** The checkout code does not directly construct provider-specific implementations. The factory owns the selection decision.

**Trade-off:** A Simple Factory centralizes creation, but adding a new provider still requires modifying the factory. If providers are configured through dependency injection, a registry or injected map of implementations may scale better.

#### Q109. Simple Factory vs Factory Method vs Abstract Factory

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Simple Factory; 5.2 Design Patterns → Factory Method; 5.2 Design Patterns → Abstract Factory*

This is one of the most important design-pattern interview questions.

| Pattern | What it does | Example |
| --- | --- | --- |
| Simple Factory | Centralizes selection and creation; commonly implemented as a class with a `when` or lookup | Select a payment gateway by provider |
| Factory Method | Lets subclasses or specialized creators determine which product to instantiate | A provider-specific creator creates its gateway |
| Abstract Factory | Creates a family of related objects through a common factory interface | A payment provider supplies a gateway, token handler and result mapper |

A Simple Factory is a useful implementation technique, but it is not one of the original Gang of Four patterns.

#### Q110. What is Factory Method?

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Factory Method*

Factory Method delegates object creation to specialized creators instead of hardcoding the concrete type in a general creator.

```kotlin
interface PaymentGateway {
    suspend fun pay(request: PaymentRequest): PaymentResult
}

abstract class PaymentGatewayCreator {
    protected abstract fun createGateway(): PaymentGateway

    suspend fun processPayment(
        request: PaymentRequest
    ): PaymentResult {
        return createGateway().pay(request)
    }
}

class PayUCreator : PaymentGatewayCreator() {
    override fun createGateway(): PaymentGateway {
        return PayUPaymentGateway()
    }
}
```

Here, `processPayment()` uses the common workflow, while a subclass determines the gateway implementation.

**When to use it:** When object creation varies by creator and the shared workflow should remain stable.

**Trade-off:** It introduces subclasses and can be unnecessary if dependency injection or a simple constructor is sufficient.

#### Q111. What is Abstract Factory?

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Abstract Factory*

Abstract Factory provides an interface for creating a family of related objects without coupling the caller to their concrete classes.

Suppose every payment provider needs a gateway and a response mapper.

```kotlin
interface PaymentResponseMapper {
    fun map(rawResponse: String): PaymentResult
}

interface PaymentProviderFactory {
    fun createGateway(): PaymentGateway
    fun createResponseMapper(): PaymentResponseMapper
}

class PayUProviderFactory : PaymentProviderFactory {
    override fun createGateway(): PaymentGateway =
        PayUPaymentGateway()

    override fun createResponseMapper(): PaymentResponseMapper =
        PayUResponseMapper()
}
```

The caller receives a consistent family of provider-specific objects.

**When to use it:** When several related objects must be compatible with each other, such as provider-specific gateways, parsers and response mappers.

**Trade-off:** It adds abstractions and can make adding a new product type more involved.

#### Q112. Factory Pattern vs Dependency Injection — what is the difference?

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Factory Pattern vs Dependency Injection*

This is a common senior-level follow-up.

| Factory | Dependency Injection (DI) |
| --- | --- |
| Encapsulates the decision or process of creating objects | Supplies dependencies to consumers |
| Useful when implementation selection is dynamic | Useful for managing object construction and lifetimes |
| Can create objects on demand | Can provide preconstructed or scoped instances |
| May be used within a DI-based application | Can inject a factory or provider when dynamic creation is needed |

**My interview answer:** Factory and DI are complementary, not competing approaches. I would use Hilt to provide dependencies and manage scopes, and a factory or injected registry when the application must select an implementation dynamically.

For example, I wouldn't manually construct a complex gateway with several dependencies inside a factory if Hilt can supply the properly configured implementation.

#### Q113. How would you improve the Simple Factory to follow the Open/Closed Principle?

*Source: `doc-3.docx` (Group 15 — Factory Pattern: deep dive) | Mapped to: 5.2 Design Patterns → Simple Factory*

A factory with a large `when` expression must be modified for each new provider. An alternative is to inject a registry of already constructed implementations.

```kotlin
class PaymentGatewayRegistry(
    private val gateways: Map<PaymentProvider, PaymentGateway>
) {
    fun get(provider: PaymentProvider): PaymentGateway =
        requireNotNull(gateways[provider]) {
            "Unsupported payment provider: $provider"
        }
}
```

The map can be supplied through dependency injection.

This reduces changes to the registry when adding implementations, assuming registration is handled independently. The registry still needs a policy for unsupported providers and duplicate registrations.

**Senior-level insight:** Don't introduce a registry just to avoid a three-branch `when`. Use it when provider growth, independent modules or runtime selection justify the extra complexity.

#### Q114. Explain Singleton Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Singleton*

Singleton ensures a class has one instance within a defined scope.

Kotlin makes a basic singleton simple:

```kotlin
object AppConfig {
    val apiVersion = "v1"
}
```

Android examples: Immutable app configuration or a stateless helper with application-wide lifetime.

**Important:** A Kotlin `object` is initialized lazily and safely under normal JVM initialization semantics, but it is not automatically appropriate for every shared dependency. Avoid putting Activity references, screen state or user-specific mutable state into global singletons.

With Hilt, `@Singleton` means one instance per application component instance, which is different from declaring a Kotlin `object`.

#### Q115. Explain Builder Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Builder*

Builder separates the construction of a complex object from its final representation. It is useful when an object has many optional parameters or requires staged configuration.

```kotlin
data class SearchRequest(
    val query: String,
    val category: String?,
    val sortBy: String?,
    val page: Int
)

class SearchRequestBuilder(
    private val query: String
) {
    private var category: String? = null
    private var sortBy: String? = null
    private var page: Int = 1

    fun category(value: String) = apply {
        category = value
    }

    fun sortBy(value: String) = apply {
        sortBy = value
    }

    fun page(value: Int) = apply {
        require(value >= 1)
        page = value
    }

    fun build() = SearchRequest(
        query = query,
        category = category,
        sortBy = sortBy,
        page = page
    )
}
```

**Usage:**

```kotlin
val request = SearchRequestBuilder("eyeglasses")
    .category("men")
    .sortBy("price_ascending")
    .page(2)
    .build()
```

**Senior-level trade-off:** Kotlin named arguments and default parameter values often eliminate the need for a separate Builder. I use a Builder when construction has meaningful steps, validation or complexity.

#### Q116. Explain Strategy Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Strategy*

Strategy encapsulates interchangeable algorithms behind a common interface.

For example, a cart may support different discount calculation policies.

```kotlin
interface DiscountStrategy {
    fun calculate(subtotal: Double): Double
}

class NoDiscount : DiscountStrategy {
    override fun calculate(subtotal: Double) = 0.0
}

class PercentageDiscount(
    private val percentage: Double
) : DiscountStrategy {
    override fun calculate(subtotal: Double) =
        subtotal * percentage / 100
}
```

The checkout code can use a strategy without knowing its concrete implementation.

**Trade-off:** Strategy reduces branching and improves testability, but a class for every trivial calculation may create unnecessary complexity. In financial code, I would also use a suitable monetary type rather than `Double`.

#### Q117. Explain Observer Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Observer*

Observer lets one object publish changes to multiple subscribers without tightly coupling the publisher to them.

Android examples include:

- `StateFlow` observed by a ViewModel's UI.
- LiveData observers.
- Listener and callback interfaces.
- Reactive data streams.

A screen observes state changes and renders the latest value. Lifecycle-aware collection and appropriate cancellation prevent UI work from continuing unnecessarily after the screen is no longer active.

**Trade-off:** Observer-style communication can make event ordering, duplicate delivery and debugging more difficult if ownership and delivery semantics are unclear.

#### Q118. Explain Adapter Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Adapter*

Adapter converts one interface into another interface expected by a consumer.

Android examples include:

- `RecyclerView.Adapter`, which binds data to ViewHolders.
- An adapter around a payment SDK to implement a domain-level `PaymentGateway`.
- A network response adapter that converts API models into domain models.

An adapter is useful when integrating a third-party library without allowing its API to spread throughout the application.

**Trade-off:** Mapping and wrapper layers add code, but can protect the rest of the application from external API changes.

#### Q119. Explain Decorator Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Decorator*

Decorator adds behavior to an object while preserving its interface.

For example, a repository can be wrapped with caching or logging behavior without changing the caller.

```kotlin
interface ProductRepository {
    suspend fun getProducts(): List<Product>
}

class LoggingProductRepository(
    private val delegate: ProductRepository
) : ProductRepository {

    override suspend fun getProducts(): List<Product> {
        log("Loading products")
        return delegate.getProducts()
    }
}
```

The example illustrates wrapping; a production implementation would also need safe error logging and appropriate cache behavior.

**Trade-off:** Decorators allow behavior to be composed, but multiple layers can make the call path harder to trace.

#### Q120. Explain State Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → State*

State Pattern encapsulates behavior associated with an object's current state, rather than spreading conditional logic throughout the code.

For payment processing, states might be `Idle`, `Processing`, `Success`, `Failed` and `PendingVerification`.

Each state can constrain the operations allowed at that point. For a simple screen, a Kotlin sealed interface and reducer may be sufficient. For a complex workflow with many state-dependent transitions, explicit state objects or a dedicated state machine can help.

**Senior-level insight:** A set of sealed classes represents possible states; a state machine additionally defines valid transitions and how events trigger them.

#### Q121. Explain Command Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Command*

Command encapsulates a request as an object, separating the sender from the operation that will execute it.

Examples include queued actions, undoable editor operations and work items processed by a task queue.

For Android, a user action such as applying a coupon could be represented as an event handled by a ViewModel or reducer. A full Command object is useful when requests need to be queued, logged, retried or composed—not necessarily for every button click.

#### Q122. Explain Chain of Responsibility.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Chain of Responsibility*

Chain of Responsibility passes a request through a sequence of handlers, each of which can process it or pass it onward.

Examples include:

- OkHttp interceptor chains.
- Validation pipelines.
- Request-processing middleware.

Each handler owns a specific concern, such as authentication, logging or validation.

**Trade-off:** Chains can keep responsibilities separated, but ordering matters. A handler that terminates the chain or retries incorrectly can change application behavior.

#### Q123. Explain Facade Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Facade*

Facade provides a simpler interface over a complex subsystem.

For example, a `CheckoutFacade` could coordinate cart validation, order creation and payment initiation while hiding implementation details from the UI.

The facade should simplify orchestration, not become a giant class containing every business rule. Internally, it can delegate to use cases, repositories and provider adapters.

#### Q124. Explain Repository Pattern.

*Source: `doc-3.docx` (Group 16 — Frequently Asked Design Patterns) | Mapped to: 5.2 Design Patterns → Repository*

Repository provides a domain-oriented interface for accessing data while hiding details of data sources.

```kotlin
interface ProductRepository {
    fun observeProducts(): Flow<List<Product>>
    suspend fun refreshProducts()
}
```

The implementation may coordinate Room, a remote API and cache policies.

**Trade-off:** Repository is useful for controlling data access and testing, but an unnecessary abstraction over a single trivial source can add boilerplate. I design it around the application's data needs, not simply to create a class for every endpoint.

#### Q125. Which design patterns would you use in a real Android shopping app?

*Source: `doc-3.docx` (Group 17 — Design Pattern Scenarios Asked in Senior Interviews) | Mapped to: 5.9 Architecture Interview Preparation → Real-World Android Shopping App Pattern Mapping*

| Feature | Pattern | Why |
| --- | --- | --- |
| Multiple payment providers | Factory + Strategy + Adapter | Select provider, vary behavior, isolate SDK APIs |
| Complex request construction | Builder | Validate and assemble optional parameters |
| API and local data access | Repository | Hide data sources and synchronization |
| Compose UI state | Observer / unidirectional data flow | React to state changes predictably |
| Network middleware | Chain of Responsibility | Apply authentication, logging and other interceptors |
| Caching around a data source | Decorator | Add behavior without changing the core implementation |
| Checkout workflow | State machine / State | Restrict invalid transitions |
| Complex subsystem coordination | Facade | Give the UI a simpler entry point |
| Application-scoped dependencies | DI / Singleton scope | Control dependency lifetimes |

These patterns can work together. They are not mutually exclusive.

#### Q126. What are the most common mistakes when applying design patterns?

*Source: `doc-3.docx` (Group 17 — Design Pattern Scenarios Asked in Senior Interviews) | Mapped to: 5.9 Architecture Interview Preparation → Common Design Pattern Mistakes*

**Best answer:**

- Introducing abstractions before there is a real need.
- Creating a Factory that simply forwards constructor calls without adding value.
- Using Singleton for mutable state that should be scoped to a screen or user session.
- Building a large Facade that becomes a god object.
- Applying Strategy when a simple function or `when` expression is easier to understand.
- Confusing dependency injection with the Factory Pattern.
- Using inheritance where composition would be simpler.
- Adding interfaces to every class without a meaningful substitution or testing benefit.

My rule is to use the simplest design that meets the current requirements while preserving a reasonable path for likely changes.

#### Q127. How would you refactor a large `when` statement that creates multiple payment SDK implementations?

*Source: `doc-3.docx` (Group 17 — Design Pattern Scenarios Asked in Senior Interviews) | Mapped to: 5.9 Architecture Interview Preparation → Refactoring Large when Statements (Multi-SDK Payment Integration)*

I would:

- Define a stable `PaymentGateway` contract.
- Implement one adapter per provider.
- Inject the implementations through Hilt or another DI mechanism.
- Use a factory or registry if selection is dynamic.
- Keep SDK initialization, callbacks and error mapping inside the appropriate adapter.
- Test each adapter independently and test provider selection separately.
- Preserve transaction verification, idempotency and recovery behavior.

I would not refactor only to introduce a pattern name. The goal is to isolate provider-specific change and make the checkout flow easier to test.

#### Design Pattern Revision Priorities (from `doc-3.docx`)

For your senior Android interviews, learn these patterns in this order:

1. **Factory, Strategy and Adapter** — Especially useful for payment SDK integrations, network providers and interchangeable implementations.
2. **Repository, Observer and State** — Connect these to MVVM, Flow, Compose and offline-first architecture.
3. **Builder, Decorator and Chain of Responsibility** — Explain when they improve configuration, extensibility and middleware design.
4. **Abstract Factory, Facade and Command** — Understand the intent, implementation and trade-offs rather than memorizing definitions.
The key interview skill is being able to explain a pattern in three steps: the problem it solves, a Kotlin example, and the trade-off that determines whether you should use it.

---

## GROUP 06: DATABASE AND OFFLINE-FIRST ARCHITECTURE

> **Priority:** High | **Source:** doc-1.docx (Group 6) | **Topics:** 7 | **Subtopics:** 55 | **Questions:** [Q47](#q47-how-do-you-design-an-offline-first-application), [Q48](#q48-how-would-you-design-caching)

### Topics & Subtopics

#### 6.1 Database Fundamentals

- Database Fundamentals
- SQL Basics
- CRUD Operations
- Primary and Foreign Keys
- Joins
- Indexing
- Transactions
- Normalization
- Database Relationships

#### 6.2 SQLite

- SQLite Fundamentals
- SQLite Architecture
- SQLite Queries
- Transactions
- Indexing
- Database Optimization

#### 6.3 Room Database

- Room Architecture
- Entity
- DAO
- Database
- Relations
- One-to-One Relationships
- One-to-Many Relationships
- Many-to-Many Relationships
- Type Converters
- Migrations
- Transactions
- Room with Flow — *Related: [Q47](#q47-how-do-you-design-an-offline-first-application)*
- Room Internals

#### 6.4 DataStore

- Preferences DataStore
- Proto DataStore
- DataStore vs SharedPreferences
- DataStore with Flow
- DataStore Internals

#### 6.5 Offline-First Architecture

- Offline-First Fundamentals — **[Q47](#q47-how-do-you-design-an-offline-first-application)**
- Local vs Remote Data Source
- Single Source of Truth — **[Q47](#q47-how-do-you-design-an-offline-first-application)**
- Caching Strategies — **[Q48](#q48-how-would-you-design-caching)**
- Data Synchronization — **[Q47](#q47-how-do-you-design-an-offline-first-application)**
- Conflict Resolution — **[Q47](#q47-how-do-you-design-an-offline-first-application)**
- Optimistic Updates
- Retry Mechanism
- Idempotency and Persistent Payment Recovery *(Added from docx)* — *Related: [Q51](#q51-how-do-you-avoid-duplicate-payment-requests), [Q62](#q62-design-a-scalable-checkoutpayment-module)*
- Pending Operations — **[Q47](#q47-how-do-you-design-an-offline-first-application)**
- Sync Queue
- Network Connectivity Handling

#### 6.6 Database Practical Projects

- Build Notes App Using Room
- Build Offline News App
- Implement Data Synchronization
- Implement Cache Expiration
- Implement Conflict Resolution

#### 6.7 Database Interview Preparation

- SQL Interview Questions
- Room Interview Questions
- Database Internals
- Offline-First Scenarios — *Related: [Q47](#q47-how-do-you-design-an-offline-first-application), [Q48](#q48-how-would-you-design-caching)*
- Database Design Problems

### GROUP 06 — Interview Questions & Answers

#### Q47. How do you design an offline-first application?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 6.5 Offline-First Architecture → Offline-First Fundamentals; 6.5 Offline-First Architecture → Single Source of Truth; 6.5 Offline-First Architecture → Data Synchronization; 6.5 Offline-First Architecture → Conflict Resolution; 6.5 Offline-First Architecture → Pending Operations*

I would generally use the local database as the source of truth for the UI, with network requests updating local data.

Typical flow:

- The UI observes data from Room.
- A repository fetches remote updates.
- The repository validates and stores the response.
- Room emits the updated state to the UI.
- Pending mutations are queued and synchronized according to product requirements.

For writes, define conflict resolution, retry behavior, idempotency and sync status. Not every app needs a fully offline-capable mutation queue; the correct design depends on the business requirement.

#### Q48. How would you design caching?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 6.5 Offline-First Architecture → Caching Strategies*

I first identify the data's freshness requirements, size, sensitivity and acceptable staleness.

Possible layers:

- In-memory cache for frequently accessed data.
- HTTP cache where response headers and server behavior support it.
- Room or another persistent store for durable local data.
- Image disk and memory caches for media.

I define expiration or revalidation policies, invalidation rules, cache keys and behavior when the network is unavailable.

**Senior-level insight:** Cache invalidation and consistency are often harder than storing cached values. A cached payment status, inventory count or prescription record may need different rules from a product image.

---

## GROUP 07: NETWORKING AND API INTEGRATION

> **Priority:** High | **Source:** doc-1.docx (Group 6) | **Topics:** 7 | **Subtopics:** 66 | **Questions:** [Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp), [Q49](#q49-how-do-you-handle-authentication-and-token-refresh), [Q51](#q51-how-do-you-avoid-duplicate-payment-requests)

### Topics & Subtopics

#### 7.1 Networking Fundamentals

- Client-Server Architecture
- TCP vs UDP
- HTTP vs HTTPS
- HTTP Methods
- HTTP Status Codes
- Request and Response
- Headers and Cookies
- REST API
- JSON Serialization
- Authentication vs Authorization — **[Q49](#q49-how-do-you-handle-authentication-and-token-refresh)**
- OAuth 2.0 — **[Q49](#q49-how-do-you-handle-authentication-and-token-refresh)**
- JWT
- Access and Refresh Tokens — **[Q49](#q49-how-do-you-handle-authentication-and-token-refresh)**
- Multipart Requests
- File Upload
- File Download

#### 7.2 Retrofit

- Retrofit Fundamentals — **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)**
- Retrofit Architecture — **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)**
- Retrofit Annotations
- Converters
- Call Adapters
- Interceptors — **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)**
- Error Handling
- Coroutine Integration
- Flow Integration
- Retrofit Internals

#### 7.3 OkHttp

- OkHttp Architecture — **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)**
- Interceptors vs Network Interceptors — **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)** | *Related: [Q122](#q122-explain-chain-of-responsibility)*
- Connection Pooling
- Caching — *Related: [Q48](#q48-how-would-you-design-caching)*
- Timeouts
- Retry Mechanism
- Certificate Pinning
- DNS Resolution
- Dispatcher
- OkHttp Internals

#### 7.4 Advanced Networking

- API Error Handling
- Token Refresh Mechanism — **[Q49](#q49-how-do-you-handle-authentication-and-token-refresh)**
- Request Retry — *Related: [Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp), [Q51](#q51-how-do-you-avoid-duplicate-payment-requests)*
- Payment Idempotency and Duplicate Request Prevention *(Added from docx)* — **[Q51](#q51-how-do-you-avoid-duplicate-payment-requests)**
- Request Cancellation
- Request Prioritization
- API Pagination — *Related: [Q50](#q50-how-would-you-implement-pagination)*
- Request Batching
- Network Monitoring
- Network Security

#### 7.5 WebSockets

- WebSocket Fundamentals
- WebSocket vs HTTP
- Connection Lifecycle
- Connection Management
- Heartbeats
- Reconnection
- Message Queuing
- Real-Time Communication

#### 7.6 Networking Practical Projects

- Build Networking Layer
- Implement API Client
- Implement Token Refresh
- Implement Multipart Upload
- Implement File Download
- Implement WebSocket Client

#### 7.7 Networking Interview Preparation

- HTTP and REST Questions
- Retrofit Internals — *Related: [Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)*
- OkHttp Internals — *Related: [Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp), [Q122](#q122-explain-chain-of-responsibility)*
- OAuth and JWT Questions — *Related: [Q49](#q49-how-do-you-handle-authentication-and-token-refresh)*
- Networking Scenarios
- WebSocket Questions

### GROUP 07 — Interview Questions & Answers

#### Q46. What is the difference between Retrofit and OkHttp?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 7.2 Retrofit → Retrofit Fundamentals; 7.2 Retrofit → Retrofit Architecture; 7.2 Retrofit → Interceptors; 7.3 OkHttp → OkHttp Architecture; 7.3 OkHttp → Interceptors vs Network Interceptors*

Retrofit provides a type-safe HTTP API layer that maps service interfaces and responses to application-friendly types.

OkHttp is the underlying HTTP client commonly used by Retrofit. It handles connections, requests, responses, interceptors, connection pooling and caching capabilities.

For example, I use Retrofit to define API endpoints and OkHttp interceptors for common headers, request logging in safe debug configurations, and appropriate authentication behavior.

An interceptor should not indiscriminately retry payment POST requests because the client cannot assume that the server did not process the original request.

#### Q49. How do you handle authentication and token refresh?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 7.1 Networking Fundamentals → Authentication vs Authorization; 7.1 Networking Fundamentals → OAuth 2.0; 7.1 Networking Fundamentals → Access and Refresh Tokens; 7.4 Advanced Networking → Token Refresh Mechanism*

I store credentials using appropriate platform-backed security mechanisms, attach access tokens to requests, and handle expired credentials through a controlled refresh flow.

**Important considerations:**

- Serialize or coordinate concurrent refresh attempts.
- Avoid infinite refresh loops.
- Do not log tokens or sensitive request bodies.
- Define behavior when refresh fails.
- Retry only operations that are safe to retry.
- Protect against refresh races and stale credentials.

OAuth 2.0 is an authorization framework, not a substitute for sound token storage and lifecycle management.

#### Q51. How do you avoid duplicate payment requests?

*Source: `doc-1.docx` (Group 6 — Networking, Room, offline-first design and caching) | Mapped to: 7.4 Advanced Networking → Payment Idempotency and Duplicate Request Prevention*

I would combine client-side controls with server-side guarantees.

- Disable or guard repeated submission in the UI.
- Represent the payment attempt as an explicit state machine.
- Use a server-supported idempotency key or equivalent transaction identifier.
- Persist enough transaction state to recover after process death.
- Query or reconcile transaction status after ambiguous timeouts.
- Never assume a timeout means the payment failed.

**Lead-level point:** Exactly-once processing cannot be guaranteed by a button disable alone. It requires a protocol with the backend or payment provider and a well-defined recovery strategy.

---

## GROUP 08: BACKGROUND PROCESSING AND WORKMANAGER

> **Priority:** Critical / High | **Source:** doc-1.docx (Group 3) | **Topics:** 4 | **Subtopics:** 33 | **Questions:** [Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)

### Topics & Subtopics

#### 8.1 Background Processing Fundamentals

- Android Background Execution
- Main Thread vs Background Thread
- Services — *Related: [Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)*
- Foreground Services — *Related: [Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)*
- Started vs Bound Services — *Related: [Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)*
- JobScheduler
- AlarmManager
- WorkManager — **[Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)**
- Doze Mode
- App Standby
- Background Execution Restrictions

#### 8.2 WorkManager

- WorkManager Architecture — **[Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)**
- Worker
- CoroutineWorker
- OneTimeWorkRequest
- PeriodicWorkRequest
- Constraints
- Work Chaining
- Unique Work
- Retry and Backoff — *Related: [Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine), [Q61](#q61-design-a-file-downloader-that-survives-process-death)*
- Work Status
- WorkManager Internals

#### 8.3 Practical Implementation

- Background File Upload
- Background File Download
- Periodic Data Sync
- Retry Failed API Calls
- Chain Multiple Workers
- Handle Network Constraints

#### 8.4 Interview Preparation

- WorkManager vs Service
- WorkManager vs Coroutines *(Added from docx)* — **[Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)**
- WorkManager vs JobScheduler
- Foreground Service Scenarios
- Background Execution Questions

### GROUP 08 — Interview Questions & Answers

#### Q26. What is the difference between WorkManager and a coroutine?

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 8.1 Background Processing Fundamentals → WorkManager; 8.2 WorkManager → WorkManager Architecture; 8.4 Interview Preparation → WorkManager vs Coroutines*

A coroutine manages concurrent work within a running process and a defined scope. It is not, by itself, durable across process death.

WorkManager persists scheduled work and can reschedule eligible work after process termination or device restart, subject to constraints, system policies and execution opportunities.

For example, a user pressing Refresh may start a coroutine. A queued upload that should eventually retry after the app closes is a better candidate for WorkManager.

**Senior-level insight:** WorkManager provides eventual execution opportunities, not an exact execution-time guarantee. Workers should be idempotent because work can be retried.

---

## GROUP 09: JETPACK COMPOSE

> **Priority:** Critical | **Source:** doc-1.docx (Group 5) | **Topics:** 11 | **Subtopics:** 96 | **Questions:** [Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views), [Q39](#q39-what-is-recomposition-is-it-expensive), [Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel), [Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow), [Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope), [Q43](#q43-explain-composes-composition-layout-and-drawing-phases), [Q44](#q44-what-is-derivedstateof-when-should-you-use-it), [Q45](#q45-how-do-you-optimize-a-slow-compose-screen)

### Topics & Subtopics

#### 9.1 Compose Fundamentals

- Introduction to Jetpack Compose
- Declarative UI — **[Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views)**
- Imperative vs Declarative UI — **[Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views)**
- Composable Functions
- Composition
- Recomposition — **[Q39](#q39-what-is-recomposition-is-it-expensive)**
- State
- State Hoisting — **[Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow)**
- remember — **[Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)**
- rememberSaveable — **[Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)**
- MutableState
- DerivedStateOf — **[Q44](#q44-what-is-derivedstateof-when-should-you-use-it)**

#### 9.2 Compose Layouts and UI

- Row
- Column
- Box
- LazyColumn
- LazyRow
- LazyGrid
- Modifiers
- Custom Layouts
- Material Design
- Theming
- Typography
- Shapes
- Custom Drawing
- Canvas

#### 9.3 Compose State Management

- State Management
- State Hoisting — **[Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow)**
- UI State and UI Events
- StateFlow Integration
- SharedFlow Integration
- ViewModel Integration — **[Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)**
- remember vs rememberSaveable — **[Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)**
- SnapshotStateList
- SnapshotStateMap
- DerivedStateOf — **[Q44](#q44-what-is-derivedstateof-when-should-you-use-it)**

#### 9.4 Compose Side Effects

- LaunchedEffect — **[Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope)**
- DisposableEffect — **[Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope)**
- SideEffect
- rememberCoroutineScope — **[Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope)**
- rememberUpdatedState
- produceState
- snapshotFlow

#### 9.5 Compose Navigation

- Navigation Fundamentals
- Navigation Compose
- Navigation Graph
- Navigation Arguments
- Nested Navigation
- Deep Link Navigation
- Back Stack Management

#### 9.6 Compose Animations

- Animation Fundamentals
- animateAsState
- AnimatedVisibility
- AnimatedContent
- Crossfade
- updateTransition
- InfiniteTransition
- Custom Animations

#### 9.7 Compose Internals

- Compose Compiler
- Compose Runtime
- Composition Internals
- Slot Table
- Recomposition Internals — **[Q39](#q39-what-is-recomposition-is-it-expensive)**
- Composition Phases — **[Q43](#q43-explain-composes-composition-layout-and-drawing-phases)**
- Snapshot System
- Stability
- Skipping
- Strong Skipping
- Compiler Optimizations

#### 9.8 Compose Performance Optimization

- Avoiding Unnecessary Recomposition — **[Q39](#q39-what-is-recomposition-is-it-expensive)**, **[Q45](#q45-how-do-you-optimize-a-slow-compose-screen)**
- Stable vs Unstable Types
- remember Optimization
- Lazy Layout Optimization
- Key and ContentType
- Derived State Optimization — **[Q44](#q44-what-is-derivedstateof-when-should-you-use-it)**
- Compose Profiling — **[Q45](#q45-how-do-you-optimize-a-slow-compose-screen)**

#### 9.9 Compose Testing

- Compose UI Testing
- Semantics
- Test Tags
- Assertions
- Actions
- Compose Test Rules
- Screenshot Testing

#### 9.10 Compose Practical Projects

- Build UI Components
- Build Login Screen
- Build News App
- Build Pagination Screen
- Build Custom Components
- Build Animations
- Build Reusable UI Library

#### 9.11 Compose Interview Preparation

- Compose Fundamentals Questions — *Related: [Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views), [Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)*
- Recomposition Questions — *Related: [Q39](#q39-what-is-recomposition-is-it-expensive)*
- State Management Questions — *Related: [Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel), [Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow), [Q44](#q44-what-is-derivedstateof-when-should-you-use-it)*
- Compose Internals Questions — *Related: [Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope), [Q43](#q43-explain-composes-composition-layout-and-drawing-phases)*
- Performance Questions — *Related: [Q45](#q45-how-do-you-optimize-a-slow-compose-screen)*
- Compose Coding Problems

### GROUP 09 — Interview Questions & Answers

#### Q38. What is declarative UI, and how is Compose different from XML Views?

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.1 Compose Fundamentals → Declarative UI; 9.1 Compose Fundamentals → Imperative vs Declarative UI*

In the traditional View system, developers often mutate views directly to reflect changes. In Compose, the UI is a function of state: when observed state changes, Compose can recompose the affected portions of the UI.

```kotlin
@Composable
fun Counter() {
    var count by remember { mutableIntStateOf(0) }

    Button(onClick = { count++ }) {
        Text("Count: $count")
    }
}
```

Compose does not require the whole screen to be redrawn on every state change. It tracks state reads and can skip or limit work when possible.

**Trade-off:** Compose simplifies UI state management but introduces its own considerations around stability, recomposition, effects and state ownership. XML Views and Compose can coexist in the same app.

#### Q39. What is recomposition? Is it expensive?

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.1 Compose Fundamentals → Recomposition; 9.7 Compose Internals → Recomposition Internals; 9.8 Compose Performance Optimization → Avoiding Unnecessary Recomposition*

Recomposition is the process of rerunning composable functions when relevant observed state changes.

It is not inherently expensive. The actual cost depends on what happens during composition, layout and drawing.

To optimize:

- Keep composables focused and side-effect-free.
- Avoid unnecessary state reads high in the tree.
- Use stable models where appropriate.
- Use lazy layouts for large lists.
- Avoid expensive calculations during repeated composition.
- Measure with Compose tooling and system traces before optimizing.

Never say that every recomposition redraws the entire screen.

#### Q40. Explain `remember` vs `rememberSaveable` vs ViewModel.

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.1 Compose Fundamentals → remember; 9.1 Compose Fundamentals → rememberSaveable; 9.3 Compose State Management → ViewModel Integration; 9.3 Compose State Management → remember vs rememberSaveable*

| Mechanism | What it retains |
| --- | --- |
| `remember` | Value across recompositions while that composition entry remains |
| `rememberSaveable` | Saveable UI state across supported recreation and saved-state restoration |
| ViewModel | Screen-related state across configuration changes while its `ViewModelStore` survives |

Use `remember` for local transient UI state. Use `rememberSaveable` for small restorable UI values, such as a selected tab. Use a ViewModel for screen state and business operations.

None of these mechanisms alone guarantees survival of arbitrary process death or durable storage.

#### Q41. Explain state hoisting and unidirectional data flow.

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.1 Compose Fundamentals → State Hoisting; 9.3 Compose State Management → State Hoisting*

State hoisting moves state ownership to a caller so a composable can become reusable and stateless.

```kotlin
@Composable
fun QuantitySelector(
    quantity: Int,
    onQuantityChange: (Int) -> Unit
) {
    Row {
        Button(onClick = {
            onQuantityChange(quantity - 1)
        }) {
            Text("-")
        }

        Text("$quantity")

        Button(onClick = {
            onQuantityChange(quantity + 1)
        }) {
            Text("+")
        }
    }
}
```

The parent owns the state and passes it down; child callbacks communicate user intent upward.

Benefits include easier previews, testing and reuse, with one clear source of truth.

#### Q42. What is the difference between `LaunchedEffect`, `DisposableEffect`, and `rememberCoroutineScope`?

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.4 Compose Side Effects → LaunchedEffect; 9.4 Compose Side Effects → DisposableEffect; 9.4 Compose Side Effects → rememberCoroutineScope*

- `LaunchedEffect`: starts a coroutine associated with a composable's presence and keys. Key changes cancel and restart the effect.
- `DisposableEffect`: registers a resource or listener and provides cleanup through `onDispose`.
- `rememberCoroutineScope`: provides a composition-associated scope for launching coroutines in response to callbacks.

```kotlin
LaunchedEffect(userId) {
    viewModel.loadUser(userId)
}
```

Use the correct effect for the operation. Do not launch network requests directly during ordinary composable execution because recomposition can execute that code again.

#### Q43. Explain Compose's composition, layout and drawing phases.

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.7 Compose Internals → Composition Phases*

- Composition: determine what UI structure should exist.
- Layout: measure and position UI elements.
- Drawing: render the elements.

State reads in different phases can trigger different amounts of work. For example, a frequently changing visual offset may be better read during layout or drawing than during composition, when that is supported by the API and appropriate for the design.

However, this is an optimization technique, not a universal rule. Profile the actual screen.

#### Q44. What is `derivedStateOf`? When should you use it?

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.1 Compose Fundamentals → DerivedStateOf; 9.3 Compose State Management → DerivedStateOf; 9.8 Compose Performance Optimization → Derived State Optimization*

`derivedStateOf` creates a derived state that updates when its dependencies change, while allowing consumers to avoid unnecessary work when the derived result has not changed.

Example: show a scroll-to-top button only when a list is sufficiently scrolled.

```kotlin
val showButton by remember {
    derivedStateOf {
        listState.firstVisibleItemIndex > 0
    }
}
```

It is most useful when the input changes more frequently than the derived result. It introduces overhead, so wrapping every simple expression in `derivedStateOf` is not recommended.

#### Q45. How do you optimize a slow Compose screen?

*Source: `doc-1.docx` (Group 5 — Jetpack Compose) | Mapped to: 9.8 Compose Performance Optimization → Avoiding Unnecessary Recomposition; 9.8 Compose Performance Optimization → Compose Profiling*

I would investigate in this order:

- Reproduce the problem on a representative device and build.
- Profile composition, layout and drawing using available Compose tooling.
- Inspect expensive list items, unstable parameters and unnecessary state reads.
- Use lazy layouts and stable keys where appropriate.
- Move expensive calculations out of frequently executed composables.
- Inspect image decoding, main-thread work and unnecessary allocations.
- Verify the improvement with repeatable measurements.

I would not blindly add `remember`, `@Stable` or `@Immutable`. These should reflect actual data semantics and measured problems.

---

## GROUP 10: ANDROID SECURITY AND APK OPTIMIZATION

> **Priority:** High | **Source:** doc-1.docx (Group 7) | **Topics:** 5 | **Subtopics:** 42 | **Questions:** [Q55](#q55-how-do-you-reduce-apkaab-size), [Q56](#q56-what-android-security-practices-do-you-follow)

### Topics & Subtopics

#### 10.1 Android Security Fundamentals

- Android Security Architecture — **[Q56](#q56-what-android-security-practices-do-you-follow)**
- Application Sandbox
- Permission System
- Runtime Permissions
- App Signing
- Android Keystore — **[Q56](#q56-what-android-security-practices-do-you-follow)**
- Secure Storage — **[Q56](#q56-what-android-security-practices-do-you-follow)**
- Encrypted Data
- Secure API Communication — **[Q56](#q56-what-android-security-practices-do-you-follow)**
- SSL Pinning — **[Q56](#q56-what-android-security-practices-do-you-follow)**
- Certificate Validation
- Root Detection
- OWASP Mobile Top 10 — **[Q56](#q56-what-android-security-practices-do-you-follow)**

#### 10.2 ProGuard and R8

- Code Shrinking — **[Q55](#q55-how-do-you-reduce-apkaab-size)**
- Resource Shrinking — **[Q55](#q55-how-do-you-reduce-apkaab-size)**
- Obfuscation — **[Q55](#q55-how-do-you-reduce-apkaab-size)**, **[Q56](#q56-what-android-security-practices-do-you-follow)**
- Optimization
- Keep Rules
- Mapping Files
- Consumer ProGuard Rules
- Release Crash Debugging

#### 10.3 Android NDK and JNI

- Native Development Kit
- JNI Fundamentals
- C and C++ Integration
- Native Libraries
- Kotlin and Native Communication
- Native Memory Management
- Native vs Kotlin Performance

#### 10.4 APK and AAB Optimization

- APK vs AAB — **[Q55](#q55-how-do-you-reduce-apkaab-size)**
- APK Structure
- DEX Files
- Resource Optimization
- Image Compression
- ABI Splits — **[Q55](#q55-how-do-you-reduce-apkaab-size)**
- Dynamic Feature Modules — **[Q55](#q55-how-do-you-reduce-apkaab-size)**
- App Bundle
- Dependency Optimization
- APK Size Analysis — **[Q55](#q55-how-do-you-reduce-apkaab-size)**

#### 10.5 Security and APK Interview Preparation

- Android Security Questions — *Related: [Q56](#q56-what-android-security-practices-do-you-follow), [Q49](#q49-how-do-you-handle-authentication-and-token-refresh), [Q84](#q84-how-do-you-protect-company-code-and-data-when-using-ai-tools)*
- ProGuard and R8 Questions — *Related: [Q55](#q55-how-do-you-reduce-apkaab-size)*
- NDK Questions
- APK Optimization Scenarios — *Related: [Q55](#q55-how-do-you-reduce-apkaab-size)*

### GROUP 10 — Interview Questions & Answers

#### Q55. How do you reduce APK/AAB size?

*Source: `doc-1.docx` (Group 7 — Performance, memory, app startup and security) | Mapped to: 10.2 ProGuard and R8 → Code Shrinking; 10.2 ProGuard and R8 → Resource Shrinking; 10.2 ProGuard and R8 → Obfuscation; 10.4 APK and AAB Optimization → APK vs AAB; 10.4 APK and AAB Optimization → ABI Splits; 10.4 APK and AAB Optimization → Dynamic Feature Modules; 10.4 APK and AAB Optimization → APK Size Analysis*

I start by inspecting build outputs and dependency contributions, then apply relevant techniques:

- Enable code and resource shrinking for release builds.
- Remove unused dependencies, resources and assets.
- Optimize image and media assets.
- Use Android App Bundles and appropriate delivery options.
- Review native libraries and ABI packaging.
- Avoid shipping unnecessary debug resources and features.

I validate startup, crash behavior and runtime reflection or serialization requirements after shrinking. Smaller binaries are useful, but not if optimization breaks production functionality.

#### Q56. What Android security practices do you follow?

*Source: `doc-1.docx` (Group 7 — Performance, memory, app startup and security) | Mapped to: 10.1 Android Security Fundamentals → Android Security Architecture; 10.1 Android Security Fundamentals → Android Keystore; 10.1 Android Security Fundamentals → Secure Storage; 10.1 Android Security Fundamentals → Secure API Communication; 10.1 Android Security Fundamentals → SSL Pinning; 10.1 Android Security Fundamentals → OWASP Mobile Top 10; 10.2 ProGuard and R8 → Obfuscation*

**My baseline includes:**

- Keep secrets and long-lived private credentials out of the app binary.
- Use HTTPS and configure network security appropriately.
- Store sensitive data using appropriate platform security APIs.
- Validate deep links, exported components and incoming intents.
- Minimize permissions and data collection.
- Redact sensitive data from logs and crash reports.
- Keep dependencies updated and review release build configuration.
- Enforce authorization and critical business rules on the server.

Obfuscation raises the cost of reverse engineering but does not make a client-side secret truly secret. A mobile app should never be the sole authority for payment, pricing or access-control decisions.

---

## GROUP 11: MEMORY MANAGEMENT AND LEAK DETECTION

> **Priority:** Critical | **Source:** doc-1.docx (Group 3, 7) | **Topics:** 5 | **Subtopics:** 38 | **Questions:** [Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror), [Q53](#q53-how-does-garbage-collection-work-in-android), [Q54](#q54-how-do-you-investigate-excessive-memory-usage)

### Topics & Subtopics

#### 11.1 Memory Fundamentals

- Heap and Stack
- Object Allocation
- Memory Management — **[Q53](#q53-how-does-garbage-collection-work-in-android)**
- Garbage Collection — **[Q53](#q53-how-does-garbage-collection-work-in-android)**
- Strong References
- Weak References
- Soft References
- Phantom References
- Memory Pressure — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**, **[Q53](#q53-how-does-garbage-collection-work-in-android)**
- Low Memory Killer

#### 11.2 Memory Leaks

- What is a Memory Leak? — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**
- Memory Leaks vs OutOfMemoryError (OOM) *(Added from docx)* — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**
- Activity Memory Leak — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**
- Fragment Memory Leak
- Context Memory Leak
- Static Reference Leak
- Listener and Callback Leak
- Handler Memory Leak
- Coroutine Scope Leak
- Anonymous Inner Class Leak

#### 11.3 Memory Leak Detection

- LeakCanary — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**, **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)**
- Android Profiler — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**, **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)**
- Heap Dump — **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)**, **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)**
- MAT
- Memory Allocation Tracking
- Heap Analysis — **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)**
- Leak Investigation Workflow — **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)**

#### 11.4 Memory Optimization

- Bitmap Memory Management
- Image Loading Optimization
- RecyclerView Memory Optimization
- Object Allocation Reduction
- Large Object Handling
- Memory Efficient Collections
- Memory Profiling

#### 11.5 Interview Preparation

- Garbage Collection Questions — *Related: [Q53](#q53-how-does-garbage-collection-work-in-android)*
- Memory Leak Scenarios — *Related: [Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)*
- Heap Dump Analysis — *Related: [Q54](#q54-how-do-you-investigate-excessive-memory-usage)*
- Production Memory Issues

### GROUP 11 — Interview Questions & Answers

#### Q29. Explain Android memory leaks versus OutOfMemoryError.

*Source: `doc-1.docx` (Group 3 — Android internals and component lifecycles) | Mapped to: 11.1 Memory Fundamentals → Memory Pressure; 11.2 Memory Leaks → What is a Memory Leak?; 11.2 Memory Leaks → Memory Leaks vs OutOfMemoryError (OOM); 11.2 Memory Leaks → Activity Memory Leak; 11.3 Memory Leak Detection → LeakCanary; 11.3 Memory Leak Detection → Android Profiler; 11.3 Memory Leak Detection → Heap Dump*

A memory leak occurs when objects remain reachable despite no longer being needed. An OutOfMemoryError (OOM) occurs when the process cannot allocate the required memory.

Example leak: a singleton stores an Activity reference, keeping the Activity and its view hierarchy reachable after the screen closes.

Debugging tools and techniques:

- LeakCanary for leak detection.
- Android Studio Memory Profiler for allocation and heap inspection.
- Heap dumps and retained-object analysis.
- Removing references in the correct lifecycle callbacks.
- Avoiding unbounded caches and oversized bitmaps.

**Senior-level insight:** A leak is a retention problem; OOM is an allocation failure. A leak can contribute to OOM, but not every OOM is caused by a leak.

#### Q53. How does garbage collection work in Android?

*Source: `doc-1.docx` (Group 7 — Performance, memory, app startup and security) | Mapped to: 11.1 Memory Fundamentals → Memory Management; 11.1 Memory Fundamentals → Garbage Collection; 11.1 Memory Fundamentals → Memory Pressure*

Android apps run on ART, which manages Java/Kotlin heap memory and performs garbage collection.

An object becomes eligible for collection when it is no longer reachable from relevant GC roots. Garbage collection can reclaim unreachable objects, but it cannot reclaim objects that remain strongly referenced by a leak.

To reduce memory pressure, I avoid unnecessary allocations in hot paths, bound caches, manage bitmap sizes and remove lifecycle-related references.

Calling `System.gc()` is not a reliable way to fix memory pressure or guarantee immediate reclamation.

#### Q54. How do you investigate excessive memory usage?

*Source: `doc-1.docx` (Group 7 — Performance, memory, app startup and security) | Mapped to: 11.3 Memory Leak Detection → LeakCanary; 11.3 Memory Leak Detection → Android Profiler; 11.3 Memory Leak Detection → Heap Dump; 11.3 Memory Leak Detection → Heap Analysis; 11.3 Memory Leak Detection → Leak Investigation Workflow*

I would:

- Reproduce the issue with a realistic navigation and usage sequence.
- Capture heap dumps and inspect retained objects.
- Use LeakCanary for suspected leaks.
- Inspect large collections, bitmaps, caches and native allocations.
- Compare memory before and after leaving a screen.
- Verify whether memory usage stabilizes over repeated cycles.

I distinguish a leak from a legitimate temporary allocation peak or a cache that is simply too large. The remedy depends on which problem the evidence shows.

---

## GROUP 12: TESTING AND CODE QUALITY

> **Priority:** High | **Source:** doc-1.docx (Group 8) | **Topics:** 6 | **Subtopics:** 48 | **Questions:** [Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow), [Q58](#q58-what-is-your-testing-pyramid-for-android), [Q59](#q59-how-do-you-make-code-testable)

### Topics & Subtopics

#### 12.1 Testing Fundamentals

- What is Unit Testing?
- Unit vs Integration Testing — **[Q58](#q58-what-is-your-testing-pyramid-for-android)**
- Instrumentation Testing — **[Q58](#q58-what-is-your-testing-pyramid-for-android)**
- UI Testing — **[Q58](#q58-what-is-your-testing-pyramid-for-android)**
- Test Pyramid — **[Q58](#q58-what-is-your-testing-pyramid-for-android)**
- Test-Driven Development

#### 12.2 Unit Testing

- JUnit
- Assertions
- MockK
- Mockito
- Mock vs Stub vs Fake — **[Q59](#q59-how-do-you-make-code-testable)**
- Test Doubles — **[Q59](#q59-how-do-you-make-code-testable)**
- Test Fixtures
- Parameterized Tests
- Testing Exceptions

#### 12.3 Coroutine and Flow Testing

- runTest — **[Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow)**
- TestDispatcher
- StandardTestDispatcher
- UnconfinedTestDispatcher
- TestScope
- Testing StateFlow — **[Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow)**
- Testing SharedFlow
- Turbine
- Testing Cancellation

#### 12.4 Android Testing

- ViewModel Testing — **[Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow)**
- Repository Testing
- Use Case Testing
- Room Testing
- Retrofit Testing
- Espresso
- Compose UI Testing
- Instrumentation Testing
- Integration Testing

#### 12.5 Code Quality

- Clean Code
- SOLID Principles
- Static Code Analysis
- Lint
- Detekt
- Code Coverage
- Code Review — *Related: [Q70](#q70-how-do-you-review-code-as-a-senior-engineer)*
- Maintainability — **[Q59](#q59-how-do-you-make-code-testable)**
- Technical Debt

#### 12.6 Testing Practical Projects

- Test ViewModel — *Related: [Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow)*
- Test Repository
- Test Use Cases
- Test API Layer
- Test Database
- Test Compose UI

### GROUP 12 — Interview Questions & Answers

#### Q57. How do you unit-test a ViewModel using Coroutines and Flow?

*Source: `doc-1.docx` (Group 8 — Testing and code quality) | Mapped to: 12.3 Coroutine and Flow Testing → runTest; 12.3 Coroutine and Flow Testing → Testing StateFlow; 12.4 Android Testing → ViewModel Testing*

I keep business decisions testable independently of Android UI, inject dependencies, and control coroutine scheduling in tests.

A typical strategy:

- Use fake repositories for deterministic scenarios.
- Replace `Dispatchers.Main` in local JVM tests when required.
- Use `runTest` and a shared test scheduler for coroutine-based tests.
- Test initial state, loading, success, error and cancellation behavior.
- Assert meaningful state transitions rather than implementation details.

```kotlin
@Test
fun `load products emits success state`() = runTest {
    val viewModel = ProductsViewModel(fakeRepository)

    viewModel.loadProducts()

    advanceUntilIdle()

    assertEquals(
        expectedProducts,
        viewModel.uiState.value.products
    )
}
```

This is illustrative: the test dispatcher, repository fake and ViewModel constructor must match the actual implementation. For `StateFlow`, I test its current state and collect emissions when transition order matters.

#### Q58. What is your testing pyramid for Android?

*Source: `doc-1.docx` (Group 8 — Testing and code quality) | Mapped to: 12.1 Testing Fundamentals → Unit vs Integration Testing; 12.1 Testing Fundamentals → Instrumentation Testing; 12.1 Testing Fundamentals → UI Testing; 12.1 Testing Fundamentals → Test Pyramid*

I choose tests based on the risk and cost of the behavior being validated.

- Unit tests: business rules, reducers, mappers, ViewModels and use cases.
- Integration tests: database behavior, repository synchronization, serialization and API contracts.
- UI tests: critical user journeys, screen interactions and state rendering.
- End-to-end tests: a smaller set of important flows across integrated components and services.

For a checkout flow, I would test payment state transitions and failure recovery extensively in fast tests, then maintain a smaller number of device-level tests for the highest-risk user journeys.

#### Q59. How do you make code testable?

*Source: `doc-1.docx` (Group 8 — Testing and code quality) | Mapped to: 12.2 Unit Testing → Mock vs Stub vs Fake; 12.2 Unit Testing → Test Doubles; 12.5 Code Quality → Maintainability*

I separate business logic from Android framework classes, inject external dependencies and prefer explicit contracts over hidden global state.

I also avoid overusing interfaces. An abstraction is useful when it creates a meaningful boundary, enables substitution or isolates a volatile dependency.

The objective is not to maximize mockability; it is to make important behavior easy to verify and safe to change.

---

## GROUP 13: MACHINE CODING AND HANDS-ON PROJECTS

> **Priority:** High | **Source:** doc-1.docx (Group 9) + doc-2.docx (Group 12) | **Topics:** 4 | **Subtopics:** 44 | **Questions:** [Q65](#q65-how-do-you-approach-an-android-machine-coding-round), [Q85](#q85-how-do-you-structure-a-machine-coding-solution), [Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen), [Q87](#q87-how-do-you-design-an-extensible-payment-manager), [Q88](#q88-how-do-you-implement-an-lru-cache), [Q89](#q89-how-do-you-handle-failures-in-machine-coding-solutions)

### Topics & Subtopics

#### 13.1 Machine Coding Fundamentals

- Requirement Analysis — **[Q65](#q65-how-do-you-approach-an-android-machine-coding-round)**, **[Q85](#q85-how-do-you-structure-a-machine-coding-solution)**
- Functional Requirements
- Non-Functional Requirements
- Clarifying Requirements
- Class Design — **[Q85](#q85-how-do-you-structure-a-machine-coding-solution)**
- Interface Design
- SOLID Principles
- Design Patterns
- Extensibility
- Testability
- Time Management — **[Q65](#q65-how-do-you-approach-an-android-machine-coding-round)**, **[Q85](#q85-how-do-you-structure-a-machine-coding-solution)**

#### 13.2 Android Machine Coding Problems

- Build a News App
- Build a Notes App — *[MC-4: Task Manager](#mc-4-task-manager)*
- Build a Todo Application — *[MC-4: Task Manager](#mc-4-task-manager)*
- Build an E-Commerce Application — *[MC-2: Shopping Cart & Checkout](#mc-2-shopping-cart-and-checkout)*
- Build a Shopping Cart — *[MC-2: Shopping Cart & Checkout](#mc-2-shopping-cart-and-checkout)*
- Build a Search Application — **[Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen)** | *[MC-1: Product Listing](#mc-1-product-listing-with-search-sorting-and-pagination)*
- Build a Pagination Application — *[MC-1: Product Listing](#mc-1-product-listing-with-search-sorting-and-pagination) | Related: [Q50](#q50-how-would-you-implement-pagination)*
- Build an Offline-First Application — *[MC-3: API-Driven Screen with Offline Caching](#mc-3-api-driven-screen-with-offline-caching)*
- Build a File Downloader
- Build an Image Gallery
- Build a Chat Application — *[MC-5: Chat or Live Search Screen](#mc-5-chat-or-live-search-screen)*
- Additional Common Exercises (Rate Limiter, LRU Cache, Deep-Link Handler, Analytics Event Queue, Reusable UI Library, Image Loader, Download Manager) *(Added from docx)* — *[MC-Extras (`doc-2.docx` Group 12A)](#frequently-asked-machine-coding-problems-doc-2docx-group-12a)*

#### 13.3 Advanced Implementation Challenges

- API Integration
- Pagination
- Search and Filtering — **[Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen)**
- Offline Caching
- Error and Loading States — **[Q89](#q89-how-do-you-handle-failures-in-machine-coding-solutions)**
- Extensible Payment Manager Design *(Added from docx)* — **[Q87](#q87-how-do-you-design-an-extensible-payment-manager)**
- LRU Cache Implementation *(Added from docx)* — **[Q88](#q88-how-do-you-implement-an-lru-cache)**
- Image Loading
- State Management
- Dependency Injection
- Unit Testing
- Modularization
- Dynamic UI

#### 13.4 Machine Coding Interview Preparation

- 30-Minute Coding Challenges
- 45-Minute Coding Challenges
- 60-Minute Coding Challenges — **[Q65](#q65-how-do-you-approach-an-android-machine-coding-round)**
- Practice Exercise: Product Listing Screen (60–90 min) *(Added from docx)* — *[MC-Practice Spec (`doc-2.docx` Group 12C)](#practice-exercise-product-listing-doc-2docx-group-12c)*
- Requirement Change Scenarios
- Code Review Round
- Architecture Explanation
- Common Coding Mistakes

### GROUP 13 — Interview Questions & Answers

#### Q65. How do you approach an Android machine-coding round?

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 13.1 Machine Coding Fundamentals → Requirement Analysis; 13.1 Machine Coding Fundamentals → Time Management; 13.4 Machine Coding Interview Preparation → 60-Minute Coding Challenges*

I start by clarifying the requirements and identifying the essential user journey before creating the architecture.

A practical sequence:

- Define models and API/data contracts.
- Create a repository boundary and a simple state model.
- Implement the happy path.
- Add loading, empty, error and retry states.
- Handle lifecycle, cancellation and configuration changes.
- Add tests for important business rules.
- Verify UI behavior and edge cases.
- Refactor only where it improves correctness or readability.

What interviewers want: working code, sensible boundaries, correct asynchronous behavior and clear reasoning. Overengineering the initial solution can be as damaging as putting everything in one Activity.

#### Q85. How do you structure a machine-coding solution?

*Source: `doc-2.docx` (Group 12 — Android Machine Coding) | Mapped to: 13.1 Machine Coding Fundamentals → Requirement Analysis; 13.1 Machine Coding Fundamentals → Class Design; 13.1 Machine Coding Fundamentals → Time Management*

I start with requirements and edge cases, then identify the domain models, responsibilities and important state transitions.

I implement a working happy path first, followed by loading/error/empty states, lifecycle correctness and tests. I keep the solution simple enough to complete within the time limit, while maintaining clear boundaries between UI, business logic and data access.

#### Q86. How do you prevent race conditions in a search screen?

*Source: `doc-2.docx` (Group 12 — Android Machine Coding) | Mapped to: 13.2 Android Machine Coding Problems → Build a Search Application; 13.3 Advanced Implementation Challenges → Search and Filtering*

I debounce user input, remove duplicate queries and cancel obsolete work with `flatMapLatest` or an equivalent cancellation strategy.

I also ensure that late results from earlier requests cannot overwrite newer results. Cancellation alone is not always enough if the underlying work is non-cooperative, so request identity or generation checks may be necessary.

#### Q87. How do you design an extensible payment manager?

*Source: `doc-2.docx` (Group 12 — Android Machine Coding) | Mapped to: 13.3 Advanced Implementation Challenges → Extensible Payment Manager Design*

Use a stable payment interface and provider-specific adapters.

```kotlin
interface PaymentGateway {
    suspend fun initiatePayment(
        request: PaymentRequest
    ): PaymentResult
}

sealed interface PaymentResult {
    data class Success(val transactionId: String) : PaymentResult
    data class Failure(val reason: String) : PaymentResult
    data object Pending : PaymentResult
}
```

The checkout coordinator owns the business flow; individual adapters own SDK-specific behavior. Production implementations also need timeout and unknown-outcome handling, transaction verification, idempotency and recovery after process death.

#### Q88. How do you implement an LRU cache?

*Source: `doc-2.docx` (Group 12 — Android Machine Coding) | Mapped to: 13.3 Advanced Implementation Challenges → LRU Cache Implementation*

An LRU (Least Recently Used) cache evicts the least recently accessed entry when its capacity is exceeded.

A typical implementation uses a hash map for lookup and a doubly linked list for recency ordering, giving average `O(1)` lookup, insertion and eviction.

In Kotlin, `LinkedHashMap` with access ordering is a concise option for a basic cache. A production cache must additionally define capacity, synchronization, invalidation and whether capacity is measured in entries or memory size.

#### Q89. How do you handle failures in machine-coding solutions?

*Source: `doc-2.docx` (Group 12 — Android Machine Coding) | Mapped to: 13.3 Advanced Implementation Challenges → Error and Loading States*

I make failures explicit rather than swallowing exceptions. I define retryable versus permanent errors, expose meaningful UI states and ensure cancellation is not accidentally converted into a normal error.

For persistent operations, I consider process death and idempotency. For network operations, I avoid retrying non-idempotent requests unless the protocol supports safe retries.

#### Frequently Asked Machine-Coding Problems (`doc-2.docx` Group 12A)

##### MC-1. Product listing with search, sorting and pagination

> **Priority:** Very high priority

Implement a product list, debounced search, loading/error states, pagination and refresh.

- **What it tests:** StateFlow, Flow operators, repository abstraction, lazy lists, cancellation and stable item keys.

##### MC-2. Shopping cart and checkout

Add/remove products, change quantity, apply coupons, calculate totals and handle payment states.

- **What it tests:** Domain modelling, immutable state, business rules, money calculations and duplicate-submit protection.

##### MC-3. API-driven screen with offline caching

Load API data, cache it locally and show usable data during network failures.

- **What it tests:** Retrofit, Room, repository design, error mapping and data synchronization.

##### MC-4. Task manager

Create, edit, delete, filter and persist tasks across app restarts.

- **What it tests:** CRUD, Room, UI state, validation and unit tests.

##### MC-5. Chat or live search screen

Display incremental updates, handle connection failures and cancel obsolete requests.

- **What it tests:** WebSockets or streaming APIs, Flow, concurrency, reconnection and lifecycle.

Other common exercises include an image-loading library, a download manager, a rate limiter, an LRU cache, a deep-link handler, an analytics event queue and a reusable UI component library.

#### Practice Exercise: Product Listing (`doc-2.docx` Group 12C)

Try implementing this within 60–90 minutes.

##### Problem specification

Build a product listing screen using Kotlin, Jetpack Compose, MVVM, Coroutines and Flow.

**Requirements:**

- Fetch products from a repository.
- Display loading, success, empty and error states.
- Support search with a 300 ms debounce.
- Support sorting by price.
- Support pagination or load-more behavior.
- Cancel obsolete searches.
- Include unit tests for state transitions.

**Senior-level extensions:**

- Add Room caching and offline behavior.
- Prevent duplicate pagination requests.
- Handle refresh while a previous request is in flight.
- Explain how the solution survives rotation and process death.

> **Suggested time:** 60–90 minutes. Implement the required features before adding extensions.

---

## GROUP 14: ANDROID SYSTEM DESIGN

> **Priority:** High | **Source:** doc-1.docx (Group 9) | **Topics:** 13 | **Subtopics:** 135 | **Questions:** [Q60](#q60-design-an-image-loading-library-for-android), [Q61](#q61-design-a-file-downloader-that-survives-process-death), [Q62](#q62-design-a-scalable-checkoutpayment-module), [Q64](#q64-how-would-you-design-an-analytics-sdk)

### Topics & Subtopics

#### 14.1 System Design Fundamentals

- What is System Design?
- High-Level Design
- Low-Level Design
- Functional Requirements
- Non-Functional Requirements
- Scalability
- Extensibility
- Maintainability
- Availability
- Reliability
- Performance
- API Design
- Database Design
- Caching
- Thread Safety
- SOLID Principles
- Design Patterns
- Trade-Off Analysis

#### 14.2 WhatsApp System Design

- Functional Requirements
- Chat Architecture
- One-to-One Chat
- Group Chat
- WebSocket Communication
- Message Delivery
- Message Acknowledgement
- Message Ordering
- Read Receipts
- Offline Messages
- Media Upload and Download
- Message Persistence

#### 14.3 Image Loading Library Design

- Requirements Analysis — **[Q60](#q60-design-an-image-loading-library-for-android)**
- Image Request Pipeline — **[Q60](#q60-design-an-image-loading-library-for-android)**
- Memory Cache
- Disk Cache
- LRU Cache
- Bitmap Decoding
- Image Transformations
- Request Prioritization
- Request Cancellation
- Lifecycle Awareness
- Thread Management

#### 14.4 File Downloader Library Design

- Requirements Analysis — **[Q61](#q61-design-a-file-downloader-that-survives-process-death)**
- Download Manager — **[Q61](#q61-design-a-file-downloader-that-survives-process-death)**
- Multi-Threaded Downloads
- Chunked Downloads
- Pause and Resume
- Retry Mechanism
- Progress Tracking
- Background Downloads
- Notification Handling
- Download Persistence

#### 14.5 Networking Library Design

- Requirements Analysis
- Request Builder
- API Client
- Interceptors
- Connection Management
- Retry Mechanism
- Timeout Handling
- Serialization
- Error Handling
- Request Cancellation

#### 14.6 Caching Library Design

- Cache Fundamentals — *Related: [Q48](#q48-how-would-you-design-caching)*
- Memory Cache
- Disk Cache
- LRU Cache — *Related: [Q88](#q88-how-do-you-implement-an-lru-cache)*
- Cache Eviction
- Cache Expiration
- Cache Invalidation
- Thread Safety
- Cache Consistency

#### 14.7 Instagram Stories Design

- Requirements Analysis
- Story Upload
- Story Download
- Story Timeline
- Story Expiration
- Media Processing
- Pagination
- Caching
- Story Viewer
- Performance Optimization

#### 14.8 Nearby Friends App Design

- Requirements Analysis
- Location Tracking
- Location Permissions
- Geofencing
- Nearby Search
- Distance Calculation
- Real-Time Updates
- Battery Optimization
- Privacy and Security

#### 14.9 Location Sharing App Design

- Requirements Analysis
- Real-Time Location Updates
- Background Location
- WebSocket Integration
- Location Persistence
- Permission Management
- Battery Optimization
- Location Sharing Controls

#### 14.10 Analytics Library Design

- Requirements Analysis — **[Q64](#q64-how-would-you-design-an-analytics-sdk)**
- Event Tracking
- Event Queue — **[Q64](#q64-how-would-you-design-an-analytics-sdk)**
- Event Batching
- Offline Event Storage
- Retry Mechanism
- Event Delivery
- Event Prioritization
- Data Serialization

#### 14.11 Deep Links Library Design

- Deep Link Fundamentals
- URI Parsing
- Android App Links
- Navigation Routing
- Deferred Deep Linking
- Authentication Handling
- Back Stack Management
- Link Validation

#### 14.12 Additional System Design Problems

- Notification Library
- Logging Library
- Analytics SDK — *Related: [Q64](#q64-how-would-you-design-an-analytics-sdk)*
- Payment SDK — *Related: [Q62](#q62-design-a-scalable-checkoutpayment-module), [Q87](#q87-how-do-you-design-an-extensible-payment-manager), [Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations)*
- Scalable Checkout and Payment Module *(Added from docx)* — **[Q62](#q62-design-a-scalable-checkoutpayment-module)**
- Video Streaming Application
- Music Player Application
- Download Manager — *Related: [Q61](#q61-design-a-file-downloader-that-survives-process-death)*
- Image Editing Library
- Push Notification System
- Feature Flag Library

#### 14.13 System Design Interview Preparation

- Requirement Gathering
- Architecture Diagram
- Component Design
- API Design
- Database Design
- Class Diagram
- Sequence Diagram
- Trade-Off Discussion
- Scalability Discussion
- Bottleneck Identification

### GROUP 14 — Interview Questions & Answers

#### Q60. Design an image-loading library for Android.

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 14.3 Image Loading Library Design → Requirements Analysis; 14.3 Image Loading Library Design → Image Request Pipeline*

I would clarify the requirements first: image formats, image transformations, cache size, concurrency, cancellation, placeholder behavior and memory constraints.

A possible architecture:

```text
UI API — image request and target
   ↓
Request manager — deduplication and lifecycle cancellation
   ↓
Memory cache
   ↓
Disk cache
   ↓
Fetcher → decoder → transformations → result
```

**Key design decisions:**

- Use request keys that include all inputs affecting the decoded result.
- Bound memory cache size and account for bitmap dimensions.
- Deduplicate equivalent in-flight requests.
- Cancel obsolete work when a target changes or leaves the screen.
- Avoid decoding large images on the main thread.
- Handle errors, placeholders and cache invalidation.
- Use lifecycle-aware integration and measure memory pressure.

In a real project, I would also evaluate whether a mature library already meets the requirement before building a custom implementation.

#### Q61. Design a file downloader that survives process death.

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 14.4 File Downloader Library Design → Requirements Analysis; 14.4 File Downloader Library Design → Download Manager*

I would model the download as a persistent job with states such as queued, running, paused, completed and failed.

The design needs:

- Persistent metadata and destination information.
- WorkManager for suitable durable, deferrable execution.
- HTTP range requests where supported by the server.
- Validation of partial-download responses and file offsets.
- Retry and backoff policies.
- Temporary files and atomic completion where appropriate.
- Progress reporting and cancellation.
- Checksums or integrity validation when required.

I would not assume every server supports resuming. The downloader must verify server behavior and safely restart when resume is unsupported.

#### Q62. Design a scalable checkout/payment module.

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 14.12 Additional System Design Problems → Scalable Checkout and Payment Module*

I would divide the system into a checkout orchestration layer, payment-provider adapters, order APIs and a transaction state model.

A simplified flow:

`Cart → Price validation → Order creation → Payment attempt → Verification → Final order status`

**Important decisions:**

- Keep payment-provider SDKs behind adapters.
- Model pending, success, failure and unknown outcomes explicitly.
- Use backend idempotency and transaction verification.
- Persist recovery information for interrupted flows.
- Handle app backgrounding, activity recreation and external payment-app redirects.
- Prevent stale callbacks from updating a different transaction.
- Add structured observability without logging sensitive information.

For a Lenskart-style shopping flow, this means the cart or checkout UI should not own payment SDK logic or independently decide that an order is paid.

#### Q64. How would you design an analytics SDK?

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 14.10 Analytics Library Design → Requirements Analysis; 14.10 Analytics Library Design → Event Queue*

I would design an event API, event validation layer, persistent queue, batching mechanism and upload worker.

The SDK needs to consider:

- Event schemas and versioning.
- Queue limits and data retention.
- Offline operation and retry behavior.
- Batching and network constraints.
- Duplicate delivery and backend deduplication.
- Consent, privacy and sensitive-data filtering.
- Thread safety and minimal application overhead.

I would measure dropped events, queue size, upload failures and processing latency. Analytics should not block UI interactions or consume unbounded storage.

---

## GROUP 15: ADVANCED ANDROID ENGINEERING

> **Priority:** High | **Source:** doc-1.docx (Group 9) | **Topics:** 4 | **Subtopics:** 40 | **Questions:** [Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)

### Topics & Subtopics

#### 15.1 Dynamic UI and Server-Driven UI

- Dynamic UI Fundamentals — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- Server-Driven UI Architecture — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- JSON-Based UI — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- Dynamic Component Rendering — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- Component Registry
- UI Configuration
- Versioning — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- Backward Compatibility
- Error Handling — **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)**
- Caching UI Configuration
- Server-Driven Navigation

#### 15.2 Native vs Cross-Platform Development

- Native Android Development
- React Native Architecture
- Flutter Architecture
- Rendering Engines
- Native Bridge
- Performance Comparison
- Memory Usage
- Development Cost
- Maintenance
- When to Choose Which Technology

#### 15.3 WebSockets and Real-Time Systems

- WebSocket Architecture — *Related: [Q78](#q78-how-would-you-implement-streaming-ai-responses)*
- Connection Lifecycle
- Heartbeat
- Reconnection
- Message Queuing
- Connection State Management
- Network Failure Handling
- Real-Time Data Synchronization

#### 15.4 Open Source Library Development

- Library Architecture
- Public API Design
- API Stability
- Semantic Versioning
- Backward Compatibility
- Documentation
- Unit Testing
- CI/CD
- Publishing to Maven Central
- Dependency Management
- Open Source Contribution Best Practices

### GROUP 15 — Interview Questions & Answers

#### Q63. How would you design a dynamic UI driven by the server?

*Source: `doc-1.docx` (Group 9 — Senior-level system design and machine coding) | Mapped to: 15.1 Dynamic UI and Server-Driven UI → Dynamic UI Fundamentals; 15.1 Dynamic UI and Server-Driven UI → Server-Driven UI Architecture; 15.1 Dynamic UI and Server-Driven UI → JSON-Based UI; 15.1 Dynamic UI and Server-Driven UI → Dynamic Component Rendering; 15.1 Dynamic UI and Server-Driven UI → Versioning; 15.1 Dynamic UI and Server-Driven UI → Error Handling*

First, define a versioned UI schema with a limited set of supported component types and validated properties.

For example, the server could provide a product carousel, promotional banner, store list or configurable collection of sections.

The Android client should:

- Parse and validate the schema.
- Map supported component types to known UI components.
- Provide safe defaults for missing optional fields.
- Handle unknown component types gracefully.
- Separate layout configuration from business-critical logic.
- Cache the last usable configuration when appropriate.
- Version schema changes and monitor rendering failures.

**Senior-level insight:** Dynamic UI is not permission to execute arbitrary server-provided code. Keep client behavior constrained to supported components, and ensure critical pricing, eligibility and payment decisions are validated independently.

---

## GROUP 16: ANDROID PERFORMANCE OPTIMIZATION

> **Priority:** Critical | **Source:** doc-1.docx (Group 7) | **Topics:** 8 | **Subtopics:** 61 | **Questions:** [Q52](#q52-how-do-you-reduce-android-app-startup-time)

### Topics & Subtopics

#### 16.1 App Startup Optimization

- Cold Start — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)** | *Related: [Q30](#q30-how-does-an-android-app-start)*
- Warm Start — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**
- Hot Start — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**
- Application Class Optimization — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**
- Lazy Initialization — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**
- Content Providers
- App Startup Library
- Baseline Profiles — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**
- Startup Profiling — **[Q52](#q52-how-do-you-reduce-android-app-startup-time)**

#### 16.2 Android Runtime Optimization

- Android Runtime Architecture
- ART Internals
- JIT Compilation
- AOT Compilation
- Garbage Collection — *Related: [Q53](#q53-how-does-garbage-collection-work-in-android)*
- Class Loading
- DEX Optimization
- Runtime Performance

#### 16.3 UI Performance Optimization

- Frame Rendering
- 60 FPS and 120 FPS
- UI Jank
- ANR — *Related: [Q27](#q27-what-are-anrs-and-how-do-you-debug-them)*
- Main Thread Optimization
- RecyclerView Optimization
- Compose Optimization — *Related: [Q39](#q39-what-is-recomposition-is-it-expensive), [Q45](#q45-how-do-you-optimize-a-slow-compose-screen)*
- Overdraw
- Layout Performance
- Rendering Pipeline

#### 16.4 Memory Performance

- Memory Profiling — *Related: [Q54](#q54-how-do-you-investigate-excessive-memory-usage)*
- Object Allocation
- Garbage Collection Optimization
- Bitmap Optimization
- Memory Leak Prevention
- Heap Analysis

#### 16.5 Network Performance

- API Caching
- Request Batching
- Connection Reuse
- Image Optimization
- Payload Compression
- Network Monitoring

#### 16.6 Battery Optimization

- Battery Consumption
- Background Tasks
- Wake Locks
- Location Tracking
- Doze Mode
- Job Scheduling
- Battery Profiling

#### 16.7 Performance Profiling Tools

- Android Studio Profiler
- CPU Profiler
- Memory Profiler
- Network Inspector
- Layout Inspector
- Perfetto
- Macrobenchmark
- Microbenchmark
- Baseline Profiles

#### 16.8 Performance Interview Preparation

- Startup Optimization Scenarios — *Related: [Q52](#q52-how-do-you-reduce-android-app-startup-time)*
- ANR Debugging — *Related: [Q27](#q27-what-are-anrs-and-how-do-you-debug-them)*
- Memory Optimization — *Related: [Q53](#q53-how-does-garbage-collection-work-in-android), [Q54](#q54-how-do-you-investigate-excessive-memory-usage)*
- UI Performance — *Related: [Q39](#q39-what-is-recomposition-is-it-expensive), [Q45](#q45-how-do-you-optimize-a-slow-compose-screen)*
- Battery Optimization
- Production Performance Issues

### GROUP 16 — Interview Questions & Answers

#### Q52. How do you reduce Android app startup time?

*Source: `doc-1.docx` (Group 7 — Performance, memory, app startup and security) | Mapped to: 16.1 App Startup Optimization → Cold Start; 16.1 App Startup Optimization → Warm Start; 16.1 App Startup Optimization → Hot Start; 16.1 App Startup Optimization → Application Class Optimization; 16.1 App Startup Optimization → Lazy Initialization; 16.1 App Startup Optimization → Baseline Profiles; 16.1 App Startup Optimization → Startup Profiling*

I separate startup into cold, warm and hot starts, then profile the actual critical path.

**My approach:**

- Measure with startup tracing and appropriate benchmarks.
- Inspect `Application.onCreate()`, dependency injection initialization and content-provider initialization.
- Remove synchronous network, disk and other unnecessary main-thread work.
- Defer noncritical SDK initialization until needed.
- Use baseline profiles where suitable.
- Re-measure startup time on representative devices.

**Senior-level insight:** Lazy initialization helps only if it moves work off the critical startup path without causing a noticeable delay later. I optimize measured bottlenecks rather than blindly delaying everything.

---

## GROUP 17: DATA STRUCTURES AND ALGORITHMS

> **Priority:** High (2–3 weeks practice) | **Source:** doc-2.docx (Group 13) | **Topics:** 10 | **Subtopics:** 65 | **Questions:** [Q90](#q90-what-are-time-and-space-complexity), [Q91](#q91-arraylist-vs-linkedlist-what-is-the-complexity-difference), [Q92](#q92-two-sum-find-two-indices-whose-values-equal-the-target), [Q93](#q93-find-the-first-non-repeating-character-in-a-string), [Q94](#q94-valid-parentheses), [Q95](#q95-binary-search-in-a-sorted-array), [Q96](#q96-maximum-sum-of-a-contiguous-subarray), [Q97](#q97-longest-substring-without-repeating-characters), [Q98](#q98-merge-overlapping-intervals), [Q99](#q99-reverse-a-linked-list), [Q100](#q100-detect-a-cycle-in-a-linked-list), [Q101](#q101-find-the-maximum-depth-of-a-binary-tree), [Q102](#q102-explain-bfs-vs-dfs), [Q103](#q103-what-is-dynamic-programming), [Q104](#q104-what-is-the-difference-between-greedy-and-dynamic-programming)

### Topics & Subtopics

#### 17.1 DSA Fundamentals

- Time Complexity — **[Q90](#q90-what-are-time-and-space-complexity)**
- Space Complexity — **[Q90](#q90-what-are-time-and-space-complexity)**
- Big O Notation — **[Q90](#q90-what-are-time-and-space-complexity)**
- ArrayList vs LinkedList Complexity *(Added from docx)* — **[Q91](#q91-arraylist-vs-linkedlist-what-is-the-complexity-difference)**
- Recursion
- Iteration
- Problem Solving Approach

#### 17.2 Arrays and Strings

- Array Operations
- String Manipulation — **[Q93](#q93-find-the-first-non-repeating-character-in-a-string)**
- Two Pointers — *Practice: Container With Most Water*
- Sliding Window — **[Q97](#q97-longest-substring-without-repeating-characters)** | *Practice: Minimum Window Substring*
- Kadane's Algorithm (Maximum Sum Contiguous Subarray) *(Added from docx)* — **[Q96](#q96-maximum-sum-of-a-contiguous-subarray)**
- Prefix Sum
- Matrix Problems

#### 17.3 Linked Lists

- Singly Linked List
- Doubly Linked List
- Circular Linked List
- Fast and Slow Pointers — **[Q100](#q100-detect-a-cycle-in-a-linked-list)** | *Practice: Find Middle of Linked List*
- Reversal Problems — **[Q99](#q99-reverse-a-linked-list)**

#### 17.4 Stack and Queue

- Stack — **[Q94](#q94-valid-parentheses)**
- Queue
- Circular Queue
- Deque
- Monotonic Stack — *Practice: Daily Temperatures*
- Priority Queue

#### 17.5 Hashing

- HashMap — **[Q92](#q92-two-sum-find-two-indices-whose-values-equal-the-target)** | *Practice: Group Anagrams*
- HashSet
- Hash Functions
- Collision Handling
- Frequency Counting — **[Q93](#q93-find-the-first-non-repeating-character-in-a-string)**

#### 17.6 Trees

- Binary Tree
- Binary Search Tree
- Tree Traversals
- BFS
- DFS
- Height and Depth — **[Q101](#q101-find-the-maximum-depth-of-a-binary-tree)**
- Lowest Common Ancestor — *Practice: Lowest Common Ancestor*

#### 17.7 Heap and Trie

- Min Heap — *Practice: Kth Largest Element*
- Max Heap
- Priority Queue — *Practice: Kth Largest Element*
- Trie
- Prefix Search

#### 17.8 Graphs

- Graph Representation
- BFS — **[Q102](#q102-explain-bfs-vs-dfs)**
- DFS — **[Q102](#q102-explain-bfs-vs-dfs)**
- Cycle Detection
- Topological Sorting
- Shortest Path
- Connected Components — *Practice: Number of Islands*

#### 17.9 Algorithms

- Sorting
- Binary Search — **[Q95](#q95-binary-search-in-a-sorted-array)** | *Practice: Search in Rotated Sorted Array*
- Greedy Algorithms — **[Q98](#q98-merge-overlapping-intervals)**, **[Q104](#q104-what-is-the-difference-between-greedy-and-dynamic-programming)** | *Practice: Meeting Rooms / Meeting Rooms II*
- Backtracking — *Practice: Combination Sum*
- Dynamic Programming — **[Q103](#q103-what-is-dynamic-programming)**, **[Q104](#q104-what-is-the-difference-between-greedy-and-dynamic-programming)** | *Practice: Coin Change*
- Divide and Conquer
- Recursion and Memoization

#### 17.10 DSA Interview Preparation

- Easy Problems
- Medium Problems
- Hard Problems
- Pattern-Based Problems
- 12 Extra Must-Practice DSA Problems Table *(Added from docx)* — *[`doc-2.docx` Group 13C](#12-more-dsa-questions-you-should-practise-doc-2docx-group-13c)*
- 7-Step DSA Interview Expectations for Senior Android *(Added from docx)* — *[`doc-2.docx` Group 13D](#dsa-interview-expectations-for-a-senior-android-developer-doc-2docx-group-13d)*
- Time and Space Complexity
- Edge Cases
- Common Interview Mistakes

### GROUP 17 — Interview Questions & Answers

#### Q90. What are time and space complexity?

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.1 DSA Fundamentals → Time Complexity; 17.1 DSA Fundamentals → Space Complexity; 17.1 DSA Fundamentals → Big O Notation*

Time complexity describes how an algorithm's work scales with input size; space complexity describes how its memory requirements scale.

| Complexity | Example |
| --- | --- |
| `O(1)` | Hash-map lookup on average |
| `O(log n)` | Binary search on a sorted array |
| `O(n)` | Single array traversal |
| `O(n log n)` | Efficient comparison sorting |
| `O(n^2)` | Comparing every pair using nested loops |

I consider worst-case behavior, average-case assumptions and auxiliary space separately when they matter.

#### Q91. ArrayList vs LinkedList — what is the complexity difference?

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.1 DSA Fundamentals → ArrayList vs LinkedList Complexity*

For a dynamic array such as Kotlin's `ArrayList`:

- Indexed access: `O(1)`.
- Append: amortized `O(1)`.
- Insert/remove in the middle: `O(n)` due to shifting.

For a linked list:

- Access by index: `O(n)`.
- Insert/remove at a known node: `O(1)`, assuming the relevant node or links are already available.
- Finding the node: typically `O(n)`.

For most Android application collections, `ArrayList` is the more practical default because of cache locality and efficient indexed access.

#### Q92. Two Sum — find two indices whose values equal the target

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.5 Hashing → HashMap*

**Pattern:** Hash map.

```kotlin
fun twoSum(nums: IntArray, target: Int): IntArray {
    val seen = HashMap<Int, Int>()

    for (i in nums.indices) {
        val complement = target - nums[i]
        val previous = seen[complement]

        if (previous != null) {
            return intArrayOf(previous, i)
        }

        seen[nums[i]] = i
    }

    return intArrayOf()
}
```

**Complexity:** `O(n)` average time and `O(n)` extra space.

The map stores previously seen values and their indices. For each element, I look for its complement before inserting the current value.

#### Q93. Find the first non-repeating character in a string

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.2 Arrays and Strings → String Manipulation; 17.5 Hashing → Frequency Counting*

**Pattern:** Frequency map.

```kotlin
fun firstUniqueChar(s: String): Int {
    val frequency = IntArray(26)

    for (ch in s) {
        frequency[ch - 'a']++
    }

    for (i in s.indices) {
        if (frequency[s[i] - 'a'] == 1) {
            return i
        }
    }

    return -1
}
```

**Complexity:** `O(n)` time and `O(1)` auxiliary space for a fixed lowercase English alphabet.

This implementation assumes the input contains only `a` through `z`. For arbitrary Unicode text, use a more general frequency map and define whether the task operates on UTF-16 code units, Unicode code points or grapheme clusters.

#### Q94. Valid parentheses

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.4 Stack and Queue → Stack*

**Pattern:** Stack.

```kotlin
fun isValid(s: String): Boolean {
    val stack = ArrayDeque<Char>()
    val pairs = mapOf(')' to '(', ']' to '[', '}' to '{')

    for (ch in s) {
        when (ch) {
            '(', '[', '{' -> stack.addLast(ch)
            ')', ']', '}' -> {
                if (stack.isEmpty() ||
                    stack.removeLast() != pairs[ch]
                ) return false
            }
        }
    }

    return stack.isEmpty()
}
```

**Complexity:** `O(n)` time and `O(n)` space.

A stack works because the most recently opened bracket must be closed first.

#### Q95. Binary search in a sorted array

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.9 Algorithms → Binary Search*

**Pattern:** Divide and conquer.

```kotlin
fun binarySearch(nums: IntArray, target: Int): Int {
    var left = 0
    var right = nums.lastIndex

    while (left <= right) {
        val mid = left + (right - left) / 2

        when {
            nums[mid] == target -> return mid
            nums[mid] < target -> left = mid + 1
            else -> right = mid - 1
        }
    }

    return -1
}
```

**Complexity:** `O(log n)` time and `O(1)` extra space.

The array must be sorted. Computing the midpoint as `left + (right - left) / 2` avoids potential integer overflow from adding both indices directly.

#### Q96. Maximum sum of a contiguous subarray

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.2 Arrays and Strings → Kadane's Algorithm (Maximum Sum Contiguous Subarray)*

**Pattern:** Kadane's algorithm.

```kotlin
fun maxSubArray(nums: IntArray): Int {
    require(nums.isNotEmpty())

    var current = nums[0]
    var best = nums[0]

    for (i in 1 until nums.size) {
        current = maxOf(nums[i], current + nums[i])
        best = maxOf(best, current)
    }

    return best
}
```

**Complexity:** `O(n)` time and `O(1)` extra space.

At each position, either start a new subarray or extend the previous one. Initializing with the first element correctly handles arrays containing only negative numbers.

#### Q97. Longest substring without repeating characters

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.2 Arrays and Strings → Sliding Window*

**Pattern:** Sliding window.

```kotlin
fun longestUniqueSubstring(s: String): Int {
    val lastSeen = HashMap<Char, Int>()
    var start = 0
    var best = 0

    for (end in s.indices) {
        val ch = s[end]
        val previous = lastSeen[ch]

        if (previous != null && previous >= start) {
            start = previous + 1
        }

        lastSeen[ch] = end
        best = maxOf(best, end - start + 1)
    }

    return best
}
```

**Complexity:** `O(n)` average time and `O(k)` space, where `k` is the number of distinct UTF-16 code units encountered.

This solution treats Kotlin `Char` values as UTF-16 code units. If the question defines characters as Unicode code points, the implementation needs to account for surrogate pairs.

#### Q98. Merge overlapping intervals

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.9 Algorithms → Greedy Algorithms*

**Pattern:** Sorting and greedy traversal.

```kotlin
fun mergeIntervals(intervals: Array<IntArray>): List<IntArray> {
    if (intervals.isEmpty()) return emptyList()

    val sorted = intervals.sortedBy { it[0] }
    val result = mutableListOf<IntArray>()
    var currentStart = sorted[0][0]
    var currentEnd = sorted[0][1]

    for (i in 1 until sorted.size) {
        val start = sorted[i][0]
        val end = sorted[i][1]

        if (start <= currentEnd) {
            currentEnd = maxOf(currentEnd, end)
        } else {
            result.add(intArrayOf(currentStart, currentEnd))
            currentStart = start
            currentEnd = end
        }
    }

    result.add(intArrayOf(currentStart, currentEnd))
    return result
}
```

**Complexity:** `O(n log n)` time due to sorting and `O(n)` output space.

The algorithm assumes each interval is valid, with its start no greater than its end. Overlapping intervals are merged after sorting by start time.

#### Q99. Reverse a linked list

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.3 Linked Lists → Reversal Problems*

**Pattern:** Pointer manipulation.

```kotlin
class ListNode(
    var value: Int,
    var next: ListNode? = null
)

fun reverseList(head: ListNode?): ListNode? {
    var previous: ListNode? = null
    var current = head

    while (current != null) {
        val next = current.next
        current.next = previous
        previous = current
        current = next
    }

    return previous
}
```

**Complexity:** `O(n)` time and `O(1)` extra space.

The critical step is saving the next node before reversing the current node's link.

#### Q100. Detect a cycle in a linked list

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.3 Linked Lists → Fast and Slow Pointers*

**Pattern:** Fast and slow pointers.

```kotlin
fun hasCycle(head: ListNode?): Boolean {
    var slow = head
    var fast = head

    while (fast?.next != null) {
        slow = slow?.next
        fast = fast.next?.next

        if (slow === fast) return true
    }

    return false
}
```

**Complexity:** `O(n)` time and `O(1)` extra space.

The slow pointer advances one node at a time and the fast pointer advances two. If a cycle exists, the pointers eventually meet.

#### Q101. Find the maximum depth of a binary tree

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.6 Trees → Height and Depth*

**Pattern:** Tree recursion / DFS.

```kotlin
class TreeNode(
    val value: Int,
    val left: TreeNode? = null,
    val right: TreeNode? = null
)

fun maxDepth(root: TreeNode?): Int {
    if (root == null) return 0

    return 1 + maxOf(
        maxDepth(root.left),
        maxDepth(root.right)
    )
}
```

**Complexity:** `O(n)` time and `O(h)` auxiliary stack space, where `h` is the tree height.

For a highly skewed tree, recursion depth can become large. An iterative traversal may be safer if input size and tree shape make stack overflow a concern.

#### Q102. Explain BFS vs DFS.

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.8 Graphs → BFS; 17.8 Graphs → DFS*

| BFS | DFS |
| --- | --- |
| Uses a queue | Uses a stack or recursion |
| Explores level by level | Explores one path before backtracking |
| Finds shortest paths in unweighted graphs | Useful for reachability, components and backtracking |
| `O(V+E)` for graph traversal | `O(V+E)` for graph traversal |

Both require visited-state tracking for general graphs to avoid repeatedly traversing cycles.

#### Q103. What is dynamic programming?

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.9 Algorithms → Dynamic Programming*

Dynamic programming solves a problem by combining results of overlapping subproblems, using memoization or tabulation.

A good way to explain a DP solution in an interview is:

- Define the state.
- Write the recurrence.
- Establish base cases.
- Choose a computation order.
- Analyze time and space complexity.
- Optimize memory only if justified.

A classic example is Fibonacci: naive recursion repeats work exponentially, while memoization or bottom-up computation reduces it to `O(n)` time.

#### Q104. What is the difference between greedy and dynamic programming?

*Source: `doc-2.docx` (Group 13 — DSA for Senior Android Interviews) | Mapped to: 17.9 Algorithms → Greedy Algorithms; 17.9 Algorithms → Dynamic Programming*

A greedy algorithm makes a locally optimal choice at each step. Dynamic programming evaluates relationships between subproblems to find an optimal solution.

Greedy approaches can be simpler and faster, but only work when the problem has the required greedy-choice property. Dynamic programming is appropriate when the optimal solution can be constructed from well-defined subproblem solutions.

I explain why the strategy is correct rather than choosing greedy simply because it is faster to code.

#### 12 More DSA Questions You Should Practise (`doc-2.docx` Group 13C)

The solutions above cover important patterns. Add these questions to your practice list:

| Pattern | Frequently asked problem | Target complexity |
| --- | --- | --- |
| Hash map | Group Anagrams | `O(nk)` |
| Two pointers | Container With Most Water | `O(n)` |
| Sliding window | Minimum Window Substring | Common optimized solutions: `O(n)` |
| Binary search | Search in Rotated Sorted Array | `O(log n)` |
| Stack | Daily Temperatures | `O(n)` |
| Linked list | Find Middle of Linked List | `O(n)` |
| Trees | Lowest Common Ancestor | `O(n)` |
| Graphs | Number of Islands | `O(V+E)` |
| Heap | Kth Largest Element | `O(n log k)` with a size-`k` heap |
| Dynamic programming | Coin Change | `O(nA)` for amount `A` and `n` coins |
| Backtracking | Combination Sum | Output-dependent |
| Intervals | Meeting Rooms / Meeting Rooms II | Typically `O(n log n)` |

#### DSA Interview Expectations for a Senior Android Developer (`doc-2.docx` Group 13D)

When solving a problem, follow this sequence:

- Clarify constraints, input assumptions and edge cases.
- Explain a straightforward approach before optimizing it.
- Identify the pattern and state why it applies.
- Write clean Kotlin code with meaningful names.
- State time and space complexity.
- Walk through an example, including edge cases.
- Discuss improvements and trade-offs.

Practice writing Kotlin without relying on IDE autocomplete. Be comfortable with `HashMap`, `HashSet`, `ArrayDeque`, sorting, custom comparators, mutable collections, nullable references and basic tree/graph models.

---

## GROUP 18: CAREER, RESUME AND INTERVIEW PREPARATION

> **Priority:** High (Lead/Staff differentiator) | **Source:** doc-1.docx (Group 10 & Revision Checklist) | **Topics:** 6 | **Subtopics:** 63 | **Questions:** [Q66](#q66-describe-the-architecture-of-your-current-application), [Q67](#q67-tell-me-about-a-difficult-production-issue-you-solved), [Q68](#q68-how-do-you-decide-whether-to-refactor-or-rewrite-a-legacy-module), [Q69](#q69-how-do-you-handle-disagreements-about-architecture), [Q70](#q70-how-do-you-review-code-as-a-senior-engineer)

### Topics & Subtopics

#### 18.1 Resume Building

- Android Developer Resume
- Senior Android Developer Resume
- Lead Android Developer Resume
- ATS Optimization
- Technical Skills Section
- Project Description
- Achievement-Based Resume
- Quantifying Impact
- Resume Mistakes

#### 18.2 Portfolio Building

- GitHub Profile
- Android Portfolio
- Project Selection
- Project Documentation
- README Writing
- Clean Architecture Projects
- Jetpack Compose Projects
- Open Source Contributions
- Demonstrating Technical Skills

#### 18.3 Interview Preparation

- HR Interview
- Technical Screening
- Android Technical Round
- Kotlin Technical Round
- Architecture Round
- Machine Coding Round
- System Design Round
- DSA Round
- Project Deep Dive — **[Q66](#q66-describe-the-architecture-of-your-current-application)**
- Managerial Round
- Leadership Round

#### 18.4 Real-World Experience Questions

- Production Bug Debugging — **[Q67](#q67-tell-me-about-a-difficult-production-issue-you-solved)**
- App Crash Investigation
- Performance Issues
- Memory Leak Investigation
- Architecture Migration — **[Q68](#q68-how-do-you-decide-whether-to-refactor-or-rewrite-a-legacy-module)**
- Technical Debt — **[Q68](#q68-how-do-you-decide-whether-to-refactor-or-rewrite-a-legacy-module)**
- Code Review — **[Q70](#q70-how-do-you-review-code-as-a-senior-engineer)**
- Release Management
- CI/CD
- Team Collaboration
- Technical Decision Making

#### 18.5 Senior and Lead Developer Preparation

- Technical Leadership — **[Q69](#q69-how-do-you-handle-disagreements-about-architecture)**
- Mentoring Junior Developers
- Code Quality Standards — **[Q70](#q70-how-do-you-review-code-as-a-senior-engineer)**
- Architecture Ownership
- Project Estimation
- Technical Roadmaps
- Engineering Best Practices
- Conflict Resolution — **[Q69](#q69-how-do-you-handle-disagreements-about-architecture)**
- Cross-Team Collaboration
- Ownership and Accountability

#### 18.6 Final Interview Preparation

- Mock Interviews
- Frequently Asked Questions
- Top 100 Android Questions
- Top 100 Kotlin Questions
- Top 50 Coroutines Questions
- Top 50 Compose Questions
- Top 50 System Design Questions
- Machine Coding Practice
- Project Explanation Practice — *Related: [Q66](#q66-describe-the-architecture-of-your-current-application)*
- Final 30-Item Interview Revision Checklist & 3-Level Prep Strategy *(Added from docx)* — *[`doc-1.docx` Checklist](#final-interview-revision-checklist-doc-1docx)*
- Recommended Preparation Order & Design Pattern Revision Tiers *(Added from docx)* — *[Prep Order](#recommended-preparation-order-from-doc-2docx) & [Pattern Priorities](#design-pattern-revision-priorities-from-doc-3docx)*
- Behavioral Interview Practice
- Salary Negotiation

### GROUP 18 — Interview Questions & Answers

#### Q66. Describe the architecture of your current application.

*Source: `doc-1.docx` (Group 10 — Leadership, debugging and project-based questions) | Mapped to: 18.3 Interview Preparation → Project Deep Dive*

**Suggested answer tailored to your Lenskart experience:**

"I work on a large consumer Android application with shopping and eyewear-related user journeys, including product discovery, cart, checkout, payment, orders and store-related experiences.

My architectural priorities are separation of UI and business logic, predictable state management, reusable components, reliable network integration and safe handling of payment flows.

I use Kotlin, Android Jetpack components, Coroutines and Flow, and work with MVVM/Clean Architecture patterns where they provide meaningful boundaries. I also focus on maintainability, testing, production crash analysis and performance.

For complex flows, I pay particular attention to lifecycle handling, external SDK integration, error recovery and preventing duplicate operations. My architectural decisions depend on the existing codebase, business constraints and the risk of the change."

Only describe architecture components and ownership that accurately reflect your actual work. Be ready to draw the architecture and explain one concrete feature end to end.

#### Q67. Tell me about a difficult production issue you solved.

*Source: `doc-1.docx` (Group 10 — Leadership, debugging and project-based questions) | Mapped to: 18.4 Real-World Experience Questions → Production Bug Debugging*

Use the STAR structure:

- Situation: What was failing, and who was affected?
- Task: What were you responsible for?
- Action: How did you investigate the root cause, evaluate options and implement the fix?
- Result: How did you verify the fix, and what measurable improvement followed?

For example, you could use a real payment-flow, lifecycle, startup or device-specific issue from your experience.

A strong answer distinguishes the observed symptom from the root cause and explains why your fix addressed the underlying problem. Do not invent impact percentages or claim a fix was permanent without evidence.

#### Q68. How do you decide whether to refactor or rewrite a legacy module?

*Source: `doc-1.docx` (Group 10 — Leadership, debugging and project-based questions) | Mapped to: 18.4 Real-World Experience Questions → Architecture Migration; 18.4 Real-World Experience Questions → Technical Debt*

I assess business risk, defect frequency, change velocity, test coverage, coupling and the cost of maintaining the existing implementation.

I prefer incremental refactoring when the current behavior is valuable and can be protected by tests. I consider a rewrite when fundamental constraints make safe evolution impractical and the expected benefit justifies migration risk.

For a payment module, I would generally migrate behind a stable interface, preserve the old implementation during the transition where feasible, compare behavior and use staged rollout and monitoring.

The objective is a safer, more maintainable product—not a rewrite for its own sake.

#### Q69. How do you handle disagreements about architecture?

*Source: `doc-1.docx` (Group 10 — Leadership, debugging and project-based questions) | Mapped to: 18.5 Senior and Lead Developer Preparation → Technical Leadership; 18.5 Senior and Lead Developer Preparation → Conflict Resolution*

I establish the requirements and constraints first, then compare the options using measurable criteria such as reliability, performance, maintainability, delivery time and team familiarity.

I document the important trade-offs, seek feedback from the engineers who will maintain the solution, and choose the simplest option that satisfies the requirements.

If the decision is reversible, I favor a small experiment. If it is difficult to reverse, I invest more in design review and risk assessment.

Once the decision is made, I help the team implement it consistently and revisit it when new evidence appears.

#### Q70. How do you review code as a senior engineer?

*Source: `doc-1.docx` (Group 10 — Leadership, debugging and project-based questions) | Mapped to: 18.4 Real-World Experience Questions → Code Review; 18.5 Senior and Lead Developer Preparation → Code Quality Standards*

I prioritize correctness, lifecycle safety, concurrency, security, API contracts, test coverage and maintainability.

I distinguish blocking issues from preferences, explain why a change matters, and suggest actionable alternatives. I also look for recurring problems that could be prevented with shared utilities, lint rules, tests or better architecture.

A code review should improve both the code and the team's understanding—not merely enforce one person's style.

#### Final Interview Revision Checklist (`doc-1.docx`)

##### 1. Kotlin

- [ ] Null safety, equality, generics and variance
- [ ] Inline, reified, delegates and scope functions
- [ ] Collections, immutability and JVM interop

##### 2. Coroutines and Flow

- [ ] Structured concurrency and exception propagation
- [ ] Cancellation, dispatchers and blocking operations
- [ ] StateFlow, SharedFlow and cold flows
- [ ] Flow operators, buffering and testing

##### 3. Android fundamentals

- [ ] Activity, Fragment and process lifecycle
- [ ] Process death and state restoration
- [ ] ANR, memory leaks and garbage collection
- [ ] Services, WorkManager and startup internals

##### 4. Architecture

- [ ] MVVM, Clean Architecture and MVI trade-offs
- [ ] SOLID and dependency injection
- [ ] Modularization and state management

##### 5. Jetpack Compose

- [ ] Recomposition and state ownership
- [ ] Effects and lifecycle-aware collection
- [ ] Composition, layout and drawing phases
- [ ] Performance measurement and optimization

##### 6. Networking and storage

- [ ] Retrofit/OkHttp and authentication
- [ ] Room, caching and offline-first architecture
- [ ] Pagination and retry policies
- [ ] Idempotency and payment recovery

##### 7. Testing and system design

- [ ] ViewModel and Flow unit tests
- [ ] Image loading and file downloader design
- [ ] Checkout and dynamic UI architecture
- [ ] Machine coding and production debugging

##### 8. Leadership

- [ ] Architecture decisions and trade-offs
- [ ] Production incident examples
- [ ] Refactoring and migration strategy
- [ ] Code reviews and technical mentorship

##### How I recommend you prepare

With your experience, don't try to memorize all 70 answers word for word. For every critical topic, prepare three levels:

- 30-second answer: definition and purpose.
- 2-minute answer: how it works internally, with an example.
- Senior-level follow-up: trade-offs, failure scenarios, debugging and why you chose one approach over another.
For your next stage of preparation, I would prioritize Kotlin and Coroutines internals, Android lifecycle and memory, Compose, architecture, and system design. Then practice a machine-coding problem and prepare three real production stories.

The two original resources remain useful for deeper revision:

- [GitHub — Android Interview Questions and Answers](https://github.com/amitshekhariitbhu/android-interview-questions)
- [Outcome School — Android curriculum](https://outcomeschool.com/program/android)
This guide is a curated senior-level question bank, not a statistically verified ranking of interview frequency. It combines the subjects emphasized by those resources with practical production and design questions relevant to your experience level.

---

## GROUP 19: AI FOR ANDROID DEVELOPERS

> **Priority:** Modern Essential (1–2 days prep) | **Source:** doc-2.docx (Group 11) | **Topics:** 3 | **Subtopics:** 14 | **Questions:** [Q71](#q71-what-is-an-llm-and-how-does-it-work), [Q72](#q72-what-is-the-difference-between-ai-ml-deep-learning-and-generative-ai), [Q73](#q73-what-is-a-prompt-and-how-do-you-write-a-good-one), [Q74](#q74-what-is-rag-and-when-would-you-use-it), [Q75](#q75-what-is-the-difference-between-rag-and-fine-tuning), [Q76](#q76-what-are-hallucinations-and-how-do-you-reduce-them), [Q77](#q77-how-would-you-integrate-an-llm-into-an-android-app), [Q78](#q78-how-would-you-implement-streaming-ai-responses), [Q79](#q79-what-is-function-calling-or-tool-calling-in-llms), [Q80](#q80-how-do-you-evaluate-an-ai-feature-before-release), [Q81](#q81-how-do-you-use-ai-coding-assistants-in-android-development), [Q82](#q82-how-would-you-use-an-ai-agent-to-debug-a-production-crash), [Q83](#q83-what-is-the-difference-between-an-ai-assistant-and-an-ai-agent), [Q84](#q84-how-do-you-protect-company-code-and-data-when-using-ai-tools) | **Added from `doc-2.docx` Group 11**

### Topics & Subtopics

#### 19.1 AI Fundamentals and LLMs *(Added from docx)*

- Large Language Models (LLMs) and Token Prediction *(Added from docx)* — **[Q71](#q71-what-is-an-llm-and-how-does-it-work)**
- AI vs Machine Learning vs Deep Learning vs Generative AI *(Added from docx)* — **[Q72](#q72-what-is-the-difference-between-ai-ml-deep-learning-and-generative-ai)**
- Prompt Engineering and Code-Generation Constraints *(Added from docx)* — **[Q73](#q73-what-is-a-prompt-and-how-do-you-write-a-good-one)**
- Retrieval-Augmented Generation (RAG) *(Added from docx)* — **[Q74](#q74-what-is-rag-and-when-would-you-use-it)**
- RAG vs Fine-Tuning Trade-Offs *(Added from docx)* — **[Q75](#q75-what-is-the-difference-between-rag-and-fine-tuning)**
- Hallucinations and Mitigation Strategies *(Added from docx)* — **[Q76](#q76-what-are-hallucinations-and-how-do-you-reduce-them)**

#### 19.2 AI Integration in Android *(Added from docx)*

- Integrating LLMs via Backend-for-Frontend Architecture *(Added from docx)* — **[Q77](#q77-how-would-you-integrate-an-llm-into-an-android-app)**
- Streaming AI Responses (SSE, WebSockets, and Flow) *(Added from docx)* — **[Q78](#q78-how-would-you-implement-streaming-ai-responses)**
- Function Calling / Tool Calling and Authorization Guardrails *(Added from docx)* — **[Q79](#q79-what-is-function-calling-or-tool-calling-in-llms)**
- Evaluating AI Features Before Release *(Added from docx)* — **[Q80](#q80-how-do-you-evaluate-an-ai-feature-before-release)**

#### 19.3 AI Coding Tools and Engineering Workflows *(Added from docx)*

- Using AI Coding Assistants in Android Development *(Added from docx)* — **[Q81](#q81-how-do-you-use-ai-coding-assistants-in-android-development)**
- Using AI Agents to Debug Production Crashes *(Added from docx)* — **[Q82](#q82-how-would-you-use-an-ai-agent-to-debug-a-production-crash)**
- AI Assistant vs AI Agent *(Added from docx)* — **[Q83](#q83-what-is-the-difference-between-an-ai-assistant-and-an-ai-agent)**
- Protecting Company Code, Credentials, and Customer Data *(Added from docx)* — **[Q84](#q84-how-do-you-protect-company-code-and-data-when-using-ai-tools)**

### GROUP 19 — Interview Questions & Answers

#### Q71. What is an LLM, and how does it work?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → Large Language Models (LLMs) and Token Prediction*

**Best answer:** A Large Language Model is trained on large datasets to learn patterns in language and other data. At inference time, it generates output by predicting tokens based on the input context and previously generated tokens.

In an Android application, an LLM can power conversational assistance, natural-language search, summarization and structured content generation.

Important limitations include hallucinations, latency, token limits, inconsistent output and privacy risks. I validate outputs before allowing them to trigger business-critical actions.

#### Q72. What is the difference between AI, ML, deep learning and generative AI?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → AI vs Machine Learning vs Deep Learning vs Generative AI*

- AI: The broader field of building systems that perform tasks associated with intelligence.
- Machine learning: Systems learn patterns from data.
- Deep learning: Machine learning using multilayer neural networks.
- Generative AI: Models that generate content, such as text, images, audio or code.

An LLM is a type of generative AI model, typically based on transformer architectures.

#### Q73. What is a prompt, and how do you write a good one?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → Prompt Engineering and Code-Generation Constraints*

A prompt provides the model with instructions, context, constraints and the expected output.

For code-generation tasks, I specify:

- The repository/module and relevant files.
- The problem and expected behavior.
- Constraints such as public API compatibility.
- Error-handling and testing requirements.
- What the tool must not do, such as unrelated refactoring.
- How success should be verified.

For example, instead of asking "Fix my payment code," I would ask the coding agent to trace the failure path, identify the root cause, propose the smallest safe change, inspect relevant call sites, add targeted tests and avoid running a build if that is a requirement.

#### Q74. What is RAG, and when would you use it?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → Retrieval-Augmented Generation (RAG)*

RAG stands for Retrieval-Augmented Generation. It retrieves relevant information from an external knowledge source and supplies that information as context to an LLM before generation.

A typical flow is:

`User query → Retrieve relevant documents → Build context → LLM response → Validate and display`

For an eyewear shopping app, a RAG system could retrieve approved product information, store policies or eye-care FAQs before answering a customer question.

RAG can improve grounding and freshness, but it does not guarantee correctness. Retrieval quality, source permissions, prompt injection and citation accuracy must be addressed.

#### Q75. What is the difference between RAG and fine-tuning?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → RAG vs Fine-Tuning Trade-Offs*

| RAG | Fine-tuning |
| --- | --- |
| Supplies relevant external information at inference time | Adjusts model parameters through additional training |
| Useful for frequently changing knowledge | Useful for teaching consistent patterns or specialized behavior |
| Sources can often be updated without retraining the model | Requires a training process to change learned behavior |
| Adds retrieval infrastructure and latency | Adds training, evaluation and model-management costs |

I would generally start with good prompting and RAG when the problem is access to changing company data. Fine-tuning is worth evaluating when repeated evaluation shows a need for more consistent task-specific behavior that prompting alone does not solve.

#### Q76. What are hallucinations, and how do you reduce them?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.1 AI Fundamentals and LLMs → Hallucinations and Mitigation Strategies*

Hallucinations are outputs that appear plausible but are unsupported or incorrect.

**Mitigations include:**

- Grounding answers in trusted data.
- Requiring structured output with schema validation.
- Using citations and source verification where appropriate.
- Explicitly allowing the model to say it does not know.
- Evaluating with representative test cases.
- Requiring server-side validation and human approval for consequential operations.

For prices, inventory, orders or payment status, the application should obtain authoritative data from the relevant backend rather than trusting an LLM's generated answer.

#### Q77. How would you integrate an LLM into an Android app?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.2 AI Integration in Android → Integrating LLMs via Backend-for-Frontend Architecture*

I would typically place an application backend between the Android client and the model provider.

```text
Android UI — Kotlin / Compose
   ↓
Application backend — authentication, limits, business rules
   ↓
LLM API / RAG / approved data sources
```

The Android client handles the UI, request state, cancellation, streaming display where supported, and user-facing errors. The backend manages provider credentials, authorization, rate limits, observability and data access.

I would also consider response streaming, timeouts, retries, cost controls, content safety and privacy. I would not embed a private provider API key in the app binary.

#### Q78. How would you implement streaming AI responses?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.2 AI Integration in Android → Streaming AI Responses (SSE, WebSockets, and Flow)*

I would use a streaming protocol supported by the backend, such as Server-Sent Events or WebSockets where appropriate.

The repository exposes incoming chunks through a Flow, and the ViewModel updates the response state as chunks arrive. The UI collects that state lifecycle-aware.

Key concerns include cancellation when the user leaves the screen, handling interrupted connections, preventing concurrent requests from corrupting the displayed response, and avoiding excessive UI updates for every tiny chunk.

#### Q79. What is function calling or tool calling in LLMs?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.2 AI Integration in Android → Function Calling / Tool Calling and Authorization Guardrails*

Tool calling lets a model request a predefined operation using structured arguments. The application or backend validates the request, executes the permitted operation, and supplies the result back to the model if needed.

For example, a shopping assistant might request a product search. The backend should enforce authentication, input validation and access permissions.

**Important:** A model's request to call a tool is not authorization. Never let the model directly execute arbitrary code or bypass business rules.

#### Q80. How do you evaluate an AI feature before release?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.2 AI Integration in Android → Evaluating AI Features Before Release*

I define measurable criteria before choosing a model:

- Answer correctness and relevance.
- Grounding and citation accuracy.
- Response latency.
- Cost per request.
- Failure and refusal behavior.
- Privacy and security.
- Robustness against adversarial or malformed input.

I create a representative evaluation dataset, compare model or prompt versions, test failure cases, and monitor production quality with privacy-appropriate telemetry. I also define a fallback experience when AI is unavailable.

#### Q81. How do you use AI coding assistants in Android development?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.3 AI Coding Tools and Engineering Workflows → Using AI Coding Assistants in Android Development*

**A strong senior-level answer:**

"I use AI coding tools to accelerate repository exploration, identify relevant call paths, generate implementation options, write targeted tests, review repetitive changes and explain unfamiliar code.

I provide explicit constraints, inspect the proposed diff, verify API and lifecycle correctness, and run the appropriate tests. I treat generated code as a proposal rather than an authority.

For sensitive flows such as payments, authentication and user data, I independently validate failure handling, security and business rules. I also avoid sharing secrets or unauthorized customer data with AI tools."

#### Q82. How would you use an AI agent to debug a production crash?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.3 AI Coding Tools and Engineering Workflows → Using AI Agents to Debug Production Crashes*

**My workflow is:**

- Supply the stack trace, relevant logs and reproduction details.
- Ask the agent to identify the crash path and relevant source files.
- Trace the root cause rather than patching only the visible exception.
- Request the smallest plausible fix and identify risks.
- Review the diff and add a regression test.
- Run targeted validation and compare the original failure conditions.
- Monitor crash-free behavior after rollout.

I would not accept a proposed fix merely because the exception disappears in one test.

#### Q83. What is the difference between an AI assistant and an AI agent?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.3 AI Coding Tools and Engineering Workflows → AI Assistant vs AI Agent*

An assistant primarily responds to requests, explains concepts or proposes code. An agent can operate through a sequence of tool calls, observe results and continue working toward a goal within its permissions.

For software development, an agent might inspect files, edit code and run tests. The more autonomy it has, the more important bounded permissions, clear success criteria, change review and execution safeguards become.

#### Q84. How do you protect company code and data when using AI tools?

*Source: `doc-2.docx` (Group 11 — AI for Android Developers) | Mapped to: 19.3 AI Coding Tools and Engineering Workflows → Protecting Company Code, Credentials, and Customer Data*

I follow company policy on approved tools, repository access, code retention and model training. I do not submit credentials, signing keys, payment tokens, customer information or other sensitive data to an unapproved service.

I review generated dependencies and code for security risks, verify licensing requirements when relevant, and keep human review and automated tests in the development workflow.

---

## Master Interview Question Index (`Q1–Q127` + Machine Coding + Extra DSA)

Use this master index to jump straight to any question or track 100% completion across all three `.docx` banks.

| Done | ID | Question | Source | Group | Topic & Subtopic |
|---|---|---|---|---|---|
| `[ ]` | **[Q1](#q1-what-is-the-difference-between-val-var-and-const-val)** | What is the difference between `val`, `var`, and `const val`? | `doc-1.docx` | GROUP 01 | 1.1 Kotlin Fundamentals → Variables: val and var |
| `[ ]` | **[Q2](#q2-what-is-the-difference-between-and)** | What is the difference between `==` and `===`? | `doc-1.docx` | GROUP 01 | 1.1 Kotlin Fundamentals → Operators and Expressions |
| `[ ]` | **[Q3](#q3-explain-inline-noinline-crossinline-and-reified)** | Explain `inline`, `noinline`, `crossinline`, and `reified`. | `doc-1.docx` | GROUP 01 | 1.3 Functional Programming → Inline Functions; 1.3 Functional Programming → Noinline and Crossinline; 1.4 Advanced Kotlin → Reified Types |
| `[ ]` | **[Q4](#q4-what-is-the-difference-between-sealed-class-enum-class-and-a-regular-interface)** | What is the difference between `sealed class`, `enum class`, and a regular interface? | `doc-1.docx` | GROUP 01 | 1.2 Object-Oriented Programming → Enum Classes; 1.2 Object-Oriented Programming → Sealed Classes and Interfaces |
| `[ ]` | **[Q5](#q5-explain-kotlin-scope-functions-let-run-with-apply-also)** | Explain Kotlin scope functions: `let`, `run`, `with`, `apply`, `also`. | `doc-1.docx` | GROUP 01 | 1.4 Advanced Kotlin → Scope Functions; 1.4 Advanced Kotlin → let, run, with, apply, also |
| `[ ]` | **[Q6](#q6-what-are-extension-functions-and-can-they-override-member-functions)** | What are extension functions, and can they override member functions? | `doc-1.docx` | GROUP 01 | 1.3 Functional Programming → Extension Functions |
| `[ ]` | **[Q7](#q7-what-is-the-difference-between-lateinit-and-lazy)** | What is the difference between `lateinit` and `lazy`? | `doc-1.docx` | GROUP 01 | 1.4 Advanced Kotlin → Lazy Initialization; 1.4 Advanced Kotlin → Lateinit |
| `[ ]` | **[Q8](#q8-what-are-kotlin-delegates)** | What are Kotlin delegates? | `doc-1.docx` | GROUP 01 | 1.4 Advanced Kotlin → Delegation; 1.4 Advanced Kotlin → Delegated Properties |
| `[ ]` | **[Q9](#q9-what-is-the-difference-between-a-thread-and-a-coroutine)** | What is the difference between a thread and a coroutine? | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → Coroutines vs Threads |
| `[ ]` | **[Q10](#q10-what-is-the-difference-between-launch-and-async)** | What is the difference between `launch` and `async`? | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → Launch vs Async; 2.2 Kotlin Coroutines Fundamentals → Job and Deferred; 2.5 Coroutines and Flow Practical Implementation → Multiple API Calls with Async |
| `[ ]` | **[Q11](#q11-what-is-structured-concurrency)** | What is structured concurrency? | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → CoroutineScope; 2.2 Kotlin Coroutines Fundamentals → Structured Concurrency |
| `[ ]` | **[Q12](#q12-explain-suspend-withcontext-launch-and-runblocking)** | Explain `suspend`, `withContext`, `launch`, and `runBlocking`. | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → Suspend Functions; 2.2 Kotlin Coroutines Fundamentals → Coroutine Builders; 2.2 Kotlin Coroutines Fundamentals → withContext |
| `[ ]` | **[Q13](#q13-what-is-the-difference-between-coroutinescope-and-supervisorscope)** | What is the difference between `coroutineScope` and `supervisorScope`? | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → Exception Handling; 2.2 Kotlin Coroutines Fundamentals → SupervisorScope |
| `[ ]` | **[Q14](#q14-how-does-coroutine-cancellation-work)** | How does coroutine cancellation work? | `doc-1.docx` | GROUP 02 | 2.2 Kotlin Coroutines Fundamentals → Coroutine Cancellation |
| `[ ]` | **[Q15](#q15-what-is-the-difference-between-stateflow-sharedflow-and-flow)** | What is the difference between `StateFlow`, `SharedFlow`, and `Flow`? | `doc-1.docx` | GROUP 02 | 2.4 Flow API → Introduction to Flow; 2.4 Flow API → Cold Flow vs Hot Flow; 2.4 Flow API → StateFlow; 2.4 Flow API → SharedFlow |
| `[ ]` | **[Q16](#q16-explain-flatmapconcat-flatmapmerge-and-flatmaplatest)** | Explain `flatMapConcat`, `flatMapMerge`, and `flatMapLatest`. | `doc-1.docx` | GROUP 02 | 2.4 Flow API → flatMapConcat; 2.4 Flow API → flatMapMerge; 2.4 Flow API → flatMapLatest |
| `[ ]` | **[Q17](#q17-what-is-the-difference-between-collect-and-collectlatest)** | What is the difference between `collect` and `collectLatest`? | `doc-1.docx` | GROUP 02 | 2.4 Flow API → collectLatest |
| `[ ]` | **[Q18](#q18-how-do-you-handle-errors-in-kotlin-flow)** | How do you handle errors in Kotlin Flow? | `doc-1.docx` | GROUP 02 | 2.4 Flow API → catch and retry |
| `[ ]` | **[Q19](#q19-what-is-the-difference-between-flowon-buffer-and-conflate)** | What is the difference between `flowOn`, `buffer`, and `conflate`? | `doc-1.docx` | GROUP 02 | 2.4 Flow API → flowOn; 2.4 Flow API → buffer; 2.4 Flow API → conflate |
| `[ ]` | **[Q20](#q20-how-do-you-combine-multiple-network-requests)** | How do you combine multiple network requests? | `doc-1.docx` | GROUP 02 | 2.4 Flow API → combine and zip; 2.4 Flow API → merge; 2.5 Coroutines and Flow Practical Implementation → Parallel API Calls; 2.5 Coroutines and Flow Practical Implementation → Sequential API Calls; 2.5 Coroutines and Flow Practical Implementation → Multiple API Calls with Async |
| `[ ]` | **[Q21](#q21-explain-the-activity-lifecycle)** | Explain the Activity lifecycle. | `doc-1.docx` | GROUP 04 | 4.2 Android Application Components → Activity; 4.2 Android Application Components → Activity Lifecycle |
| `[ ]` | **[Q22](#q22-what-happens-during-configuration-changes-and-process-death)** | What happens during configuration changes and process death? | `doc-1.docx` | GROUP 04 | 4.3 Android OS Internals → Process Death; 4.3 Android OS Internals → Configuration Changes |
| `[ ]` | **[Q23](#q23-why-should-you-use-the-default-fragment-constructor)** | Why should you use the default Fragment constructor? | `doc-1.docx` | GROUP 04 | 4.2 Android Application Components → Fragment |
| `[ ]` | **[Q24](#q24-what-is-the-difference-between-an-activity-and-a-fragment)** | What is the difference between an Activity and a Fragment? | `doc-1.docx` | GROUP 04 | 4.2 Android Application Components → Activity; 4.2 Android Application Components → Fragment; 4.2 Android Application Components → Fragment Lifecycle |
| `[ ]` | **[Q25](#q25-what-is-a-service-and-does-it-run-on-a-background-thread)** | What is a Service, and does it run on a background thread? | `doc-1.docx` | GROUP 04 | 4.2 Android Application Components → Service; 4.2 Android Application Components → Started vs Bound Service |
| `[ ]` | **[Q26](#q26-what-is-the-difference-between-workmanager-and-a-coroutine)** | What is the difference between WorkManager and a coroutine? | `doc-1.docx` | GROUP 08 | 8.1 Background Processing Fundamentals → WorkManager; 8.2 WorkManager → WorkManager Architecture; 8.4 Interview Preparation → WorkManager vs Coroutines |
| `[ ]` | **[Q27](#q27-what-are-anrs-and-how-do-you-debug-them)** | What are ANRs, and how do you debug them? | `doc-1.docx` | GROUP 04 | 4.3 Android OS Internals → Main Thread Internals |
| `[ ]` | **[Q28](#q28-explain-handler-looper-and-messagequeue)** | Explain Handler, Looper and MessageQueue. | `doc-1.docx` | GROUP 04 | 4.3 Android OS Internals → Handler; 4.3 Android OS Internals → Looper; 4.3 Android OS Internals → MessageQueue; 4.3 Android OS Internals → Main Thread Internals |
| `[ ]` | **[Q29](#q29-explain-android-memory-leaks-versus-outofmemoryerror)** | Explain Android memory leaks versus OutOfMemoryError. | `doc-1.docx` | GROUP 11 | 11.1 Memory Fundamentals → Memory Pressure; 11.2 Memory Leaks → What is a Memory Leak?; 11.2 Memory Leaks → Memory Leaks vs OutOfMemoryError (OOM); 11.2 Memory Leaks → Activity Memory Leak; 11.3 Memory Leak Detection → LeakCanary; 11.3 Memory Leak Detection → Android Profiler; 11.3 Memory Leak Detection → Heap Dump |
| `[ ]` | **[Q30](#q30-how-does-an-android-app-start)** | How does an Android app start? | `doc-1.docx` | GROUP 04 | 4.1 Android Fundamentals → Zygote Process; 4.1 Android Fundamentals → Application Process; 4.3 Android OS Internals → How Android Starts an Application |
| `[ ]` | **[Q31](#q31-explain-mvvm-why-do-we-use-it)** | Explain MVVM. Why do we use it? | `doc-1.docx` | GROUP 05 | 5.4 MVVM Architecture → ViewModel |
| `[ ]` | **[Q32](#q32-explain-clean-architecture-and-its-dependency-rule)** | Explain Clean Architecture and its dependency rule. | `doc-1.docx` | GROUP 05 | 5.5 Clean Architecture → Clean Architecture Fundamentals; 5.5 Clean Architecture → Use Cases; 5.5 Clean Architecture → Dependency Rule |
| `[ ]` | **[Q33](#q33-mvvm-vs-mvp-vs-mvc-vs-mvi-what-would-you-choose)** | MVVM vs MVP vs MVC vs MVI — what would you choose? | `doc-1.docx` | GROUP 05 | 5.3 Android Architecture Patterns → MVC; 5.3 Android Architecture Patterns → MVP; 5.3 Android Architecture Patterns → MVVM; 5.3 Android Architecture Patterns → MVI; 5.3 Android Architecture Patterns → Architecture Comparison |
| `[ ]` | **[Q34](#q34-what-is-solid-give-an-android-example)** | What is SOLID? Give an Android example. | `doc-1.docx` | GROUP 05 | 5.1 Software Design Principles → SOLID Principles; 5.1 Software Design Principles → Dependency Inversion |
| `[ ]` | **[Q35](#q35-how-does-dependency-injection-work-dagger-vs-hilt)** | How does dependency injection work? Dagger vs Hilt? | `doc-1.docx` | GROUP 03 | 3.1 Dependency Injection Fundamentals → What is Dependency Injection?; 3.1 Dependency Injection Fundamentals → Why Dependency Injection?; 3.2 Dagger → Dagger Introduction; 3.2 Dagger → @Binds; 3.2 Dagger → @Scope; 3.2 Dagger → Singleton Scope; 3.3 Dagger Hilt → Hilt Architecture; 3.3 Dagger Hilt → Hilt Scopes; 3.3 Dagger Hilt → Hilt Modules; 3.3 Dagger Hilt → Dagger vs Hilt |
| `[ ]` | **[Q36](#q36-why-use-multi-module-architecture)** | Why use multi-module architecture? | `doc-1.docx` | GROUP 05 | 5.6 Multi-Module Architecture → Why Modularization?; 5.6 Multi-Module Architecture → Feature Modules; 5.6 Multi-Module Architecture → Core Modules |
| `[ ]` | **[Q37](#q37-how-do-you-handle-ui-state-and-one-time-events)** | How do you handle UI state and one-time events? | `doc-1.docx` | GROUP 05 | 5.4 MVVM Architecture → UI State Management; 5.4 MVVM Architecture → State and Events; 5.4 MVVM Architecture → One-Time Events |
| `[ ]` | **[Q38](#q38-what-is-declarative-ui-and-how-is-compose-different-from-xml-views)** | What is declarative UI, and how is Compose different from XML Views? | `doc-1.docx` | GROUP 09 | 9.1 Compose Fundamentals → Declarative UI; 9.1 Compose Fundamentals → Imperative vs Declarative UI |
| `[ ]` | **[Q39](#q39-what-is-recomposition-is-it-expensive)** | What is recomposition? Is it expensive? | `doc-1.docx` | GROUP 09 | 9.1 Compose Fundamentals → Recomposition; 9.7 Compose Internals → Recomposition Internals; 9.8 Compose Performance Optimization → Avoiding Unnecessary Recomposition |
| `[ ]` | **[Q40](#q40-explain-remember-vs-remembersaveable-vs-viewmodel)** | Explain `remember` vs `rememberSaveable` vs ViewModel. | `doc-1.docx` | GROUP 09 | 9.1 Compose Fundamentals → remember; 9.1 Compose Fundamentals → rememberSaveable; 9.3 Compose State Management → ViewModel Integration; 9.3 Compose State Management → remember vs rememberSaveable |
| `[ ]` | **[Q41](#q41-explain-state-hoisting-and-unidirectional-data-flow)** | Explain state hoisting and unidirectional data flow. | `doc-1.docx` | GROUP 09 | 9.1 Compose Fundamentals → State Hoisting; 9.3 Compose State Management → State Hoisting |
| `[ ]` | **[Q42](#q42-what-is-the-difference-between-launchedeffect-disposableeffect-and-remembercoroutinescope)** | What is the difference between `LaunchedEffect`, `DisposableEffect`, and `rememberCoroutineScope`? | `doc-1.docx` | GROUP 09 | 9.4 Compose Side Effects → LaunchedEffect; 9.4 Compose Side Effects → DisposableEffect; 9.4 Compose Side Effects → rememberCoroutineScope |
| `[ ]` | **[Q43](#q43-explain-composes-composition-layout-and-drawing-phases)** | Explain Compose's composition, layout and drawing phases. | `doc-1.docx` | GROUP 09 | 9.7 Compose Internals → Composition Phases |
| `[ ]` | **[Q44](#q44-what-is-derivedstateof-when-should-you-use-it)** | What is `derivedStateOf`? When should you use it? | `doc-1.docx` | GROUP 09 | 9.1 Compose Fundamentals → DerivedStateOf; 9.3 Compose State Management → DerivedStateOf; 9.8 Compose Performance Optimization → Derived State Optimization |
| `[ ]` | **[Q45](#q45-how-do-you-optimize-a-slow-compose-screen)** | How do you optimize a slow Compose screen? | `doc-1.docx` | GROUP 09 | 9.8 Compose Performance Optimization → Avoiding Unnecessary Recomposition; 9.8 Compose Performance Optimization → Compose Profiling |
| `[ ]` | **[Q46](#q46-what-is-the-difference-between-retrofit-and-okhttp)** | What is the difference between Retrofit and OkHttp? | `doc-1.docx` | GROUP 07 | 7.2 Retrofit → Retrofit Fundamentals; 7.2 Retrofit → Retrofit Architecture; 7.2 Retrofit → Interceptors; 7.3 OkHttp → OkHttp Architecture; 7.3 OkHttp → Interceptors vs Network Interceptors |
| `[ ]` | **[Q47](#q47-how-do-you-design-an-offline-first-application)** | How do you design an offline-first application? | `doc-1.docx` | GROUP 06 | 6.5 Offline-First Architecture → Offline-First Fundamentals; 6.5 Offline-First Architecture → Single Source of Truth; 6.5 Offline-First Architecture → Data Synchronization; 6.5 Offline-First Architecture → Conflict Resolution; 6.5 Offline-First Architecture → Pending Operations |
| `[ ]` | **[Q48](#q48-how-would-you-design-caching)** | How would you design caching? | `doc-1.docx` | GROUP 06 | 6.5 Offline-First Architecture → Caching Strategies |
| `[ ]` | **[Q49](#q49-how-do-you-handle-authentication-and-token-refresh)** | How do you handle authentication and token refresh? | `doc-1.docx` | GROUP 07 | 7.1 Networking Fundamentals → Authentication vs Authorization; 7.1 Networking Fundamentals → OAuth 2.0; 7.1 Networking Fundamentals → Access and Refresh Tokens; 7.4 Advanced Networking → Token Refresh Mechanism |
| `[ ]` | **[Q50](#q50-how-would-you-implement-pagination)** | How would you implement pagination? | `doc-1.docx` | GROUP 04 | 4.5 Android Jetpack Components → Paging 3 |
| `[ ]` | **[Q51](#q51-how-do-you-avoid-duplicate-payment-requests)** | How do you avoid duplicate payment requests? | `doc-1.docx` | GROUP 07 | 7.4 Advanced Networking → Payment Idempotency and Duplicate Request Prevention |
| `[ ]` | **[Q52](#q52-how-do-you-reduce-android-app-startup-time)** | How do you reduce Android app startup time? | `doc-1.docx` | GROUP 16 | 16.1 App Startup Optimization → Cold Start; 16.1 App Startup Optimization → Warm Start; 16.1 App Startup Optimization → Hot Start; 16.1 App Startup Optimization → Application Class Optimization; 16.1 App Startup Optimization → Lazy Initialization; 16.1 App Startup Optimization → Baseline Profiles; 16.1 App Startup Optimization → Startup Profiling |
| `[ ]` | **[Q53](#q53-how-does-garbage-collection-work-in-android)** | How does garbage collection work in Android? | `doc-1.docx` | GROUP 11 | 11.1 Memory Fundamentals → Memory Management; 11.1 Memory Fundamentals → Garbage Collection; 11.1 Memory Fundamentals → Memory Pressure |
| `[ ]` | **[Q54](#q54-how-do-you-investigate-excessive-memory-usage)** | How do you investigate excessive memory usage? | `doc-1.docx` | GROUP 11 | 11.3 Memory Leak Detection → LeakCanary; 11.3 Memory Leak Detection → Android Profiler; 11.3 Memory Leak Detection → Heap Dump; 11.3 Memory Leak Detection → Heap Analysis; 11.3 Memory Leak Detection → Leak Investigation Workflow |
| `[ ]` | **[Q55](#q55-how-do-you-reduce-apkaab-size)** | How do you reduce APK/AAB size? | `doc-1.docx` | GROUP 10 | 10.2 ProGuard and R8 → Code Shrinking; 10.2 ProGuard and R8 → Resource Shrinking; 10.2 ProGuard and R8 → Obfuscation; 10.4 APK and AAB Optimization → APK vs AAB; 10.4 APK and AAB Optimization → ABI Splits; 10.4 APK and AAB Optimization → Dynamic Feature Modules; 10.4 APK and AAB Optimization → APK Size Analysis |
| `[ ]` | **[Q56](#q56-what-android-security-practices-do-you-follow)** | What Android security practices do you follow? | `doc-1.docx` | GROUP 10 | 10.1 Android Security Fundamentals → Android Security Architecture; 10.1 Android Security Fundamentals → Android Keystore; 10.1 Android Security Fundamentals → Secure Storage; 10.1 Android Security Fundamentals → Secure API Communication; 10.1 Android Security Fundamentals → SSL Pinning; 10.1 Android Security Fundamentals → OWASP Mobile Top 10; 10.2 ProGuard and R8 → Obfuscation |
| `[ ]` | **[Q57](#q57-how-do-you-unit-test-a-viewmodel-using-coroutines-and-flow)** | How do you unit-test a ViewModel using Coroutines and Flow? | `doc-1.docx` | GROUP 12 | 12.3 Coroutine and Flow Testing → runTest; 12.3 Coroutine and Flow Testing → Testing StateFlow; 12.4 Android Testing → ViewModel Testing |
| `[ ]` | **[Q58](#q58-what-is-your-testing-pyramid-for-android)** | What is your testing pyramid for Android? | `doc-1.docx` | GROUP 12 | 12.1 Testing Fundamentals → Unit vs Integration Testing; 12.1 Testing Fundamentals → Instrumentation Testing; 12.1 Testing Fundamentals → UI Testing; 12.1 Testing Fundamentals → Test Pyramid |
| `[ ]` | **[Q59](#q59-how-do-you-make-code-testable)** | How do you make code testable? | `doc-1.docx` | GROUP 12 | 12.2 Unit Testing → Mock vs Stub vs Fake; 12.2 Unit Testing → Test Doubles; 12.5 Code Quality → Maintainability |
| `[ ]` | **[Q60](#q60-design-an-image-loading-library-for-android)** | Design an image-loading library for Android. | `doc-1.docx` | GROUP 14 | 14.3 Image Loading Library Design → Requirements Analysis; 14.3 Image Loading Library Design → Image Request Pipeline |
| `[ ]` | **[Q61](#q61-design-a-file-downloader-that-survives-process-death)** | Design a file downloader that survives process death. | `doc-1.docx` | GROUP 14 | 14.4 File Downloader Library Design → Requirements Analysis; 14.4 File Downloader Library Design → Download Manager |
| `[ ]` | **[Q62](#q62-design-a-scalable-checkoutpayment-module)** | Design a scalable checkout/payment module. | `doc-1.docx` | GROUP 14 | 14.12 Additional System Design Problems → Scalable Checkout and Payment Module |
| `[ ]` | **[Q63](#q63-how-would-you-design-a-dynamic-ui-driven-by-the-server)** | How would you design a dynamic UI driven by the server? | `doc-1.docx` | GROUP 15 | 15.1 Dynamic UI and Server-Driven UI → Dynamic UI Fundamentals; 15.1 Dynamic UI and Server-Driven UI → Server-Driven UI Architecture; 15.1 Dynamic UI and Server-Driven UI → JSON-Based UI; 15.1 Dynamic UI and Server-Driven UI → Dynamic Component Rendering; 15.1 Dynamic UI and Server-Driven UI → Versioning; 15.1 Dynamic UI and Server-Driven UI → Error Handling |
| `[ ]` | **[Q64](#q64-how-would-you-design-an-analytics-sdk)** | How would you design an analytics SDK? | `doc-1.docx` | GROUP 14 | 14.10 Analytics Library Design → Requirements Analysis; 14.10 Analytics Library Design → Event Queue |
| `[ ]` | **[Q65](#q65-how-do-you-approach-an-android-machine-coding-round)** | How do you approach an Android machine-coding round? | `doc-1.docx` | GROUP 13 | 13.1 Machine Coding Fundamentals → Requirement Analysis; 13.1 Machine Coding Fundamentals → Time Management; 13.4 Machine Coding Interview Preparation → 60-Minute Coding Challenges |
| `[ ]` | **[Q66](#q66-describe-the-architecture-of-your-current-application)** | Describe the architecture of your current application. | `doc-1.docx` | GROUP 18 | 18.3 Interview Preparation → Project Deep Dive |
| `[ ]` | **[Q67](#q67-tell-me-about-a-difficult-production-issue-you-solved)** | Tell me about a difficult production issue you solved. | `doc-1.docx` | GROUP 18 | 18.4 Real-World Experience Questions → Production Bug Debugging |
| `[ ]` | **[Q68](#q68-how-do-you-decide-whether-to-refactor-or-rewrite-a-legacy-module)** | How do you decide whether to refactor or rewrite a legacy module? | `doc-1.docx` | GROUP 18 | 18.4 Real-World Experience Questions → Architecture Migration; 18.4 Real-World Experience Questions → Technical Debt |
| `[ ]` | **[Q69](#q69-how-do-you-handle-disagreements-about-architecture)** | How do you handle disagreements about architecture? | `doc-1.docx` | GROUP 18 | 18.5 Senior and Lead Developer Preparation → Technical Leadership; 18.5 Senior and Lead Developer Preparation → Conflict Resolution |
| `[ ]` | **[Q70](#q70-how-do-you-review-code-as-a-senior-engineer)** | How do you review code as a senior engineer? | `doc-1.docx` | GROUP 18 | 18.4 Real-World Experience Questions → Code Review; 18.5 Senior and Lead Developer Preparation → Code Quality Standards |
| `[ ]` | **[Q71](#q71-what-is-an-llm-and-how-does-it-work)** | What is an LLM, and how does it work? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → Large Language Models (LLMs) and Token Prediction |
| `[ ]` | **[Q72](#q72-what-is-the-difference-between-ai-ml-deep-learning-and-generative-ai)** | What is the difference between AI, ML, deep learning and generative AI? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → AI vs Machine Learning vs Deep Learning vs Generative AI |
| `[ ]` | **[Q73](#q73-what-is-a-prompt-and-how-do-you-write-a-good-one)** | What is a prompt, and how do you write a good one? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → Prompt Engineering and Code-Generation Constraints |
| `[ ]` | **[Q74](#q74-what-is-rag-and-when-would-you-use-it)** | What is RAG, and when would you use it? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → Retrieval-Augmented Generation (RAG) |
| `[ ]` | **[Q75](#q75-what-is-the-difference-between-rag-and-fine-tuning)** | What is the difference between RAG and fine-tuning? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → RAG vs Fine-Tuning Trade-Offs |
| `[ ]` | **[Q76](#q76-what-are-hallucinations-and-how-do-you-reduce-them)** | What are hallucinations, and how do you reduce them? | `doc-2.docx` | GROUP 19 | 19.1 AI Fundamentals and LLMs → Hallucinations and Mitigation Strategies |
| `[ ]` | **[Q77](#q77-how-would-you-integrate-an-llm-into-an-android-app)** | How would you integrate an LLM into an Android app? | `doc-2.docx` | GROUP 19 | 19.2 AI Integration in Android → Integrating LLMs via Backend-for-Frontend Architecture |
| `[ ]` | **[Q78](#q78-how-would-you-implement-streaming-ai-responses)** | How would you implement streaming AI responses? | `doc-2.docx` | GROUP 19 | 19.2 AI Integration in Android → Streaming AI Responses (SSE, WebSockets, and Flow) |
| `[ ]` | **[Q79](#q79-what-is-function-calling-or-tool-calling-in-llms)** | What is function calling or tool calling in LLMs? | `doc-2.docx` | GROUP 19 | 19.2 AI Integration in Android → Function Calling / Tool Calling and Authorization Guardrails |
| `[ ]` | **[Q80](#q80-how-do-you-evaluate-an-ai-feature-before-release)** | How do you evaluate an AI feature before release? | `doc-2.docx` | GROUP 19 | 19.2 AI Integration in Android → Evaluating AI Features Before Release |
| `[ ]` | **[Q81](#q81-how-do-you-use-ai-coding-assistants-in-android-development)** | How do you use AI coding assistants in Android development? | `doc-2.docx` | GROUP 19 | 19.3 AI Coding Tools and Engineering Workflows → Using AI Coding Assistants in Android Development |
| `[ ]` | **[Q82](#q82-how-would-you-use-an-ai-agent-to-debug-a-production-crash)** | How would you use an AI agent to debug a production crash? | `doc-2.docx` | GROUP 19 | 19.3 AI Coding Tools and Engineering Workflows → Using AI Agents to Debug Production Crashes |
| `[ ]` | **[Q83](#q83-what-is-the-difference-between-an-ai-assistant-and-an-ai-agent)** | What is the difference between an AI assistant and an AI agent? | `doc-2.docx` | GROUP 19 | 19.3 AI Coding Tools and Engineering Workflows → AI Assistant vs AI Agent |
| `[ ]` | **[Q84](#q84-how-do-you-protect-company-code-and-data-when-using-ai-tools)** | How do you protect company code and data when using AI tools? | `doc-2.docx` | GROUP 19 | 19.3 AI Coding Tools and Engineering Workflows → Protecting Company Code, Credentials, and Customer Data |
| `[ ]` | **[Q85](#q85-how-do-you-structure-a-machine-coding-solution)** | How do you structure a machine-coding solution? | `doc-2.docx` | GROUP 13 | 13.1 Machine Coding Fundamentals → Requirement Analysis; 13.1 Machine Coding Fundamentals → Class Design; 13.1 Machine Coding Fundamentals → Time Management |
| `[ ]` | **[Q86](#q86-how-do-you-prevent-race-conditions-in-a-search-screen)** | How do you prevent race conditions in a search screen? | `doc-2.docx` | GROUP 13 | 13.2 Android Machine Coding Problems → Build a Search Application; 13.3 Advanced Implementation Challenges → Search and Filtering |
| `[ ]` | **[Q87](#q87-how-do-you-design-an-extensible-payment-manager)** | How do you design an extensible payment manager? | `doc-2.docx` | GROUP 13 | 13.3 Advanced Implementation Challenges → Extensible Payment Manager Design |
| `[ ]` | **[Q88](#q88-how-do-you-implement-an-lru-cache)** | How do you implement an LRU cache? | `doc-2.docx` | GROUP 13 | 13.3 Advanced Implementation Challenges → LRU Cache Implementation |
| `[ ]` | **[Q89](#q89-how-do-you-handle-failures-in-machine-coding-solutions)** | How do you handle failures in machine-coding solutions? | `doc-2.docx` | GROUP 13 | 13.3 Advanced Implementation Challenges → Error and Loading States |
| `[ ]` | **[Q90](#q90-what-are-time-and-space-complexity)** | What are time and space complexity? | `doc-2.docx` | GROUP 17 | 17.1 DSA Fundamentals → Time Complexity; 17.1 DSA Fundamentals → Space Complexity; 17.1 DSA Fundamentals → Big O Notation |
| `[ ]` | **[Q91](#q91-arraylist-vs-linkedlist-what-is-the-complexity-difference)** | ArrayList vs LinkedList — what is the complexity difference? | `doc-2.docx` | GROUP 17 | 17.1 DSA Fundamentals → ArrayList vs LinkedList Complexity |
| `[ ]` | **[Q92](#q92-two-sum-find-two-indices-whose-values-equal-the-target)** | Two Sum — find two indices whose values equal the target | `doc-2.docx` | GROUP 17 | 17.5 Hashing → HashMap |
| `[ ]` | **[Q93](#q93-find-the-first-non-repeating-character-in-a-string)** | Find the first non-repeating character in a string | `doc-2.docx` | GROUP 17 | 17.2 Arrays and Strings → String Manipulation; 17.5 Hashing → Frequency Counting |
| `[ ]` | **[Q94](#q94-valid-parentheses)** | Valid parentheses | `doc-2.docx` | GROUP 17 | 17.4 Stack and Queue → Stack |
| `[ ]` | **[Q95](#q95-binary-search-in-a-sorted-array)** | Binary search in a sorted array | `doc-2.docx` | GROUP 17 | 17.9 Algorithms → Binary Search |
| `[ ]` | **[Q96](#q96-maximum-sum-of-a-contiguous-subarray)** | Maximum sum of a contiguous subarray | `doc-2.docx` | GROUP 17 | 17.2 Arrays and Strings → Kadane's Algorithm (Maximum Sum Contiguous Subarray) |
| `[ ]` | **[Q97](#q97-longest-substring-without-repeating-characters)** | Longest substring without repeating characters | `doc-2.docx` | GROUP 17 | 17.2 Arrays and Strings → Sliding Window |
| `[ ]` | **[Q98](#q98-merge-overlapping-intervals)** | Merge overlapping intervals | `doc-2.docx` | GROUP 17 | 17.9 Algorithms → Greedy Algorithms |
| `[ ]` | **[Q99](#q99-reverse-a-linked-list)** | Reverse a linked list | `doc-2.docx` | GROUP 17 | 17.3 Linked Lists → Reversal Problems |
| `[ ]` | **[Q100](#q100-detect-a-cycle-in-a-linked-list)** | Detect a cycle in a linked list | `doc-2.docx` | GROUP 17 | 17.3 Linked Lists → Fast and Slow Pointers |
| `[ ]` | **[Q101](#q101-find-the-maximum-depth-of-a-binary-tree)** | Find the maximum depth of a binary tree | `doc-2.docx` | GROUP 17 | 17.6 Trees → Height and Depth |
| `[ ]` | **[Q102](#q102-explain-bfs-vs-dfs)** | Explain BFS vs DFS. | `doc-2.docx` | GROUP 17 | 17.8 Graphs → BFS; 17.8 Graphs → DFS |
| `[ ]` | **[Q103](#q103-what-is-dynamic-programming)** | What is dynamic programming? | `doc-2.docx` | GROUP 17 | 17.9 Algorithms → Dynamic Programming |
| `[ ]` | **[Q104](#q104-what-is-the-difference-between-greedy-and-dynamic-programming)** | What is the difference between greedy and dynamic programming? | `doc-2.docx` | GROUP 17 | 17.9 Algorithms → Greedy Algorithms; 17.9 Algorithms → Dynamic Programming |
| `[ ]` | **[Q105](#q105-what-are-design-patterns-and-why-do-we-use-them)** | What are design patterns, and why do we use them? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Design Pattern Fundamentals and Three Categories (Creational, Structural, Behavioral) |
| `[ ]` | **[Q106](#q106-explain-the-three-categories-of-design-patterns)** | Explain the three categories of design patterns. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Design Pattern Fundamentals and Three Categories (Creational, Structural, Behavioral) |
| `[ ]` | **[Q107](#q107-what-is-the-factory-pattern)** | What is the Factory Pattern? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Factory |
| `[ ]` | **[Q108](#q108-implement-a-simple-factory-in-kotlin)** | Implement a Simple Factory in Kotlin. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Simple Factory |
| `[ ]` | **[Q109](#q109-simple-factory-vs-factory-method-vs-abstract-factory)** | Simple Factory vs Factory Method vs Abstract Factory | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Simple Factory; 5.2 Design Patterns → Factory Method; 5.2 Design Patterns → Abstract Factory |
| `[ ]` | **[Q110](#q110-what-is-factory-method)** | What is Factory Method? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Factory Method |
| `[ ]` | **[Q111](#q111-what-is-abstract-factory)** | What is Abstract Factory? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Abstract Factory |
| `[ ]` | **[Q112](#q112-factory-pattern-vs-dependency-injection-what-is-the-difference)** | Factory Pattern vs Dependency Injection — what is the difference? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Factory Pattern vs Dependency Injection |
| `[ ]` | **[Q113](#q113-how-would-you-improve-the-simple-factory-to-follow-the-openclosed-principle)** | How would you improve the Simple Factory to follow the Open/Closed Principle? | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Simple Factory |
| `[ ]` | **[Q114](#q114-explain-singleton-pattern)** | Explain Singleton Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Singleton |
| `[ ]` | **[Q115](#q115-explain-builder-pattern)** | Explain Builder Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Builder |
| `[ ]` | **[Q116](#q116-explain-strategy-pattern)** | Explain Strategy Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Strategy |
| `[ ]` | **[Q117](#q117-explain-observer-pattern)** | Explain Observer Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Observer |
| `[ ]` | **[Q118](#q118-explain-adapter-pattern)** | Explain Adapter Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Adapter |
| `[ ]` | **[Q119](#q119-explain-decorator-pattern)** | Explain Decorator Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Decorator |
| `[ ]` | **[Q120](#q120-explain-state-pattern)** | Explain State Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → State |
| `[ ]` | **[Q121](#q121-explain-command-pattern)** | Explain Command Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Command |
| `[ ]` | **[Q122](#q122-explain-chain-of-responsibility)** | Explain Chain of Responsibility. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Chain of Responsibility |
| `[ ]` | **[Q123](#q123-explain-facade-pattern)** | Explain Facade Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Facade |
| `[ ]` | **[Q124](#q124-explain-repository-pattern)** | Explain Repository Pattern. | `doc-3.docx` | GROUP 05 | 5.2 Design Patterns → Repository |
| `[ ]` | **[Q125](#q125-which-design-patterns-would-you-use-in-a-real-android-shopping-app)** | Which design patterns would you use in a real Android shopping app? | `doc-3.docx` | GROUP 05 | 5.9 Architecture Interview Preparation → Real-World Android Shopping App Pattern Mapping |
| `[ ]` | **[Q126](#q126-what-are-the-most-common-mistakes-when-applying-design-patterns)** | What are the most common mistakes when applying design patterns? | `doc-3.docx` | GROUP 05 | 5.9 Architecture Interview Preparation → Common Design Pattern Mistakes |
| `[ ]` | **[Q127](#q127-how-would-you-refactor-a-large-when-statement-that-creates-multiple-payment-sdk-implementations)** | How would you refactor a large `when` statement that creates multiple payment SDK implementations? | `doc-3.docx` | GROUP 05 | 5.9 Architecture Interview Preparation → Refactoring Large when Statements (Multi-SDK Payment Integration) |
| `[ ]` | **[MC-1..5](#frequently-asked-machine-coding-problems-doc-2docx-group-12a)** | 5 Machine-Coding Problems + 7 Additional Exercises | `doc-2.docx` | GROUP 13 | 13.2 Android Machine Coding Problems |
| `[ ]` | **[MC-Spec](#practice-exercise-product-listing-doc-2docx-group-12c)** | Practice Exercise: Product Listing (60–90 min) | `doc-2.docx` | GROUP 13 | 13.4 Machine Coding Interview Preparation |
| `[ ]` | **[DSA-1..12](#12-more-dsa-questions-you-should-practise-doc-2docx-group-13c)** | 12 Extra Must-Practice DSA Problems + 7-Step Protocol | `doc-2.docx` | GROUP 17 | 17.2–17.10 DSA Patterns & Prep |

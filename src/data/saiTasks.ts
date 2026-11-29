export interface SaiTask {
  id: string;
  title: string;
  category: string;
  file: string;
  target: string;
  issueNum: number;
  prNum: number;
  branch: string;
  prUrl: string;
  issueUrl: string;
  whatWasWrong: string;
  whyItMattered: string;
  solutionAndTests: string;
  testCount: number;
  tags: string[];
}

export const saiTasks: SaiTask[] = [
  {
    id: "R22-T001",
    title: "Lock Down the Contract of Enque",
    category: "Contract Regression Tests",
    file: "operations_on_datastructures/circular_queue_using_array.cpp",
    target: "Enque()",
    issueNum: 1,
    prNum: 42,
    branch: "student/e26b07f0717/R22-T001",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/42",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/1",
    whatWasWrong: "Enque() lacked explicit Doxygen preconditions, postconditions, and boundary regression tests for capacity overflow, empty underflow, and circular array wrap-around.",
    whyItMattered: "Circular queues are foundational FIFO primitives. Without formal contract testing across buffer wrap-around boundaries, silent off-by-one errors can overwrite active items or corrupt queue indexes.",
    solutionAndTests: "Documented full Doxygen contracts and implemented 6 comprehensive regression tests verifying FIFO removal order A, B, C, D across dequeue-enqueue cycles, full-capacity overflow, and array wrap-around.",
    testCount: 6,
    tags: ["C++17", "Data Structures", "Contract Testing", "FIFO"]
  },
  {
    id: "R22-T002",
    title: "Define the Supported Boundaries of is_prime",
    category: "Boundary Value Analysis",
    file: "math/check_prime.cpp",
    target: "math::is_prime()",
    issueNum: 5,
    prNum: 43,
    branch: "student/e26b07f0717/R22-T002",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/43",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/5",
    whatWasWrong: "Domain boundaries around 1, 2, 9, 11 and non-positive numbers had no explicit contract documentation, and there was no test verifying an exclusive upper-bound sieve interface.",
    whyItMattered: "Primality checks are foundational in cryptography and number theory. Unspecified boundary behavior for negative values, 0, or 1 can cause logic failures in caller code.",
    solutionAndTests: "Documented a structured boundary table citing contract clauses. Added 25 assertions testing boundaries around 1, 2, 9, 11, and verified an exclusive upper-bound sieve [2, 12) yielding {2, 3, 5, 7, 11}.",
    testCount: 25,
    tags: ["Math", "Primality", "Boundary Analysis", "Sieve"]
  },
  {
    id: "R22-T003",
    title: "Cross-Check showArray & quickSortRP",
    category: "Independent Reference Comparison",
    file: "sorting/random_pivot_quick_sort.cpp",
    target: "showArray() & quickSortRP()",
    issueNum: 6,
    prNum: 44,
    branch: "student/e26b07f0717/R22-T003",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/44",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/6",
    whatWasWrong: "showArray() had no documented mutation contract, and quickSortRP() was never cross-checked against an independent reference oracle to verify multiplicity preservation on duplicate elements.",
    whyItMattered: "Display utilities must never mutate caller buffers, and sorting algorithms must reliably preserve element multiplicities (e.g. [2, 2, 1] -> [1, 2, 2]) without dropping or corrupting elements.",
    solutionAndTests: "Documented the pass-by-value non-mutation contract of showArray() via stream capture. Built an independent insertion sort oracle and verified sorting across 20+ test cases of various sizes and signs.",
    testCount: 30,
    tags: ["Algorithms", "Sorting", "Oracle Testing", "Non-Mutation"]
  },
  {
    id: "R22-T004",
    title: "Test an Invariant of Digit Counter using Log",
    category: "Property-Based & Mutant Testing",
    file: "math/finding_number_of_digits_in_a_number.cpp",
    target: "finding_number_of_digits_in_a_number_using_log()",
    issueNum: 7,
    prNum: 45,
    branch: "student/e26b07f0717/R22-T004",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/45",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/7",
    whatWasWrong: "The logarithmic digit-counting function floor(log10(n)+1) lacked property-based invariant testing, sign symmetry verification, and deliberate mutation detection.",
    whyItMattered: "Floating-point logarithmic evaluations can suffer from floating-point inaccuracy around powers of 10. Without invariant tests, edge-case precision errors can yield incorrect digit counts.",
    solutionAndTests: "Added property tests over 120 randomized inputs using mt19937_64(42) seed, proving sign symmetry, string length agreement, and purity. Built an automated mutant test that fails if the invariant is altered.",
    testCount: 132,
    tags: ["Math", "Property Testing", "Mutant Detection", "Logarithms"]
  },
  {
    id: "R22-T005",
    title: "Make Verification Repeatable for generate_samples",
    category: "Deterministic Execution Seam",
    file: "math/integral_approximation2.cpp",
    target: "math::monte_carlo::generate_samples()",
    issueNum: 8,
    prNum: 46,
    branch: "student/e26b07f0717/R22-T005",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/46",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/8",
    whatWasWrong: "Monte Carlo sampling tightly coupled its RNG to time(nullptr), producing non-deterministic samples on every run and making regression testing in CI pipelines flaky.",
    whyItMattered: "Non-deterministic code prevents reliable CI/CD verification. Without an injectable seed, developers cannot reproduce failures or assert exact numerical results.",
    solutionAndTests: "Introduced an optional deterministic seed parameter (seed = -1 preserves default callers), documented precondition source lines, and proved sample repeatability and input isolation across runs.",
    testCount: 7,
    tags: ["Monte Carlo", "Determinism", "CI/CD", "Numerical"]
  },
  {
    id: "R22-T006",
    title: "Simplify Responsibility in get_char",
    category: "Refactoring & Clean Code",
    file: "ciphers/vigenere_cipher.cpp",
    target: "ciphers::vigenere::get_char()",
    issueNum: 9,
    prNum: 47,
    branch: "student/e26b07f0717/R22-T006",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/47",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/9",
    whatWasWrong: "The character conversion calculation relied on a raw magic integer literal 65 and an unchecked C-style cast char(x + 65).",
    whyItMattered: "Magic numbers obscure semantic intent and violate modern C++ standards, increasing the likelihood of sign extension or encoding mistakes during cipher maintenance.",
    solutionAndTests: "Refactored to use constexpr char kAlphabetBase = 'A' with static_cast<char>. Added direct contract assertions for 'A', 'B', 'Z' and verified neighboring cipher text roundtrips.",
    testCount: 6,
    tags: ["Cryptography", "Refactoring", "Type Safety", "Clean Code"]
  },
  {
    id: "R22-T007",
    title: "Publish Runnable Example for lps",
    category: "Worked Examples & Documentation",
    file: "dynamic_programming/longest_palindromic_subsequence.cpp",
    target: "dynamic_programming::lps()",
    issueNum: 10,
    prNum: 48,
    branch: "student/e26b07f0717/R22-T007",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/48",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/10",
    whatWasWrong: "The dynamic programming algorithm had no documentation or worked example explaining table formation, intermediate cell states, or the backtracking reconstruction path.",
    whyItMattered: "Complex 2D bottom-up DP algorithms become unmaintainable black boxes without documented state transitions, making off-by-one errors and tie-breaking subtleties difficult to inspect.",
    solutionAndTests: "Documented a 3-stage worked example for input 'abbcbaa' tracing subproblem res[3][3]=2, table completion res[7][7]=5, and backtracking cells to 'abcba'. Added executable tests for example & neighbors.",
    testCount: 8,
    tags: ["Dynamic Programming", "Documentation", "Backtracking", "Strings"]
  },
  {
    id: "R22-T008",
    title: "Cover the Failure Behavior of MinHeap",
    category: "Failure Path & State Recovery",
    file: "data_structures/binaryheap.cpp",
    target: "MinHeap::extractMin()",
    issueNum: 11,
    prNum: 49,
    branch: "student/e26b07f0717/R22-T008",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/49",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/11",
    whatWasWrong: "extractMin() returned INT_MAX when the heap was empty, but this absent-result branch was completely untested and lacked validation that caller state remained usable afterwards.",
    whyItMattered: "Boundary empty states in dynamic heap structures are prone to segmentation faults or corruption. Ensuring sentinel return and post-failure insertion recovery is essential for library safety.",
    solutionAndTests: "Documented the empty-heap sentinel contract at source line 84. Added tests for smallest capacity (1) and ordinary capacity (5) confirming INT_MAX return and verifying that subsequent valid inserts succeed.",
    testCount: 11,
    tags: ["Data Structures", "Heaps", "Error Handling", "Boundary"]
  },
  {
    id: "R22-T009",
    title: "Measure Work Done by longest_common_string_length",
    category: "Complexity Experiment & Scaling",
    file: "dynamic_programming/longest_common_string.cpp",
    target: "longest_common_string_length()",
    issueNum: 12,
    prNum: 50,
    branch: "student/e26b07f0717/R22-T009",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/50",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/12",
    whatWasWrong: "Documentation contained informal Big-O claims without specifying input size variables, and lacked empirical measurements distinguishing algorithm execution from process startup and I/O overhead.",
    whyItMattered: "Theoretical complexity claims must be verified experimentally to detect accidental non-linear regressions before algorithms are deployed to large-scale data sets.",
    solutionAndTests: "Documented explicit complexity variables N and M with O(N*M) claims. Created an isolated benchmark testing 3 sizes (50x50, 150x150, 300x300) with 5 repetitions, confirming quadratic scaling (10.6µs -> 74µs -> 273µs).",
    testCount: 42,
    tags: ["Dynamic Programming", "Complexity Profiling", "Benchmarking", "Optimization"]
  },
  {
    id: "R22-T010",
    title: "Strengthen Tests of printLinkedList",
    category: "Mutation-Resistant Testing",
    file: "search/sublist_search.cpp",
    target: "printLinkedList()",
    issueNum: 13,
    prNum: 51,
    branch: "student/e26b07f0717/R22-T010",
    prUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/pull/51",
    issueUrl: "https://github.com/S-AI-Projects/C-Plus-Plus/issues/13",
    whatWasWrong: "Existing tests did not protect printLinkedList against plausible loop mutations (e.g. stopping prematurely with while (start && start->next)) and did not test pointer link integrity separately from node values.",
    whyItMattered: "In linked lists, verifying values alone can mask corrupted pointer topologies or incomplete traversals. Traversal code must be proven mutation-resistant and verified against read-only ownership contracts.",
    solutionAndTests: "Documented traversal invariants and read-only non-mutation contract. Built a 3-node fixture (A->B->C) and single-node list checking values and pointer links separately. Proved that deliberate loop mutants are caught.",
    testCount: 14,
    tags: ["Linked Lists", "Mutation Testing", "Pointer Integrity", "Invariants"]
  }
];

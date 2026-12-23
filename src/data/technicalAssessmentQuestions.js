export const TECH_SECTIONS = [
  { id: 'all', label: 'All Topics', short: 'All', minutes: 60 },
  {
    id: 1,
    label: '1. Programming Logic',
    short: 'Logic',
    full: '1. Programming Logic & Problem Solving',
    range: 'Q1–Q25',
    minutes: 15,
  },
  {
    id: 2,
    label: '2. Data Structures & Algorithms',
    short: 'DSA',
    full: '2. Data Structures & Algorithms',
    range: 'Q26–Q50',
    minutes: 15,
  },
  {
    id: 3,
    label: '3. Software Engineering',
    short: 'SE',
    full: '3. Software Engineering Fundamentals',
    range: 'Q51–Q75',
    minutes: 15,
  },
  {
    id: 4,
    label: '4. Modern Engineering',
    short: 'Modern Eng.',
    full: '4. Modern Engineering Awareness',
    range: 'Q76–Q100',
    minutes: 15,
  },
];

// Re-indexed sequentially Q1–Q100 (mapped from original Q101–Q200 & final-page answer key).
// Answer key distribution: A = 25, B = 25, C = 25, D = 25 (0=A, 1=B, 2=C, 3=D).
export const TECH_QUESTIONS = [
  // ================================================================
  // SECTION 1: Programming Logic & Problem Solving (Q1–Q25)
  // ================================================================
  {
    id: 1,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'An array contains values `2, 4, 6, 8`, and a loop starting with `total = 0` repeatedly adds the current value to the running total. What is the final total?',
    options: ['24', '20', '16', '18'],
    answer: 1,
  },
  {
    id: 2,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A loop starts with `i = 1` and doubles `i` each iteration until `i` exceeds `n` (for `n ≥ 1`, constant work per iteration). What is its time complexity?',
    options: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
    answer: 2,
  },
  {
    id: 3,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A loop starts at `i = 0` and increments `i` by 3 while `i < n` (constant work per iteration). What is its asymptotic time complexity?',
    options: ['O(n²)', 'O(n)', 'O(1)', 'O(log n)'],
    answer: 1,
  },
  {
    id: 4,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A function recursively calls itself twice on input `n - 1` without memoization, performs constant work otherwise, and stops at a base case such as `n ≤ 0`. What is the dominant growth pattern?',
    options: ['Constant', 'Logarithmic', 'Exponential', 'Linear'],
    answer: 2,
  },
  {
    id: 5,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program scans an array of `n` elements once and uses a hash set to check whether each element has appeared before. What is the expected time complexity?',
    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(2ⁿ)'],
    answer: 0,
  },
  {
    id: 6,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A developer uses integer division where floating-point division was required. Which class of bug is most directly involved?',
    options: ['Memory leak', 'Deadlock', 'Incorrect arithmetic semantics', 'Race condition'],
    answer: 2,
  },
  {
    id: 7,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A loop condition is `while (i <= n)`, but `i` is never changed inside the loop. What is the likely issue when the condition initially holds?',
    options: [
      'Successful termination',
      'Stack overflow from recursion',
      'Integer sorting',
      'Infinite loop',
    ],
    answer: 3,
  },
  {
    id: 8,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program compares strings using reference identity when it needs content equality. What type of logical error can result?',
    options: [
      'Equal-looking strings may be treated as different objects.',
      'The strings are automatically converted to lowercase.',
      'The strings are always sorted automatically.',
      'The program gains thread safety.',
    ],
    answer: 0,
  },
  {
    id: 9,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A function swaps adjacent elements repeatedly until no inversion remains. Which algorithmic idea does this resemble?',
    options: ['Breadth-first search', 'Hashing', 'Bubble sort', 'Binary search'],
    answer: 2,
  },
  {
    id: 10,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A sorted array is searched by repeatedly comparing the target with the middle element and discarding half the range. What is the worst-case time complexity?',
    options: ['O(n²)', 'O(2ⁿ)', 'O(n)', 'O(log n)'],
    answer: 3,
  },
  {
    id: 11,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program uses `x % 2 == 0` to decide whether an integer is even. Which property is being tested?',
    options: [
      'Floating-point precision',
      'Bitwise complement',
      'Integer square root',
      'Remainder after division by two',
    ],
    answer: 3,
  },
  {
    id: 12,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A function receives an unsorted array and a target, and must return whether two different elements sum to the target. Which expected-time strategy is strongest?',
    options: [
      'Sort repeatedly inside the loop',
      'Hash set of previously seen values',
      'Generate all permutations',
      'Compare every pair only',
    ],
    answer: 1,
  },
  {
    id: 13,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A developer nests a loop of `n` iterations inside another loop of `n` iterations. What is the worst-case time complexity if each iteration performs constant work?',
    options: ['O(n)', 'O(log n)', 'O(2ⁿ)', 'O(n²)'],
    answer: 3,
  },
  {
    id: 14,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      "A program stores a recursive function's calls on the call stack. What resource grows with recursion depth?",
    options: ['Disk partitions', 'Stack space', 'Network bandwidth', 'Database rows'],
    answer: 1,
  },
  {
    id: 15,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A function returns the maximum value in an unsorted array. What lower-bound reasoning applies to a comparison-based scan?',
    options: [
      'O(1) is sufficient without assumptions.',
      'O(log n) is always sufficient.',
      'Every element must potentially be inspected, so O(n) time is necessary.',
      'O(n²) is required.',
    ],
    answer: 2,
  },
  {
    id: 16,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program has two sequential (non-nested) loops, one O(n) and another O(n). What is the combined asymptotic complexity?',
    options: ['O(n)', 'O(2n) as a distinct asymptotic class', 'O(log n)', 'O(n²)'],
    answer: 0,
  },
  {
    id: 17,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'Starting at `i = 1` while `i < n`, a loop performs `i = i * 2` and then `i = i + 1` each iteration. Which statement is most accurate?',
    options: [
      'The loop is constant time for all n.',
      'The multiplicative growth still gives logarithmic iteration count.',
      'The loop is necessarily quadratic.',
      'The increment makes it exponential.',
    ],
    answer: 1,
  },
  {
    id: 18,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program copies an array into a separate new array before modifying the copy. What property is being protected?',
    options: [
      'Isolation of the original array from changes made to the copy',
      'Network reliability',
      'Thread scheduling',
      'Database atomicity',
    ],
    answer: 0,
  },
  {
    id: 19,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A developer uses a floating-point number as a loop counter for exact equality with a target value. Why can this be risky?',
    options: [
      'Floating-point arithmetic is always exact.',
      'Loop counters must always be strings.',
      'Floating-point values cannot be compared.',
      'Floating-point representation can make exact equality unreliable.',
    ],
    answer: 3,
  },
  {
    id: 20,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      "A function's output depends on an uninitialized variable. What kind of defect is this?",
    options: [
      'Correct memoization',
      'Stable deterministic computation',
      'Normalization',
      'Undefined or indeterminate program behavior',
    ],
    answer: 3,
  },
  {
    id: 21,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program reads `n` values and updates a single running minimum without storing the whole array. What is the auxiliary space complexity?',
    options: ['O(1)', 'O(n²)', 'O(log n)', 'O(n)'],
    answer: 0,
  },
  {
    id: 22,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A recursive binary search is implemented incorrectly so the same search interval is passed again without shrinking. What is the likely consequence?',
    options: [
      'Non-termination or excessive recursion',
      'Guaranteed O(log n) behavior',
      'Automatic memoization',
      'Constant-time completion',
    ],
    answer: 0,
  },
  {
    id: 23,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A program uses short-circuit AND and the left operand evaluates to false. What happens to the right operand in languages supporting short-circuit evaluation?',
    options: [
      'It is converted into a loop.',
      'It is not evaluated.',
      'It must always be evaluated first.',
      'It is executed twice.',
    ],
    answer: 1,
  },
  {
    id: 24,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A developer changes an algorithm from checking all pairs to sorting and using two pointers. What trade-off is typically being explored?',
    options: [
      'Removal of correctness requirements',
      'Guaranteed constant time',
      'Lower time complexity at the possible cost of sorting and additional constraints',
      'Elimination of all memory use',
    ],
    answer: 2,
  },
  {
    id: 25,
    section: 1,
    sectionName: '1. Programming Logic & Problem Solving',
    question:
      'A function repeatedly recomputes the same recursive subproblem. Which technique can reduce this repeated work?',
    options: ['Memoization', 'Increasing recursion depth', 'Randomization without state', 'Removing base cases'],
    answer: 0,
  },

  // ================================================================
  // SECTION 2: Data Structures & Algorithms (Q26–Q50)
  // ================================================================
  {
    id: 26,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      "A browser's back-navigation needs to remove the most recently visited page first. Which data structure matches this access pattern?",
    options: ['Graph', 'Min-heap', 'Stack', 'Queue'],
    answer: 2,
  },
  {
    id: 27,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A printer processes jobs in the order they arrive. Which structure naturally models this behavior?',
    options: ['Hash set', 'Queue', 'Binary search tree', 'Stack'],
    answer: 1,
  },
  {
    id: 28,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A system repeatedly needs the smallest element and then inserts new elements. Which structure is designed for efficient minimum extraction?',
    options: ['Stack', 'Min-heap', 'Hash table', 'Linked list'],
    answer: 1,
  },
  {
    id: 29,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A dictionary needs average constant-time key lookup. Which structure is the typical choice?',
    options: ['Hash table', 'Stack', 'Array with linear search', 'Queue'],
    answer: 0,
  },
  {
    id: 30,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A singly linked list must insert a node immediately after a known node. What is the typical time complexity if the node reference is already available?',
    options: ['O(n log n)', 'O(log n)', 'O(n²)', 'O(1)'],
    answer: 3,
  },
  {
    id: 31,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A binary search tree becomes highly skewed because keys arrive in sorted order. What is the resulting worst-case search complexity?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    answer: 1,
  },
  {
    id: 32,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A balanced binary search tree keeps height proportional to log n. What benefit follows?',
    options: [
      'Sorting becomes unnecessary.',
      'Every operation becomes O(1).',
      'Search, insertion, and deletion can remain O(log n) in the balanced case.',
      'Traversal becomes O(log log n).',
    ],
    answer: 2,
  },
  {
    id: 33,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A graph problem asks for the shortest number of edges between two nodes in an unweighted graph. Which traversal is appropriate?',
    options: ['Depth-first search only', 'Breadth-first search', 'Heap sort', 'Binary search'],
    answer: 1,
  },
  {
    id: 34,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A graph contains weighted edges that are all non-negative, and the task is single-source shortest paths. Which classic algorithm fits?',
    options: ['KMP', 'Binary search', "Dijkstra's algorithm", 'Union-find alone'],
    answer: 2,
  },
  {
    id: 35,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A graph has negative edge weights but no negative cycle. Which algorithm can handle single-source shortest paths?',
    options: ['Bellman-Ford', 'Heapify', 'Counting sort', 'Binary search'],
    answer: 0,
  },
  {
    id: 36,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A minimum spanning tree is required for a connected, weighted, undirected graph. Which algorithms are appropriate?',
    options: ["Kruskal's or Prim's algorithm", 'KMP only', 'Binary search only', 'BFS only'],
    answer: 0,
  },
  {
    id: 37,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      "Kruskal's algorithm needs to determine whether adding an edge would create a cycle. Which structure is commonly used?",
    options: ['Queue only', 'Disjoint-set union', 'Trie', 'Stack only'],
    answer: 1,
  },
  {
    id: 38,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A prefix dictionary stores words so common prefixes share nodes. Which structure is most suitable?',
    options: ['Disjoint set', 'Heap', 'Queue', 'Trie'],
    answer: 3,
  },
  {
    id: 39,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A dynamic programming solution stores the best answer for smaller subproblems and reuses them. What property makes this useful?',
    options: [
      'Overlapping subproblems',
      'Referential transparency only',
      'Packet retransmission',
      'Random hashing',
    ],
    answer: 0,
  },
  {
    id: 40,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A greedy algorithm makes a locally optimal choice at each step. When is this strategy justified?',
    options: [
      'Whenever input is sorted.',
      'For every optimization problem.',
      'Whenever recursion is unavailable.',
      'When the problem has a valid greedy-choice property and optimal substructure.',
    ],
    answer: 3,
  },
  {
    id: 41,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A two-pointer technique scans a sorted array from both ends to find a target sum. What is the typical time complexity for the scan itself?',
    options: ['O(n²)', 'O(log n) for the whole scan', 'O(2ⁿ)', 'O(n)'],
    answer: 3,
  },
  {
    id: 42,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A sliding-window algorithm maintains a contiguous range while moving its boundaries. Which problem shape commonly benefits?',
    options: [
      'Arbitrary graph coloring only',
      'Subarray or substring constraints',
      'Matrix inversion only',
      'Tree balancing only',
    ],
    answer: 1,
  },
  {
    id: 43,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A stable sorting algorithm preserves the relative order of equal keys. Why can this matter?',
    options: [
      'It preserves information encoded by prior ordering among equal-key records.',
      'It always runs in O(n).',
      'It prevents all comparisons.',
      'It guarantees O(1) space.',
    ],
    answer: 0,
  },
  {
    id: 44,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'Merge sort is applied to `n` elements. What is its average-case and worst-case time complexity?',
    options: ['O(2ⁿ)', 'O(n²)', 'O(n log n)', 'O(log n)'],
    answer: 2,
  },
  {
    id: 45,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'Quick sort chooses a poor pivot repeatedly on already ordered input. What worst-case behavior can result?',
    options: ['O(log n)', 'O(n²)', 'O(1)', 'O(n) for every partition strategy'],
    answer: 1,
  },
  {
    id: 46,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A dynamic programming solution uses a table indexed by position and remaining capacity. What is this an example of?',
    options: ['Stack unwinding', 'Graph traversal', 'State-based tabulation', 'Hash collision resolution'],
    answer: 2,
  },
  {
    id: 47,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A recursive binary tree traversal visits the left subtree, then the current node, then the right subtree. What traversal is this?',
    options: ['In-order', 'Level-order', 'Pre-order', 'Post-order'],
    answer: 0,
  },
  {
    id: 48,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A topological ordering is required for tasks with prerequisite dependencies. What graph property is required?',
    options: [
      'All edges must have equal weights.',
      'The graph must be complete.',
      'The graph must be undirected.',
      'The dependency graph must be a directed acyclic graph.',
    ],
    answer: 3,
  },
  {
    id: 49,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A cache uses least-recently-used (LRU) eviction. Which pair of structures can support O(1) lookup and recency updates?',
    options: [
      'Array plus recursion only',
      'Stack plus queue only',
      'Hash map plus doubly linked list',
      'Binary search tree only',
    ],
    answer: 2,
  },
  {
    id: 50,
    section: 2,
    sectionName: '2. Data Structures & Algorithms',
    question:
      'A problem asks for the number of connected components in an undirected graph. Which approaches are appropriate?',
    options: [
      'Heap sort only',
      'Trie traversal only',
      'Binary search on vertices',
      'DFS/BFS traversal or disjoint-set union',
    ],
    answer: 3,
  },

  // ================================================================
  // SECTION 3: Software Engineering Fundamentals (Q51–Q75)
  // ================================================================
  {
    id: 51,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A team divides a large application into components with clear interfaces so each can change internally without affecting callers. What principle is being pursued?',
    options: [
      'Shared mutable state everywhere',
      'Encapsulation and modularity',
      'Circular dependency',
      'Global coupling',
    ],
    answer: 1,
  },
  {
    id: 52,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A class should expose only the operations clients need while hiding internal implementation details. Which OOP concept best fits (focusing on information hiding)?',
    options: ['Recursion', 'Inheritance', 'Serialization', 'Encapsulation'],
    answer: 3,
  },
  {
    id: 53,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A subclass provides a specialized implementation of a method defined by its parent type. What concept is demonstrated?',
    options: ['Aggregation', 'Encapsulation', 'Method overriding', 'Method overloading'],
    answer: 2,
  },
  {
    id: 54,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'Two methods have the same name but different parameter lists within the same class. What is this commonly called?',
    options: ['Dependency injection', 'Serialization', 'Method overriding', 'Method overloading'],
    answer: 3,
  },
  {
    id: 55,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A service receives its repository dependency from outside instead of constructing it internally. What design principle is illustrated?',
    options: ['Tight coupling', 'Inheritance-only design', 'Dependency injection', 'Global state'],
    answer: 2,
  },
  {
    id: 56,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A module changes internally while its public contract remains stable. What property helps minimize impact on callers?',
    options: [
      'Abstraction through a stable interface',
      'Circular dependencies',
      'Global variables',
      'Direct access to every internal field',
    ],
    answer: 0,
  },
  {
    id: 57,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A unit test fails after a refactor even though the change was intended to preserve behavior. What should the team do first?',
    options: [
      'Ignore all failing tests.',
      'Deploy before investigating.',
      'Determine whether the failure indicates a real regression or an outdated test expectation.',
      'Delete the test immediately.',
    ],
    answer: 2,
  },
  {
    id: 58,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A test verifies that a function returns the correct result for one isolated input without external services. What type of test is this?',
    options: ['Load test', 'End-to-end deployment test', 'Unit test', 'Penetration test'],
    answer: 2,
  },
  {
    id: 59,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A test exercises the entire application through its public interface and real integrated components. What level is this?',
    options: ['End-to-end test', 'Code formatting', 'Static type check', 'Unit test'],
    answer: 0,
  },
  {
    id: 60,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A bug occurs only when two threads update the same shared counter concurrently. What class of issue is likely?',
    options: ['Race condition', 'Syntax error', 'Compilation warning', 'Memory leak only'],
    answer: 0,
  },
  {
    id: 61,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'Two threads each hold a lock needed by the other and neither can proceed. What condition is this?',
    options: ['Polymorphism', 'Serialization', 'Cache miss', 'Deadlock'],
    answer: 3,
  },
  {
    id: 62,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A code review finds that one function performs validation, persistence, email sending, and report formatting. What design concern is most apparent?',
    options: [
      'Correct single responsibility',
      'Excessive responsibility and poor separation of concerns',
      'Excessive encapsulation',
      'Strong cohesion',
    ],
    answer: 1,
  },
  {
    id: 63,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A database schema change must be applied consistently across environments and rolled back if deployment fails. What practice helps?',
    options: [
      'Manual undocumented edits',
      'Disabling backups',
      'Random schema changes',
      'Versioned database migrations',
    ],
    answer: 3,
  },
  {
    id: 64,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A CI pipeline automatically builds and tests every pull request. What is the primary engineering benefit?',
    options: [
      'Removal of version control',
      'Guaranteed bug-free production code',
      'Elimination of code review',
      'Early detection of integration and regression problems',
    ],
    answer: 3,
  },
  {
    id: 65,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A team uses Git branches and pull requests to integrate changes. What problem does version control primarily solve?',
    options: [
      'Guaranteeing algorithmic optimality',
      'Replacing runtime monitoring',
      'Tracking and coordinating changes to source code',
      'Encrypting all application data',
    ],
    answer: 2,
  },
  {
    id: 66,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A deployment introduces a severe defect and the previous version is known to work. What operational capability is most useful?',
    options: [
      'Removing health checks',
      'Fast rollback to a known-good version',
      'Deleting the repository',
      'Increasing deployment batch size',
    ],
    answer: 1,
  },
  {
    id: 67,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A service repeatedly retries a failed external request immediately and creates even more load during an outage. What improvement is appropriate?',
    options: [
      'Increasing request frequency',
      'Bounded retries with backoff and jitter',
      'Removing all timeouts',
      'Infinite immediate retries',
    ],
    answer: 1,
  },
  {
    id: 68,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question: 'An API receives malformed JSON. Where should validation occur?',
    options: [
      'Never; clients are always trusted',
      'Only in the UI',
      'At the service boundary before business logic uses the data',
      'Only after database insertion',
    ],
    answer: 2,
  },
  {
    id: 69,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A secret API key is accidentally committed to a public repository. What is the appropriate response?',
    options: [
      'Revoke/rotate the exposed secret, remove it from code and history, and store secrets in a secure configuration manager.',
      'Hide the commit locally only.',
      'Add the secret to another source file.',
      'Rename the variable and keep the same secret.',
    ],
    answer: 0,
  },
  {
    id: 70,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A system uses logs to diagnose production failures. What makes logs more useful?',
    options: [
      'Removing request identifiers',
      'Logging every secret and password',
      'Random messages without timestamps',
      'Structured, contextual events with appropriate severity and correlation information',
    ],
    answer: 3,
  },
  {
    id: 71,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      "A service's response time increases as traffic grows because every request performs an expensive database scan. What should be investigated?",
    options: [
      'Increasing log verbosity',
      'Query plans, indexes, and access patterns',
      'UI color schemes',
      'Source-code comments only',
    ],
    answer: 1,
  },
  {
    id: 72,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A team wants to release a feature to a small percentage of users before full rollout. What technique fits?',
    options: ['Static compilation', 'Big-bang release', 'Canary release', 'Manual source deletion'],
    answer: 2,
  },
  {
    id: 73,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A developer changes an implementation while keeping behavior unchanged to improve internal structure. What is this?',
    options: ['Refactoring', 'Data migration', 'Feature expansion', 'Incident response'],
    answer: 0,
  },
  {
    id: 74,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A codebase has a dependency graph with cycles among modules. Why can this be problematic?',
    options: [
      'It eliminates integration risks.',
      'It increases coupling and can complicate testing, deployment, and change isolation.',
      'It guarantees faster builds.',
      'It guarantees modularity.',
    ],
    answer: 1,
  },
  {
    id: 75,
    section: 3,
    sectionName: '3. Software Engineering Fundamentals',
    question:
      'A service should fail fast when a downstream dependency is unavailable instead of consuming all worker threads waiting indefinitely. Which mechanism helps?',
    options: [
      'Timeout and circuit-breaker controls',
      'Removing dependency health checks',
      'Unlimited retries',
      'Infinite blocking',
    ],
    answer: 0,
  },

  // ================================================================
  // SECTION 4: Modern Engineering Awareness (Q76–Q100)
  // ================================================================
  {
    id: 76,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A company wants virtual machines, networking, and storage while retaining responsibility for the guest operating system. Which cloud model fits?',
    options: ['FaaS only', 'SaaS', 'PaaS', 'IaaS'],
    answer: 3,
  },
  {
    id: 77,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A developer deploys application code while the cloud provider manages the runtime platform and underlying servers. Which model best fits?',
    options: ['SaaS', 'PaaS', 'Colocation only', 'IaaS'],
    answer: 1,
  },
  {
    id: 78,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A user consumes a complete hosted business application through a browser without managing its servers. Which model is this?',
    options: ['Local-only deployment', 'SaaS', 'Bare metal', 'IaaS'],
    answer: 1,
  },
  {
    id: 79,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A service automatically adds application instances when traffic increases and removes them when traffic falls. What capability is this?',
    options: ['Auto-scaling', 'Tokenization', 'Static linking', 'Normalization'],
    answer: 0,
  },
  {
    id: 80,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A team deploys an application in containers so it runs consistently across environments. What is the main benefit?',
    options: [
      'Guaranteeing zero vulnerabilities',
      'Eliminating all operating-system concerns',
      'Replacing source control',
      'Packaging the application with its dependencies in a portable unit',
    ],
    answer: 3,
  },
  {
    id: 81,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question: 'Containers on the same host generally share which underlying resource?',
    options: [
      'The same process namespace without isolation',
      'The host operating-system kernel',
      "The host's user passwords",
      'The same application memory',
    ],
    answer: 1,
  },
  {
    id: 82,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A load balancer distributes requests across several healthy application instances. What primary goal does this support?',
    options: [
      'Password hashing',
      'Database normalization',
      'Source-code compilation',
      'Traffic distribution and availability',
    ],
    answer: 3,
  },
  {
    id: 83,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      "A system replicates data across multiple nodes so one node can fail without losing the service's only copy. What property is being improved?",
    options: ['Serialization', 'Fault tolerance', 'Tokenization', 'Static typing'],
    answer: 1,
  },
  {
    id: 84,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A cache stores frequently requested results close to the application. What is the primary performance benefit?',
    options: [
      'Removal of persistence requirements',
      'Elimination of authorization',
      'Guaranteed data freshness',
      'Reduced latency and fewer repeated expensive operations',
    ],
    answer: 3,
  },
  {
    id: 85,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A cache serves stale customer data after the underlying database changes. What issue is involved?',
    options: ['DNS resolution', 'Compilation', 'Cache invalidation or freshness', 'Deadlock'],
    answer: 2,
  },
  {
    id: 86,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A browser resolves `api.example.com` to an IP address before connecting. Which service performs this lookup?',
    options: ['FTP', 'DHCP only', 'DNS', 'SMTP'],
    answer: 2,
  },
  {
    id: 87,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'An HTTP client receives status code `404`. What does the response generally indicate?',
    options: [
      'The requested resource was not found',
      'Authentication definitely succeeded',
      'The request succeeded and created a resource',
      'The server has permanently moved every resource',
    ],
    answer: 0,
  },
  {
    id: 88,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'An HTTP client receives status code `401`. What does it generally indicate?',
    options: [
      'The request is a valid cache hit',
      'The resource was permanently deleted',
      'Authentication is required or has failed',
      'The server successfully created the resource',
    ],
    answer: 2,
  },
  {
    id: 89,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A client sends a request to create a resource (for example, using an idempotency key) so retrying it safely does not create duplicates. What API/HTTP property is relevant?',
    options: ['Idempotency', 'Encryption', 'Fragmentation', 'Compression'],
    answer: 0,
  },
  {
    id: 90,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'An API uses HTTPS. What security property is primarily added compared with plain HTTP?',
    options: [
      'Guaranteed application-level authorization',
      'Encrypted and authenticated transport via TLS',
      'Automatic database transactions',
      'Automatic input validation',
    ],
    answer: 1,
  },
  {
    id: 91,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A web application uses a cookie containing an authentication session identifier. What must be considered?',
    options: [
      'Secure handling such as appropriate cookie flags, expiration, and session protection',
      'Cookies are automatically immune to theft',
      'Authentication no longer requires server-side controls',
      'HTTPS is unnecessary',
    ],
    answer: 0,
  },
  {
    id: 92,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A user enters SQL syntax into a form and the application concatenates it directly into a query. What vulnerability is likely?',
    options: ['Race condition', 'Buffer compression', 'DNS poisoning', 'SQL injection'],
    answer: 3,
  },
  {
    id: 93,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A web page inserts untrusted user input into HTML without proper output encoding. What vulnerability may result?',
    options: ['Deadlock', 'Packet fragmentation', 'Cache stampede only', 'Cross-site scripting'],
    answer: 3,
  },
  {
    id: 94,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A server stores user passwords as plaintext. What is the appropriate improvement?',
    options: [
      'Store salted password hashes using a password-hashing algorithm designed for credentials.',
      'Base64-encode the passwords.',
      'Store passwords in browser cookies.',
      'Encrypt passwords with a reversible key and log the key.',
    ],
    answer: 0,
  },
  {
    id: 95,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A distributed service needs to process a burst of events asynchronously instead of forcing producers to wait for consumers. What component fits?',
    options: ['CSS stylesheet', 'DNS resolver', 'Message queue or event broker', 'Static linker'],
    answer: 2,
  },
  {
    id: 96,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A message queue consumer crashes after receiving a message but before completing processing. What design concern becomes important?',
    options: [
      'Delivery semantics and idempotent processing',
      'Source formatting',
      'UI responsiveness only',
      'DNS caching',
    ],
    answer: 0,
  },
  {
    id: 97,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A database transaction must ensure that all changes happen or none do. Which ACID property is this?',
    options: ['Isolation only', 'Atomicity', 'Durability only', 'Consistency only'],
    answer: 1,
  },
  {
    id: 98,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'Two concurrent transactions should not expose intermediate changes to each other. Which ACID property addresses this?',
    options: ['Availability', 'Atomicity', 'Isolation', 'Durability'],
    answer: 2,
  },
  {
    id: 99,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A database must preserve committed data even after a crash. Which property is relevant?',
    options: ['Idempotency', 'Isolation', 'Durability', 'Tokenization'],
    answer: 2,
  },
  {
    id: 100,
    section: 4,
    sectionName: '4. Modern Engineering Awareness',
    question:
      'A service exposes metrics for request rate, error rate, and latency. What engineering capability does this primarily support?',
    options: [
      'Model pretraining',
      'Source-code formatting',
      'Data normalization',
      'Observability and operational monitoring',
    ],
    answer: 3,
  },
];

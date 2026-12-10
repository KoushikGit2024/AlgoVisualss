// Auto-generated lightweight metadata index for SearchPalette, Sidebar, and AlgoDirector.
// Full category docs and code samples are lazy-loaded on demand via algoLoader.ts.

export interface AlgoItemMeta {
  name: string;
  href: string;
  type: string;
  snippet: string;
  complexityNotation: string;
}

export interface AlgoCategoryMeta {
  name: string;
  href: string;
  desc: string;
  complexity: string;
  iconId: string;
  hoverIconId: string;
  featured: boolean;
  snippet: string;
  items: AlgoItemMeta[];
}

export const ALGO_INDEX: AlgoCategoryMeta[] = [
  {
    name: "Arrays",
    href: "/algorithms/arrays",
    desc: "Two pointers, sliding window, prefix sums",
    complexity: "O(n)",
    iconId: "Array",
    hoverIconId: "Array",
    featured: true,
    snippet:
      "Arrays Think of an array like a row of numbered lockers sitting side-by-side in a hallway. Because every locker has the ...",
    items: [
      {
        name: "Binary Search",
        href: "/algorithms/arrays/binary-search",
        type: "Easy",
        snippet:
          "Binary Search Suppose someone hands you a 1,000-page dictionary and asks you to find the word 'Mantis'. You would never ...",
        complexityNotation: "O(log n) O(1)",
      },
      {
        name: "Two Pointers",
        href: "/algorithms/arrays/two-pointers",
        type: "Easy",
        snippet:
          "Two Pointers The Two Pointers pattern uses two index variables that move through a sequence according to a rule, instead...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Prefix Sum",
        href: "/algorithms/arrays/prefix-sum",
        type: "Easy",
        snippet:
          "Prefix Sum A prefix sum array precomputes the cumulative sum of all elements up to each index, so that the sum of any co...",
        complexityNotation: "O(n) build / O(1) query O(n)",
      },
      {
        name: "Sliding Window",
        href: "/algorithms/arrays/sliding-window",
        type: "Medium",
        snippet:
          "Sliding Window Sliding Window maintains a contiguous range [left, right] over an array or string and incrementally adjus...",
        complexityNotation: "O(n) O(1) – O(k)",
      },
      {
        name: "Kadane's Algorithm",
        href: "/algorithms/arrays/kadanes",
        type: "Medium",
        snippet:
          "Kadane's Algorithm Kadane's Algorithm finds the maximum sum of any contiguous subarray within a one-dimensional array of...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Dutch National Flag",
        href: "/algorithms/arrays/dutch-national-flag",
        type: "Medium",
        snippet:
          "Dutch National Flag Algorithm The Dutch National Flag algorithm partitions an array into three contiguous regions — elem...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Boyer-Moore Majority",
        href: "/algorithms/arrays/boyer-moore",
        type: "Medium",
        snippet:
          "Boyer-Moore Majority Vote Algorithm Boyer-Moore Majority Vote finds the majority element of an array — the element that ...",
        complexityNotation: "O(n) O(1)",
      },
    ],
  },
  {
    name: "Sorting",
    href: "/algorithms/sorting",
    desc: "Bubble, merge, quick, heap, counting sort",
    complexity: "O(n log n)",
    iconId: "Sorting",
    hoverIconId: "Sorting",
    featured: true,
    snippet:
      "Sorting Imagine trying to find a friend's name in a shuffled stack of 10,000 paper forms versus an alphabetized binder. ...",
    items: [
      {
        name: "Bubble Sort",
        href: "/algorithms/sorting/bubble-sort",
        type: "Easy",
        snippet:
          "Bubble Sort Bubble Sort repeatedly steps through the array, comparing each pair of adjacent elements and swapping them i...",
        complexityNotation: "O(n²) O(1)",
      },
      {
        name: "Selection Sort",
        href: "/algorithms/sorting/selection-sort",
        type: "Easy",
        snippet:
          "Selection Sort Selection Sort divides the array into a sorted prefix and an unsorted suffix. On each pass, it scans the ...",
        complexityNotation: "O(n²) O(1)",
      },
      {
        name: "Insertion Sort",
        href: "/algorithms/sorting/insertion-sort",
        type: "Easy",
        snippet:
          "Insertion Sort Insertion Sort builds the sorted array one element at a time, exactly the way most people sort a hand of ...",
        complexityNotation: "O(n²) O(1)",
      },
      {
        name: "Merge Sort",
        href: "/algorithms/sorting/merge-sort",
        type: "Medium",
        snippet:
          "Merge Sort Merge Sort is a divide-and-conquer algorithm invented by John von Neumann in 1945. It recursively splits the ...",
        complexityNotation: "O(n log n) O(n)",
      },
      {
        name: "Quick Sort",
        href: "/algorithms/sorting/quick-sort",
        type: "Medium",
        snippet:
          "Quick Sort Quick Sort, devised by Tony Hoare in 1959, is a divide-and-conquer algorithm that picks a 'pivot' element and...",
        complexityNotation: "O(n log n) avg / O(n²) worst O(log n)",
      },
      {
        name: "Heap Sort",
        href: "/algorithms/sorting/heap-sort",
        type: "Medium",
        snippet:
          "Heap Sort Heap Sort uses a binary max-heap (a complete binary tree where every parent is ≥ its children) to sort an arra...",
        complexityNotation: "O(n log n) O(1)",
      },
      {
        name: "Counting Sort",
        href: "/algorithms/sorting/counting-sort",
        type: "Medium",
        snippet:
          "Counting Sort Counting Sort is a non-comparison sorting algorithm that works by counting the number of occurrences of ea...",
        complexityNotation: "O(n + k) O(k)",
      },
      {
        name: "Radix Sort",
        href: "/algorithms/sorting/radix-sort",
        type: "Medium",
        snippet:
          "Radix Sort Radix Sort sorts integers (or fixed-length strings) by processing individual digits, from least-significant d...",
        complexityNotation: "O(d(n + k)) O(n + k)",
      },
      {
        name: "Bucket Sort",
        href: "/algorithms/sorting/bucket-sort",
        type: "Medium",
        snippet:
          "Bucket Sort Bucket Sort distributes elements into a number of 'buckets' based on their value range, sorts each bucket in...",
        complexityNotation: "O(n + k) O(n + k)",
      },
      {
        name: "Shell Sort",
        href: "/algorithms/sorting/shell-sort",
        type: "Medium",
        snippet:
          "Shell Sort Shell Sort, invented by Donald Shell in 1959, is a generalisation of Insertion Sort that first sorts elements...",
        complexityNotation: "O(n log² n) O(1)",
      },
      {
        name: "Timsort",
        href: "/algorithms/sorting/tim-sort",
        type: "Hard",
        snippet:
          "Timsort Timsort is a hybrid stable sorting algorithm derived from Merge Sort and Insertion Sort, designed by Tim Peters ...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Introsort",
        href: "/algorithms/sorting/intro-sort",
        type: "Hard",
        snippet:
          "Introsort Introsort ('introspective sort'), designed by David Musser in 1997, is a hybrid algorithm that begins as Quick...",
        complexityNotation: "O(n log n) O(log n)",
      },
    ],
  },
  {
    name: "Graphs",
    href: "/algorithms/graphs",
    desc: "BFS, DFS, Dijkstra, Bellman-Ford, Floyd",
    complexity: "O(V + E)",
    iconId: "Graph",
    hoverIconId: "Graph",
    featured: true,
    snippet:
      "Graphs Whenever a problem is really about connections—cities linked by roads, courses linked by prerequisites, web pages...",
    items: [
      {
        name: "Breadth-First Search (BFS)",
        href: "/algorithms/graphs/bfs",
        type: "Easy",
        snippet:
          "Breadth-First Search (BFS) BFS explores a graph level by level: it visits all neighbors of the starting node first, then...",
        complexityNotation: "O(V + E) O(V)",
      },
      {
        name: "Depth-First Search (DFS)",
        href: "/algorithms/graphs/dfs",
        type: "Easy",
        snippet:
          "Depth-First Search (DFS) DFS explores a graph by going as deep as possible along each branch before backtracking — the o...",
        complexityNotation: "O(V + E) O(V)",
      },
      {
        name: "Topological Sort",
        href: "/algorithms/graphs/topological-sort",
        type: "Medium",
        snippet:
          "Topological Sort Topological Sort produces a linear ordering of the vertices of a Directed Acyclic Graph (DAG) such that...",
        complexityNotation: "O(V + E) O(V)",
      },
      {
        name: "Union-Find (Disjoint Set Union)",
        href: "/algorithms/graphs/union-find",
        type: "Medium",
        snippet:
          "Union-Find (Disjoint Set Union) Imagine managing a social network where people constantly form friendships and you keep ...",
        complexityNotation: "O(alpha(n)) O(n)",
      },
      {
        name: "Dijkstra's Algorithm",
        href: "/algorithms/graphs/dijkstra",
        type: "Medium",
        snippet:
          "Dijkstra's Algorithm Dijkstra's Algorithm, devised by Edsger Dijkstra in 1956, finds the shortest path from a single sou...",
        complexityNotation: "O((V + E) log V) O(V)",
      },
      {
        name: "Kruskal's Algorithm",
        href: "/algorithms/graphs/kruskal",
        type: "Medium",
        snippet:
          "Kruskal's Algorithm Kruskal's Algorithm, published by Joseph Kruskal in 1956, finds a Minimum Spanning Tree (MST) — a su...",
        complexityNotation: "O(E log E) O(V + E)",
      },
      {
        name: "Prim's Algorithm",
        href: "/algorithms/graphs/prim",
        type: "Medium",
        snippet:
          "Prim's Algorithm Prim's Algorithm, developed by Robert Prim in 1957 (and earlier by Vojtěch Jarník in 1930), also finds ...",
        complexityNotation: "O((V + E) log V) O(V)",
      },
      {
        name: "Bellman-Ford Algorithm",
        href: "/algorithms/graphs/bellman-ford",
        type: "Hard",
        snippet:
          "Bellman-Ford Algorithm Bellman-Ford, independently developed by Richard Bellman and Lester Ford in the 1950s, finds the ...",
        complexityNotation: "O(VE) O(V)",
      },
      {
        name: "Floyd-Warshall Algorithm",
        href: "/algorithms/graphs/floyd-warshall",
        type: "Hard",
        snippet:
          "Floyd-Warshall Algorithm Floyd-Warshall, developed by Robert Floyd and Stephen Warshall in 1962, computes the shortest p...",
        complexityNotation: "O(V³) O(V²)",
      },
      {
        name: "Tarjan's SCC",
        href: "/algorithms/graphs/tarjans",
        type: "Hard",
        snippet:
          "Tarjan's Strongly Connected Components Algorithm Tarjan's SCC algorithm, devised by Robert Tarjan in 1972, finds all Str...",
        complexityNotation: "O(V + E) O(V)",
      },
    ],
  },
  {
    name: "Trees",
    href: "/algorithms/trees",
    desc: "BST, AVL, segment tree, traversals",
    complexity: "O(log n)",
    iconId: "Tree",
    hoverIconId: "Tree",
    featured: true,
    snippet:
      "Trees A tree is a graph with discipline: no cycles, one clear starting point (the root), and exactly one path from the r...",
    items: [
      {
        name: "Tree Traversals",
        href: "/algorithms/trees/traversals",
        type: "Easy",
        snippet:
          "Tree Traversals A tree traversal visits every node in a tree exactly once, in a specific order. The three classic depth-...",
        complexityNotation: "O(n) O(h)",
      },
      {
        name: "Binary Search Tree",
        href: "/algorithms/trees/bst",
        type: "Medium",
        snippet:
          "Binary Search Tree (BST) A Binary Search Tree maintains the invariant that for every node, all keys in its left subtree ...",
        complexityNotation: "O(log n) avg / O(n) worst O(n)",
      },
      {
        name: "Lowest Common Ancestor",
        href: "/algorithms/trees/lca",
        type: "Medium",
        snippet:
          "Lowest Common Ancestor (LCA) The Lowest Common Ancestor of two nodes u and v in a tree is the deepest node that has both...",
        complexityNotation: "O(n) O(h)",
      },
      {
        name: "AVL Trees",
        href: "/algorithms/trees/avl",
        type: "Hard",
        snippet:
          "AVL Trees An AVL tree, named after its inventors Georgy Adelson-Velsky and Evgenii Landis (1962), is a self-balancing Bi...",
        complexityNotation: "O(log n) O(n)",
      },
      {
        name: "Red-Black Trees",
        href: "/algorithms/trees/red-black",
        type: "Hard",
        snippet:
          "Red-Black Trees A Red-Black Tree is a self-balancing BST where every node is colored either red or black, and a set of c...",
        complexityNotation: "O(log n) O(n)",
      },
    ],
  },
  {
    name: "Dynamic Programming",
    href: "/algorithms/dynamic_programming",
    desc: "Memoization, tabulation, state transitions, and 1D/2D DP problems",
    complexity: "O(n) - O(2ⁿ)",
    iconId: "DynamicPrograming",
    hoverIconId: "DynamicPrograming",
    featured: true,
    snippet:
      "Dynamic Programming Imagine someone asks you to add 1 + 1 + 1 + 1 + 1. You count and say '5'. Then they write one more '...",
    items: [
      {
        name: "Fibonacci Sequence",
        href: "/algorithms/dynamic_programming/fibonacci",
        type: "Easy",
        snippet:
          "Fibonacci Sequence (Array Tabulation) The Fibonacci Sequence is the 'Hello World' of Dynamic Programming. The value at s...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "House Robber",
        href: "/algorithms/dynamic_programming/house-robber",
        type: "Easy",
        snippet:
          "House Robber Picture a street of houses where each house holds a known stash of cash, and adjacent houses share an alarm...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Coin Change",
        href: "/algorithms/dynamic_programming/coin-change",
        type: "Medium",
        snippet:
          "Coin Change Given a set of coin denominations and a target amount, the Coin Change problem asks for the minimum number o...",
        complexityNotation: "O(n·amount) O(amount)",
      },
      {
        name: "0/1 Knapsack",
        href: "/algorithms/dynamic_programming/knapsack",
        type: "Medium",
        snippet:
          "0/1 Knapsack Given n items, each with a weight and a value, and a knapsack with maximum weight capacity W, the 0/1 Knaps...",
        complexityNotation: "O(nW) O(nW)",
      },
      {
        name: "Longest Common Subsequence",
        href: "/algorithms/dynamic_programming/lcs",
        type: "Medium",
        snippet:
          "Longest Common Subsequence The Longest Common Subsequence (LCS) problem finds the longest subsequence present in two giv...",
        complexityNotation: "O(mn) O(mn)",
      },
      {
        name: "Longest Increasing Subsequence",
        href: "/algorithms/dynamic_programming/lis",
        type: "Medium",
        snippet:
          "Longest Increasing Subsequence (Linear Patience Sorting) Given an integer array, find the length of the longest strictly...",
        complexityNotation: "O(n²) O(n)",
      },
      {
        name: "Edit Distance",
        href: "/algorithms/dynamic_programming/edit-distance",
        type: "Medium",
        snippet:
          "Edit Distance (Levenshtein Distance) When you mistype 'hors' instead of 'ros' or 'algoritm' instead of 'algorithm', how ...",
        complexityNotation: "O(m * n) O(m * n)",
      },
      {
        name: "Matrix Chain Multiplication",
        href: "/algorithms/dynamic_programming/matrix-chain",
        type: "Hard",
        snippet:
          "Matrix Chain Multiplication Given a sequence of matrices to multiply together, Matrix Chain Multiplication finds the opt...",
        complexityNotation: "O(n³) O(n²)",
      },
      {
        name: "Travelling Salesperson",
        href: "/algorithms/dynamic_programming/tsp",
        type: "Hard",
        snippet:
          "Travelling Salesperson Problem (Held-Karp DP) The Travelling Salesperson Problem (TSP) asks for the shortest possible ro...",
        complexityNotation: "O(2ⁿ · n²) O(2ⁿ · n)",
      },
    ],
  },
  {
    name: "Linked Lists",
    href: "/algorithms/linked_lists",
    desc: "Reversal, cycle detection, merge, Floyd's",
    complexity: "O(n)",
    iconId: "LinkedList",
    hoverIconId: "LinkedList",
    featured: true,
    snippet:
      "Linked Lists If an array is a row of bolted-down lockers, a linked list is a scavenger hunt: each node holds a value and...",
    items: [
      {
        name: "Reverse Linked List",
        href: "/algorithms/linked_lists/reverse",
        type: "Easy",
        snippet:
          "Reverse Linked List Reversing a singly linked list flips the direction of every next pointer, so the list traverses in t...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Floyd's Cycle Detection",
        href: "/algorithms/linked_lists/cycle-detection",
        type: "Easy",
        snippet:
          "Floyd's Cycle Detection (Tortoise and Hare) Floyd's Cycle Detection algorithm, also known as the 'Tortoise and Hare' alg...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Merge Sorted Lists",
        href: "/algorithms/linked_lists/merge",
        type: "Easy",
        snippet:
          "Merge Sorted Lists Given two (or more) already-sorted linked lists, merging combines them into a single sorted linked li...",
        complexityNotation: "O(n + m) O(1)",
      },
      {
        name: "Doubly Linked Lists",
        href: "/algorithms/linked_lists/doubly",
        type: "Medium",
        snippet:
          "Doubly Linked Lists A doubly linked list extends the singly linked list by giving every node a prev pointer in addition ...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "LRU Cache Design",
        href: "/algorithms/linked_lists/lru-cache",
        type: "Hard",
        snippet:
          "LRU Cache Design A Least Recently Used (LRU) Cache is a fixed-capacity key-value store that, when full, evicts the entry...",
        complexityNotation: "O(1) O(n)",
      },
    ],
  },
  {
    name: "Stacks",
    href: "/algorithms/stacks",
    desc: "Monotonic stack, bracket matching, next greater",
    complexity: "O(n)",
    iconId: "Stack",
    hoverIconId: "Stack",
    featured: true,
    snippet:
      "Stacks Picture a spring-loaded stack of cafeteria trays: you can only put a fresh tray on top (push) and take the top tr...",
    items: [
      {
        name: "Valid Parentheses",
        href: "/algorithms/stacks/valid-parentheses",
        type: "Easy",
        snippet:
          "Valid Parentheses Given a string containing only bracket characters — (), {}, [] — Valid Parentheses determines whether ...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Min Stack",
        href: "/algorithms/stacks/min-stack",
        type: "Medium",
        snippet:
          "Min Stack Min Stack is a stack augmented to support retrieving the minimum element currently in the stack in O(1) time, ...",
        complexityNotation: "O(1) O(n)",
      },
      {
        name: "Evaluate Reverse Polish Notation",
        href: "/algorithms/stacks/eval-rpn",
        type: "Medium",
        snippet:
          "Evaluate Reverse Polish Notation In everyday math we write '(2 + 1) * 3' and rely on parentheses and precedence rules to...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Next Greater Element",
        href: "/algorithms/stacks/next-greater",
        type: "Medium",
        snippet:
          "Next Greater Element For every element in an array, the Next Greater Element problem asks: what is the first element to ...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Monotonic Stack",
        href: "/algorithms/stacks/monotonic",
        type: "Medium",
        snippet:
          "Monotonic Stack A monotonic stack is a stack maintained so that its elements are always in strictly increasing OR strict...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Largest Rectangle in Histogram",
        href: "/algorithms/stacks/histogram",
        type: "Hard",
        snippet:
          "Largest Rectangle in Histogram Given an array representing the heights of adjacent bars in a histogram (each bar has wid...",
        complexityNotation: "O(n) O(n)",
      },
    ],
  },
  {
    name: "Queues",
    href: "/algorithms/queues",
    desc: "Deque, sliding window max, BFS patterns",
    complexity: "O(n)",
    iconId: "Queue",
    hoverIconId: "Queue",
    featured: true,
    snippet:
      "Queues A queue is a coffee-shop line: whoever arrives first gets served first—First-In, First-Out (FIFO). New items join...",
    items: [
      {
        name: "Queue Implementation",
        href: "/algorithms/queues/implementation",
        type: "Easy",
        snippet:
          "Queue Implementation Implementing a queue from scratch requires achieving true O(1) enqueue and dequeue operations. The ...",
        complexityNotation: "O(1) O(n)",
      },
      {
        name: "Circular Queue (Linked List)",
        href: "/algorithms/queues/circular-linked-list",
        type: "Medium",
        snippet:
          "Circular Queue (Linked List) While a standard linked-list queue requires two pointers (head and tail) to achieve O(1) op...",
        complexityNotation: "O(1) O(n)",
      },
      {
        name: "Double-ended Queue (Deque)",
        href: "/algorithms/queues/deque",
        type: "Medium",
        snippet:
          "Double-ended Queue (Deque) A deque (pronounced 'deck') is a generalized hybrid data structure that provides strictly bou...",
        complexityNotation: "O(1) O(n)",
      },
      {
        name: "Sliding Window Maximum",
        href: "/algorithms/queues/sliding-window-max",
        type: "Hard",
        snippet:
          "Sliding Window Maximum Given an array and a window size k, Sliding Window Maximum asks for the maximum value within ever...",
        complexityNotation: "O(n) O(k)",
      },
    ],
  },
  {
    name: "Hash Maps",
    href: "/algorithms/hash_maps",
    desc: "Frequency count, anagram, LRU cache",
    complexity: "O(1) avg",
    iconId: "Hashmap",
    hoverIconId: "Hashmap",
    featured: true,
    snippet:
      "Hash Maps Imagine checking your coat at a theater: instead of walking down a rack of 1,000 coats looking for yours, you ...",
    items: [
      {
        name: "Two Sum",
        href: "/algorithms/hash_maps/two-sum",
        type: "Easy",
        snippet:
          "Two Sum Given an array of integers and a target value, Two Sum asks for the indices of the two numbers that add up to th...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Group Anagrams",
        href: "/algorithms/hash_maps/group-anagrams",
        type: "Medium",
        snippet:
          "Group Anagrams Given an array of strings, Group Anagrams groups together every string that is an anagram of every other ...",
        complexityNotation: "O(nk log k) O(nk)",
      },
      {
        name: "Longest Consecutive Sequence",
        href: "/algorithms/hash_maps/longest-consecutive",
        type: "Medium",
        snippet:
          "Longest Consecutive Sequence Given an unsorted array of integers, this problem asks for the length of the longest run of...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Design Hashmap",
        href: "/algorithms/hash_maps/design",
        type: "Medium",
        snippet:
          "Design Hashmap Designing a hash map from scratch means implementing put, get, and remove without relying on a language's...",
        complexityNotation: "O(1) avg O(n)",
      },
      {
        name: "LFU Cache Design",
        href: "/algorithms/hash_maps/lfu-cache",
        type: "Hard",
        snippet:
          "LFU Cache Design A Least Frequently Used (LFU) Cache is a fixed-capacity key-value store that, when full, evicts the ent...",
        complexityNotation: "O(1) O(n)",
      },
    ],
  },
  {
    name: "Heap",
    href: "/algorithms/heap",
    desc: "Min-heap, max-heap, k-way merge, top-k",
    complexity: "O(log n)",
    iconId: "Heap",
    hoverIconId: "Heap",
    featured: true,
    snippet:
      "Heap (Priority Queue) Imagine a hospital emergency room: patients don't get treated strictly in arrival order (queue) or...",
    items: [
      {
        name: "Kth Largest Element",
        href: "/algorithms/heap/kth-largest",
        type: "Medium",
        snippet:
          "Kth Largest Element Given an unsorted array, find the Kth largest element (the Kth largest VALUE, counting duplicates se...",
        complexityNotation: "O(n log k) O(k)",
      },
      {
        name: "Top K Frequent Elements",
        href: "/algorithms/heap/top-k-frequent",
        type: "Medium",
        snippet:
          "Top K Frequent Elements Given an array, find the k elements that occur most frequently. This problem combines two earlie...",
        complexityNotation: "O(n log k) O(n)",
      },
      {
        name: "Merge K Sorted Lists",
        href: "/algorithms/heap/merge-k",
        type: "Hard",
        snippet:
          "Merge K Sorted Lists Given k already-sorted linked lists, this problem asks for a single sorted list containing all thei...",
        complexityNotation: "O(N log k) O(k)",
      },
      {
        name: "Find Median from Data Stream",
        href: "/algorithms/heap/median-stream",
        type: "Hard",
        snippet:
          "Find Median from Data Stream Given a continuous stream of numbers arriving one at a time, this problem asks for the abil...",
        complexityNotation: "O(log n) insert / O(1) query O(n)",
      },
    ],
  },
  {
    name: "Recursion",
    href: "/algorithms/recursion",
    desc: "Backtracking, permutations, divide & conquer",
    complexity: "O(2ⁿ)",
    iconId: "Recursion",
    hoverIconId: "Recursion",
    featured: true,
    snippet:
      "Recursion & Backtracking Imagine exploring a maze with a spool of yarn: at every fork you pick one corridor, unroll the ...",
    items: [
      {
        name: "Subsets",
        href: "/algorithms/recursion/subsets",
        type: "Medium",
        snippet:
          "Subsets (Power Set) Given a set of n distinct elements, generate every possible subset, including the empty set and the ...",
        complexityNotation: "O(2ⁿ) O(n)",
      },
      {
        name: "Permutations",
        href: "/algorithms/recursion/permutations",
        type: "Medium",
        snippet:
          "Permutations Given a collection of n distinct elements, generate every possible ordering (permutation) of them. There ar...",
        complexityNotation: "O(n · n!) O(n)",
      },
      {
        name: "Combination Sum",
        href: "/algorithms/recursion/combination-sum",
        type: "Medium",
        snippet:
          "Combination Sum Given a set of distinct candidate numbers and a target value, find every unique combination of candidate...",
        complexityNotation: "O(2^target) O(target)",
      },
      {
        name: "N-Queens",
        href: "/algorithms/recursion/n-queens",
        type: "Hard",
        snippet:
          "N-Queens Place n queens on an n×n chessboard such that no two queens attack each other — meaning no two share a row, col...",
        complexityNotation: "O(n!) O(n)",
      },
      {
        name: "Sudoku Solver",
        href: "/algorithms/recursion/sudoku",
        type: "Hard",
        snippet:
          "Sudoku Solver Given a partially filled 9×9 Sudoku grid, fill in the remaining empty cells with digits 1-9 such that ever...",
        complexityNotation: "O(9^m) O(m)",
      },
    ],
  },
  {
    name: "Strings",
    href: "/algorithms/strings",
    desc: "KMP, Rabin-Karp, Z-algorithm, trie patterns",
    complexity: "O(n + m)",
    iconId: "String",
    hoverIconId: "String",
    featured: true,
    snippet:
      "Strings At first glance a string is just an array of characters—so array tricks like Two Pointers and Sliding Window imm...",
    items: [
      {
        name: "Valid Palindrome",
        href: "/algorithms/strings/palindrome",
        type: "Easy",
        snippet:
          "Valid Palindrome A palindrome reads identically forward and backward. Valid Palindrome checks whether a given string is ...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Longest Substring Without Repeating Characters",
        href: "/algorithms/strings/longest-substring",
        type: "Medium",
        snippet:
          "Longest Substring Without Repeating Characters Given a string, find the length of the longest CONTIGUOUS substring that ...",
        complexityNotation: "O(n) O(min(n,m))",
      },
      {
        name: "Longest Palindromic Substring",
        href: "/algorithms/strings/longest-palindromic-substring",
        type: "Medium",
        snippet:
          "Longest Palindromic Substring A palindrome mirrors itself around its center—like 'racecar' (centered on a single letter ...",
        complexityNotation: "O(n^2) O(1)",
      },
      {
        name: "Rabin-Karp Algorithm",
        href: "/algorithms/strings/rabin-karp",
        type: "Medium",
        snippet:
          "Rabin-Karp Algorithm Rabin-Karp, developed by Richard Karp and Michael Rabin in 1987, finds occurrences of a pattern wit...",
        complexityNotation: "O(n + m) O(1)",
      },
      {
        name: "KMP Algorithm",
        href: "/algorithms/strings/kmp",
        type: "Hard",
        snippet:
          "Knuth-Morris-Pratt (KMP) Algorithm KMP, developed by Donald Knuth, James Morris, and Vaughan Pratt (published 1977), fin...",
        complexityNotation: "O(n + m) O(m)",
      },
      {
        name: "Z-Algorithm",
        href: "/algorithms/strings/z-algorithm",
        type: "Hard",
        snippet:
          "Z-Algorithm The Z-Algorithm computes, for every position i in a string, the length of the longest substring starting at ...",
        complexityNotation: "O(n) O(n)",
      },
    ],
  },
  {
    name: "Tries",
    href: "/algorithms/tries",
    desc: "Prefix trees, autocomplete, word search",
    complexity: "O(m)",
    iconId: "Trie",
    hoverIconId: "Trie",
    featured: true,
    snippet:
      "Tries (Prefix Trees) Imagine looking up a word in a giant dictionary where words that share the same opening letters—lik...",
    items: [
      {
        name: "Implement Trie",
        href: "/algorithms/tries/implementation",
        type: "Medium",
        snippet:
          "Implement Trie Implementing a trie from scratch means building the prefix-tree structure itself: a root node with no ass...",
        complexityNotation: "O(m) O(m)",
      },
      {
        name: "Trie Prefix Autocomplete",
        href: "/algorithms/tries/autocomplete",
        type: "Easy",
        snippet:
          "Trie Prefix Autocomplete Imagine typing 'alg' into a search bar and instantly seeing 'algo', 'algorithm', and 'algebra' ...",
        complexityNotation: "O(m + k) O(L)",
      },
      {
        name: "Add and Search Words",
        href: "/algorithms/tries/add-search",
        type: "Medium",
        snippet:
          "Add and Search Words This extends the basic trie's search operation to support a WILDCARD character (commonly '.') that ...",
        complexityNotation: "O(m) O(m)",
      },
      {
        name: "Word Search II",
        href: "/algorithms/tries/word-search-ii",
        type: "Hard",
        snippet:
          "Word Search II Given an m×n grid of letters and a list of words, find every word from the list that can be constructed b...",
        complexityNotation: "O(m · 4 · 3^(L−1)) O(N)",
      },
    ],
  },
  {
    name: "Greedy",
    href: "/algorithms/greedy",
    desc: "Interval scheduling, Huffman, activity selection",
    complexity: "O(n log n)",
    iconId: "Greedy",
    hoverIconId: "Greedy",
    featured: true,
    snippet:
      "Greedy Algorithms Suppose a cashier needs to make 67 cents in US coins using as few coins as possible: grab the largest ...",
    items: [
      {
        name: "Activity Selection",
        href: "/algorithms/greedy/activity-selection",
        type: "Easy",
        snippet:
          "Activity Selection Given a set of activities, each with a start and end time, Activity Selection finds the MAXIMUM numbe...",
        complexityNotation: "O(n log n) O(1)",
      },
      {
        name: "Fractional Knapsack",
        href: "/algorithms/greedy/fractional-knapsack",
        type: "Medium",
        snippet:
          "Fractional Knapsack Given n items, each with a weight and a value, and a knapsack with maximum capacity W, Fractional Kn...",
        complexityNotation: "O(n log n) O(1)",
      },
      {
        name: "Merge Intervals",
        href: "/algorithms/greedy/merge-intervals",
        type: "Medium",
        snippet:
          "Merge Intervals Imagine looking at a messy calendar full of overlapping meetings—[1, 3], [2, 6], [8, 10], [15, 18]—and w...",
        complexityNotation: "O(n log n) O(n)",
      },
      {
        name: "Jump Game",
        href: "/algorithms/greedy/jump-game",
        type: "Medium",
        snippet:
          "Jump Game Given an array where each element represents the MAXIMUM jump length from that position, determine whether it'...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Gas Station",
        href: "/algorithms/greedy/gas-station",
        type: "Medium",
        snippet:
          "Gas Station You are driving around a circular highway with n gas stations. Station i gives you gas[i] liters of fuel, an...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Huffman Coding",
        href: "/algorithms/greedy/huffman",
        type: "Medium",
        snippet:
          "Huffman Coding Huffman Coding, developed by David Huffman in 1952, builds an optimal PREFIX-FREE binary encoding for a s...",
        complexityNotation: "O(n log n) O(n)",
      },
    ],
  },
  {
    name: "Bit Manipulation",
    href: "/algorithms/bit_manipulation",
    desc: "XOR tricks, bitmasking, power of two",
    complexity: "O(1)",
    iconId: "Bits",
    hoverIconId: "Bits",
    featured: true,
    snippet:
      "Bit Manipulation Underneath every integer, string, and pixel in your computer sits a row of 0s and 1s. Bit manipulation ...",
    items: [
      {
        name: "Single Number",
        href: "/algorithms/bit_manipulation/single-number",
        type: "Easy",
        snippet:
          "Single Number Given an array where every element appears exactly TWICE except for one element that appears exactly ONCE,...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Missing Number",
        href: "/algorithms/bit_manipulation/missing-number",
        type: "Easy",
        snippet:
          "Missing Number Given an array containing n distinct numbers taken from the range [0, n] (so the array has n elements but...",
        complexityNotation: "O(n) O(1)",
      },
      {
        name: "Counting Bits",
        href: "/algorithms/bit_manipulation/counting-bits",
        type: "Easy",
        snippet:
          "Counting Bits Given a non-negative integer n, compute, for EVERY integer from 0 to n, the number of set bits (1s) in its...",
        complexityNotation: "O(n) O(n)",
      },
      {
        name: "Reverse Bits",
        href: "/algorithms/bit_manipulation/reverse-bits",
        type: "Easy",
        snippet:
          "Reverse Bits Given a 32-bit unsigned integer, reverse the order of its bits — the bit at position 0 (least significant) ...",
        complexityNotation: "O(1) O(1)",
      },
      {
        name: "Bitwise AND of Numbers Range",
        href: "/algorithms/bit_manipulation/bitwise-and",
        type: "Medium",
        snippet:
          "Bitwise AND of Numbers Range Given two integers, m and n, with m ≤ n, find the bitwise AND of ALL integers in the inclus...",
        complexityNotation: "O(log n) O(1)",
      },
    ],
  },
  {
    name: "Range Structures",
    href: "/algorithms/range_structures",
    desc: "Segment trees, BIT/Fenwick, range queries",
    complexity: "O(log n)",
    iconId: "RangeStructures",
    hoverIconId: "RangeStructures",
    featured: true,
    snippet:
      "Range Query Structures With a plain Prefix Sum array, you can answer 'what is the sum from index L to R?' in O(1)—until ...",
    items: [
      {
        name: "Fenwick Tree (BIT)",
        href: "/algorithms/range_structures/fenwick",
        type: "Medium",
        snippet:
          "Fenwick Tree (Binary Indexed Tree) A Fenwick Tree, devised by Peter Fenwick in 1994, answers prefix-sum queries (and, wi...",
        complexityNotation: "O(log n) O(n)",
      },
      {
        name: "Square Root Decomposition",
        href: "/algorithms/range_structures/sqrt-decomp",
        type: "Hard",
        snippet:
          "Square Root Decomposition Square Root Decomposition divides an array into roughly √n equally-sized BLOCKS, each of size ...",
        complexityNotation: "O(√n) O(√n)",
      },
      {
        name: "Sparse Table",
        href: "/algorithms/range_structures/sparse-table",
        type: "Hard",
        snippet:
          "Sparse Table A Sparse Table precomputes the answer for every range whose length is a POWER OF TWO, starting at every pos...",
        complexityNotation: "O(n log n) build / O(1) query O(n log n)",
      },
      {
        name: "Segment Tree",
        href: "/algorithms/range_structures/segment-tree",
        type: "Hard",
        snippet:
          "Segment Tree A Segment Tree is a binary tree built over an array, where each leaf represents a single array element, and...",
        complexityNotation: "O(log n) query/update O(n)",
      },
    ],
  },
];

export default ALGO_INDEX;

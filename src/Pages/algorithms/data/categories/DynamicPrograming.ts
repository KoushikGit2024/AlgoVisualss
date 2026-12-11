const DYNAMIC_PROGRAMMING_SECTION = {
  name: "Dynamic Programming",
  href: "/algorithms/dynamic_programming",
  iconId: "DynamicPrograming",
  hoverIconId: "DynamicPrograming",
  about: [
    {
      tag: "h1",
      text: "Dynamic Programming",
    },
    {
      tag: "p",
      text: "Imagine someone asks you to add 1 + 1 + 1 + 1 + 1. You count and say '5'. Then they write one more '+ 1' at the end and ask for the new sum. You don't recount from scratch—you immediately say '6' because you remembered the previous answer. That simple habit—never solving the exact same subproblem twice—is the entire soul of Dynamic Programming (DP).",
    },
    {
      tag: "p",
      text: "DP applies whenever a big problem has two ingredients: Optimal Substructure (the best answer for the whole is built from the best answers for smaller pieces) and Overlapping Subproblems (a plain recursive solution would recompute the same states millions of times). You can write DP top-down (recursion + a memo table) or bottom-up (filling a table from base cases upward—often compressing space down to a single row or two variables).",
    },
    {
      tag: "h2",
      text: "A 4-step recipe for any DP problem",
    },
    {
      tag: "ul",
      items: [
        "1. Define the state in plain English (what does dp[i] or dp[i][j] mean?).",
        "2. Write the transition: what choices lead into this state?",
        "3. Pin down the base cases (empty string, 0 items, index 0).",
        "4. Fill states in dependency order—and check if only the previous row/two values are needed to save memory.",
      ],
    },
    {
      tag: "h2",
      text: "Dynamic Programming roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Fibonacci Sequence](/algorithms/dynamic_programming/fibonacci)",
          "Easy",
          "Eliminate exponential recomputation by caching or rolling the last two states",
          "O(n)",
          "O(n)",
        ],
        [
          "[House Robber](/algorithms/dynamic_programming/house-robber)",
          "Easy",
          "Decide 'rob vs. skip' at each index with O(1) rolling DP state",
          "O(n)",
          "O(1)",
        ],
        [
          "[Coin Change](/algorithms/dynamic_programming/coin-change)",
          "Medium",
          "Build the minimum coins needed for every amount from 1 up to target",
          "O(n·amount)",
          "O(amount)",
        ],
        [
          "[0/1 Knapsack](/algorithms/dynamic_programming/knapsack)",
          "Medium",
          "Choose whether to include each item under a weight budget in 2D/1D DP",
          "O(nW)",
          "O(nW)",
        ],
        [
          "[Longest Common Subsequence](/algorithms/dynamic_programming/lcs)",
          "Medium",
          "Match characters across two strings to find their longest shared subsequence",
          "O(mn)",
          "O(mn)",
        ],
        [
          "[Longest Increasing Subsequence](/algorithms/dynamic_programming/lis)",
          "Medium",
          "Track the longest strictly increasing subsequence (O(n²) DP or O(n log n) patience)",
          "O(n²)",
          "O(n)",
        ],
        [
          "[Edit Distance](/algorithms/dynamic_programming/edit-distance)",
          "Medium",
          "Find minimum insert, delete, and replace edits to transform one string into another",
          "O(m * n)",
          "O(m * n)",
        ],
        [
          "[Matrix Chain Multiplication](/algorithms/dynamic_programming/matrix-chain)",
          "Hard",
          "Use interval DP to choose the parenthesization minimizing scalar multiplications",
          "O(n³)",
          "O(n²)",
        ],
        [
          "[Travelling Salesperson](/algorithms/dynamic_programming/tsp)",
          "Hard",
          "Use bitmask DP over visited-city subsets to find the shortest Hamiltonian tour",
          "O(2ⁿ · n²)",
          "O(2ⁿ · n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Start with Fibonacci and House Robber to internalize 1D transitions, then move to Knapsack, LCS, and Edit Distance to master 2D tables.",
    },
  ],
  items: [
    {
      name: "Fibonacci Sequence",
      href: "/algorithms/dynamic_programming/fibonacci",
      type: "Easy",
      related: [
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
        {
          name: "Coin Change",
          href: "/algorithms/dynamic_programming/coin-change",
        },
        {
          name: "Counting Bits",
          href: "/algorithms/bit_manipulation/counting-bits",
        },
        {
          name: "Subsets",
          href: "/algorithms/recursion/subsets",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Fibonacci Sequence (Array Tabulation)",
        },
        {
          tag: "p",
          text: "The Fibonacci Sequence is the 'Hello World' of Dynamic Programming. The value at step `n` is strictly the sum of the two preceding steps. While a naive recursive implementation branches wildly (creating an O(2ⁿ) time complexity nightmare by recalculating the same subproblems), DP collapses this into linear time by storing previously computed values.",
        },
        {
          tag: "p",
          text: "This specific implementation utilizes Tabulation (a bottom-up approach) by maintaining a full state array `dp`. We iteratively build the solution from base cases `dp[0]` and `dp[1]` all the way up to `dp[n]`. While this takes O(n) space, it provides a foundational understanding of how state history is tracked in 1D Dynamic Programming.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Staircase problem (how many ways to climb a staircase taking 1 or 2 steps).",
            "When you need to retain the entire historical sequence of calculations for future queries (e.g., answering multiple queries for different `n` without recalculating).",
            "Tiling problems (how many ways to tile a 2 × n board with 2 × 1 dominoes).",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Because `f(n)` strictly depends ONLY on `f(n-1)` and `f(n-2)`, maintaining the entire array is technically wasteful if you only need the final answer. It can be optimized to O(1) space using two rolling variables.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "When n ≤ 1 (base cases F₀ = 0 or F₁ = 1), the function returns immediately without entering the loop.",
          },
          {
            tag: "ul",
            items: ["Single guard check n ≤ 1 → O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n)",
          },
          {
            tag: "p",
            text: "Bottom-up DP computes each Fibonacci number from F₂ up to Fₙ exactly once using O(1) addition per step.",
          },
          {
            tag: "ul",
            items: [
              "n − 1 loop iterations × O(1) work = O(n)",
              "Eliminates the O(2^n) overlapping subproblem explosion of naive recursion",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n)",
          },
          {
            tag: "p",
            text: "Linear in n for bottom-up DP (or O(log n) using 2×2 matrix exponentiation for very large n).",
          },
          {
            tag: "ul",
            items: ["Iterative DP: Θ(n) additions", "Matrix exponentiation alternative: O(log n)"],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(1)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Space-optimized iterative DP keeps only the last two Fibonacci values (a and b).",
          },
          {
            tag: "ul",
            items: ["Two rolling integer variables → O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Because Fₙ only depends on Fₙ₋₁ and Fₙ₋₂, no array or recursion call stack is needed.",
          },
          {
            tag: "ul",
            items: [
              "Rolling variables: O(1) auxiliary space",
              "Compare: memoized recursion or full dp[n] table uses O(n) space",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage stays strictly constant for all n (assuming fixed-width integer arithmetic).",
          },
          {
            tag: "ul",
            items: ["O(1) scalar variables; zero heap allocations"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "code",
          language: "text",
          text: "function fibonacci(n):\n    if n == 0: return 0\n    \n    dp ← empty array of size (n + 1)\n    \n    dp[0] ← 0\n    dp[1] ← 1\n    \n    for i from 2 to n:\n        dp[i] ← dp[i - 1] + dp[i - 2]\n        \n    return dp[n]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Immediately handle the base case where `n = 0` to prevent out-of-bounds array initialization.",
            "Allocate an array `dp` of size `n + 1`. This allows the index `i` to correspond directly to the `i`-th Fibonacci number.",
            "Seed the DP table with the known base cases: `dp[0] = 0` and `dp[1] = 1`.",
            "Iterate from `2` up to `n`.",
            "At each step `i`, calculate the current value by summing the two immediate predecessors: `dp[i - 1]` and `dp[i - 2]`.",
            "Return the last element in the array `dp[n]`, which holds the fully constructed target value.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Trace fib(6) iteratively: start with a = 0 (F₀), b = 1 (F₁). Step 2: next = 0+1 = 1 → (a=1, b=1). Step 3: next = 1+1 = 2 → (1, 2). Step 4: next = 1+2 = 3 → (2, 3). Step 5: next = 2+3 = 5 → (3, 5). Step 6: next = 3+5 = 8 → (5, 8). Returns 8 in 5 additions, compared to 25 recursive calls in naive recursion.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nint fibonacci(int n) {\n    if (n == 0) return 0;\n\n    vector<int> dp(n + 1);\n\n    dp[0] = 0;\n    dp[1] = 1;\n\n    for (int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n\n    return dp[n];\n}\n\nint main() {\n    int n = 10;\n    cout << "Fibonacci of " << n << " is: " << fibonacci(n) << endl;\n    return 0;\n}',
        python:
          'def fibonacci(n: int) -> int:\n    if n == 0:\n        return 0\n        \n    dp = [0] * (n + 1)\n    dp[0] = 0\n    dp[1] = 1\n    \n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n        \n    return dp[n]\n\nif __name__ == "__main__":\n    n = 10\n    print(f"Fibonacci of {n} is: {fibonacci(n)}")',
        java: 'public class Main {\n    public static int fibonacci(int n) {\n        if (n == 0) return 0;\n        \n        int[] dp = new int[n + 1];\n        dp[0] = 0;\n        dp[1] = 1;\n        \n        for (int i = 2; i <= n; i++) {\n            dp[i] = dp[i - 1] + dp[i - 2];\n        }\n        \n        return dp[n];\n    }\n\n    public static void main(String[] args) {\n        int n = 10;\n        System.out.println("Fibonacci of " + n + " is: " + fibonacci(n));\n    }\n}',
        js: 'function fibonacci(n) {\n    if (n === 0) return 0;\n    \n    const dp = new Array(n + 1);\n    dp[0] = 0;\n    dp[1] = 1;\n    \n    for (let i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    \n    return dp[n];\n}\n\nconst n = 10;\nconsole.log("Fibonacci of", n, "is:", fibonacci(n));',
        c: '#include <stdio.h>\n\nint fibonacci(int n) {\n    if (n == 0) return 0;\n    \n    int dp[n + 1]; // VLA for C99+\n    dp[0] = 0;\n    dp[1] = 1;\n    \n    for (int i = 2; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    \n    return dp[n];\n}\n\nint main() {\n    int n = 10;\n    printf("Fibonacci of %d is: %d\\n", n, fibonacci(n));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int Fibonacci(int n) {\n        if (n == 0) return 0;\n        \n        int[] dp = new int[n + 1];\n        dp[0] = 0;\n        dp[1] = 1;\n        \n        for (int i = 2; i <= n; i++) {\n            dp[i] = dp[i - 1] + dp[i - 2];\n        }\n        \n        return dp[n];\n    }\n\n    static void Main() {\n        int n = 10;\n        Console.WriteLine($"Fibonacci of {n} is: {Fibonacci(n)}");\n    }\n}',
        swift:
          'func fibonacci(_ n: Int) -> Int {\n    if n == 0 { return 0 }\n    \n    var dp = Array(repeating: 0, count: n + 1)\n    dp[0] = 0\n    dp[1] = 1\n    \n    for i in 2...n {\n        dp[i] = dp[i - 1] + dp[i - 2]\n    }\n    \n    return dp[n]\n}\n\nlet n = 10\nprint("Fibonacci of \\(n) is: \\(fibonacci(n))")',
        kotlin:
          'fun fibonacci(n: Int): Int {\n    if (n == 0) return 0\n    \n    val dp = IntArray(n + 1)\n    dp[0] = 0\n    dp[1] = 1\n    \n    for (i in 2..n) {\n        dp[i] = dp[i - 1] + dp[i - 2]\n    }\n    \n    return dp[n]\n}\n\nfun main() {\n    val n = 10\n    println("Fibonacci of $n is: ${fibonacci(n)}")\n}',
        scala:
          'object Main extends App {\n    def fibonacci(n: Int): Int = {\n        if (n == 0) return 0\n        \n        val dp = new Array[Int](n + 1)\n        dp(0) = 0\n        dp(1) = 1\n        \n        for (i <- 2 to n) {\n            dp(i) = dp(i - 1) + dp(i - 2)\n        }\n        \n        dp(n)\n    }\n\n    val n = 10\n    println(s"Fibonacci of $n is: ${fibonacci(n)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc fibonacci(n int) int {\n    if n == 0 {\n        return 0\n    }\n    \n    dp := make([]int, n+1)\n    dp[0] = 0\n    dp[1] = 1\n    \n    for i := 2; i <= n; i++ {\n        dp[i] = dp[i - 1] + dp[i - 2]\n    }\n    \n    return dp[n]\n}\n\nfunc main() {\n    n := 10\n    fmt.Printf("Fibonacci of %d is: %d\\n", n, fibonacci(n))\n}',
        rust: 'fn fibonacci(n: usize) -> u32 {\n    if n == 0 {\n        return 0;\n    }\n    \n    let mut dp = vec![0; n + 1];\n    dp[0] = 0;\n    dp[1] = 1;\n    \n    for i in 2..=n {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    \n    dp[n]\n}\n\nfn main() {\n    let n = 10;\n    println!("Fibonacci of {} is: {}", n, fibonacci(n));\n}',
      },
    },
    {
      name: "House Robber",
      href: "/algorithms/dynamic_programming/house-robber",
      type: "Easy",
      about: [
        {
          tag: "h1",
          text: "House Robber",
        },
        {
          tag: "p",
          text: "Picture a street of houses where each house holds a known stash of cash, and adjacent houses share an alarm system—if you rob two neighbors in a row, the alarm goes off. Your goal is to walk down the street once and collect the maximum possible loot without ever picking two adjacent houses.",
        },
        {
          tag: "p",
          text: "At every house i, you face a clean two-way choice: either skip house i (keeping the best total you had up to house i - 1) or rob house i (adding its cash to the best total you had up to house i - 2). Because each decision only looks back two steps, you do not even need a full DP array—just two rolling variables.",
        },
        {
          tag: "h2",
          text: "Why it is the gateway to 1D DP",
        },
        {
          tag: "ul",
          items: [
            "Teaches the classic 'take it or skip it' recurrence: dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]).",
            "Shows how O(n) table space collapses cleanly to O(1) when each state only depends on the last two states.",
            "Directly generalizes to House Robber II (circular street), Delete and Earn, and tree-based DP.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Whenever a greedy approach ('just pick the biggest numbers') fails because of local constraints like adjacency, test a 'take vs. skip' DP recurrence.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n)",
          },
          {
            tag: "p",
            text: "Every house must be inspected once because a single large value at the very end could flip the optimal choice.",
          },
          {
            tag: "ul",
            items: [
              "Single left-to-right pass over all n houses",
              "O(1) arithmetic (one addition, one max) per house → Θ(n)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n)",
          },
          {
            tag: "p",
            text: "Each of the n subproblems is solved once in constant time, collapsing the naive O(2^n) recursive branching tree into a linear sweep.",
          },
          {
            tag: "ul",
            items: [
              "n iterations × O(1) work per step = O(n)",
              "Zero redundant subproblem recomputation",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n)",
          },
          {
            tag: "p",
            text: "Runtime does not depend on the magnitudes or ordering of house values — it is always strictly linear.",
          },
          {
            tag: "ul",
            items: ["Exact cost: n additions + n comparisons = O(n)"],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(1)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "State compression reduces the O(n) DP table down to two rolling integer variables (prev1, prev2).",
          },
          {
            tag: "ul",
            items: [
              "prev2, prev1, curr — O(1) fixed variables",
              "No DP array or recursion stack needed",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage stays constant regardless of how many houses n are on the street.",
          },
          {
            tag: "ul",
            items: [
              "Constant O(1) auxiliary space for the iterative rolling-variable version",
              "Note: an explicit dp[n] array or top-down memoized version uses O(n) space",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "No heap allocation occurs at any point during execution.",
          },
          {
            tag: "ul",
            items: ["Strictly O(1) auxiliary space in all cases"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "p",
          text: "At every house i, you face a clean binary decision: skip house i (keeping the best loot up to i − 1) or rob house i (adding nums[i] to the best loot up to i − 2). Because each state depends only on the previous two states, we can roll two scalar variables instead of allocating a full DP array.",
        },
        {
          tag: "code",
          language: "text",
          text: "function rob(nums):\n    prev2 ← 0                          // best loot up to house i − 2\n    prev1 ← 0                          // best loot up to house i − 1\n\n    for money in nums:\n        take ← prev2 + money           // rob current house, must skip previous\n        skip ← prev1                   // skip current house, keep previous best\n        curr ← max(take, skip)\n        prev2 ← prev1\n        prev1 ← curr\n\n    return prev1",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define dp[i] as the maximum money you can rob from the first i houses without triggering adjacent alarms.",
            "Recurrence: dp[i] = max(dp[i − 1], dp[i − 2] + nums[i]). Either leave house i alone, or rob it and combine with the optimal non-adjacent prefix ending at i − 2.",
            "Observe that computing dp[i] only ever reads dp[i − 1] and dp[i − 2] — older states are never needed again.",
            "Initialise prev2 = 0 and prev1 = 0 to represent an empty street (0 houses → 0 loot).",
            "For each house value money, compute curr = max(prev1, prev2 + money), then shift the rolling window forward: prev2 = prev1, prev1 = curr.",
            "After scanning all houses, prev1 holds the global maximum loot.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Trace nums = [2, 7, 9, 3, 1]. Start: prev2=0, prev1=0. House 2: curr=max(0, 0+2)=2 → (prev2=0, prev1=2). House 7: curr=max(2, 0+7)=7 → (2, 7). House 9: curr=max(7, 2+9)=11 → (7, 11). House 3: curr=max(11, 7+3)=11 → (11, 11). House 1: curr=max(11, 11+1)=12 → (11, 12). Returns 12 (robbing houses 2 + 9 + 1).",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint rob(const vector<int>& arr) {\n    int n = (int)arr.size();\n    if (n == 0) return 0;\n    if (n == 1) return arr[0];\n    vector<int> dp(n, 0);\n    dp[0] = arr[0];\n    dp[1] = max(arr[0], arr[1]);\n    for (int i = 2; i < n; i++) {\n        dp[i] = max(dp[i - 1], dp[i - 2] + arr[i]);\n    }\n    return dp[n - 1];\n}\n\nint main() {\n    vector<int> arr = {2, 7, 9, 3, 1};\n    cout << "Max loot: " << rob(arr) << endl;\n    return 0;\n}',
        python:
          'def rob(arr: list[int]) -> int:\n    prev2 = prev1 = 0\n    for x in arr:\n        prev2, prev1 = prev1, max(prev1, prev2 + x)\n    return prev1\n\nprint("Max loot:", rob([2, 7, 9, 3, 1]))',
        java: 'public class HouseRobber {\n    public static int rob(int[] arr) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : arr) {\n            int curr = Math.max(prev1, prev2 + x);\n            prev2 = prev1;\n            prev1 = curr;\n        }\n        return prev1;\n    }\n    public static void main(String[] args) {\n        System.out.println("Max loot: " + rob(new int[]{2, 7, 9, 3, 1}));\n    }\n}',
        js: 'function rob(arr) {\n  let prev2 = 0, prev1 = 0;\n  for (const x of arr) {\n    const curr = Math.max(prev1, prev2 + x);\n    prev2 = prev1;\n    prev1 = curr;\n  }\n  return prev1;\n}\n\nconsole.log("Max loot:", rob([2, 7, 9, 3, 1]));',
        c: '#include <stdio.h>\n\nint rob(const int *arr, int n) {\n    int prev2 = 0, prev1 = 0;\n    for (int i = 0; i < n; i++) {\n        int take = prev2 + arr[i];\n        int curr = prev1 > take ? prev1 : take;\n        prev2 = prev1; prev1 = curr;\n    }\n    return prev1;\n}\n\nint main(void) {\n    int arr[] = {2, 7, 9, 3, 1};\n    printf("Max loot: %d\\n", rob(arr, 5));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Solution {\n    static int Rob(int[] arr) {\n        int prev2 = 0, prev1 = 0;\n        foreach (int x in arr) {\n            int curr = Math.Max(prev1, prev2 + x);\n            prev2 = prev1; prev1 = curr;\n        }\n        return prev1;\n    }\n    static void Main() => Console.WriteLine("Max loot: " + Rob(new[]{2, 7, 9, 3, 1}));\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc rob(arr []int) int {\n    prev2, prev1 := 0, 0\n    for _, x := range arr {\n        curr := prev1\n        if prev2+x > curr { curr = prev2 + x }\n        prev2, prev1 = prev1, curr\n    }\n    return prev1\n}\n\nfunc main() { fmt.Println("Max loot:", rob([]int{2, 7, 9, 3, 1})) }',
        rust: 'fn rob(arr: &[i32]) -> i32 {\n    let (mut prev2, mut prev1) = (0, 0);\n    for &x in arr {\n        let curr = prev1.max(prev2 + x);\n        prev2 = prev1;\n        prev1 = curr;\n    }\n    prev1\n}\n\nfn main() { println!("Max loot: {}", rob(&[2, 7, 9, 3, 1])); }',
        swift:
          'func rob(_ arr: [Int]) -> Int {\n    var prev2 = 0, prev1 = 0\n    for x in arr { (prev2, prev1) = (prev1, max(prev1, prev2 + x)) }\n    return prev1\n}\n\nprint("Max loot:", rob([2, 7, 9, 3, 1]))',
        kotlin:
          'fun rob(arr: IntArray): Int {\n    var prev2 = 0; var prev1 = 0\n    for (x in arr) {\n        val curr = maxOf(prev1, prev2 + x)\n        prev2 = prev1; prev1 = curr\n    }\n    return prev1\n}\n\nfun main() = println("Max loot: ${rob(intArrayOf(2, 7, 9, 3, 1))}")',
        scala:
          'object Main extends App {\n  def rob(arr: Array[Int]): Int = {\n    var prev2 = 0; var prev1 = 0\n    for (x <- arr) {\n      val curr = math.max(prev1, prev2 + x)\n      prev2 = prev1; prev1 = curr\n    }\n    prev1\n  }\n  println("Max loot: " + rob(Array(2, 7, 9, 3, 1)))\n}',
      },
      related: [
        {
          name: "Fibonacci Sequence",
          href: "/algorithms/dynamic_programming/fibonacci",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Kadane's Algorithm",
          href: "/algorithms/arrays/kadanes",
        },
        {
          name: "Coin Change",
          href: "/algorithms/dynamic_programming/coin-change",
        },
      ],
    },
    {
      name: "Coin Change",
      href: "/algorithms/dynamic_programming/coin-change",
      type: "Medium",
      related: [
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Combination Sum",
          href: "/algorithms/recursion/combination-sum",
        },
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
        {
          name: "Fibonacci Sequence",
          href: "/algorithms/dynamic_programming/fibonacci",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Coin Change",
        },
        {
          tag: "p",
          text: "Given a set of coin denominations and a target amount, the Coin Change problem asks for the minimum number of coins needed to make exactly that amount (assuming unlimited supply of each denomination), or reports that it's impossible. A related variant counts the total NUMBER of distinct ways to make the amount, rather than the minimum coin count.",
        },
        {
          tag: "p",
          text: "It's a deceptively simple-looking problem that's actually a trap for greedy algorithms: greedily always picking the largest coin that fits works for 'canonical' coin systems like US currency (1, 5, 10, 25), but fails for arbitrary denominations — e.g. with coins [1, 3, 4], greedily making 6 picks [4, 1, 1] (3 coins) when [3, 3] (2 coins) is actually optimal. This is exactly why DP, not greedy, is the generally correct approach.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Making change with an arbitrary (non-canonical) set of denominations where greedy isn't guaranteed correct",
            "Any 'minimum number of items from an unlimited supply to reach an exact target sum' problem — this template generalises far beyond literal currency",
            "The counting variant ('how many ways can you make this amount') is a classic unbounded knapsack-style problem, useful for combinatorics and probability calculations",
            "Verifying whether a greedy currency system is safe to use (if DP and greedy always agree across all reachable amounts, the greedy approach is provably correct for that specific coin set)",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Never assume greedy works for coin change unless you've proven the specific coin set is 'canonical' — silently wrong greedy answers are a classic source of subtle bugs in real payment/change-making systems.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n·amount)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n·amount)",
          },
          {
            tag: "p",
            text: "The standard tabulation approach always fills the entire dp array of size amount+1, trying every coin denomination at every amount — there's no early-exit shortcut even if the optimal solution uses very few coins.",
          },
          {
            tag: "ul",
            items: [
              "dp array has amount+1 entries",
              "Each entry requires checking all n coin denominations: O(n) per entry",
              "Total: O(n · amount), even for the most favourable coin set",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n·amount)",
          },
          {
            tag: "p",
            text: "Every (amount, coin) combination is checked exactly once with O(1) work, regardless of which coins actually contribute to the optimal solution.",
          },
          {
            tag: "ul",
            items: [
              "(amount+1) sub-amounts × n coins each = O(n · amount) total operations",
              "Each operation is O(1): one addition, one comparison against the running minimum",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n·amount)",
          },
          {
            tag: "p",
            text: "No coin denomination configuration increases the cost beyond the fixed nested iteration over amounts and coins.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n · amount)",
              "Like Knapsack, this is pseudo-polynomial — it depends on the numeric VALUE of 'amount', not just the count of coin denominations, so very large target amounts make this approach impractical despite the polynomial-looking formula",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(amount)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(amount)",
          },
          {
            tag: "p",
            text: "A single 1D array of size amount+1 is sufficient, since each entry dp[a] only depends on smaller-amount entries dp[a - coin], all of which are already computed when processed in increasing order of amount.",
          },
          {
            tag: "ul",
            items: ["dp array: O(amount), regardless of how many coin denominations exist"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(amount)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the target amount alone, since the 1D dp array's size doesn't depend on the number or values of the coin denominations.",
          },
          {
            tag: "ul",
            items: ["Same O(amount) bound regardless of coin set composition"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(amount)",
          },
          {
            tag: "p",
            text: "No coin configuration increases space beyond the fixed-size 1D array — this is both the floor and ceiling for the algorithm's memory footprint.",
          },
          {
            tag: "ul",
            items: ["dp array: O(amount), identical across all cases"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "p",
          text: "Minimum-number-of-coins variant:",
        },
        {
          tag: "code",
          language: "text",
          text: "function coinChange(coins, amount):\n    dp ← array of size amount + 1, all set to infinity\n    dp[0] ← 0                          // base case: 0 coins needed to make amount 0\n\n    for a from 1 to amount:\n        for coin in coins:\n            if coin <= a:\n                dp[a] ← min(dp[a], dp[a - coin] + 1)\n\n    return dp[amount] if dp[amount] != infinity else IMPOSSIBLE",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define dp[a] as 'the minimum number of coins needed to make exactly amount a', with dp[0] = 0 as the base case.",
            "Process amounts in increasing order from 1 up to the target, since dp[a] depends on dp[a - coin] for various coins, all of which are smaller amounts already computed.",
            "For each amount a, try every available coin denomination: if the coin's value is ≤ a, check whether using that coin (and then optimally making the remaining a − coin) beats the current best known way to make a.",
            "Take the minimum over all coin choices as dp[a].",
            "After filling the entire array, dp[amount] holds the answer — or remains infinity if no combination of coins can make that exact amount.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Optimal substructure: any optimal solution for amount a must use SOME coin as its 'last' coin — call it coin c. Removing that one coin leaves an optimal solution for amount a − c (if it weren't optimal, a cheaper solution for a − c plus that same coin c would produce a cheaper solution for a, contradicting a's optimality). By trying every possible coin c as the 'last coin' and taking the minimum over dp[a − c] + 1, the algorithm is guaranteed to consider the true optimal choice among all coins, and by induction on a (processing amounts in increasing order), every dp[a − c] referenced is already correctly computed before it's needed.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nint coinChange(const vector<int>& coins, int amount) {\n    // Initialize DP array with a value strictly greater than the maximum possible coins\n    vector<int> dp(amount + 1, amount + 1);\n    dp[0] = 0;\n\n    for (int i = 1; i <= amount; i++) {\n        for (int coin : coins) {\n            if (i - coin >= 0) {\n                dp[i] = min(dp[i], dp[i - coin] + 1);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}\n\nint main() {\n    vector<int> coins = {1, 2, 5};\n    int amount = 11;\n    \n    cout << "Minimum coins required = " << coinChange(coins, amount) << endl;\n    return 0;\n}',
        python:
          'def coin_change(coins, amount):\n    # Initialize DP array with a value strictly greater than the maximum possible coins\n    dp = [amount + 1] * (amount + 1)\n    dp[0] = 0\n\n    for i in range(1, amount + 1):\n        for coin in coins:\n            if i - coin >= 0:\n                dp[i] = min(dp[i], dp[i - coin] + 1)\n\n    return -1 if dp[amount] > amount else dp[amount]\n\n\nif __name__ == "__main__":\n    coins = [1, 2, 5]\n    amount = 11\n\n    print(f"Minimum coins required = {coin_change(coins, amount)}")',
        java: 'public class Main {\n    public static int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        java.util.Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n\n        for (int i = 1; i <= amount; i++) {\n            for (int coin : coins) {\n                if (i - coin >= 0) {\n                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);\n                }\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    public static void main(String[] args) {\n        int[] coins = {1, 2, 5};\n        int amount = 11;\n\n        System.out.println("Minimum coins required = " + coinChange(coins, amount));\n    }\n}',
        js: 'function coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(amount + 1);\n    dp[0] = 0;\n\n    for (let i = 1; i <= amount; i++) {\n        for (const coin of coins) {\n            if (i - coin >= 0) {\n                dp[i] = Math.min(dp[i], dp[i - coin] + 1);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}\n\nconst coins = [1, 2, 5];\nconst amount = 11;\n\nconsole.log("Minimum coins required =", coinChange(coins, amount));',
        c: '#include <stdio.h>\n\nint min(int a, int b) {\n    return (a < b) ? a : b;\n}\n\nint coinChange(int* coins, int coinsSize, int amount) {\n    int dp[10001];\n    for (int i = 0; i <= amount; i++) dp[i] = amount + 1;\n    dp[0] = 0;\n\n    for (int i = 1; i <= amount; i++) {\n        for (int j = 0; j < coinsSize; j++) {\n            if (i - coins[j] >= 0) {\n                dp[i] = min(dp[i], dp[i - coins[j]] + 1);\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n}\n\nint main() {\n    int coins[] = {1, 2, 5};\n    int amount = 11;\n\n    printf("Minimum coins required = %d\\n", coinChange(coins, 3, amount));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int CoinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Array.Fill(dp, amount + 1);\n        dp[0] = 0;\n\n        for (int i = 1; i <= amount; i++) {\n            foreach (int coin in coins) {\n                if (i - coin >= 0) {\n                    dp[i] = Math.Min(dp[i], dp[i - coin] + 1);\n                }\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n\n    static void Main() {\n        int[] coins = { 1, 2, 5 };\n        int amount = 11;\n\n        Console.WriteLine($"Minimum coins required = {CoinChange(coins, amount)}");\n    }\n}',
        swift:
          'func coinChange(_ coins: [Int], _ amount: Int) -> Int {\n    var dp = Array(repeating: amount + 1, count: amount + 1)\n    dp[0] = 0\n\n    for i in 1...max(amount, 1) where amount > 0 {\n        for coin in coins {\n            if i - coin >= 0 {\n                dp[i] = min(dp[i], dp[i - coin] + 1)\n            }\n        }\n    }\n    return dp[amount] > amount ? -1 : dp[amount]\n}\n\nlet coins = [1, 2, 5]\nlet amount = 11\n\nprint("Minimum coins required = \\(coinChange(coins, amount))")',
        kotlin:
          'fun coinChange(coins: IntArray, amount: Int): Int {\n    val dp = IntArray(amount + 1) { amount + 1 }\n    dp[0] = 0\n\n    for (i in 1..amount) {\n        for (coin in coins) {\n            if (i - coin >= 0) {\n                dp[i] = minOf(dp[i], dp[i - coin] + 1)\n            }\n        }\n    }\n    return if (dp[amount] > amount) -1 else dp[amount]\n}\n\nfun main() {\n    val coins = intArrayOf(1, 2, 5)\n    val amount = 11\n\n    println("Minimum coins required = ${coinChange(coins, amount)}")\n}',
        scala:
          'object Main extends App {\n    def coinChange(coins: Array[Int], amount: Int): Int = {\n        val dp = Array.fill(amount + 1)(amount + 1)\n        dp(0) = 0\n\n        for (i <- 1 to amount) {\n            for (coin <- coins) {\n                if (i - coin >= 0) {\n                    dp(i) = math.min(dp(i), dp(i - coin) + 1)\n                }\n            }\n        }\n        if (dp(amount) > amount) -1 else dp(amount)\n    }\n\n    val coins = Array(1, 2, 5)\n    val amount = 11\n\n    println(s"Minimum coins required = ${coinChange(coins, amount)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc minInt(a, b int) int {\n    if a < b {\n        return a\n    }\n    return b\n}\n\nfunc coinChange(coins []int, amount int) int {\n    dp := make([]int, amount+1)\n    for i := range dp {\n        dp[i] = amount + 1\n    }\n    dp[0] = 0\n\n    for i := 1; i <= amount; i++ {\n        for _, coin := range coins {\n            if i-coin >= 0 {\n                dp[i] = minInt(dp[i], dp[i-coin]+1)\n            }\n        }\n    }\n\n    if dp[amount] > amount {\n        return -1\n    }\n    return dp[amount]\n}\n\nfunc main() {\n    coins := []int{1, 2, 5}\n    amount := 11\n\n    fmt.Println("Minimum coins required =", coinChange(coins, amount))\n}',
        rust: 'fn coin_change(coins: &[i32], amount: usize) -> i32 {\n    let sentinel = (amount + 1) as i32;\n    let mut dp = vec![sentinel; amount + 1];\n    dp[0] = 0;\n\n    for i in 1..=amount {\n        for &coin in coins {\n            let coin = coin as usize;\n            if coin <= i {\n                dp[i] = dp[i].min(dp[i - coin] + 1);\n            }\n        }\n    }\n\n    if dp[amount] > sentinel - 1 {\n        -1\n    } else {\n        dp[amount]\n    }\n}\n\nfn main() {\n    let coins = vec![1, 2, 5];\n    let amount = 11;\n\n    println!("Minimum coins required = {}", coin_change(&coins, amount));\n}',
      },
    },
    {
      name: "0/1 Knapsack",
      href: "/algorithms/dynamic_programming/knapsack",
      type: "Medium",
      related: [
        {
          name: "Fractional Knapsack",
          href: "/algorithms/greedy/fractional-knapsack",
        },
        {
          name: "Coin Change",
          href: "/algorithms/dynamic_programming/coin-change",
        },
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
        {
          name: "Subsets",
          href: "/algorithms/recursion/subsets",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "0/1 Knapsack",
        },
        {
          tag: "p",
          text: "Given n items, each with a weight and a value, and a knapsack with maximum weight capacity W, the 0/1 Knapsack problem asks for the maximum total value achievable without exceeding the capacity — where each item can either be taken whole or left behind entirely ('0/1', as opposed to the Fractional Knapsack variant, which allows taking partial items and is solvable greedily instead).",
        },
        {
          tag: "p",
          text: "It's the canonical example of DP with two-dimensional state: the decision for each item depends not just on which items came before, but on how much capacity remains — so the state must capture both 'which items have been considered' and 'how much weight budget is left'.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Resource allocation under a hard capacity constraint where items are indivisible (can't take 60% of a physical item)",
            "Budget allocation: maximise value/return subject to a fixed total spending limit, with discrete (not fractional) investment options",
            "Subset-sum problems are a special case (value = weight for every item, asking whether some subset sums exactly to a target)",
            "Note: if items CAN be split fractionally, a much simpler O(n log n) greedy algorithm (Fractional Knapsack) solves it instead — always check divisibility before reaching for the DP solution",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "0/1 Knapsack's O(nW) complexity is pseudo-polynomial — it depends on the numeric VALUE of W, not just the count of items. If W is exponentially large relative to n (e.g. W = 2^64), this DP approach becomes impractical despite the polynomial-looking formula.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(nW)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(nW)",
          },
          {
            tag: "p",
            text: "The standard tabulation approach always fills the entire n × W table regardless of the specific weights and values involved — there's no early-exit shortcut, since every cell potentially contributes to the final answer.",
          },
          {
            tag: "ul",
            items: [
              "Table has (n + 1) rows × (W + 1) columns",
              "Each cell requires O(1) work: one comparison between 'exclude this item' and 'include this item'",
              "Total: O(nW), unconditionally, even for the most favourable item set",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(nW)",
          },
          {
            tag: "p",
            text: "Every cell of the DP table is computed exactly once with constant work, regardless of the specific weight/value distribution of the items — the algorithm's structure doesn't branch based on input values.",
          },
          {
            tag: "ul",
            items: [
              "(n+1) × (W+1) cells, O(1) work per cell = O(nW)",
              "No input distribution changes this fixed iteration structure",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(nW)",
          },
          {
            tag: "p",
            text: "No item configuration increases the cost beyond filling the full table — this is simultaneously the best, average, and worst case, since the DP table size is fixed entirely by n and W.",
          },
          {
            tag: "ul",
            items: [
              "O(nW) holds unconditionally",
              "This is pseudo-polynomial: if W is given in binary with b bits, W = 2^b, so the 'polynomial-looking' O(nW) is actually O(n · 2^b) — exponential in the INPUT SIZE of W, which is why huge capacity values make this approach impractical",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(nW)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(W)",
          },
          {
            tag: "p",
            text: "Since each row of the DP table only depends on the immediately preceding row, the table can be compressed to a single 1D array of size W+1, processed carefully right-to-left to avoid overwriting values still needed.",
          },
          {
            tag: "ul",
            items: [
              "1D rolling array: O(W)",
              "This space optimisation works for any input, not just favourable ones",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(nW)",
          },
          {
            tag: "p",
            text: "The naive (unoptimised) 2D table implementation always allocates the full n × W grid, regardless of item values, since the recurrence is defined cell-by-cell over both dimensions.",
          },
          {
            tag: "ul",
            items: [
              "Full 2D table: (n+1) × (W+1) = O(nW)",
              "Needed if you must reconstruct WHICH items were chosen, not just the optimal value",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(nW)",
          },
          {
            tag: "p",
            text: "No item configuration changes the table size — it's fixed entirely by the problem parameters n and W, identical across all cases for the standard 2D implementation.",
          },
          {
            tag: "ul",
            items: [
              "O(nW) for the full table, or O(W) with the 1D rolling-array optimisation (at the cost of losing the ability to trace back which items were selected without extra bookkeeping)",
            ],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "code",
          language: "text",
          text: "function knapsack(weights, values, n, W):\n    dp ← 2D array of size (n+1) x (W+1), all zero\n\n    for i from 1 to n:\n        for w from 0 to W:\n            // Option 1: don't take item i\n            dp[i][w] ← dp[i-1][w]\n\n            // Option 2: take item i, if it fits\n            if weights[i-1] <= w:\n                dp[i][w] ← max(dp[i][w], dp[i-1][w - weights[i-1]] + values[i-1])\n\n    return dp[n][W]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define dp[i][w] as 'the maximum value achievable using only the first i items, with total weight at most w'.",
            "Base case: dp[0][w] = 0 for all w — with zero items available, no value can be achieved regardless of capacity.",
            "For each item i and each possible capacity w, two options exist: exclude item i (carry forward dp[i-1][w] unchanged), or include item i if it fits (add its value to the best solution using one less item and w minus item i's weight).",
            "Take the better of these two options as dp[i][w].",
            "After filling the entire table, dp[n][W] holds the answer: the maximum value achievable using any subset of all n items within the full capacity W.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Optimal substructure: the optimal solution using the first i items and capacity w must either include item i or not. If it doesn't include item i, the optimal solution is exactly the optimal solution using the first i-1 items and the same capacity w — by definition. If it does include item i, the remaining budget w − weights[i-1] must be allocated optimally among the first i-1 items, which is exactly dp[i-1][w − weights[i-1]] by the same inductive definition. Since these are the only two possibilities and both are correctly computed by the recurrence (by strong induction on i), taking their maximum correctly computes dp[i][w] for every cell, and the final answer dp[n][W] is therefore provably optimal.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nint knapsack(int capacity, const vector<int>& arr_weights, const vector<int>& arr_values, int n) {\n    // dp[i][j] stores the max value for first 'i' items with weight limit 'j'\n    vector<vector<int>> dp(n + 1, vector<int>(capacity + 1, 0));\n\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= capacity; j++) {\n            if (arr_weights[i - 1] <= j) {\n                // Include item or exclude item\n                dp[i][j] = max(arr_values[i - 1] + dp[i - 1][j - arr_weights[i - 1]], dp[i - 1][j]);\n            } else {\n                // Exclude item\n                dp[i][j] = dp[i - 1][j];\n            }\n        }\n    }\n    return dp[n][capacity];\n}\n\nint main() {\n    vector<int> arr_values = {60, 100, 120};\n    vector<int> arr_weights = {10, 20, 30};\n    int capacity = 50;\n    int n = arr_values.size();\n\n    cout << \"Maximum value in Knapsack = \" << knapsack(capacity, arr_weights, arr_values, n) << endl;\n    return 0;\n}",
        python:
          'def knapsack(capacity, weights, values, n):\n    # dp[i][j] stores the max value for the first i items with weight limit j\n    dp = [[0] * (capacity + 1) for _ in range(n + 1)]\n\n    for i in range(1, n + 1):\n        for j in range(1, capacity + 1):\n            if weights[i - 1] <= j:\n                # Include item or exclude item\n                dp[i][j] = max(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j])\n            else:\n                # Exclude item\n                dp[i][j] = dp[i - 1][j]\n\n    return dp[n][capacity]\n\n\nif __name__ == "__main__":\n    values = [60, 100, 120]\n    weights = [10, 20, 30]\n    capacity = 50\n    n = len(values)\n\n    print(f"Maximum value in Knapsack = {knapsack(capacity, weights, values, n)}")',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static int knapsack(int capacity, int[] weights, int[] values, int n) {\n        int[][] dp = new int[n + 1][capacity + 1];\n\n        for (int i = 1; i <= n; i++) {\n            for (int j = 1; j <= capacity; j++) {\n                if (weights[i - 1] <= j) {\n                    dp[i][j] = Math.max(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j]);\n                } else {\n                    dp[i][j] = dp[i - 1][j];\n                }\n            }\n        }\n        return dp[n][capacity];\n    }\n\n    public static void main(String[] args) {\n        int[] values = {60, 100, 120};\n        int[] weights = {10, 20, 30};\n        int capacity = 50;\n        int n = values.length;\n\n        System.out.println("Maximum value in Knapsack = " + knapsack(capacity, weights, values, n));\n    }\n}',
        js: 'function knapsack(capacity, weights, values, n) {\n    const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));\n\n    for (let i = 1; i <= n; i++) {\n        for (let j = 1; j <= capacity; j++) {\n            if (weights[i - 1] <= j) {\n                dp[i][j] = Math.max(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j]);\n            } else {\n                dp[i][j] = dp[i - 1][j];\n            }\n        }\n    }\n    return dp[n][capacity];\n}\n\nconst values = [60, 100, 120];\nconst weights = [10, 20, 30];\nconst capacity = 50;\nconst n = values.length;\n\nconsole.log("Maximum value in Knapsack =", knapsack(capacity, weights, values, n));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nint max(int a, int b) {\n    return (a > b) ? a : b;\n}\n\nint knapsack(int capacity, int* weights, int* values, int n) {\n    int** dp = (int**)malloc((n + 1) * sizeof(int*));\n    for (int i = 0; i <= n; i++) {\n        dp[i] = (int*)calloc(capacity + 1, sizeof(int));\n    }\n\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= capacity; j++) {\n            if (weights[i - 1] <= j) {\n                dp[i][j] = max(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j]);\n            } else {\n                dp[i][j] = dp[i - 1][j];\n            }\n        }\n    }\n\n    int result = dp[n][capacity];\n    for (int i = 0; i <= n; i++) free(dp[i]);\n    free(dp);\n    return result;\n}\n\nint main() {\n    int values[] = {60, 100, 120};\n    int weights[] = {10, 20, 30};\n    int capacity = 50;\n    int n = 3;\n\n    printf("Maximum value in Knapsack = %d\\n", knapsack(capacity, weights, values, n));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int Knapsack(int capacity, int[] weights, int[] values, int n) {\n        int[,] dp = new int[n + 1, capacity + 1];\n\n        for (int i = 1; i <= n; i++) {\n            for (int j = 1; j <= capacity; j++) {\n                if (weights[i - 1] <= j) {\n                    dp[i, j] = Math.Max(values[i - 1] + dp[i - 1, j - weights[i - 1]], dp[i - 1, j]);\n                } else {\n                    dp[i, j] = dp[i - 1, j];\n                }\n            }\n        }\n        return dp[n, capacity];\n    }\n\n    static void Main() {\n        int[] values = { 60, 100, 120 };\n        int[] weights = { 10, 20, 30 };\n        int capacity = 50;\n        int n = values.Length;\n\n        Console.WriteLine($"Maximum value in Knapsack = {Knapsack(capacity, weights, values, n)}");\n    }\n}',
        swift:
          'func knapsack(_ capacity: Int, _ weights: [Int], _ values: [Int], _ n: Int) -> Int {\n    var dp = Array(repeating: Array(repeating: 0, count: capacity + 1), count: n + 1)\n\n    for i in 1...n {\n        for j in 1...capacity {\n            if weights[i - 1] <= j {\n                dp[i][j] = max(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j])\n            } else {\n                dp[i][j] = dp[i - 1][j]\n            }\n        }\n    }\n    return dp[n][capacity]\n}\n\nlet values = [60, 100, 120]\nlet weights = [10, 20, 30]\nlet capacity = 50\nlet n = values.count\n\nprint("Maximum value in Knapsack = \\(knapsack(capacity, weights, values, n))")',
        kotlin:
          'fun knapsack(capacity: Int, weights: IntArray, values: IntArray, n: Int): Int {\n    val dp = Array(n + 1) { IntArray(capacity + 1) }\n\n    for (i in 1..n) {\n        for (j in 1..capacity) {\n            dp[i][j] = if (weights[i - 1] <= j) {\n                maxOf(values[i - 1] + dp[i - 1][j - weights[i - 1]], dp[i - 1][j])\n            } else {\n                dp[i - 1][j]\n            }\n        }\n    }\n    return dp[n][capacity]\n}\n\nfun main() {\n    val values = intArrayOf(60, 100, 120)\n    val weights = intArrayOf(10, 20, 30)\n    val capacity = 50\n    val n = values.size\n\n    println("Maximum value in Knapsack = ${knapsack(capacity, weights, values, n)}")\n}',
        scala:
          'object Main extends App {\n    def knapsack(capacity: Int, weights: Array[Int], values: Array[Int], n: Int): Int = {\n        val dp = Array.ofDim[Int](n + 1, capacity + 1)\n\n        for (i <- 1 to n) {\n            for (j <- 1 to capacity) {\n                dp(i)(j) = if (weights(i - 1) <= j) {\n                    math.max(values(i - 1) + dp(i - 1)(j - weights(i - 1)), dp(i - 1)(j))\n                } else {\n                    dp(i - 1)(j)\n                }\n            }\n        }\n        dp(n)(capacity)\n    }\n\n    val values = Array(60, 100, 120)\n    val weights = Array(10, 20, 30)\n    val capacity = 50\n    val n = values.length\n\n    println(s"Maximum value in Knapsack = ${knapsack(capacity, weights, values, n)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc maxInt(a, b int) int {\n    if a > b {\n        return a\n    }\n    return b\n}\n\nfunc knapsack(capacity int, weights, values []int, n int) int {\n    dp := make([][]int, n+1)\n    for i := range dp {\n        dp[i] = make([]int, capacity+1)\n    }\n\n    for i := 1; i <= n; i++ {\n        for j := 1; j <= capacity; j++ {\n            if weights[i-1] <= j {\n                dp[i][j] = maxInt(values[i-1]+dp[i-1][j-weights[i-1]], dp[i-1][j])\n            } else {\n                dp[i][j] = dp[i-1][j]\n            }\n        }\n    }\n    return dp[n][capacity]\n}\n\nfunc main() {\n    values := []int{60, 100, 120}\n    weights := []int{10, 20, 30}\n    capacity := 50\n    n := len(values)\n\n    fmt.Println("Maximum value in Knapsack =", knapsack(capacity, weights, values, n))\n}',
        rust: 'fn knapsack(capacity: usize, weights: &[usize], values: &[i32], n: usize) -> i32 {\n    let mut dp = vec![vec![0i32; capacity + 1]; n + 1];\n\n    for i in 1..=n {\n        for j in 1..=capacity {\n            if weights[i - 1] <= j {\n                dp[i][j] = std::cmp::max(\n                    values[i - 1] + dp[i - 1][j - weights[i - 1]],\n                    dp[i - 1][j],\n                );\n            } else {\n                dp[i][j] = dp[i - 1][j];\n            }\n        }\n    }\n    dp[n][capacity]\n}\n\nfn main() {\n    let values = vec![60, 100, 120];\n    let weights = vec![10, 20, 30];\n    let capacity = 50;\n    let n = values.len();\n\n    println!("Maximum value in Knapsack = {}", knapsack(capacity, &weights, &values, n));\n}',
      },
    },
    {
      name: "Longest Common Subsequence",
      href: "/algorithms/dynamic_programming/lcs",
      type: "Medium",
      related: [
        {
          name: "Edit Distance",
          href: "/algorithms/dynamic_programming/edit-distance",
        },
        {
          name: "Longest Increasing Subsequence",
          href: "/algorithms/dynamic_programming/lis",
        },
        {
          name: "Longest Palindromic Substring",
          href: "/algorithms/strings/longest-palindromic-substring",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Longest Common Subsequence",
        },
        {
          tag: "p",
          text: "The Longest Common Subsequence (LCS) problem finds the longest subsequence present in two given sequences. A subsequence is a sequence that appears in the same relative order, but not necessarily contiguously (e.g., 'abc' is a subsequence of 'aXbYc'). Unlike Longest Common Substring (which resets to 0 on any mismatch), a subsequence lets you skip characters freely — so whenever two characters differ, you inherit the better result from skipping either character.",
        },
        {
          tag: "p",
          text: "It forms the core of diff tools (like `git diff`), file comparison utilities, and bioinformatics algorithms for DNA sequence alignment. By modeling a 2D state that tracks the indices of both sequences in lockstep, the algorithm evaluates whether to include matching characters or optimally skip non-matching ones.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Comparing two strings or arrays to find out how 'similar' they are structurally",
            "Calculating the minimum number of insertions and deletions to transform string A into string B (Edit Distance variant)",
            "Finding the Longest Palindromic Subsequence (by running LCS on the string and its exact reverse)",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Do not confuse this with Longest Common Substring. Subsequences can skip characters; substrings must be strictly contiguous.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(m · n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Bottom-up LCS fills every cell of the (m + 1) × (n + 1) DP grid regardless of how many characters match.",
          },
          {
            tag: "ul",
            items: [
              "m × n cell evaluations, each O(1) → Θ(m · n)",
              "Avoids the O(2^(m+n)) exponential recursion of brute force",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Each state dp[i][j] compares text1[i − 1] with text2[j − 1] and reads either the diagonal neighbor or the max of top/left in O(1).",
          },
          {
            tag: "ul",
            items: [
              "Total subproblems: (m + 1)(n + 1)",
              "Constant O(1) transition per subproblem → O(m · n)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Even when the two strings share zero characters, the algorithm finishes in exactly m · n constant-time steps.",
          },
          {
            tag: "ul",
            items: [
              "Guaranteed O(m · n) worst-case runtime",
              "Reconstructing the actual LCS string via backtracking adds only O(m + n)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(m · n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(min(m, n)) optimized / O(m · n) full table",
          },
          {
            tag: "p",
            text: "Each row only reads the immediately preceding row, so length-only queries can compress space to two 1D arrays of size min(m, n).",
          },
          {
            tag: "ul",
            items: [
              "Full 2D table (required to backtrack the LCS string): O(m · n)",
              "Two-row rolling optimization (length only): O(min(m, n))",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(m · n)",
          },
          {
            tag: "p",
            text: "The standard tabulated implementation stores an (m + 1) × (n + 1) integer matrix.",
          },
          {
            tag: "ul",
            items: [
              "DP table: (m + 1)(n + 1) integers → O(m · n)",
              "Zero recursion stack overhead",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(m · n)",
          },
          {
            tag: "p",
            text: "Memory scales strictly with the product of string lengths m and n.",
          },
          {
            tag: "ul",
            items: ["Full matrix: O(m · n)", "Space-optimized variant: O(min(m, n))"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "code",
          language: "text",
          text: "function longestCommonSubsequence(text1, text2):\n    m ← length(text1)\n    n ← length(text2)\n    dp ← 2D array of size (m+1) x (n+1), all zero\n\n    for i from 1 to m:\n        for j from 1 to n:\n            if text1[i-1] == text2[j-1]:\n                dp[i][j] ← 1 + dp[i-1][j-1]\n            else:\n                dp[i][j] ← max(dp[i-1][j], dp[i][j-1])\n\n    return dp[m][n]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define `dp[i][j]` as the length of the LCS for the prefix `text1[0..i-1]` and `text2[0..j-1]`.",
            "Initialize a matrix padded with a 0-row and 0-column to elegantly handle out-of-bounds base cases (comparing an empty string yields length 0).",
            "For each character pair, evaluate: do they match?",
            "If yes (`text1[i-1] == text2[j-1]`), they unconditionally extend the optimal subsequence found up to their previous indices (`dp[i-1][j-1]`). Add 1.",
            "If no, the optimal subsequence up to this point must bypass either the current character of text1 OR text2. Take the max of excluding one or the other (`dp[i-1][j]` or `dp[i][j-1]`).",
            "Return the bottom-right cell `dp[m][n]`.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The state encompasses all possible combinations of string prefixes. Because matching characters strictly extend the subproblem lacking both current characters (`i-1`, `j-1`), and non-matching characters strictly carry forward the best historical result, it is impossible for the optimal configuration to 'escape' evaluation.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n\nusing namespace std;\n\nint longestCommonSubsequence(string text1, string text2) {\n    int m = text1.length();\n    int n = text2.length();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}\n\nint main() {\n    string text1 = "abcde", text2 = "ace";\n    cout << "Length of LCS: " << longestCommonSubsequence(text1, text2) << endl;\n    return 0;\n}',
        python:
          'def longest_common_subsequence(text1: str, text2: str) -> int:\n    m, n = len(text1), len(text2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if text1[i - 1] == text2[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n\n    return dp[m][n]\n\nif __name__ == "__main__":\n    text1, text2 = "abcde", "ace"\n    print(f"Length of LCS: {longest_common_subsequence(text1, text2)}")',
        java: 'public class Main {\n    public static int longestCommonSubsequence(String text1, String text2) {\n        int m = text1.length();\n        int n = text2.length();\n        int[][] dp = new int[m + 1][n + 1];\n\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {\n                    dp[i][j] = dp[i - 1][j - 1] + 1;\n                } else {\n                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n                }\n            }\n        }\n        return dp[m][n];\n    }\n\n    public static void main(String[] args) {\n        String text1 = "abcde", text2 = "ace";\n        System.out.println("Length of LCS: " + longestCommonSubsequence(text1, text2));\n    }\n}',
        js: 'function longestCommonSubsequence(text1, text2) {\n    const m = text1.length;\n    const n = text2.length;\n    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n\n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (text1[i - 1] === text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}\n\nconst text1 = "abcde", text2 = "ace";\nconsole.log("Length of LCS:", longestCommonSubsequence(text1, text2));',
        c: '#include <stdio.h>\n#include <string.h>\n\nint max(int a, int b) {\n    return (a > b) ? a : b;\n}\n\nint longestCommonSubsequence(char* text1, char* text2) {\n    int m = strlen(text1);\n    int n = strlen(text2);\n    int dp[1001][1001] = {0}; // Assuming strings length <= 1000\n\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}\n\nint main() {\n    char text1[] = "abcde";\n    char text2[] = "ace";\n    printf("Length of LCS: %d\\n", longestCommonSubsequence(text1, text2));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int LongestCommonSubsequence(string text1, string text2) {\n        int m = text1.Length;\n        int n = text2.Length;\n        int[,] dp = new int[m + 1, n + 1];\n\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (text1[i - 1] == text2[j - 1]) {\n                    dp[i, j] = dp[i - 1, j - 1] + 1;\n                } else {\n                    dp[i, j] = Math.Max(dp[i - 1, j], dp[i, j - 1]);\n                }\n            }\n        }\n        return dp[m, n];\n    }\n\n    static void Main() {\n        string text1 = "abcde", text2 = "ace";\n        Console.WriteLine($"Length of LCS: {LongestCommonSubsequence(text1, text2)}");\n    }\n}',
        swift:
          'func longestCommonSubsequence(_ text1: String, _ text2: String) -> Int {\n    let t1 = Array(text1)\n    let t2 = Array(text2)\n    let m = t1.count\n    let n = t2.count\n    var dp = Array(repeating: Array(repeating: 0, count: n + 1), count: m + 1)\n\n    for i in 1...max(m, 1) where m > 0 {\n        for j in 1...max(n, 1) where n > 0 {\n            if t1[i - 1] == t2[j - 1] {\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n            }\n        }\n    }\n    return dp[m][n]\n}\n\nprint("Length of LCS: \\(longestCommonSubsequence("abcde", "ace"))")',
        kotlin:
          'import kotlin.math.max\n\nfun longestCommonSubsequence(text1: String, text2: String): Int {\n    val m = text1.length\n    val n = text2.length\n    val dp = Array(m + 1) { IntArray(n + 1) }\n\n    for (i in 1..m) {\n        for (j in 1..n) {\n            if (text1[i - 1] == text2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            } else {\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n            }\n        }\n    }\n    return dp[m][n]\n}\n\nfun main() {\n    val text1 = "abcde"\n    val text2 = "ace"\n    println("Length of LCS: ${longestCommonSubsequence(text1, text2)}")\n}',
        scala:
          'object Main extends App {\n    def longestCommonSubsequence(text1: String, text2: String): Int = {\n        val m = text1.length\n        val n = text2.length\n        val dp = Array.ofDim[Int](m + 1, n + 1)\n\n        for (i <- 1 to m) {\n            for (j <- 1 to n) {\n                if (text1(i - 1) == text2(j - 1)) {\n                    dp(i)(j) = dp(i - 1)(j - 1) + 1\n                } else {\n                    dp(i)(j) = math.max(dp(i - 1)(j), dp(i)(j - 1))\n                }\n            }\n        }\n        dp(m)(n)\n    }\n\n    val text1 = "abcde"\n    val text2 = "ace"\n    println(s"Length of LCS: ${longestCommonSubsequence(text1, text2)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc maxInt(a, b int) int {\n    if a > b {\n        return a\n    }\n    return b\n}\n\nfunc longestCommonSubsequence(text1 string, text2 string) int {\n    m, n := len(text1), len(text2)\n    dp := make([][]int, m+1)\n    for i := range dp {\n        dp[i] = make([]int, n+1)\n    }\n\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if text1[i-1] == text2[j-1] {\n                dp[i][j] = dp[i-1][j-1] + 1\n            } else {\n                dp[i][j] = maxInt(dp[i-1][j], dp[i][j-1])\n            }\n        }\n    }\n    return dp[m][n]\n}\n\nfunc main() {\n    text1, text2 := "abcde", "ace"\n    fmt.Printf("Length of LCS: %d\\n", longestCommonSubsequence(text1, text2))\n}',
        rust: 'use std::cmp;\n\nfn longest_common_subsequence(text1: String, text2: String) -> i32 {\n    let t1 = text1.as_bytes();\n    let t2 = text2.as_bytes();\n    let m = t1.len();\n    let n = t2.len();\n    let mut dp = vec![vec![0; n + 1]; m + 1];\n\n    for i in 1..=m {\n        for j in 1..=n {\n            if t1[i - 1] == t2[j - 1] {\n                dp[i][j] = dp[i - 1][j - 1] + 1;\n            } else {\n                dp[i][j] = cmp::max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n    }\n    dp[m][n]\n}\n\nfn main() {\n    let text1 = String::from("abcde");\n    let text2 = String::from("ace");\n    println!("Length of LCS: {}", longest_common_subsequence(text1, text2));\n}',
      },
    },
    {
      name: "Longest Increasing Subsequence",
      href: "/algorithms/dynamic_programming/lis",
      type: "Medium",
      related: [
        {
          name: "Binary Search",
          href: "/algorithms/arrays/binary-search",
        },
        {
          name: "Longest Common Subsequence",
          href: "/algorithms/dynamic_programming/lcs",
        },
        {
          name: "Segment Tree",
          href: "/algorithms/range_structures/segment-tree",
        },
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Longest Increasing Subsequence (Linear Patience Sorting)",
        },
        {
          tag: "p",
          text: "Given an integer array, find the length of the longest strictly increasing subsequence. This specific implementation utilizes an unoptimized Patience Sorting approach. By maintaining a list of 'tails' (the smallest possible ending element for a valid increasing subsequence of length L), it updates the optimal bounds.",
        },
        {
          tag: "p",
          text: "Instead of binary searching the insertion position (which yields an O(n log n) solution), this version performs a linear scan across the actively constructed `tails` array for each element. This degrades the time complexity to O(n²) in the worst case but provides a simpler, loop-based implementation to understand the core logic of the tails array.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "When you need to understand the structural logic of Patience Sorting before optimizing it.",
            "Small constraints where an O(n²) solution is perfectly acceptable without the overhead of binary search logic.",
            "Any problem explicitly requesting the Longest Increasing/Decreasing Subsequence.",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "The `tails` array does NOT store the actual sequence itself! It stores the optimal active bounds. Also note this linear-scan version is strictly less efficient than the binary search equivalent.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n) to O(n log n)",
          },
          {
            tag: "p",
            text: "In the patience-sorting (tails + Binary Search) algorithm, a strictly decreasing array keeps tails at size 1 so every binary search finishes in O(1); a strictly increasing array appends at the end in O(1) if checked first.",
          },
          {
            tag: "ul",
            items: [
              "Classic DP approach: always Θ(n²) even on sorted input",
              "Patience-sorting approach: O(n) on monotonic inputs with tail-check, O(n log n) general",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n log n)",
          },
          {
            tag: "p",
            text: "For each of the n elements, one binary search (lower_bound) over the sorted tails array takes O(log n) time.",
          },
          {
            tag: "ul",
            items: [
              "n elements × O(log k) binary search (k ≤ n) = O(n log n)",
              "Classic nested-loop DP checks all j < i per element → O(n²)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log n)",
          },
          {
            tag: "p",
            text: "Even when tails grows up to length n, each lower_bound probe takes at most ⌈log₂ n⌉ comparisons.",
          },
          {
            tag: "ul",
            items: [
              "Patience sorting + lower_bound: strictly O(n log n) worst case",
              "Matches the Ω(n log n) comparison-based lower bound for LIS",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1) to O(n)",
          },
          {
            tag: "p",
            text: "For a strictly decreasing array, the tails array only ever holds 1 element (O(1)), whereas the classic dp[n] array always allocates n entries.",
          },
          {
            tag: "ul",
            items: [
              "tails array size equals the length of the LIS (at least 1, at most n)",
              "Classic DP array: always O(n)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Storing the tails array (and optional parent/index arrays to reconstruct the actual subsequence) scales linearly with n.",
          },
          {
            tag: "ul",
            items: [
              "tails array: O(LIS length) ≤ O(n)",
              "Reconstruction predecessor array (if needed): O(n)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "When the input is already strictly increasing, every element extends tails, reaching size n.",
          },
          {
            tag: "ul",
            items: ["Peak tails storage: n elements → O(n)"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "code",
          language: "text",
          text: "function lengthOfLIS(nums):\n    tails ← empty array\n    \n    for i from 0 to length(nums) - 1:\n        pos ← length(tails)\n        \n        // Linear search to find insertion point\n        for j from 0 to length(tails) - 1:\n            if tails[j] >= nums[i]:\n                pos ← j\n                break\n                \n        if pos == length(tails):\n            tails.append(nums[i])\n        else:\n            tails[pos] ← nums[i]\n\n    return length(tails)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a `tails` array where `tails[j]` stores the smallest tail of all increasing subsequences of length `j+1`.",
            "Iterate through each element `nums[i]` in the input array.",
            "Perform a linear scan over the current `tails` array to find the first element that is >= `nums[i]`.",
            "If `nums[i]` is larger than all elements currently in `tails` (the loop finishes without breaking), extend the longest subsequence by appending `nums[i]` to `tails`.",
            "If `nums[i]` is smaller or equal to an element in `tails`, replace that first found element (`tails[pos]`). This keeps the threshold for extending that specific length sequence as low (optimal) as possible.",
            "The length of the `tails` array represents the length of the Longest Increasing Subsequence.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Even with a linear search, the underlying principle holds true: aggressively tracking the minimal possible tail at each length boundary maximizes the probability that future elements can extend the sequence. Overwriting a value in `tails` just resets the condition for evaluating future values against that specific length milestone.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nint lengthOfLIS(vector<int>& nums) {\n    vector<int> tails;\n\n    for (int i = 0; i < nums.size(); i++) {\n        int pos = tails.size();\n\n        // Find the first element >= nums[i]\n        for (int j = 0; j < tails.size(); j++) {\n            if (tails[j] >= nums[i]) {\n                pos = j;\n                break;\n            }\n        }\n\n        if (pos == tails.size()) {\n            tails.push_back(nums[i]);\n        } else {\n            tails[pos] = nums[i];\n        }\n    }\n\n    return tails.size();\n}\n\nint main() {\n    vector<int> nums = {10, 9, 2, 5, 3, 7, 101, 18};\n    cout << "Length of LIS: " << lengthOfLIS(nums) << endl;\n    return 0;\n}',
        python:
          'def length_of_lis(nums) -> int:\n    tails = []\n    \n    for i in range(len(nums)):\n        pos = len(tails)\n        \n        for j in range(len(tails)):\n            if tails[j] >= nums[i]:\n                pos = j\n                break\n                \n        if pos == len(tails):\n            tails.append(nums[i])\n        else:\n            tails[pos] = nums[i]\n            \n    return len(tails)\n\nif __name__ == "__main__":\n    nums = [10, 9, 2, 5, 3, 7, 101, 18]\n    print(f"Length of LIS: {length_of_lis(nums)}")',
        java: 'public class Main {\n    public static int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        \n        for (int i = 0; i < nums.length; i++) {\n            int pos = size;\n            \n            for (int j = 0; j < size; j++) {\n                if (tails[j] >= nums[i]) {\n                    pos = j;\n                    break;\n                }\n            }\n            \n            tails[pos] = nums[i];\n            if (pos == size) {\n                size++;\n            }\n        }\n        return size;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {10, 9, 2, 5, 3, 7, 101, 18};\n        System.out.println("Length of LIS: " + lengthOfLIS(nums));\n    }\n}',
        js: 'function lengthOfLIS(nums) {\n    const tails = [];\n    \n    for (let i = 0; i < nums.length; i++) {\n        let pos = tails.length;\n        \n        for (let j = 0; j < tails.length; j++) {\n            if (tails[j] >= nums[i]) {\n                pos = j;\n                break;\n            }\n        }\n        \n        if (pos === tails.length) {\n            tails.push(nums[i]);\n        } else {\n            tails[pos] = nums[i];\n        }\n    }\n    \n    return tails.length;\n}\n\nconst nums = [10, 9, 2, 5, 3, 7, 101, 18];\nconsole.log("Length of LIS:", lengthOfLIS(nums));',
        c: '#include <stdio.h>\n\nint lengthOfLIS(int* nums, int numsSize) {\n    int tails[2500]; // Assume max constraint size\n    int size = 0;\n    \n    for (int i = 0; i < numsSize; i++) {\n        int pos = size;\n        \n        for (int j = 0; j < size; j++) {\n            if (tails[j] >= nums[i]) {\n                pos = j;\n                break;\n            }\n        }\n        \n        tails[pos] = nums[i];\n        if (pos == size) {\n            size++;\n        }\n    }\n    \n    return size;\n}\n\nint main() {\n    int nums[] = {10, 9, 2, 5, 3, 7, 101, 18};\n    printf("Length of LIS: %d\\n", lengthOfLIS(nums, 8));\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int LengthOfLIS(int[] nums) {\n        List<int> tails = new List<int>();\n        \n        for (int i = 0; i < nums.Length; i++) {\n            int pos = tails.Count;\n            \n            for (int j = 0; j < tails.Count; j++) {\n                if (tails[j] >= nums[i]) {\n                    pos = j;\n                    break;\n                }\n            }\n            \n            if (pos == tails.Count) {\n                tails.Add(nums[i]);\n            } else {\n                tails[pos] = nums[i];\n            }\n        }\n        return tails.Count;\n    }\n\n    static void Main() {\n        int[] nums = {10, 9, 2, 5, 3, 7, 101, 18};\n        Console.WriteLine($"Length of LIS: {LengthOfLIS(nums)}");\n    }\n}',
        swift:
          'func lengthOfLIS(_ nums: [Int]) -> Int {\n    var tails = [Int]()\n    \n    for i in 0..<nums.count {\n        var pos = tails.count\n        \n        for j in 0..<tails.count {\n            if tails[j] >= nums[i] {\n                pos = j\n                break\n            }\n        }\n        \n        if pos == tails.count {\n            tails.append(nums[i])\n        } else {\n            tails[pos] = nums[i]\n        }\n    }\n    \n    return tails.count\n}\n\nprint("Length of LIS: \\(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]))")',
        kotlin:
          'fun lengthOfLIS(nums: IntArray): Int {\n    val tails = mutableListOf<Int>()\n    \n    for (i in nums.indices) {\n        var pos = tails.size\n        \n        for (j in tails.indices) {\n            if (tails[j] >= nums[i]) {\n                pos = j\n                break\n            }\n        }\n        \n        if (pos == tails.size) {\n            tails.add(nums[i])\n        } else {\n            tails[pos] = nums[i]\n        }\n    }\n    \n    return tails.size\n}\n\nfun main() {\n    val nums = intArrayOf(10, 9, 2, 5, 3, 7, 101, 18)\n    println("Length of LIS: ${lengthOfLIS(nums)}")\n}',
        scala:
          'object Main extends App {\n    def lengthOfLIS(nums: Array[Int]): Int = {\n        val tails = new scala.collection.mutable.ArrayBuffer[Int]()\n        \n        for (i <- nums.indices) {\n            var pos = tails.length\n            var found = false\n            \n            for (j <- tails.indices if !found) {\n                if (tails(j) >= nums(i)) {\n                    pos = j\n                    found = true\n                }\n            }\n            \n            if (pos == tails.length) {\n                tails.append(nums(i))\n            } else {\n                tails(pos) = nums(i)\n            }\n        }\n        \n        tails.length\n    }\n\n    val nums = Array(10, 9, 2, 5, 3, 7, 101, 18)\n    println(s"Length of LIS: ${lengthOfLIS(nums)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc lengthOfLIS(nums []int) int {\n    tails := []int{}\n    \n    for i := 0; i < len(nums); i++ {\n        pos := len(tails)\n        \n        for j := 0; j < len(tails); j++ {\n            if tails[j] >= nums[i] {\n                pos = j\n                break\n            }\n        }\n        \n        if pos == len(tails) {\n            tails = append(tails, nums[i])\n        } else {\n            tails[pos] = nums[i]\n        }\n    }\n    \n    return len(tails)\n}\n\nfunc main() {\n    nums := []int{10, 9, 2, 5, 3, 7, 101, 18}\n    fmt.Println("Length of LIS:", lengthOfLIS(nums))\n}',
        rust: 'fn length_of_lis(nums: Vec<i32>) -> i32 {\n    let mut tails: Vec<i32> = Vec::new();\n    \n    for i in 0..nums.len() {\n        let mut pos = tails.len();\n        \n        for j in 0..tails.len() {\n            if tails[j] >= nums[i] {\n                pos = j;\n                break;\n            }\n        }\n        \n        if pos == tails.len() {\n            tails.push(nums[i]);\n        } else {\n            tails[pos] = nums[i];\n        }\n    }\n    \n    tails.len() as i32\n}\n\nfn main() {\n    let nums = vec![10, 9, 2, 5, 3, 7, 101, 18];\n    println!("Length of LIS: {}", length_of_lis(nums));\n}',
      },
    },
    {
      name: "Edit Distance",
      href: "/algorithms/dynamic_programming/edit-distance",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Edit Distance (Levenshtein Distance)",
        },
        {
          tag: "p",
          text: "When you mistype 'hors' instead of 'ros' or 'algoritm' instead of 'algorithm', how does a spell-checker know which dictionary word is closest? It measures the Edit Distance: the minimum number of single-character edits—insert, delete, or replace—needed to transform word1 into word2.",
        },
        {
          tag: "p",
          text: "Define dp[i][j] as the minimum edits to turn the first i characters of word1 into the first j characters of word2. If the current characters already match, no edit is needed (dp[i][j] = dp[i-1][j-1]). Otherwise, you pay 1 edit and take the cheapest of three neighbors: delete (dp[i-1][j]), insert (dp[i][j-1]), or replace (dp[i-1][j-1]).",
        },
        {
          tag: "h2",
          text: "Real-world applications",
        },
        {
          tag: "ul",
          items: [
            "Spell checkers, fuzzy search engines, and typo-tolerant autocomplete.",
            "DNA and protein sequence alignment in bioinformatics.",
            "Git diff engines and plagiarism detectors comparing text revisions.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Remember the base cases: transforming a string of length i into an empty string costs i deletions (dp[i][0] = i), and transforming an empty string into length j costs j insertions (dp[0][j] = j).",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(m · n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Standard bottom-up DP fills every cell of the (m + 1) × (n + 1) table regardless of whether the two strings are identical or completely different.",
          },
          {
            tag: "ul",
            items: [
              "m × n nested loop iterations, each doing O(1) work",
              "Total best-case time for bottom-up DP: Θ(m · n)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Each cell reads at most three already-computed neighbors (top, left, top-left) in O(1) time.",
          },
          {
            tag: "ul",
            items: [
              "Total cells computed: (m + 1) × (n + 1)",
              "Work per cell: O(1) comparison and min of 3 integers → O(m · n)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(m · n)",
          },
          {
            tag: "p",
            text: "Even when every character mismatches, each cell still performs O(1) work, avoiding the O(3^(m+n)) exponential recursion blowup.",
          },
          {
            tag: "ul",
            items: [
              "Guaranteed O(m · n) worst-case runtime",
              "For m = n = 500, only ~250,000 operations",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(m · n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(min(m, n)) optimized / O(m · n) full table",
          },
          {
            tag: "p",
            text: "If you only need the edit count (not the actual sequence of edits), keeping only two rows reduces memory to O(min(m, n)).",
          },
          {
            tag: "ul",
            items: [
              "Full 2D table (allows backtracking the exact edit operations): O(m · n)",
              "Rolling 1D row + 1 diagonal temp variable: O(min(m, n))",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(m · n)",
          },
          {
            tag: "p",
            text: "The standard implementation allocates an (m + 1) × (n + 1) integer matrix.",
          },
          {
            tag: "ul",
            items: [
              "Matrix storage: (m + 1)(n + 1) integers → O(m · n)",
              "Iterative fill uses O(1) call-stack space",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(m · n)",
          },
          {
            tag: "p",
            text: "Table size depends solely on the string lengths m and n, never on character contents.",
          },
          {
            tag: "ul",
            items: ["Full DP table: O(m · n)", "Space-optimized two-row variant: O(min(m, n))"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "p",
          text: "Edit Distance (Levenshtein Distance) builds an (m + 1) × (n + 1) table where dp[i][j] equals the minimum number of single-character edits (insert, delete, replace) needed to transform the first i characters of word1 into the first j characters of word2.",
        },
        {
          tag: "code",
          language: "text",
          text: "function minDistance(word1, word2):\n    m ← length(word1),  n ← length(word2)\n    dp ← (m + 1) × (n + 1) matrix\n\n    for i ← 0 to m: dp[i][0] ← i           // delete all i chars\n    for j ← 0 to n: dp[0][j] ← j           // insert all j chars\n\n    for i ← 1 to m:\n        for j ← 1 to n:\n            if word1[i − 1] == word2[j − 1]:\n                dp[i][j] ← dp[i − 1][j − 1]            // chars match: 0 cost\n            else:\n                dp[i][j] ← 1 + min(\n                    dp[i − 1][j],                      // delete word1[i−1]\n                    dp[i][j − 1],                      // insert word2[j−1]\n                    dp[i − 1][j − 1]                   // replace word1[i−1] → word2[j−1]\n                )\n\n    return dp[m][n]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define state dp[i][j] = minimum edits to convert prefix word1[0..i−1] into prefix word2[0..j−1].",
            "Set base cases: converting i characters to an empty string costs i deletions (dp[i][0] = i); converting an empty string to j characters costs j insertions (dp[0][j] = j).",
            "Fill the table row-by-row from (1, 1) to (m, n).",
            "If the last characters match (word1[i − 1] == word2[j − 1]), no edit is needed at this step, so inherit dp[i − 1][j − 1] directly.",
            "If they differ, pay 1 edit plus the cheapest of three transitions: delete from word1 (dp[i−1][j]), insert into word1 (dp[i][j−1]), or replace the character (dp[i−1][j−1]).",
            "The bottom-right cell dp[m][n] gives the exact minimum edit distance for the full strings.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Transform \"horse\" → \"ros\". Base row is [0,1,2,3], base col is [0,1,2,3,4,5]. At ('h','r'): mismatch → 1+min(1,1,0)=1 (replace h→r). At ('o','o'): match → inherit 1. Continuing row by row yields dp[5][3] = 3: horse → rorse (replace h→r) → rose (delete r) → ros (delete e).",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint minDistance(const string& str1, const string& str2) {\n    int m = (int)str1.size(), n = (int)str2.size();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (str1[i - 1] == str2[j - 1]) dp[i][j] = dp[i - 1][j - 1];\n            else dp[i][j] = 1 + min(dp[i - 1][j], min(dp[i][j - 1], dp[i - 1][j - 1]));\n        }\n    }\n    return dp[m][n];\n}\n\nint main() {\n    string str1 = "horse";\n    string str2 = "ros";\n    cout << "Edit distance: " << minDistance(str1, str2) << endl;\n    return 0;\n}',
        python:
          'def min_distance(str1: str, str2: str) -> int:\n    m, n = len(str1), len(str2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if str1[i - 1] == str2[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[m][n]\n\nprint("Edit distance:", min_distance("horse", "ros"))',
        java: 'public class EditDistance {\n    public static int minDistance(String str1, String str2) {\n        int m = str1.length(), n = str2.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (str1.charAt(i - 1) == str2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];\n                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n            }\n        }\n        return dp[m][n];\n    }\n    public static void main(String[] args) {\n        System.out.println("Edit distance: " + minDistance("horse", "ros"));\n    }\n}',
        js: 'function minDistance(str1, str2) {\n  const m = str1.length, n = str2.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let i = 0; i <= m; i++) dp[i][0] = i;\n  for (let j = 0; j <= n; j++) dp[0][j] = j;\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (str1[i - 1] === str2[j - 1]) dp[i][j] = dp[i - 1][j - 1];\n      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);\n    }\n  }\n  return dp[m][n];\n}\n\nconsole.log("Edit distance:", minDistance("horse", "ros"));',
        c: '#include <stdio.h>\n#include <string.h>\n\nstatic int min3(int str1, int str2, int c) { int m = str1 < str2 ? str1 : str2; return m < c ? m : c; }\n\nint minDistance(const char *str1, const char *str2) {\n    int m = (int)strlen(str1), n = (int)strlen(str2);\n    int dp[64][64];\n    for (int i = 0; i <= m; i++) dp[i][0] = i;\n    for (int j = 0; j <= n; j++) dp[0][j] = j;\n    for (int i = 1; i <= m; i++)\n        for (int j = 1; j <= n; j++)\n            dp[i][j] = str1[i-1] == str2[j-1] ? dp[i-1][j-1] : 1 + min3(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);\n    return dp[m][n];\n}\n\nint main(void) { printf("Edit distance: %d\\n", minDistance("horse", "ros")); return 0; }',
        "c#": 'using System;\n\nclass Solution {\n    static int MinDistance(string str1, string str2) {\n        int m = str1.Length, n = str2.Length;\n        int[,] dp = new int[m + 1, n + 1];\n        for (int i = 0; i <= m; i++) dp[i, 0] = i;\n        for (int j = 0; j <= n; j++) dp[0, j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i, j] = str1[i - 1] == str2[j - 1] ? dp[i - 1, j - 1] : 1 + Math.Min(dp[i - 1, j - 1], Math.Min(dp[i - 1, j], dp[i, j - 1]));\n        return dp[m, n];\n    }\n    static void Main() => Console.WriteLine("Edit distance: " + MinDistance("horse", "ros"));\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc minDistance(str1, str2 string) int {\n    m, n := len(str1), len(str2)\n    dp := make([][]int, m+1)\n    for i := range dp { dp[i] = make([]int, n+1); dp[i][0] = i }\n    for j := 0; j <= n; j++ { dp[0][j] = j }\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if str1[i-1] == str2[j-1] { dp[i][j] = dp[i-1][j-1] } else {\n                best := dp[i-1][j]\n                if dp[i][j-1] < best { best = dp[i][j-1] }\n                if dp[i-1][j-1] < best { best = dp[i-1][j-1] }\n                dp[i][j] = 1 + best\n            }\n        }\n    }\n    return dp[m][n]\n}\n\nfunc main() { fmt.Println("Edit distance:", minDistance("horse", "ros")) }',
        rust: 'fn min_distance(str1: &str, str2: &str) -> usize {\n    let (str1, str2) = (str1.as_bytes(), str2.as_bytes());\n    let (m, n) = (str1.len(), str2.len());\n    let mut dp = vec![vec![0; n + 1]; m + 1];\n    for i in 0..=m { dp[i][0] = i; }\n    for j in 0..=n { dp[0][j] = j; }\n    for i in 1..=m {\n        for j in 1..=n {\n            dp[i][j] = if str1[i - 1] == str2[j - 1] { dp[i - 1][j - 1] }\n            else { 1 + dp[i - 1][j].min(dp[i][j - 1]).min(dp[i - 1][j - 1]) };\n        }\n    }\n    dp[m][n]\n}\n\nfn main() { println!("Edit distance: {}", min_distance("horse", "ros")); }',
        swift:
          'func minDistance(_ str1: String, _ str2: String) -> Int {\n    let s1 = Array(str1), s2 = Array(str2)\n    let m = s1.count, n = s2.count\n    var dp = Array(repeating: Array(repeating: 0, count: n + 1), count: m + 1)\n    for i in 0...m { dp[i][0] = i }\n    for j in 0...n { dp[0][j] = j }\n    for i in 1...m {\n        for j in 1...n {\n            dp[i][j] = s1[i-1] == s2[j-1] ? dp[i-1][j-1] : 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\n        }\n    }\n    return dp[m][n]\n}\n\nprint("Edit distance:", minDistance("horse", "ros"))',
        kotlin:
          'fun minDistance(str1: String, str2: String): Int {\n    val m = str1.length; val n = str2.length\n    val dp = Array(m + 1) { IntArray(n + 1) }\n    for (i in 0..m) dp[i][0] = i\n    for (j in 0..n) dp[0][j] = j\n    for (i in 1..m) for (j in 1..n) {\n        dp[i][j] = if (str1[i - 1] == str2[j - 1]) dp[i - 1][j - 1]\n        else 1 + minOf(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    }\n    return dp[m][n]\n}\n\nfun main() = println("Edit distance: ${minDistance("horse", "ros")}")',
        scala:
          'object Main extends App {\n  def minDistance(str1: String, str2: String): Int = {\n    val (m, n) = (str1.length, str2.length)\n    val dp = Array.ofDim[Int](m + 1, n + 1)\n    for (i <- 0 to m) dp(i)(0) = i\n    for (j <- 0 to n) dp(0)(j) = j\n    for (i <- 1 to m; j <- 1 to n) {\n      dp(i)(j) = if (str1(i - 1) == str2(j - 1)) dp(i - 1)(j - 1)\n      else 1 + math.min(dp(i - 1)(j), math.min(dp(i)(j - 1), dp(i - 1)(j - 1)))\n    }\n    dp(m)(n)\n  }\n  println("Edit distance: " + minDistance("horse", "ros"))\n}',
      },
      related: [
        {
          name: "Longest Common Subsequence",
          href: "/algorithms/dynamic_programming/lcs",
        },
        {
          name: "Longest Increasing Subsequence",
          href: "/algorithms/dynamic_programming/lis",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Longest Palindromic Substring",
          href: "/algorithms/strings/longest-palindromic-substring",
        },
      ],
    },
    {
      name: "Matrix Chain Multiplication",
      href: "/algorithms/dynamic_programming/matrix-chain",
      type: "Hard",
      related: [
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Longest Common Subsequence",
          href: "/algorithms/dynamic_programming/lcs",
        },
        {
          name: "Floyd-Warshall Algorithm",
          href: "/algorithms/graphs/floyd-warshall",
        },
        {
          name: "Travelling Salesperson",
          href: "/algorithms/dynamic_programming/tsp",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Matrix Chain Multiplication",
        },
        {
          tag: "p",
          text: "Given a sequence of matrices to multiply together, Matrix Chain Multiplication finds the optimal way to parenthesise the multiplications to minimise the total number of scalar multiplications performed — matrix multiplication is associative, so (AB)C and A(BC) produce the same result matrix, but can require drastically different amounts of computation depending on the matrices' dimensions.",
        },
        {
          tag: "p",
          text: "It's the classic example of interval DP: the state is defined over a CONTIGUOUS RANGE [i, j] of the chain rather than a prefix, and the recurrence works by trying every possible 'split point' k within the range where the final multiplication could occur, recursively combining the optimal cost of the left part [i,k] and right part [k+1,j].",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Optimising the order of operations for a chain of matrix multiplications in numerical computing libraries",
            "Any problem requiring optimal parenthesisation/bracketing of a sequence of associative operations with position-dependent cost",
            "The general template for 'interval DP' problems — many other problems (optimal BST construction, palindrome partitioning cost) follow the exact same [i,j]-with-split-point pattern",
            "Compiler optimisation: choosing the optimal order to evaluate a chain of associative operations to minimise computation cost",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "This algorithm finds the optimal PARENTHESISATION (the order of operations), not the matrix product itself — the actual multiplication still has to be performed afterward according to the discovered optimal order.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n³)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n³)",
          },
          {
            tag: "p",
            text: "The algorithm always evaluates every possible split point for every possible sub-chain length and starting position — there's no early-exit shortcut even for the most favourable matrix dimensions.",
          },
          {
            tag: "ul",
            items: [
              "O(n²) distinct sub-chains [i, j] to compute",
              "Each sub-chain's optimal cost requires trying up to O(n) possible split points k",
              "Total: O(n²) sub-chains × O(n) split points each = O(n³)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n³)",
          },
          {
            tag: "p",
            text: "Every (i, j, k) combination is evaluated exactly once with O(1) work per combination, regardless of the actual matrix dimension values — the algorithm's iteration structure is fixed by n alone.",
          },
          {
            tag: "ul",
            items: [
              "Three nested considerations: chain length (O(n)), starting index i (O(n)), and split point k (O(n)) combine to O(n³) total operations",
              "Each operation is O(1): one multiplication for the cost calculation, one comparison against the running minimum",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n³)",
          },
          {
            tag: "p",
            text: "No matrix dimension configuration increases the cost beyond the fixed triple-nested iteration over chain length, start position, and split point.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n³)",
              "This is one of the standard examples of interval DP's characteristic O(n³) bound, arising from O(n²) states each requiring an O(n) decision",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n²)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n²)",
          },
          {
            tag: "p",
            text: "The DP table stores the optimal cost for every possible sub-chain [i, j], requiring a 2D table of size n × n regardless of the matrix dimensions involved.",
          },
          {
            tag: "ul",
            items: [
              "Cost table: n × n entries — O(n²)",
              "Optional split-point table (for reconstructing the actual parenthesisation): another O(n²)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n²)",
          },
          {
            tag: "p",
            text: "Table size is fixed by the number of matrices n alone — it doesn't depend on the specific dimension values of the matrices being multiplied.",
          },
          {
            tag: "ul",
            items: ["Same O(n²) bound regardless of matrix dimension distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n²)",
          },
          {
            tag: "p",
            text: "No matrix configuration increases space beyond the fixed n × n cost table — this is both the floor and ceiling for the algorithm's memory footprint.",
          },
          {
            tag: "ul",
            items: ["Cost table + split table: O(n²) total, identical across all cases"],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "p",
          text: "Given dimensions array p where matrix i has dimensions p[i-1] × p[i]:",
        },
        {
          tag: "code",
          language: "text",
          text: "function matrixChainOrder(p):                 // p has length n+1 for n matrices\n    n ← length(p) − 1\n    dp ← 2D array of size (n+1) x (n+1), all zero\n\n    for length from 2 to n:                    // chain length being considered\n        for i from 1 to n − length + 1:\n            j ← i + length − 1\n            dp[i][j] ← infinity\n\n            for k from i to j − 1:\n                cost ← dp[i][k] + dp[k+1][j] + p[i-1] * p[k] * p[j]\n                if cost < dp[i][j]:\n                    dp[i][j] ← cost\n                    split[i][j] ← k             // remember where to split, for reconstruction\n\n    return dp[1][n]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define dp[i][j] as 'the minimum number of scalar multiplications needed to compute the product of matrices i through j'.",
            "Base case (implicit): dp[i][i] = 0 — a single matrix needs no multiplication.",
            "Process sub-chains in order of increasing length, since computing dp[i][j] requires dp[i][k] and dp[k+1][j] for sub-chains shorter than [i,j].",
            "For each sub-chain [i, j], try every possible split point k — the position of the LAST multiplication performed when computing this sub-chain's product.",
            "The cost of splitting at k is: the cost to compute the left part (dp[i][k]), plus the cost to compute the right part (dp[k+1][j]), plus the cost of the final multiplication joining them (p[i-1] × p[k] × p[j], based on the resulting matrix dimensions).",
            "Take the minimum cost over all possible split points as dp[i][j], and remember which k achieved it for later reconstruction of the actual parenthesisation.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Optimal substructure: in any valid parenthesisation of matrices i through j, there must be SOME position k where the final (outermost) multiplication occurs, splitting the chain into a left part [i,k] and right part [k+1,j]. Whatever k is chosen, the optimal way to compute each of those two parts independently must itself be optimal — if a cheaper way to compute [i,k] existed, substituting it would only decrease the total cost, contradicting optimality. By trying every possible k and taking the minimum, the algorithm is guaranteed to consider the true optimal split point among all candidates, and by strong induction on chain length, every dp[i][k] and dp[k+1][j] used in that calculation is already correctly computed (since they represent strictly shorter sub-chains processed earlier).",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <climits>\n#include <algorithm>\n\nusing namespace std;\n\nint matrixChainOrder(const vector<int>& p) {\n    int n = p.size();\n    // dp[i][j] stores the min multiplications needed to multiply matrices from i to j\n    vector<vector<int>> dp(n, vector<int>(n, 0));\n\n    // L is the chain length\n    for (int L = 2; L < n; L++) {\n        for (int i = 1; i < n - L + 1; i++) {\n            int j = i + L - 1;\n            dp[i][j] = INT_MAX;\n            for (int k = i; k <= j - 1; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    return dp[1][n - 1];\n}\n\nint main() {\n    // Array representing dimensions of matrices\n    // A is 1x2, B is 2x3, C is 3x4\n    vector<int> arr = {1, 2, 3, 4}; \n    \n    cout << "Minimum number of multiplications is = " << matrixChainOrder(arr) << endl;\n    return 0;\n}',
        python:
          'import sys\n\n\ndef matrix_chain_order(p):\n    n = len(p)\n    # dp[i][j] stores the min multiplications needed to multiply matrices from i to j\n    dp = [[0] * n for _ in range(n)]\n\n    # length is the chain length\n    for length in range(2, n):\n        for i in range(1, n - length + 1):\n            j = i + length - 1\n            dp[i][j] = sys.maxsize\n            for k in range(i, j):\n                cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j]\n                if cost < dp[i][j]:\n                    dp[i][j] = cost\n\n    return dp[1][n - 1]\n\n\nif __name__ == "__main__":\n    # Array representing dimensions of matrices\n    # A is 1x2, B is 2x3, C is 3x4\n    arr = [1, 2, 3, 4]\n\n    print(f"Minimum number of multiplications is = {matrix_chain_order(arr)}")',
        java: 'public class Main {\n    public static int matrixChainOrder(int[] p) {\n        int n = p.length;\n        int[][] dp = new int[n][n];\n\n        for (int len = 2; len < n; len++) {\n            for (int i = 1; i < n - len + 1; i++) {\n                int j = i + len - 1;\n                dp[i][j] = Integer.MAX_VALUE;\n                for (int k = i; k <= j - 1; k++) {\n                    int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];\n                    if (cost < dp[i][j]) {\n                        dp[i][j] = cost;\n                    }\n                }\n            }\n        }\n        return dp[1][n - 1];\n    }\n\n    public static void main(String[] args) {\n        // A is 1x2, B is 2x3, C is 3x4\n        int[] arr = {1, 2, 3, 4};\n\n        System.out.println("Minimum number of multiplications is = " + matrixChainOrder(arr));\n    }\n}',
        js: 'function matrixChainOrder(p) {\n    const n = p.length;\n    const dp = Array.from({ length: n }, () => new Array(n).fill(0));\n\n    for (let len = 2; len < n; len++) {\n        for (let i = 1; i < n - len + 1; i++) {\n            const j = i + len - 1;\n            dp[i][j] = Infinity;\n            for (let k = i; k <= j - 1; k++) {\n                const cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    return dp[1][n - 1];\n}\n\n// A is 1x2, B is 2x3, C is 3x4\nconst arr = [1, 2, 3, 4];\n\nconsole.log("Minimum number of multiplications is =", matrixChainOrder(arr));',
        c: '#include <stdio.h>\n#include <limits.h>\n\nint matrixChainOrder(int* p, int n) {\n    int dp[10][10] = {0};\n\n    for (int len = 2; len < n; len++) {\n        for (int i = 1; i < n - len + 1; i++) {\n            int j = i + len - 1;\n            dp[i][j] = INT_MAX;\n            for (int k = i; k <= j - 1; k++) {\n                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    return dp[1][n - 1];\n}\n\nint main() {\n    // A is 1x2, B is 2x3, C is 3x4\n    int arr[] = {1, 2, 3, 4};\n    int n = 4;\n\n    printf("Minimum number of multiplications is = %d\\n", matrixChainOrder(arr, n));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int MatrixChainOrder(int[] p) {\n        int n = p.Length;\n        int[,] dp = new int[n, n];\n\n        for (int len = 2; len < n; len++) {\n            for (int i = 1; i < n - len + 1; i++) {\n                int j = i + len - 1;\n                dp[i, j] = int.MaxValue;\n                for (int k = i; k <= j - 1; k++) {\n                    int cost = dp[i, k] + dp[k + 1, j] + p[i - 1] * p[k] * p[j];\n                    if (cost < dp[i, j]) {\n                        dp[i, j] = cost;\n                    }\n                }\n            }\n        }\n        return dp[1, n - 1];\n    }\n\n    static void Main() {\n        // A is 1x2, B is 2x3, C is 3x4\n        int[] arr = { 1, 2, 3, 4 };\n\n        Console.WriteLine($"Minimum number of multiplications is = {MatrixChainOrder(arr)}");\n    }\n}',
        swift:
          'func matrixChainOrder(_ p: [Int]) -> Int {\n    let n = p.count\n    var dp = Array(repeating: Array(repeating: 0, count: n), count: n)\n\n    for length in 2..<n {\n        for i in 1...(n - length) {\n            let j = i + length - 1\n            dp[i][j] = Int.max\n            for k in i..<j {\n                let cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j]\n                if cost < dp[i][j] {\n                    dp[i][j] = cost\n                }\n            }\n        }\n    }\n    return dp[1][n - 1]\n}\n\n// A is 1x2, B is 2x3, C is 3x4\nlet arr = [1, 2, 3, 4]\n\nprint("Minimum number of multiplications is = \\(matrixChainOrder(arr))")',
        kotlin:
          'fun matrixChainOrder(p: IntArray): Int {\n    val n = p.size\n    val dp = Array(n) { IntArray(n) }\n\n    for (len in 2 until n) {\n        for (i in 1..(n - len)) {\n            val j = i + len - 1\n            dp[i][j] = Int.MAX_VALUE\n            for (k in i until j) {\n                val cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j]\n                if (cost < dp[i][j]) {\n                    dp[i][j] = cost\n                }\n            }\n        }\n    }\n    return dp[1][n - 1]\n}\n\nfun main() {\n    // A is 1x2, B is 2x3, C is 3x4\n    val arr = intArrayOf(1, 2, 3, 4)\n\n    println("Minimum number of multiplications is = ${matrixChainOrder(arr)}")\n}',
        scala:
          'object Main extends App {\n    def matrixChainOrder(p: Array[Int]): Int = {\n        val n = p.length\n        val dp = Array.ofDim[Int](n, n)\n\n        for (len <- 2 until n) {\n            for (i <- 1 to (n - len)) {\n                val j = i + len - 1\n                dp(i)(j) = Int.MaxValue\n                for (k <- i until j) {\n                    val cost = dp(i)(k) + dp(k + 1)(j) + p(i - 1) * p(k) * p(j)\n                    if (cost < dp(i)(j)) {\n                        dp(i)(j) = cost\n                    }\n                }\n            }\n        }\n        dp(1)(n - 1)\n    }\n\n    // A is 1x2, B is 2x3, C is 3x4\n    val arr = Array(1, 2, 3, 4)\n\n    println(s"Minimum number of multiplications is = ${matrixChainOrder(arr)}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "math"\n)\n\nfunc matrixChainOrder(p []int) int {\n    n := len(p)\n    dp := make([][]int, n)\n    for i := range dp {\n        dp[i] = make([]int, n)\n    }\n\n    for length := 2; length < n; length++ {\n        for i := 1; i <= n-length; i++ {\n            j := i + length - 1\n            dp[i][j] = math.MaxInt32\n            for k := i; k < j; k++ {\n                cost := dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]\n                if cost < dp[i][j] {\n                    dp[i][j] = cost\n                }\n            }\n        }\n    }\n    return dp[1][n-1]\n}\n\nfunc main() {\n    // A is 1x2, B is 2x3, C is 3x4\n    arr := []int{1, 2, 3, 4}\n\n    fmt.Println("Minimum number of multiplications is =", matrixChainOrder(arr))\n}',
        rust: 'fn matrix_chain_order(p: &[i64]) -> i64 {\n    let n = p.len();\n    let mut dp = vec![vec![0i64; n]; n];\n\n    for length in 2..n {\n        for i in 1..=(n - length) {\n            let j = i + length - 1;\n            dp[i][j] = i64::MAX;\n            for k in i..j {\n                let cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];\n                if cost < dp[i][j] {\n                    dp[i][j] = cost;\n                }\n            }\n        }\n    }\n    dp[1][n - 1]\n}\n\nfn main() {\n    // A is 1x2, B is 2x3, C is 3x4\n    let arr = vec![1i64, 2, 3, 4];\n\n    println!("Minimum number of multiplications is = {}", matrix_chain_order(&arr));\n}',
      },
    },
    {
      name: "Travelling Salesperson",
      href: "/algorithms/dynamic_programming/tsp",
      type: "Hard",
      related: [
        {
          name: "Floyd-Warshall Algorithm",
          href: "/algorithms/graphs/floyd-warshall",
        },
        {
          name: "Matrix Chain Multiplication",
          href: "/algorithms/dynamic_programming/matrix-chain",
        },
        {
          name: "Subsets",
          href: "/algorithms/recursion/subsets",
        },
        {
          name: "Counting Bits",
          href: "/algorithms/bit_manipulation/counting-bits",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Travelling Salesperson Problem (Held-Karp DP)",
        },
        {
          tag: "p",
          text: "The Travelling Salesperson Problem (TSP) asks for the shortest possible route that visits every city in a given set exactly once and returns to the starting city. It is NP-hard — no known algorithm solves it in polynomial time, and it's widely believed none exists. The naive brute-force approach checks all (n-1)! possible permutations of cities, but the Held-Karp dynamic programming algorithm (1962) improves this dramatically to O(2ⁿ · n²) by exploiting overlapping subproblems in the permutation structure.",
        },
        {
          tag: "p",
          text: "The key insight is the state: instead of tracking which SPECIFIC sequence of cities has been visited (which would require remembering full permutations), Held-Karp tracks only the SET of visited cities (as a bitmask) and the current city — since the optimal cost to finish the tour only depends on those two facts, not on the exact order the visited cities were reached in.",
        },
        {
          tag: "p",
          text: "The implementation below uses top-down memoization (a recursive function with a cache) rather than bottom-up tabulation — both express exactly the same recurrence and share the identical O(2ⁿ · n²) time bound, since memoization is simply tabulation computed lazily, on demand, via the call stack instead of via explicit nested loops in a fixed fill order.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Exact TSP solutions for small instances (Held-Karp is practical up to roughly n ≈ 20, after which the exponential 2ⁿ term becomes prohibitive even with the DP speedup)",
            "Vehicle routing, circuit board drilling path optimisation, and other genuine 'visit every point once, minimise total travel' problems at small scale",
            "Understanding bitmask DP — the state-as-bitmask technique used here generalises to many other 'subset of items processed so far' problems",
            "For larger n, this exact approach is impractical — approximation algorithms (nearest neighbor, Christofides) or metaheuristics (genetic algorithms, simulated annealing) are used instead",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "O(2ⁿ · n²) is still exponential — Held-Karp is a major improvement over brute force's O(n!), but it does NOT make TSP tractable for large n. At n=25, 2²⁵ ≈ 33 million states already strains practical memory and time limits.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(2ⁿ · n²)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(2ⁿ · n²)",
          },
          {
            tag: "p",
            text: "The algorithm always computes every (visited-set, current-city) state regardless of the specific distances between cities — there's no early-exit shortcut even for the most geometrically favourable city arrangement.",
          },
          {
            tag: "ul",
            items: [
              "2ⁿ possible subsets of visited cities × n possible 'current city' values = O(2ⁿ · n) distinct states",
              "Each state's computation tries up to n possible 'next city' transitions: O(n) per state",
              "Total: O(2ⁿ · n) states × O(n) work each = O(2ⁿ · n²)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(2ⁿ · n²)",
          },
          {
            tag: "p",
            text: "Every reachable (subset, city) state is computed exactly once with the same fixed amount of work, regardless of the specific distance values between cities — only the FINAL chosen route changes with different distances, not the number of states examined.",
          },
          {
            tag: "ul",
            items: [
              "O(2ⁿ · n) states, each requiring O(n) work to consider all possible transitions: O(2ⁿ · n²) total",
              "No input distribution changes this fixed state-space structure",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(2ⁿ · n²)",
          },
          {
            tag: "p",
            text: "No city configuration increases the cost beyond the fixed bitmask-state-space exploration — this is simultaneously the best, average, and worst case, since every possible subset must be considered to guarantee the global optimum.",
          },
          {
            tag: "ul",
            items: [
              "O(2ⁿ · n²) holds unconditionally",
              "This is a dramatic improvement over brute force's O(n!) (for n=20: 2²⁰·400 ≈ 4×10⁸ vs. 20! ≈ 2.4×10¹⁸), but remains exponential and therefore intractable for large n",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(2ⁿ · n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(2ⁿ · n)",
          },
          {
            tag: "p",
            text: "The memoization table must store the optimal cost for every (visited-subset, current-city) combination, requiring space proportional to the full state space regardless of input.",
          },
          {
            tag: "ul",
            items: ["Memo table: 2ⁿ subsets × n possible current cities = O(2ⁿ · n) entries"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(2ⁿ · n)",
          },
          {
            tag: "p",
            text: "Table size is fixed by the number of cities n alone, since every possible subset must have storage allocated regardless of the actual distances between cities.",
          },
          {
            tag: "ul",
            items: ["Same O(2ⁿ · n) bound regardless of distance value distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(2ⁿ · n)",
          },
          {
            tag: "p",
            text: "No city configuration changes the table size — it's fixed entirely by n, identical across all cases.",
          },
          {
            tag: "ul",
            items: [
              "O(2ⁿ · n) for the full state table",
              "This exponential space requirement is the practical memory bottleneck that limits Held-Karp to roughly n ≤ 20 on typical hardware, even before considering the exponential time cost",
              "The recursive memoized version shown in code additionally uses O(n) call-stack depth, a lower-order term that doesn't change the overall O(2ⁿ · n) classification",
            ],
          },
        ],
      },
      pseudoCodeandStepexplanation: [
        {
          tag: "h1",
          text: "Pseudocode & Step-by-Step Explanation",
        },
        {
          tag: "p",
          text: "Held-Karp bitmask DP, expressed as top-down memoization starting from city 0. tsp(mask, pos) returns the minimum cost to complete a tour, having already visited exactly the cities in 'mask' and currently standing at city 'pos':",
        },
        {
          tag: "code",
          language: "text",
          text: "function tsp(mask, pos, n, dist, memo):\n    if mask == (1 << n) − 1:\n        return dist[pos][0]              // all cities visited — return home to city 0\n\n    if memo[mask][pos] is not empty:\n        return memo[mask][pos]           // already solved this exact state\n\n    best ← infinity\n    for city from 0 to n − 1:\n        if mask does not have bit 'city' set:      // city not yet visited\n            candidate ← dist[pos][city] + tsp(mask | (1 << city), city, n, dist, memo)\n            best ← min(best, candidate)\n\n    memo[mask][pos] ← best\n    return best\n\n// Initial call: tsp(1, 0, n, dist, memo)   — mask=1 means only city 0 is visited",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Define tsp(mask, pos) as 'the minimum cost to visit every remaining unvisited city exactly once and return to city 0, given that the cities in mask have already been visited and the tour is currently at city pos'.",
            "Base case: once every bit in mask is set (mask equals (1 << n) − 1, meaning all n cities have been visited), the only remaining step is the direct return trip from pos back to the start, city 0.",
            "Before doing any work, check the memo table — if this exact (mask, pos) state has already been solved, return the cached answer immediately rather than recomputing it.",
            "Otherwise, try visiting every currently-unvisited city next: for each candidate city, compute the cost of travelling there plus the optimal cost of completing the tour from that new state (recursively).",
            "Take the minimum over all these candidate next-city choices, cache it in the memo table for this (mask, pos) state, and return it.",
            "The overall answer is the initial call tsp(1, 0, ...), starting with only city 0 marked visited (mask = 1, since bit 0 is set) and the tour currently positioned at city 0.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The crucial insight enabling this DP is that the future of the tour (which unvisited cities remain to be visited, and how to visit them optimally) depends ONLY on the current city and the SET of cities already visited — not on the specific order in which they were visited. This means many different permutations that happen to visit the same set of cities and end at the same city are correctly collapsed into a single state, which is exactly what eliminates the (n-1)! redundancy of brute force. By induction on the number of unset bits in mask (equivalently, the number of cities remaining to be visited), tsp(mask, pos) is correctly computed as the minimum over all valid ways to complete the tour from that exact state, since every recursive call it makes operates on a state with strictly more visited cities (a strictly 'smaller' remaining problem), guaranteeing the recursion terminates and that every subproblem it depends on is itself already correctly solved by the same inductive argument. The memo table guarantees each of the O(2ⁿ · n) distinct states is solved exactly once, regardless of how many different paths in the recursion tree would otherwise reach it.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <climits>\n#include <algorithm>\n\nusing namespace std;\n\nconst int INF = 1e9;\n\nint tsp(int mask, int pos, int n, const vector<vector<int>>& dist, vector<vector<int>>& dp) {\n    // If all cities have been visited, return cost to go back to the starting city (0)\n    if (mask == (1 << n) - 1) {\n        return dist[pos][0];\n    }\n    \n    if (dp[mask][pos] != -1) {\n        return dp[mask][pos];\n    }\n\n    int ans = INF;\n    for (int city = 0; city < n; city++) {\n        // If the city has not been visited yet\n        if ((mask & (1 << city)) == 0) {\n            int newAns = dist[pos][city] + tsp(mask | (1 << city), city, n, dist, dp);\n            ans = min(ans, newAns);\n        }\n    }\n    return dp[mask][pos] = ans;\n}\n\nint main() {\n    int n = 4;\n    // Distance matrix where dist[i][j] is distance from city i to j\n    vector<vector<int>> dist = {\n        {0, 10, 15, 20},\n        {10, 0, 35, 25},\n        {15, 35, 0, 30},\n        {20, 25, 30, 0}\n    };\n    \n    // dp array initialized to -1\n    // Size is 2^n for rows (bitmask) and n for columns\n    vector<vector<int>> dp(1 << n, vector<int>(n, -1));\n\n    // Start at city 0, mask is 1 (city 0 visited)\n    cout << "Minimum cost of Travelling Salesperson = " << tsp(1, 0, n, dist, dp) << endl;\n    return 0;\n}',
        python:
          'def tsp(mask, pos, n, dist, memo):\n    # If all cities have been visited, return cost to go back to the starting city (0)\n    if mask == (1 << n) - 1:\n        return dist[pos][0]\n\n    if memo[mask][pos] != -1:\n        return memo[mask][pos]\n\n    best = float(\'inf\')\n    for city in range(n):\n        # If the city has not been visited yet\n        if not (mask & (1 << city)):\n            candidate = dist[pos][city] + tsp(mask | (1 << city), city, n, dist, memo)\n            best = min(best, candidate)\n\n    memo[mask][pos] = best\n    return best\n\n\nif __name__ == "__main__":\n    n = 4\n    # Distance matrix where dist[i][j] is distance from city i to j\n    dist = [\n        [0, 10, 15, 20],\n        [10, 0, 35, 25],\n        [15, 35, 0, 30],\n        [20, 25, 30, 0],\n    ]\n\n    memo = [[-1] * n for _ in range(1 << n)]\n\n    # Start at city 0, mask is 1 (city 0 visited)\n    print(f"Minimum cost of Travelling Salesperson = {tsp(1, 0, n, dist, memo)}")',
        java: 'public class Main {\n    static final int INF = Integer.MAX_VALUE / 2;\n\n    static int tsp(int mask, int pos, int n, int[][] dist, int[][] dp) {\n        if (mask == (1 << n) - 1) {\n            return dist[pos][0];\n        }\n\n        if (dp[mask][pos] != -1) {\n            return dp[mask][pos];\n        }\n\n        int ans = INF;\n        for (int city = 0; city < n; city++) {\n            if ((mask & (1 << city)) == 0) {\n                int newAns = dist[pos][city] + tsp(mask | (1 << city), city, n, dist, dp);\n                ans = Math.min(ans, newAns);\n            }\n        }\n        return dp[mask][pos] = ans;\n    }\n\n    public static void main(String[] args) {\n        int n = 4;\n        int[][] dist = {\n            {0, 10, 15, 20},\n            {10, 0, 35, 25},\n            {15, 35, 0, 30},\n            {20, 25, 30, 0}\n        };\n\n        int[][] dp = new int[1 << n][n];\n        for (int[] row : dp) java.util.Arrays.fill(row, -1);\n\n        System.out.println("Minimum cost of Travelling Salesperson = " + tsp(1, 0, n, dist, dp));\n    }\n}',
        js: 'function tsp(mask, pos, n, dist, memo) {\n    if (mask === (1 << n) - 1) {\n        return dist[pos][0];\n    }\n\n    if (memo[mask][pos] !== -1) {\n        return memo[mask][pos];\n    }\n\n    let best = Infinity;\n    for (let city = 0; city < n; city++) {\n        if ((mask & (1 << city)) === 0) {\n            const candidate = dist[pos][city] + tsp(mask | (1 << city), city, n, dist, memo);\n            best = Math.min(best, candidate);\n        }\n    }\n\n    memo[mask][pos] = best;\n    return best;\n}\n\nconst n = 4;\nconst dist = [\n    [0, 10, 15, 20],\n    [10, 0, 35, 25],\n    [15, 35, 0, 30],\n    [20, 25, 30, 0],\n];\n\nconst memo = Array.from({ length: 1 << n }, () => new Array(n).fill(-1));\n\nconsole.log("Minimum cost of Travelling Salesperson =", tsp(1, 0, n, dist, memo));',
        c: '#include <stdio.h>\n#include <limits.h>\n\n#define N 4\n#define INF (INT_MAX / 2)\n\nint dist[N][N] = {\n    {0, 10, 15, 20},\n    {10, 0, 35, 25},\n    {15, 35, 0, 30},\n    {20, 25, 30, 0}\n};\nint dp[1 << N][N];\n\nint min(int a, int b) {\n    return (a < b) ? a : b;\n}\n\nint tsp(int mask, int pos) {\n    if (mask == (1 << N) - 1) {\n        return dist[pos][0];\n    }\n\n    if (dp[mask][pos] != -1) {\n        return dp[mask][pos];\n    }\n\n    int ans = INF;\n    for (int city = 0; city < N; city++) {\n        if ((mask & (1 << city)) == 0) {\n            int newAns = dist[pos][city] + tsp(mask | (1 << city), city);\n            ans = min(ans, newAns);\n        }\n    }\n    return dp[mask][pos] = ans;\n}\n\nint main() {\n    for (int i = 0; i < (1 << N); i++) {\n        for (int j = 0; j < N; j++) {\n            dp[i][j] = -1;\n        }\n    }\n\n    printf("Minimum cost of Travelling Salesperson = %d\\n", tsp(1, 0));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    const int INF = int.MaxValue / 2;\n\n    static int Tsp(int mask, int pos, int n, int[,] dist, int[,] dp) {\n        if (mask == (1 << n) - 1) {\n            return dist[pos, 0];\n        }\n\n        if (dp[mask, pos] != -1) {\n            return dp[mask, pos];\n        }\n\n        int ans = INF;\n        for (int city = 0; city < n; city++) {\n            if ((mask & (1 << city)) == 0) {\n                int newAns = dist[pos, city] + Tsp(mask | (1 << city), city, n, dist, dp);\n                ans = Math.Min(ans, newAns);\n            }\n        }\n        return dp[mask, pos] = ans;\n    }\n\n    static void Main() {\n        int n = 4;\n        int[,] dist = {\n            { 0, 10, 15, 20 },\n            { 10, 0, 35, 25 },\n            { 15, 35, 0, 30 },\n            { 20, 25, 30, 0 }\n        };\n\n        int[,] dp = new int[1 << n, n];\n        for (int i = 0; i < (1 << n); i++)\n            for (int j = 0; j < n; j++)\n                dp[i, j] = -1;\n\n        Console.WriteLine($"Minimum cost of Travelling Salesperson = {Tsp(1, 0, n, dist, dp)}");\n    }\n}',
        swift:
          'let n = 4\nlet dist = [\n    [0, 10, 15, 20],\n    [10, 0, 35, 25],\n    [15, 35, 0, 30],\n    [20, 25, 30, 0]\n]\nvar memo = Array(repeating: Array(repeating: -1, count: n), count: 1 << n)\n\nfunc tsp(_ mask: Int, _ pos: Int) -> Int {\n    if mask == (1 << n) - 1 {\n        return dist[pos][0]\n    }\n\n    if memo[mask][pos] != -1 {\n        return memo[mask][pos]\n    }\n\n    var best = Int.max / 2\n    for city in 0..<n {\n        if mask & (1 << city) == 0 {\n            let candidate = dist[pos][city] + tsp(mask | (1 << city), city)\n            best = min(best, candidate)\n        }\n    }\n\n    memo[mask][pos] = best\n    return best\n}\n\nprint("Minimum cost of Travelling Salesperson = \\(tsp(1, 0))")',
        kotlin:
          'val n = 4\nval dist = arrayOf(\n    intArrayOf(0, 10, 15, 20),\n    intArrayOf(10, 0, 35, 25),\n    intArrayOf(15, 35, 0, 30),\n    intArrayOf(20, 25, 30, 0)\n)\nval memo = Array(1 shl n) { IntArray(n) { -1 } }\n\nfun tsp(mask: Int, pos: Int): Int {\n    if (mask == (1 shl n) - 1) {\n        return dist[pos][0]\n    }\n\n    if (memo[mask][pos] != -1) {\n        return memo[mask][pos]\n    }\n\n    var best = Int.MAX_VALUE / 2\n    for (city in 0 until n) {\n        if (mask and (1 shl city) == 0) {\n            val candidate = dist[pos][city] + tsp(mask or (1 shl city), city)\n            best = minOf(best, candidate)\n        }\n    }\n\n    memo[mask][pos] = best\n    return best\n}\n\nfun main() {\n    println("Minimum cost of Travelling Salesperson = ${tsp(1, 0)}")\n}',
        scala:
          'object Main extends App {\n    val n = 4\n    val dist = Array(\n        Array(0, 10, 15, 20),\n        Array(10, 0, 35, 25),\n        Array(15, 35, 0, 30),\n        Array(20, 25, 30, 0)\n    )\n    val memo = Array.fill(1 << n, n)(-1)\n\n    def tsp(mask: Int, pos: Int): Int = {\n        if (mask == (1 << n) - 1) {\n            return dist(pos)(0)\n        }\n\n        if (memo(mask)(pos) != -1) {\n            return memo(mask)(pos)\n        }\n\n        var best = Int.MaxValue / 2\n        for (city <- 0 until n) {\n            if ((mask & (1 << city)) == 0) {\n                val candidate = dist(pos)(city) + tsp(mask | (1 << city), city)\n                best = math.min(best, candidate)\n            }\n        }\n\n        memo(mask)(pos) = best\n        best\n    }\n\n    println(s"Minimum cost of Travelling Salesperson = ${tsp(1, 0)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nvar n = 4\nvar dist = [][]int{\n    {0, 10, 15, 20},\n    {10, 0, 35, 25},\n    {15, 35, 0, 30},\n    {20, 25, 30, 0},\n}\nvar memo [][]int\n\nfunc minInt(a, b int) int {\n    if a < b {\n        return a\n    }\n    return b\n}\n\nfunc tsp(mask, pos int) int {\n    if mask == (1<<n)-1 {\n        return dist[pos][0]\n    }\n\n    if memo[mask][pos] != -1 {\n        return memo[mask][pos]\n    }\n\n    best := 1 << 30\n    for city := 0; city < n; city++ {\n        if mask&(1<<city) == 0 {\n            candidate := dist[pos][city] + tsp(mask|(1<<city), city)\n            best = minInt(best, candidate)\n        }\n    }\n\n    memo[mask][pos] = best\n    return best\n}\n\nfunc main() {\n    memo = make([][]int, 1<<n)\n    for i := range memo {\n        memo[i] = make([]int, n)\n        for j := range memo[i] {\n            memo[i][j] = -1\n        }\n    }\n\n    fmt.Println("Minimum cost of Travelling Salesperson =", tsp(1, 0))\n}',
        rust: 'use std::collections::HashMap;\n\nfn tsp(mask: u32, pos: usize, n: usize, dist: &Vec<Vec<i32>>, memo: &mut HashMap<(u32, usize), i32>) -> i32 {\n    if mask == (1 << n) - 1 {\n        return dist[pos][0];\n    }\n\n    if let Some(&cached) = memo.get(&(mask, pos)) {\n        return cached;\n    }\n\n    let mut best = i32::MAX / 2;\n    for city in 0..n {\n        if mask & (1 << city) == 0 {\n            let candidate = dist[pos][city] + tsp(mask | (1 << city), city, n, dist, memo);\n            best = best.min(candidate);\n        }\n    }\n\n    memo.insert((mask, pos), best);\n    best\n}\n\nfn main() {\n    let n = 4;\n    let dist = vec![\n        vec![0, 10, 15, 20],\n        vec![10, 0, 35, 25],\n        vec![15, 35, 0, 30],\n        vec![20, 25, 30, 0],\n    ];\n\n    let mut memo: HashMap<(u32, usize), i32> = HashMap::new();\n\n    println!("Minimum cost of Travelling Salesperson = {}", tsp(1, 0, n, &dist, &mut memo));\n}',
      },
    },
  ],
  desc: "Memoization, tabulation, state transitions, and 1D/2D DP problems",
  complexity: "O(n) - O(2ⁿ)",
  featured: true,
};

export default DYNAMIC_PROGRAMMING_SECTION;

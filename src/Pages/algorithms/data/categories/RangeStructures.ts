const RANGE_STRUCTURES_SECTION = {
  name: "Range Structures",
  href: "/algorithms/range_structures",
  iconId: "RangeStructures",
  hoverIconId: "RangeStructures",
  about: [
    {
      tag: "h1",
      text: "Range Query Structures",
    },
    {
      tag: "p",
      text: "With a plain Prefix Sum array, you can answer 'what is the sum from index L to R?' in O(1)—until a single array element changes, forcing you to rebuild the entire prefix array in O(n). Range Query Structures solve the tension between fast range queries and fast updates.",
    },
    {
      tag: "p",
      text: "Each structure in this section represents a different engineering sweet spot: Fenwick Trees (BIT) give compact, blazing-fast O(log n) prefix sums and point updates in 15 lines of code; Square Root Decomposition trades log n for dead-simple O(sqrt(n)) block logic; Sparse Tables deliver O(1) static range min/max/GCD queries; and Segment Trees are the Swiss Army knife handling almost any associative query and range update in O(log n).",
    },
    {
      tag: "h2",
      text: "Range Structures roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Fenwick Tree (BIT)](/algorithms/range_structures/fenwick)",
          "Medium",
          "Use lowest-set-bit jumps (i & -i) for compact O(log n) prefix sums and point updates",
          "O(log n)",
          "O(n)",
        ],
        [
          "[Square Root Decomposition](/algorithms/range_structures/sqrt-decomp)",
          "Hard",
          "Split into sqrt(n) blocks for simple O(sqrt(n)) range queries and updates",
          "O(√n)",
          "O(√n)",
        ],
        [
          "[Sparse Table](/algorithms/range_structures/sparse-table)",
          "Hard",
          "Precompute power-of-two intervals for O(1) idempotent range queries (RMQ/GCD)",
          "O(n log n) build / O(1) query",
          "O(n log n)",
        ],
        [
          "[Segment Tree](/algorithms/range_structures/segment-tree)",
          "Hard",
          "Maintain a binary tree of interval aggregates for O(log n) arbitrary range queries & updates",
          "O(log n) query/update",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Pick the simplest structure that fits: immutable array + min/max/GCD → Sparse Table; point update + sum → Fenwick Tree; arbitrary range query or lazy range update → Segment Tree.",
    },
  ],
  items: [
    {
      name: "Fenwick Tree (BIT)",
      href: "/algorithms/range_structures/fenwick",
      type: "Medium",
      related: [
        {
          name: "Segment Tree",
          href: "/algorithms/range_structures/segment-tree",
        },
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
        {
          name: "Square Root Decomposition",
          href: "/algorithms/range_structures/sqrt-decomp",
        },
        {
          name: "Counting Bits",
          href: "/algorithms/bit_manipulation/counting-bits",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Fenwick Tree (Binary Indexed Tree)",
        },
        {
          tag: "p",
          text: "A Fenwick Tree, devised by Peter Fenwick in 1994, answers prefix-sum queries (and, with a small extension, arbitrary range-sum queries via subtraction) and supports point updates, both in O(log n) — achieving the same asymptotic bounds as a Segment Tree for this specific class of operations, but with a notably simpler implementation: no explicit tree structure, no recursion required, just a single array and one bit-level trick.",
        },
        {
          tag: "p",
          text: "The entire mechanism rests on a single identity: i & (-i) isolates the LOWEST SET BIT of i (the same bit-clearing family of tricks covered in the Bit Manipulation section). Each index i in the Fenwick array is made 'responsible for' a range of the original array whose length is exactly that lowest-set-bit value — this clever, implicit range assignment is what allows both updates and prefix-sum queries to be computed by repeatedly jumping between indices using exactly this one bitwise operation, with no explicit tree traversal needed.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Range-sum queries (or any operation expressible via prefix sums and subtraction) on an array that also needs point updates — the standard, simplest choice for 'sum of range [l, r], with point updates' specifically",
            "Counting inversions in an array (a classic application: process elements and use Fenwick Tree to count, in O(log n) per element, how many already-processed elements are less than the current one)",
            "Competitive programming, where Fenwick Tree's much shorter and simpler implementation (compared to a full Segment Tree) is frequently preferred whenever the problem's operation fits its invertible-aggregate model",
            "As a strict subset of Segment Tree's capability: any problem solvable by Fenwick Tree is also solvable by Segment Tree, but not vice versa (Segment Tree also handles non-invertible operations like min/max, which Fenwick Tree's prefix-subtraction trick cannot)",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Fenwick Tree's range-query trick (rangeSum(l, r) = prefixSum(r) − prefixSum(l−1)) only works for INVERTIBLE operations like sum, where subtraction correctly 'removes' a sub-range's contribution — it does NOT work for min, max, or GCD, which have no inverse operation; use a Segment Tree for those instead.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "If the queried prefix-sum index has very few set bits in its binary representation (e.g. index 1, which is just a single bit), the query loop terminates after very few iterations.",
          },
          {
            tag: "ul",
            items: [
              "Index with a single set bit (e.g. a power of 2): as few as 1 iteration — O(1)",
              "This is a favourable-input case, not the general bound",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(log n)",
          },
          {
            tag: "p",
            text: "Both query and update repeatedly jump between indices using the lowest-set-bit operation, and the number of jumps is bounded by the number of bits in the index, which is O(log n).",
          },
          {
            tag: "ul",
            items: [
              "Query (prefix sum up to index i): repeatedly subtract the lowest set bit (i ← i − (i & −i)) until reaching 0, accumulating the value at each visited index — bounded by O(log n) jumps, since each jump clears at least one bit",
              "Update (add a value at index i): repeatedly add the lowest set bit (i ← i + (i & −i)) until exceeding n, updating the value at each visited index — also bounded by O(log n) jumps",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(log n)",
          },
          {
            tag: "p",
            text: "If the index has the maximum possible number of set bits (e.g. all 1s in binary, like 0b1111), both the query and update loops must perform the maximum number of jumps before terminating.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: O(log n) jumps, bounded by the bit-width of n",
              "This guaranteed bound (no adversarial index degrades it beyond O(log n)) matches Segment Tree's bound for the same class of operations, with a notably simpler implementation",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n)",
          },
          {
            tag: "p",
            text: "The Fenwick array always requires exactly n+1 entries (typically using 1-indexing for the bit-trick to work cleanly), regardless of the specific values stored.",
          },
          {
            tag: "ul",
            items: ["Fenwick array: O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the original array's length alone — notably smaller in practice than a Segment Tree's conventional 4n allocation, despite both being O(n) asymptotically.",
          },
          {
            tag: "ul",
            items: [
              "Same O(n) bound regardless of value distribution, with a smaller constant factor than the typical Segment Tree implementation",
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
            text: "No input array configuration increases space beyond the fixed n+1-entry array — this is both the floor and ceiling for the structure's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — a meaningful practical advantage over Segment Tree's larger constant factor, while matching its asymptotic class",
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
          text: "function update(tree, n, index, delta):     // index is 1-based\n    while index <= n:\n        tree[index] ← tree[index] + delta\n        index ← index + (index & −index)      // jump to the next responsible index\n\nfunction prefixSum(tree, index):              // sum of elements [1, index]\n    sum ← 0\n    while index > 0:\n        sum ← sum + tree[index]\n        index ← index − (index & −index)       // jump to the next contributing index\n    return sum\n\nfunction rangeSum(tree, left, right):          // sum of elements [left, right], 1-based\n    return prefixSum(tree, right) − prefixSum(tree, left − 1)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "update(index, delta): starting at the given index, repeatedly add delta to tree[index], then jump to the NEXT index that's also responsible for covering this position, computed via index + (index & −index) — continue until exceeding the array bounds.",
            "prefixSum(index): starting at the given index, repeatedly add tree[index] to a running sum, then jump DOWN to the next index that contributes to this prefix, computed via index − (index & −index) — continue until reaching 0.",
            "The two jump directions (adding vs. subtracting the lowest set bit) are deliberately opposite: update propagates UPWARD to every ancestor range that includes this position, while query walks DOWNWARD, accumulating contributions from a decreasing sequence of ranges that together exactly cover [1, index].",
            "rangeSum(left, right): compute the prefix sum up to 'right', then subtract the prefix sum up to 'left − 1' — since prefix sums are simple cumulative totals, subtracting removes exactly the unwanted portion, exactly like the basic Prefix Sum technique covered in the Arrays section.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Each Fenwick array index i is implicitly responsible for covering exactly the range of original-array positions [i − (i & −i) + 1, i] — a range whose length is precisely i's lowest set bit value, a consequence of how binary representations decompose. The update operation's upward-jumping sequence (i ← i + (i & −i)) correctly visits every Fenwick index whose RESPONSIBLE RANGE includes the updated position, since adding the lowest set bit is exactly the operation that finds the next index whose range extends to cover the current one. The prefixSum operation's downward-jumping sequence correctly decomposes the range [1, index] into a small number of DISJOINT, non-overlapping Fenwick-responsible ranges whose union exactly equals [1, index] — this decomposition is guaranteed unique and complete because subtracting the lowest set bit at each step is exactly equivalent to peeling off the binary representation of 'index' one set bit at a time, and any positive integer's binary representation has a unique decomposition into its set bits.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> bit;\nint n;\n\nvoid update(int idx, int val) {\n    for (; idx <= n; idx += idx & -idx) {\n        bit[idx] += val;\n    }\n}\n\nint query(int idx) {\n    int sum = 0;\n    for (; idx > 0; idx -= idx & -idx) {\n        sum += bit[idx];\n    }\n    return sum;\n}\n\nint queryRange(int l, int r) {\n    return query(r) - query(l - 1);\n}\n\nint main() {\n    vector<int> arr = {0, 1, 3, 5, 7, 9, 11}; // 1-based indexing\n    n = arr.size() - 1;\n    bit.assign(n + 1, 0);\n    \n    for (int i = 1; i <= n; i++) update(i, arr[i]);\n    cout << "Sum [2, 4]: " << queryRange(2, 4) << "\n";\n    update(3, 5);\n    cout << "Sum [2, 4] after update: " << queryRange(2, 4) << "\n";\n    return 0;\n}',
        python:
          'bit = []\nn = 0\n\ndef update(idx, val):\n    while idx <= n:\n        bit[idx] += val\n        idx += idx & -idx\n\ndef query(idx):\n    s = 0\n    while idx > 0:\n        s += bit[idx]\n        idx -= idx & -idx\n    return s\n\ndef query_range(l, r):\n    return query(r) - query(l - 1)\n\nif __name__ == "__main__":\n    arr = [0, 1, 3, 5, 7, 9, 11] # 1-based\n    n = len(arr) - 1\n    bit = [0] * (n + 1)\n    \n    for i in range(1, n + 1):\n        update(i, arr[i])\n    print(f"Sum [2, 4]: {query_range(2, 4)}")\n    update(3, 5)\n    print(f"Sum [2, 4] after update: {query_range(2, 4)}")',
        java: 'public class Main {\n    static int[] bit;\n    static int n;\n\n    static void update(int idx, int val) {\n        for (; idx <= n; idx += idx & -idx) bit[idx] += val;\n    }\n\n    static int query(int idx) {\n        int sum = 0;\n        for (; idx > 0; idx -= idx & -idx) sum += bit[idx];\n        return sum;\n    }\n\n    static int queryRange(int l, int r) {\n        return query(r) - query(l - 1);\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {0, 1, 3, 5, 7, 9, 11}; // 1-based\n        n = arr.length - 1;\n        bit = new int[n + 1];\n        \n        for (int i = 1; i <= n; i++) update(i, arr[i]);\n        System.out.println("Sum [2, 4]: " + queryRange(2, 4));\n        update(3, 5);\n        System.out.println("Sum [2, 4] after update: " + queryRange(2, 4));\n    }\n}',
        js: 'let bit = [];\nlet n = 0;\n\nfunction update(idx, val) {\n    for (; idx <= n; idx += idx & -idx) bit[idx] += val;\n}\n\nfunction query(idx) {\n    let sum = 0;\n    for (; idx > 0; idx -= idx & -idx) sum += bit[idx];\n    return sum;\n}\n\nfunction queryRange(l, r) {\n    return query(r) - query(l - 1);\n}\n\nconst arr = [0, 1, 3, 5, 7, 9, 11]; // 1-based\nn = arr.length - 1;\nbit = new Array(n + 1).fill(0);\n\nfor (let i = 1; i <= n; i++) update(i, arr[i]);\nconsole.log("Sum [2, 4]:", queryRange(2, 4));\nupdate(3, 5);\nconsole.log("Sum [2, 4] after update:", queryRange(2, 4));',
        c: '#include <stdio.h>\n\nint bit[100];\nint n;\n\nvoid update(int idx, int val) {\n    for (; idx <= n; idx += idx & -idx) bit[idx] += val;\n}\n\nint query(int idx) {\n    int sum = 0;\n    for (; idx > 0; idx -= idx & -idx) sum += bit[idx];\n    return sum;\n}\n\nint queryRange(int l, int r) {\n    return query(r) - query(l - 1);\n}\n\nint main() {\n    int arr[] = {0, 1, 3, 5, 7, 9, 11}; // 1-based\n    n = 6;\n    for (int i = 1; i <= n; i++) bit[i] = 0;\n    \n    for (int i = 1; i <= n; i++) update(i, arr[i]);\n    printf("Sum [2, 4]: %d\\n", queryRange(2, 4));\n    update(3, 5);\n    printf("Sum [2, 4] after update: %d\\n", queryRange(2, 4));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[] bit;\n    static int n;\n\n    static void Update(int idx, int val) {\n        for (; idx <= n; idx += idx & -idx) bit[idx] += val;\n    }\n\n    static int Query(int idx) {\n        int sum = 0;\n        for (; idx > 0; idx -= idx & -idx) sum += bit[idx];\n        return sum;\n    }\n\n    static int QueryRange(int l, int r) {\n        return Query(r) - Query(l - 1);\n    }\n\n    static void Main() {\n        int[] arr = {0, 1, 3, 5, 7, 9, 11}; // 1-based\n        n = arr.Length - 1;\n        bit = new int[n + 1];\n        \n        for (int i = 1; i <= n; i++) Update(i, arr[i]);\n        Console.WriteLine($"Sum [2, 4]: {QueryRange(2, 4)}");\n        Update(3, 5);\n        Console.WriteLine($"Sum [2, 4] after update: {QueryRange(2, 4)}");\n    }\n}',
        swift:
          'var bit = [Int]()\nvar n = 0\n\nfunc update(_ index: Int, _ val: Int) {\n    var idx = index\n    while idx <= n {\n        bit[idx] += val\n        idx += idx & -idx\n    }\n}\n\nfunc query(_ index: Int) -> Int {\n    var sum = 0\n    var idx = index\n    while idx > 0 {\n        sum += bit[idx]\n        idx -= idx & -idx\n    }\n    return sum\n}\n\nfunc queryRange(_ l: Int, _ r: Int) -> Int {\n    return query(r) - query(l - 1)\n}\n\nlet arr = [0, 1, 3, 5, 7, 9, 11] // 1-based\nn = arr.count - 1\nbit = Array(repeating: 0, count: n + 1)\n\nfor i in 1...n { update(i, arr[i]) }\nprint("Sum [2, 4]: \\(queryRange(2, 4))")\nupdate(3, 5)\nprint("Sum [2, 4] after update: \\(queryRange(2, 4))")',
        kotlin:
          'var bit = IntArray(0)\nvar n = 0\n\nfun update(index: Int, `val`: Int) {\n    var idx = index\n    while (idx <= n) {\n        bit[idx] += `val`\n        idx += idx and -idx\n    }\n}\n\nfun query(index: Int): Int {\n    var sum = 0\n    var idx = index\n    while (idx > 0) {\n        sum += bit[idx]\n        idx -= idx and -idx\n    }\n    return sum\n}\n\nfun queryRange(l: Int, r: Int): Int {\n    return query(r) - query(l - 1)\n}\n\nfun main() {\n    val arr = intArrayOf(0, 1, 3, 5, 7, 9, 11) // 1-based\n    n = arr.size - 1\n    bit = IntArray(n + 1)\n    \n    for (i in 1..n) update(i, arr[i])\n    println("Sum [2, 4]: ${queryRange(2, 4)}")\n    update(3, 5)\n    println("Sum [2, 4] after update: ${queryRange(2, 4)}")\n}',
        scala:
          'object Main extends App {\n    var bit: Array[Int] = _\n    var n: Int = 0\n\n    def update(index: Int, value: Int): Unit = {\n        var idx = index\n        while (idx <= n) {\n            bit(idx) += value\n            idx += idx & -idx\n        }\n    }\n\n    def query(index: Int): Int = {\n        var sum = 0\n        var idx = index\n        while (idx > 0) {\n            sum += bit(idx)\n            idx -= idx & -idx\n        }\n        sum\n    }\n\n    def queryRange(l: Int, r: Int): Int = {\n        query(r) - query(l - 1)\n    }\n\n    val arr = Array(0, 1, 3, 5, 7, 9, 11) // 1-based\n    n = arr.length - 1\n    bit = Array.fill(n + 1)(0)\n    \n    for (i <- 1 to n) update(i, arr(i))\n    println(s"Sum [2, 4]: ${queryRange(2, 4)}")\n    update(3, 5)\n    println(s"Sum [2, 4] after update: ${queryRange(2, 4)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nvar bit []int\nvar n int\n\nfunc update(idx int, val int) {\n    for ; idx <= n; idx += idx & -idx {\n        bit[idx] += val\n    }\n}\n\nfunc query(idx int) int {\n    sum := 0\n    for ; idx > 0; idx -= idx & -idx {\n        sum += bit[idx]\n    }\n    return sum\n}\n\nfunc queryRange(l, r int) int {\n    return query(r) - query(l-1)\n}\n\nfunc main() {\n    arr := []int{0, 1, 3, 5, 7, 9, 11} // 1-based\n    n = len(arr) - 1\n    bit = make([]int, n+1)\n    \n    for i := 1; i <= n; i++ {\n        update(i, arr[i])\n    }\n    fmt.Printf("Sum [2, 4]: %d\\n", queryRange(2, 4))\n    update(3, 5)\n    fmt.Printf("Sum [2, 4] after update: %d\\n", queryRange(2, 4))\n}',
        rust: 'struct FenwickTree {\n    bit: Vec<i32>,\n    n: usize,\n}\n\nimpl FenwickTree {\n    fn new(n: usize) -> Self {\n        FenwickTree { bit: vec![0; n + 1], n }\n    }\n\n    fn update(&mut self, mut idx: usize, val: i32) {\n        while idx <= self.n {\n            self.bit[idx] += val;\n            idx += idx & (!idx + 1); // equivalent to idx & -idx\n        }\n    }\n\n    fn query(&self, mut idx: usize) -> i32 {\n        let mut sum = 0;\n        while idx > 0 {\n            sum += self.bit[idx];\n            idx -= idx & (!idx + 1);\n        }\n        sum\n    }\n\n    fn query_range(&self, l: usize, r: usize) -> i32 {\n        self.query(r) - self.query(l - 1)\n    }\n}\n\nfn main() {\n    let arr = vec![0, 1, 3, 5, 7, 9, 11]; // 1-based\n    let n = arr.len() - 1;\n    let mut ft = FenwickTree::new(n);\n    \n    for i in 1..=n {\n        ft.update(i, arr[i]);\n    }\n    println!("Sum [2, 4]: {}", ft.query_range(2, 4));\n    ft.update(3, 5);\n    println!("Sum [2, 4] after update: {}", ft.query_range(2, 4));\n}',
      },
    },
    {
      name: "Square Root Decomposition",
      href: "/algorithms/range_structures/sqrt-decomp",
      type: "Hard",
      related: [
        {
          name: "Segment Tree",
          href: "/algorithms/range_structures/segment-tree",
        },
        {
          name: "Fenwick Tree (BIT)",
          href: "/algorithms/range_structures/fenwick",
        },
        {
          name: "Sparse Table",
          href: "/algorithms/range_structures/sparse-table",
        },
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Square Root Decomposition",
        },
        {
          tag: "p",
          text: "Square Root Decomposition divides an array into roughly √n equally-sized BLOCKS, each of size roughly √n, and precomputes an aggregate (sum, min, max, etc.) for each block. A range query combines the FULLY-covered blocks (using their precomputed aggregates, O(1) each) with the PARTIALLY-covered blocks at the range's two ends (scanned element-by-element, O(√n) each) — balancing query cost between the two extremes of 'no precomputation at all' (O(n) per query) and 'full tree-based precomputation' (O(log n) per query, but more complex to implement).",
        },
        {
          tag: "p",
          text: "Its appeal is implementation SIMPLICITY relative to Segment Tree or Fenwick Tree: there's no tree structure, no recursive logic, and no bit-manipulation tricks required — just a flat array of block-aggregates and straightforward index arithmetic (block index = position / blockSize) to determine which block any given position belongs to. This makes it a popular choice when O(√n) is fast enough for the problem's constraints and the reduced implementation complexity is worth the slightly worse asymptotic bound compared to O(log n) structures.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Range queries and updates where O(√n) is provably fast enough for the given constraints, and the simpler implementation (versus Segment Tree or Fenwick Tree) is genuinely valuable — competitive programming time pressure is the classic scenario",
            "Operations that don't cleanly fit a tree or BIT structure, but DO decompose naturally into per-block aggregates — e.g. 'count of distinct elements in a range' (using a per-block frequency structure) is awkward for a Segment Tree but natural for block decomposition",
            "'Mo's Algorithm', a well-known offline query-processing technique for answering MANY range queries efficiently, is built directly on top of the same block-decomposition principle as Square Root Decomposition",
            "As a clean illustration of a recurring algorithmic idea: balancing precomputation against per-query work by choosing block size as the SQUARE ROOT of n specifically minimizes the WORST-CASE combination of 'number of full blocks' and 'size of partial-block scans', a calculus-optimization argument worth understanding on its own",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The choice of block size √n isn't arbitrary — it's the value that minimizes max(n / blockSize, blockSize), the sum of 'number of blocks to potentially scan' and 'elements per block to potentially scan'. Any other block size makes one of these two costs worse, which is why √n is specifically optimal for this technique's balanced trade-off.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(√n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "If the queried range happens to align EXACTLY with block boundaries (starting and ending precisely at block edges), the query can be answered using only the precomputed per-block aggregates, with no partial-block scanning needed at all.",
          },
          {
            tag: "ul",
            items: [
              "Range aligns exactly with block boundaries: O(range length / blockSize) full-block lookups, no partial scanning — can be as fast as O(1) for a single-block-aligned range",
              "This is a favourable-input case, not the general bound",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(√n)",
          },
          {
            tag: "p",
            text: "A typical range query touches some number of fully-covered blocks (each O(1) to incorporate) plus two PARTIALLY-covered blocks at the range's ends (each requiring an O(√n) element-by-element scan, since a block has roughly √n elements).",
          },
          {
            tag: "ul",
            items: [
              "Up to O(√n) fully-covered blocks, each O(1) to incorporate: O(√n) total",
              "Two partial blocks (at the start and end of the range), each scanned element-by-element: O(√n) total",
              "Combined: O(√n)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(√n)",
          },
          {
            tag: "p",
            text: "Even the least favourable range alignment (maximally misaligned with block boundaries on both ends) still bounds total work by O(√n), since neither the number of full blocks nor the size of each partial-block scan can exceed O(√n) by construction of the block size choice.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches average: O(√n) for both query and update",
              "Update (changing a single element): O(1) to update the element itself plus O(1) to update its block's precomputed aggregate — actually O(1) for point updates, with the O(√n) bound applying specifically to RANGE queries and range updates",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(√n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n + √n)",
          },
          {
            tag: "p",
            text: "The original array itself requires O(n) space, plus an additional array of per-block aggregates requiring O(√n) space (since there are roughly n / √n = √n total blocks).",
          },
          {
            tag: "ul",
            items: ["Original array: O(n)", "Block-aggregate array: O(√n) (number of blocks)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n + √n)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the array's length and the resulting number of blocks, both determined entirely by n, regardless of the specific values stored.",
          },
          {
            tag: "ul",
            items: [
              "Same O(n + √n) = O(n) bound regardless of value distribution — the auxiliary block structure itself is O(√n), a notably small overhead compared to the original array",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n + √n)",
          },
          {
            tag: "p",
            text: "No array configuration increases space beyond the original array plus the fixed-size block-aggregate structure — this is both the floor and ceiling for the technique's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "O(n) for the original data + O(√n) for block aggregates, conventionally simplified and cited as the auxiliary O(√n) cost specifically, since the O(n) original array storage is typically considered part of the input rather than algorithmic overhead",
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
          text: "Sum-based Square Root Decomposition:",
        },
        {
          tag: "code",
          language: "text",
          text: "function build(arr):\n    n ← length(arr)\n    blockSize ← ceil(sqrt(n))\n    numBlocks ← ceil(n / blockSize)\n    blockSum ← array of size numBlocks, all zero\n\n    for i from 0 to n − 1:\n        blockSum[i / blockSize] ← blockSum[i / blockSize] + arr[i]\n\n    return (arr, blockSum, blockSize)\n\nfunction update(arr, blockSum, blockSize, index, newValue):\n    blockSum[index / blockSize] ← blockSum[index / blockSize] − arr[index] + newValue\n    arr[index] ← newValue\n\nfunction rangeSum(arr, blockSum, blockSize, L, R):     // inclusive range [L, R]\n    sum ← 0\n    startBlock ← L / blockSize\n    endBlock ← R / blockSize\n\n    if startBlock == endBlock:\n        for i from L to R:\n            sum ← sum + arr[i]                          // entire range within one block\n        return sum\n\n    for i from L to (startBlock + 1) * blockSize − 1:\n        sum ← sum + arr[i]                              // partial first block\n\n    for b from startBlock + 1 to endBlock − 1:\n        sum ← sum + blockSum[b]                          // fully-covered blocks\n\n    for i from endBlock * blockSize to R:\n        sum ← sum + arr[i]                              // partial last block\n\n    return sum",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Divide the array into blocks of size approximately √n, and precompute the sum of each block.",
            "update: changing a single element requires updating both the element itself and its containing block's precomputed sum — both O(1) operations.",
            "rangeSum: identify which block contains L (the start) and which contains R (the end). If they're the SAME block, just scan the small range directly.",
            "Otherwise, handle three distinct regions: the PARTIAL portion of the starting block (scan element-by-element from L to that block's end), every block FULLY contained between the start and end blocks (use their precomputed sums directly, O(1) each), and the PARTIAL portion of the ending block (scan element-by-element from that block's start to R).",
            "Summing these three contributions together gives the correct total for the full range [L, R].",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The range [L, R] is exhaustively and exactly partitioned into exactly three non-overlapping pieces: the tail-end of the starting block (from L to that block's boundary), zero or more complete blocks in between, and the head of the ending block (from that block's start to R) — every element of [L, R] falls into exactly one of these three categories, with no element double-counted or omitted. The partial-block portions are correctly summed via direct element-by-element scanning, and the fully-covered blocks are correctly summed via their precomputed blockSum values, which by construction (maintained correctly through every update) always hold the exact sum of their entire block's current contents. Since all three regions are correctly and completely accounted for with no overlap, their combined sum is exactly the correct answer for the full requested range.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <cmath>\nusing namespace std;\n\nvector<int> arr;\nvector<int> block;\nint blk_sz;\n\nvoid build(vector<int>& input) {\n    int n = input.size();\n    arr = input;\n    blk_sz = floor(sqrt(n));\n    int numBlocks = ceil((double)n / blk_sz);\n    block.assign(numBlocks, 0);\n    \n    for (int i = 0; i < n; i++) {\n        block[i / blk_sz] += arr[i];\n    }\n}\n\nvoid update(int idx, int val) {\n    int blockNumber = idx / blk_sz;\n    block[blockNumber] += val - arr[idx];\n    arr[idx] = val;\n}\n\nint query(int l, int r) {\n    int sum = 0;\n    int startBlock = l / blk_sz;\n    int endBlock = r / blk_sz;\n    \n    if (startBlock == endBlock) {\n        for (int i = l; i <= r; i++) sum += arr[i];\n    } else {\n        for (int i = l; i < (startBlock + 1) * blk_sz; i++) sum += arr[i];\n        for (int i = startBlock + 1; i < endBlock; i++) sum += block[i];\n        for (int i = endBlock * blk_sz; i <= r; i++) sum += arr[i];\n    }\n    return sum;\n}\n\nint main() {\n    vector<int> input = {1, 5, 2, 4, 6, 1, 3, 5, 7, 10};\n    build(input);\n    cout << "Sum [3, 8]: " << query(3, 8) << "\n";\n    update(8, 0); \n    cout << "Sum [8, 8] after update: " << query(8, 8) << "\n";\n    return 0;\n}',
        python:
          'import math\n\narr = []\nblock = []\nblk_sz = 0\n\ndef build(input_arr):\n    global arr, block, blk_sz\n    n = len(input_arr)\n    arr = list(input_arr)\n    blk_sz = math.floor(math.sqrt(n))\n    numBlocks = math.ceil(n / blk_sz)\n    block = [0] * numBlocks\n    \n    for i in range(n):\n        block[i // blk_sz] += arr[i]\n\ndef update(idx, val):\n    block_number = idx // blk_sz\n    block[block_number] += val - arr[idx]\n    arr[idx] = val\n\ndef query(l, r):\n    total_sum = 0\n    start_block = l // blk_sz\n    end_block = r // blk_sz\n    \n    if start_block == end_block:\n        for i in range(l, r + 1):\n            total_sum += arr[i]\n    else:\n        for i in range(l, (start_block + 1) * blk_sz):\n            total_sum += arr[i]\n        for i in range(start_block + 1, end_block):\n            total_sum += block[i]\n        for i in range(end_block * blk_sz, r + 1):\n            total_sum += arr[i]\n    return total_sum\n\nif __name__ == "__main__":\n    input_arr = [1, 5, 2, 4, 6, 1, 3, 5, 7, 10]\n    build(input_arr)\n    print(f"Sum [3, 8]: {query(3, 8)}")\n    update(8, 0)\n    print(f"Sum [8, 8] after update: {query(8, 8)}")',
        java: 'public class Main {\n    static int[] arr;\n    static int[] block;\n    static int blk_sz;\n\n    static void build(int[] input) {\n        int n = input.length;\n        arr = input.clone();\n        blk_sz = (int) Math.floor(Math.sqrt(n));\n        int numBlocks = (int) Math.ceil((double) n / blk_sz);\n        block = new int[numBlocks];\n        \n        for (int i = 0; i < n; i++) {\n            block[i / blk_sz] += arr[i];\n        }\n    }\n\n    static void update(int idx, int val) {\n        int blockNumber = idx / blk_sz;\n        block[blockNumber] += val - arr[idx];\n        arr[idx] = val;\n    }\n\n    static int query(int l, int r) {\n        int sum = 0;\n        int startBlock = l / blk_sz;\n        int endBlock = r / blk_sz;\n        \n        if (startBlock == endBlock) {\n            for (int i = l; i <= r; i++) sum += arr[i];\n        } else {\n            for (int i = l; i < (startBlock + 1) * blk_sz; i++) sum += arr[i];\n            for (int i = startBlock + 1; i < endBlock; i++) sum += block[i];\n            for (int i = endBlock * blk_sz; i <= r; i++) sum += arr[i];\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] input = {1, 5, 2, 4, 6, 1, 3, 5, 7, 10};\n        build(input);\n        System.out.println("Sum [3, 8]: " + query(3, 8));\n        update(8, 0);\n        System.out.println("Sum [8, 8] after update: " + query(8, 8));\n    }\n}',
        js: 'let arr = [];\nlet block = [];\nlet blk_sz = 0;\n\nfunction build(input) {\n    const n = input.length;\n    arr = [...input];\n    blk_sz = Math.floor(Math.sqrt(n));\n    const numBlocks = Math.ceil(n / blk_sz);\n    block = new Array(numBlocks).fill(0);\n    \n    for (let i = 0; i < n; i++) {\n        block[Math.floor(i / blk_sz)] += arr[i];\n    }\n}\n\nfunction update(idx, val) {\n    const blockNumber = Math.floor(idx / blk_sz);\n    block[blockNumber] += val - arr[idx];\n    arr[idx] = val;\n}\n\nfunction query(l, r) {\n    let sum = 0;\n    const startBlock = Math.floor(l / blk_sz);\n    const endBlock = Math.floor(r / blk_sz);\n    \n    if (startBlock === endBlock) {\n        for (let i = l; i <= r; i++) sum += arr[i];\n    } else {\n        for (let i = l; i < (startBlock + 1) * blk_sz; i++) sum += arr[i];\n        for (let i = startBlock + 1; i < endBlock; i++) sum += block[i];\n        for (let i = endBlock * blk_sz; i <= r; i++) sum += arr[i];\n    }\n    return sum;\n}\n\nconst input = [1, 5, 2, 4, 6, 1, 3, 5, 7, 10];\nbuild(input);\nconsole.log("Sum [3, 8]:", query(3, 8));\nupdate(8, 0);\nconsole.log("Sum [8, 8] after update:", query(8, 8));',
        c: '#include <stdio.h>\n#include <math.h>\n\nint arr[100];\nint block[10];\nint blk_sz;\n\nvoid build(int* input, int n) {\n    blk_sz = floor(sqrt(n));\n    for(int i=0; i<10; i++) block[i] = 0;\n    \n    for (int i = 0; i < n; i++) {\n        arr[i] = input[i];\n        block[i / blk_sz] += arr[i];\n    }\n}\n\nvoid update(int idx, int val) {\n    int blockNumber = idx / blk_sz;\n    block[blockNumber] += val - arr[idx];\n    arr[idx] = val;\n}\n\nint query(int l, int r) {\n    int sum = 0;\n    int startBlock = l / blk_sz;\n    int endBlock = r / blk_sz;\n    \n    if (startBlock == endBlock) {\n        for (int i = l; i <= r; i++) sum += arr[i];\n    } else {\n        for (int i = l; i < (startBlock + 1) * blk_sz; i++) sum += arr[i];\n        for (int i = startBlock + 1; i < endBlock; i++) sum += block[i];\n        for (int i = endBlock * blk_sz; i <= r; i++) sum += arr[i];\n    }\n    return sum;\n}\n\nint main() {\n    int input[] = {1, 5, 2, 4, 6, 1, 3, 5, 7, 10};\n    build(input, 10);\n    printf("Sum [3, 8]: %d\\n", query(3, 8));\n    update(8, 0);\n    printf("Sum [8, 8] after update: %d\\n", query(8, 8));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[] arr;\n    static int[] block;\n    static int blk_sz;\n\n    static void Build(int[] input) {\n        int n = input.Length;\n        arr = (int[])input.Clone();\n        blk_sz = (int)Math.Floor(Math.Sqrt(n));\n        int numBlocks = (int)Math.Ceiling((double)n / blk_sz);\n        block = new int[numBlocks];\n        \n        for (int i = 0; i < n; i++) {\n            block[i / blk_sz] += arr[i];\n        }\n    }\n\n    static void Update(int idx, int val) {\n        int blockNumber = idx / blk_sz;\n        block[blockNumber] += val - arr[idx];\n        arr[idx] = val;\n    }\n\n    static int Query(int l, int r) {\n        int sum = 0;\n        int startBlock = l / blk_sz;\n        int endBlock = r / blk_sz;\n        \n        if (startBlock == endBlock) {\n            for (int i = l; i <= r; i++) sum += arr[i];\n        } else {\n            for (int i = l; i < (startBlock + 1) * blk_sz; i++) sum += arr[i];\n            for (int i = startBlock + 1; i < endBlock; i++) sum += block[i];\n            for (int i = endBlock * blk_sz; i <= r; i++) sum += arr[i];\n        }\n        return sum;\n    }\n\n    static void Main() {\n        int[] input = {1, 5, 2, 4, 6, 1, 3, 5, 7, 10};\n        Build(input);\n        Console.WriteLine($"Sum [3, 8]: {Query(3, 8)}");\n        Update(8, 0);\n        Console.WriteLine($"Sum [8, 8] after update: {Query(8, 8)}");\n    }\n}',
        swift:
          'import Foundation\n\nvar arr = [Int]()\nvar block = [Int]()\nvar blk_sz = 0\n\nfunc build(_ input: [Int]) {\n    let n = input.count\n    arr = input\n    blk_sz = Int(floor(sqrt(Double(n))))\n    let numBlocks = Int(ceil(Double(n) / Double(blk_sz)))\n    block = Array(repeating: 0, count: numBlocks)\n    \n    for i in 0..<n {\n        block[i / blk_sz] += arr[i]\n    }\n}\n\nfunc update(_ idx: Int, _ val: Int) {\n    let blockNumber = idx / blk_sz\n    block[blockNumber] += val - arr[idx]\n    arr[idx] = val\n}\n\nfunc query(_ l: Int, _ r: Int) -> Int {\n    var sum = 0\n    let startBlock = l / blk_sz\n    let endBlock = r / blk_sz\n    \n    if startBlock == endBlock {\n        for i in l...r { sum += arr[i] }\n    } else {\n        for i in l..<((startBlock + 1) * blk_sz) { sum += arr[i] }\n        for i in (startBlock + 1)..<endBlock { sum += block[i] }\n        for i in (endBlock * blk_sz)...r { sum += arr[i] }\n    }\n    return sum\n}\n\nlet input = [1, 5, 2, 4, 6, 1, 3, 5, 7, 10]\nbuild(input)\nprint("Sum [3, 8]: \\(query(3, 8))")\nupdate(8, 0)\nprint("Sum [8, 8] after update: \\(query(8, 8))")',
        kotlin:
          'import kotlin.math.ceil\nimport kotlin.math.floor\nimport kotlin.math.sqrt\n\nvar arr = IntArray(0)\nvar block = IntArray(0)\nvar blk_sz = 0\n\nfun build(input: IntArray) {\n    val n = input.size\n    arr = input.clone()\n    blk_sz = floor(sqrt(n.toDouble())).toInt()\n    val numBlocks = ceil(n.toDouble() / blk_sz).toInt()\n    block = IntArray(numBlocks)\n    \n    for (i in 0 until n) {\n        block[i / blk_sz] += arr[i]\n    }\n}\n\nfun update(idx: Int, `val`: Int) {\n    val blockNumber = idx / blk_sz\n    block[blockNumber] += `val` - arr[idx]\n    arr[idx] = `val`\n}\n\nfun query(l: Int, r: Int): Int {\n    var sum = 0\n    val startBlock = l / blk_sz\n    val endBlock = r / blk_sz\n    \n    if (startBlock == endBlock) {\n        for (i in l..r) sum += arr[i]\n    } else {\n        for (i in l until (startBlock + 1) * blk_sz) sum += arr[i]\n        for (i in startBlock + 1 until endBlock) sum += block[i]\n        for (i in endBlock * blk_sz..r) sum += arr[i]\n    }\n    return sum\n}\n\nfun main() {\n    val input = intArrayOf(1, 5, 2, 4, 6, 1, 3, 5, 7, 10)\n    build(input)\n    println("Sum [3, 8]: ${query(3, 8)}")\n    update(8, 0)\n    println("Sum [8, 8] after update: ${query(8, 8)}")\n}',
        scala:
          'object Main extends App {\n    var arr: Array[Int] = _\n    var block: Array[Int] = _\n    var blk_sz: Int = 0\n\n    def build(input: Array[Int]): Unit = {\n        val n = input.length\n        arr = input.clone()\n        blk_sz = math.floor(math.sqrt(n)).toInt\n        val numBlocks = math.ceil(n.toDouble / blk_sz).toInt\n        block = Array.fill(numBlocks)(0)\n        \n        for (i <- 0 until n) {\n            block(i / blk_sz) += arr(i)\n        }\n    }\n\n    def update(idx: Int, value: Int): Unit = {\n        val blockNumber = idx / blk_sz\n        block(blockNumber) += value - arr(idx)\n        arr(idx) = value\n    }\n\n    def query(l: Int, r: Int): Int = {\n        var sum = 0\n        val startBlock = l / blk_sz\n        val endBlock = r / blk_sz\n        \n        if (startBlock == endBlock) {\n            for (i <- l to r) sum += arr(i)\n        } else {\n            for (i <- l until (startBlock + 1) * blk_sz) sum += arr(i)\n            for (i <- startBlock + 1 until endBlock) sum += block(i)\n            for (i <- endBlock * blk_sz to r) sum += arr(i)\n        }\n        sum\n    }\n\n    val input = Array(1, 5, 2, 4, 6, 1, 3, 5, 7, 10)\n    build(input)\n    println(s"Sum [3, 8]: ${query(3, 8)}")\n    update(8, 0)\n    println(s"Sum [8, 8] after update: ${query(8, 8)}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "math"\n)\n\nvar arr []int\nvar block []int\nvar blk_sz int\n\nfunc build(input []int) {\n    n := len(input)\n    arr = make([]int, n)\n    copy(arr, input)\n    blk_sz = int(math.Floor(math.Sqrt(float64(n))))\n    numBlocks := int(math.Ceil(float64(n) / float64(blk_sz)))\n    block = make([]int, numBlocks)\n    \n    for i := 0; i < n; i++ {\n        block[i/blk_sz] += arr[i]\n    }\n}\n\nfunc update(idx int, val int) {\n    blockNumber := idx / blk_sz\n    block[blockNumber] += val - arr[idx]\n    arr[idx] = val\n}\n\nfunc query(l, r int) int {\n    sum := 0\n    startBlock := l / blk_sz\n    endBlock := r / blk_sz\n    \n    if startBlock == endBlock {\n        for i := l; i <= r; i++ {\n            sum += arr[i]\n        }\n    } else {\n        for i := l; i < (startBlock+1)*blk_sz; i++ {\n            sum += arr[i]\n        }\n        for i := startBlock + 1; i < endBlock; i++ {\n            sum += block[i]\n        }\n        for i := endBlock * blk_sz; i <= r; i++ {\n            sum += arr[i]\n        }\n    }\n    return sum\n}\n\nfunc main() {\n    input := []int{1, 5, 2, 4, 6, 1, 3, 5, 7, 10}\n    build(input)\n    fmt.Printf("Sum [3, 8]: %d\\n", query(3, 8))\n    update(8, 0)\n    fmt.Printf("Sum [8, 8] after update: %d\\n", query(8, 8))\n}',
        rust: 'struct SqrtDecomp {\n    arr: Vec<i32>,\n    block: Vec<i32>,\n    blk_sz: usize,\n}\n\nimpl SqrtDecomp {\n    fn new(input: &[i32]) -> Self {\n        let n = input.len();\n        let blk_sz = (n as f64).sqrt().floor() as usize;\n        let num_blocks = (n as f64 / blk_sz as f64).ceil() as usize;\n        let mut block = vec![0; num_blocks];\n        \n        for i in 0..n {\n            block[i / blk_sz] += input[i];\n        }\n        \n        SqrtDecomp {\n            arr: input.to_vec(),\n            block,\n            blk_sz,\n        }\n    }\n\n    fn update(&mut self, idx: usize, val: i32) {\n        let block_number = idx / self.blk_sz;\n        self.block[block_number] += val - self.arr[idx];\n        self.arr[idx] = val;\n    }\n\n    fn query(&self, l: usize, r: usize) -> i32 {\n        let mut sum = 0;\n        let start_block = l / self.blk_sz;\n        let end_block = r / self.blk_sz;\n        \n        if start_block == end_block {\n            for i in l..=r { sum += self.arr[i]; }\n        } else {\n            for i in l..(start_block + 1) * self.blk_sz { sum += self.arr[i]; }\n            for i in start_block + 1..end_block { sum += self.block[i]; }\n            for i in end_block * self.blk_sz..=r { sum += self.arr[i]; }\n        }\n        sum\n    }\n}\n\nfn main() {\n    let input = vec![1, 5, 2, 4, 6, 1, 3, 5, 7, 10];\n    let mut sq = SqrtDecomp::new(&input);\n    println!("Sum [3, 8]: {}", sq.query(3, 8));\n    sq.update(8, 0);\n    println!("Sum [8, 8] after update: {}", sq.query(8, 8));\n}',
      },
    },
    {
      name: "Sparse Table",
      href: "/algorithms/range_structures/sparse-table",
      type: "Hard",
      related: [
        {
          name: "Segment Tree",
          href: "/algorithms/range_structures/segment-tree",
        },
        {
          name: "Lowest Common Ancestor",
          href: "/algorithms/trees/lca",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Square Root Decomposition",
          href: "/algorithms/range_structures/sqrt-decomp",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Sparse Table",
        },
        {
          tag: "p",
          text: "A Sparse Table precomputes the answer for every range whose length is a POWER OF TWO, starting at every possible position — this allows ANY range query to be answered in O(1) by combining just TWO precomputed power-of-two ranges that together cover the full requested range (even if those two ranges OVERLAP), at the cost of O(n log n) preprocessing time and space, and the structure being entirely STATIC (no updates supported after construction).",
        },
        {
          tag: "p",
          text: "This O(1) query trick relies critically on the operation being IDEMPOTENT (combining a value with itself produces that same value, e.g. min(x, x) = x). For a range [L, R] of length len, find k = ⌊log₂(len)⌋, then combine the precomputed range starting at L with length 2^k, and the precomputed range ENDING at R with that same length 2^k — these two ranges might overlap in the middle, but for an idempotent operation like min/max, double-counting the overlapping portion changes nothing about the final answer.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Range Minimum Query (RMQ) or Range Maximum Query on a STATIC array (one that never changes after the structure is built) with MANY repeated queries — the O(1) per-query cost is unbeatable once the O(n log n) build cost is paid once",
            "As a preprocessing step for the Lowest Common Ancestor problem (Trees section): LCA can be reduced to an RMQ problem via Euler tour technique, and Sparse Table is the standard structure used to answer that resulting RMQ in O(1) per query",
            "GCD range queries on a static array — GCD is also idempotent (gcd(x, x) = x), making it another valid use case alongside min/max",
            "Specifically AVOID Sparse Table for sum queries (not idempotent — overlapping ranges would double-count) or for any scenario requiring updates after construction — Fenwick Tree or Segment Tree are the correct choices in those cases instead",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Using Sparse Table's overlapping-range trick for SUM queries is a classic correctness bug — sum(x, x) = 2x, not x, so the overlapping middle portion gets double-counted, silently producing a wrong (inflated) answer. Always verify idempotence before applying this technique to a new operation.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n) build / O(1) query",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n) build, O(1) query",
          },
          {
            tag: "p",
            text: "Building the table always requires computing every power-of-two range's value for every starting position — there's no shortcut even for the most favourable array content, since every table entry potentially contributes to some future query's answer.",
          },
          {
            tag: "ul",
            items: [
              "Build: for each of O(log n) power-of-two range LENGTHS, compute the answer for every one of O(n) possible starting positions, each in O(1) by combining two half-length ranges already computed: O(n log n) total",
              "Query: always exactly 2 lookups plus 1 combine operation, regardless of the specific range requested: O(1)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n log n) build, O(1) query",
          },
          {
            tag: "p",
            text: "Both build and query perform the same fixed structural work regardless of the array's specific values — table construction is a deterministic dynamic program over (length, start-position) pairs, and queries are always a fixed 2-lookup combination.",
          },
          {
            tag: "ul",
            items: [
              "Build: O(n log n), identical regardless of value distribution",
              "Query: O(1) per query, with m total queries costing O(m) combined",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log n) build, O(1) query",
          },
          {
            tag: "p",
            text: "No array content increases the build or query cost beyond these fixed structural bounds — this is simultaneously the best, average, and worst case for both operations.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n log n) build, O(1) per query",
              "For m total queries after the one-time build: O(n log n + m) overall, which is unbeatable for a static array with a large number of repeated queries, compared to Segment Tree's O(n + m log n) or naive recomputation's O(n·m)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n log n)",
          },
          {
            tag: "p",
            text: "The table must store a precomputed answer for every (power-of-two length, starting position) combination — O(log n) possible lengths times O(n) possible starting positions, regardless of the array's specific values.",
          },
          {
            tag: "ul",
            items: ["2D table: O(log n) length-levels × O(n) starting positions = O(n log n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n log n)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the array's length alone, since every (length, position) combination must have a stored entry regardless of value distribution.",
          },
          {
            tag: "ul",
            items: ["Same O(n log n) bound regardless of array content"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n log n)",
          },
          {
            tag: "p",
            text: "No array configuration increases space beyond the fixed 2D table size — this is the structural cost of trading away update capability and Fenwick/Segment Tree's smaller O(n) footprint for genuinely O(1) queries.",
          },
          {
            tag: "ul",
            items: [
              "O(n log n) total, identical across all cases — notably more space than Fenwick Tree's or Segment Tree's O(n), the direct cost of achieving O(1) query time",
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
          text: "Range Minimum Query (RMQ) Sparse Table:",
        },
        {
          tag: "code",
          language: "text",
          text: "function buildSparseTable(arr):\n    n ← length(arr)\n    K ← floor(log2(n)) + 1\n    table ← 2D array of size n x K\n\n    for i from 0 to n − 1:\n        table[i][0] ← arr[i]               // ranges of length 2^0 = 1\n\n    for j from 1 to K − 1:\n        for i from 0 to n − (1 << j):\n            table[i][j] ← min(table[i][j − 1], table[i + (1 << (j − 1))][j − 1])\n\n    return table\n\nfunction query(table, L, R):                // inclusive range [L, R]\n    length ← R − L + 1\n    k ← floor(log2(length))\n    return min(table[L][k], table[R − (1 << k) + 1][k])",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Build the base level (j = 0): every range of length 2^0 = 1 is just a single element, so table[i][0] is trivially arr[i].",
            "Build each subsequent level (j > 0) using the PREVIOUS level: a range of length 2^j starting at i can be split exactly in half into two ranges of length 2^(j-1) — combine their already-computed values (table[i][j-1] and table[i + 2^(j-1)][j-1]) to get this level's value, exactly like a bottom-up dynamic program.",
            "For a query on range [L, R], compute k = ⌊log₂(length)⌋ — the largest power of two that fits within the range's length.",
            "Combine TWO precomputed ranges of length 2^k: one starting at L (covering [L, L + 2^k − 1]), and one ENDING at R (covering [R − 2^k + 1, R]) — together, these two ranges are guaranteed to fully cover [L, R], possibly with some overlap in the middle.",
            "Since min (or max, or gcd) is idempotent, this overlap causes no correctness issue — the combined result of the two overlapping ranges is exactly the same as if the range had been covered without any overlap at all.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The build phase correctly computes table[i][j] as the minimum of the range [i, i + 2^j − 1] by induction on j: the base case (j=0, single elements) is trivially correct, and each subsequent level correctly combines two already-correctly-computed half-length ranges that, together, exactly and exhaustively cover the full 2^j-length range with no gaps. For the query phase, since 2^k ≤ length ≤ 2^(k+1) − 1 (by the definition of k as the largest power of two fitting within the range), the two chosen ranges [L, L+2^k−1] and [R−2^k+1, R] are each fully WITHIN the query range [L, R] (so they only include valid, in-range elements), and their UNION is guaranteed to cover the ENTIRE query range (since their combined length 2×2^k ≥ length, by the choice of k, they cannot fail to meet in the middle). Because the underlying operation is idempotent, the fact that they might overlap and 'double-count' some middle elements has no effect on the final combined value — min(min(A), min(B)) for any two ranges A and B that together cover [L,R], even with overlap, is always exactly min over [L,R].",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<vector<int>> st;\nvector<int> logTable;\nint n;\n\nvoid build(vector<int>& arr) {\n    n = arr.size();\n    logTable.assign(n + 1, 0);\n    for (int i = 2; i <= n; i++) logTable[i] = logTable[i/2] + 1;\n    \n    int K = logTable[n] + 1;\n    st.assign(n, vector<int>(K, 0));\n\n    for (int i = 0; i < n; i++) st[i][0] = arr[i];\n\n    for (int j = 1; (1 << j) <= n; j++) {\n        for (int i = 0; i + (1 << j) <= n; i++) {\n            st[i][j] = min(st[i][j-1], st[i + (1 << (j - 1))][j - 1]);\n        }\n    }\n}\n\nint query(int L, int R) {\n    int j = logTable[R - L + 1];\n    return min(st[L][j], st[R - (1 << j) + 1][j]);\n}\n\nint main() {\n    vector<int> arr = {7, 2, 3, 0, 5, 10};\n    build(arr);\n    cout << "Min [0, 4]: " << query(0, 4) << "\n";\n    cout << "Min [4, 5]: " << query(4, 5) << "\n";\n    return 0;\n}',
        python:
          'import math\n\nst = []\nlog_table = []\n\ndef build(arr):\n    global st, log_table\n    n = len(arr)\n    log_table = [0] * (n + 1)\n    for i in range(2, n + 1):\n        log_table[i] = log_table[i // 2] + 1\n        \n    K = log_table[n] + 1\n    st = [[0] * K for _ in range(n)]\n    \n    for i in range(n):\n        st[i][0] = arr[i]\n        \n    j = 1\n    while (1 << j) <= n:\n        i = 0\n        while i + (1 << j) <= n:\n            st[i][j] = min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1])\n            i += 1\n        j += 1\n\ndef query(L, R):\n    j = log_table[R - L + 1]\n    return min(st[L][j], st[R - (1 << j) + 1][j])\n\nif __name__ == "__main__":\n    arr = [7, 2, 3, 0, 5, 10]\n    build(arr)\n    print(f"Min [0, 4]: {query(0, 4)}")\n    print(f"Min [4, 5]: {query(4, 5)}")',
        java: 'public class Main {\n    static int[][] st;\n    static int[] logTable;\n    static int n;\n\n    static void build(int[] arr) {\n        n = arr.length;\n        logTable = new int[n + 1];\n        for (int i = 2; i <= n; i++) logTable[i] = logTable[i / 2] + 1;\n        \n        int K = logTable[n] + 1;\n        st = new int[n][K];\n        \n        for (int i = 0; i < n; i++) st[i][0] = arr[i];\n        \n        for (int j = 1; (1 << j) <= n; j++) {\n            for (int i = 0; i + (1 << j) <= n; i++) {\n                st[i][j] = Math.min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);\n            }\n        }\n    }\n\n    static int query(int L, int R) {\n        int j = logTable[R - L + 1];\n        return Math.min(st[L][j], st[R - (1 << j) + 1][j]);\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {7, 2, 3, 0, 5, 10};\n        build(arr);\n        System.out.println("Min [0, 4]: " + query(0, 4));\n        System.out.println("Min [4, 5]: " + query(4, 5));\n    }\n}',
        js: 'let st = [];\nlet logTable = [];\nlet n = 0;\n\nfunction build(arr) {\n    n = arr.length;\n    logTable = new Array(n + 1).fill(0);\n    for (let i = 2; i <= n; i++) logTable[i] = logTable[Math.floor(i / 2)] + 1;\n    \n    let K = logTable[n] + 1;\n    st = Array.from({length: n}, () => new Array(K).fill(0));\n    \n    for (let i = 0; i < n; i++) st[i][0] = arr[i];\n    \n    for (let j = 1; (1 << j) <= n; j++) {\n        for (let i = 0; i + (1 << j) <= n; i++) {\n            st[i][j] = Math.min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);\n        }\n    }\n}\n\nfunction query(L, R) {\n    let j = logTable[R - L + 1];\n    return Math.min(st[L][j], st[R - (1 << j) + 1][j]);\n}\n\nconst arr = [7, 2, 3, 0, 5, 10];\nbuild(arr);\nconsole.log("Min [0, 4]:", query(0, 4));\nconsole.log("Min [4, 5]:", query(4, 5));',
        c: '#include <stdio.h>\n#define MIN(a, b) ((a) < (b) ? (a) : (b))\n\nint st[100][10]; // Adjust size based on constraints\nint logTable[100];\nint n;\n\nvoid build(int* arr, int size) {\n    n = size;\n    logTable[1] = 0;\n    for (int i = 2; i <= n; i++) logTable[i] = logTable[i / 2] + 1;\n    \n    for (int i = 0; i < n; i++) st[i][0] = arr[i];\n    \n    for (int j = 1; (1 << j) <= n; j++) {\n        for (int i = 0; i + (1 << j) <= n; i++) {\n            st[i][j] = MIN(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);\n        }\n    }\n}\n\nint query(int L, int R) {\n    int j = logTable[R - L + 1];\n    return MIN(st[L][j], st[R - (1 << j) + 1][j]);\n}\n\nint main() {\n    int arr[] = {7, 2, 3, 0, 5, 10};\n    build(arr, 6);\n    printf("Min [0, 4]: %d\\n", query(0, 4));\n    printf("Min [4, 5]: %d\\n", query(4, 5));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[,] st;\n    static int[] logTable;\n    static int n;\n\n    static void Build(int[] arr) {\n        n = arr.Length;\n        logTable = new int[n + 1];\n        for (int i = 2; i <= n; i++) logTable[i] = logTable[i / 2] + 1;\n        \n        int K = logTable[n] + 1;\n        st = new int[n, K];\n        \n        for (int i = 0; i < n; i++) st[i, 0] = arr[i];\n        \n        for (int j = 1; (1 << j) <= n; j++) {\n            for (int i = 0; i + (1 << j) <= n; i++) {\n                st[i, j] = Math.Min(st[i, j - 1], st[i + (1 << (j - 1)), j - 1]);\n            }\n        }\n    }\n\n    static int Query(int L, int R) {\n        int j = logTable[R - L + 1];\n        return Math.Min(st[L, j], st[R - (1 << j) + 1, j]);\n    }\n\n    static void Main() {\n        int[] arr = {7, 2, 3, 0, 5, 10};\n        Build(arr);\n        Console.WriteLine($"Min [0, 4]: {Query(0, 4)}");\n        Console.WriteLine($"Min [4, 5]: {Query(4, 5)}");\n    }\n}',
        swift:
          'var st = [[Int]]()\nvar logTable = [Int]()\nvar n = 0\n\nfunc build(_ arr: [Int]) {\n    n = arr.count\n    logTable = Array(repeating: 0, count: n + 1)\n    if n > 1 {\n        for i in 2...n { logTable[i] = logTable[i / 2] + 1 }\n    }\n    \n    let K = logTable[n] + 1\n    st = Array(repeating: Array(repeating: 0, count: K), count: n)\n    \n    for i in 0..<n { st[i][0] = arr[i] }\n    \n    var j = 1\n    while (1 << j) <= n {\n        var i = 0\n        while i + (1 << j) <= n {\n            st[i][j] = min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1])\n            i += 1\n        }\n        j += 1\n    }\n}\n\nfunc query(_ L: Int, _ R: Int) -> Int {\n    let j = logTable[R - L + 1]\n    return min(st[L][j], st[R - (1 << j) + 1][j])\n}\n\nlet arr = [7, 2, 3, 0, 5, 10]\nbuild(arr)\nprint("Min [0, 4]: \\(query(0, 4))")\nprint("Min [4, 5]: \\(query(4, 5))")',
        kotlin:
          'import kotlin.math.min\n\nvar st = emptyArray<IntArray>()\nvar logTable = IntArray(0)\nvar n = 0\n\nfun build(arr: IntArray) {\n    n = arr.size\n    logTable = IntArray(n + 1)\n    for (i in 2..n) logTable[i] = logTable[i / 2] + 1\n    \n    val K = logTable[n] + 1\n    st = Array(n) { IntArray(K) }\n    \n    for (i in 0 until n) st[i][0] = arr[i]\n    \n    var j = 1\n    while ((1 shl j) <= n) {\n        var i = 0\n        while (i + (1 shl j) <= n) {\n            st[i][j] = min(st[i][j - 1], st[i + (1 shl (j - 1))][j - 1])\n            i++\n        }\n        j++\n    }\n}\n\nfun query(L: Int, R: Int): Int {\n    val j = logTable[R - L + 1]\n    return min(st[L][j], st[R - (1 shl j) + 1][j])\n}\n\nfun main() {\n    val arr = intArrayOf(7, 2, 3, 0, 5, 10)\n    build(arr)\n    println("Min [0, 4]: ${query(0, 4)}")\n    println("Min [4, 5]: ${query(4, 5)}")\n}',
        scala:
          'object Main extends App {\n    var st: Array[Array[Int]] = _\n    var logTable: Array[Int] = _\n    var n: Int = 0\n\n    def build(arr: Array[Int]): Unit = {\n        n = arr.length\n        logTable = new Array[Int](n + 1)\n        for (i <- 2 to n) logTable(i) = logTable(i / 2) + 1\n        \n        val K = logTable(n) + 1\n        st = Array.ofDim[Int](n, K)\n        \n        for (i <- 0 until n) st(i)(0) = arr(i)\n        \n        var j = 1\n        while ((1 << j) <= n) {\n            var i = 0\n            while (i + (1 << j) <= n) {\n                st(i)(j) = math.min(st(i)(j - 1), st(i + (1 << (j - 1)))(j - 1))\n                i += 1\n            }\n            j += 1\n        }\n    }\n\n    def query(L: Int, R: Int): Int = {\n        val j = logTable(R - L + 1)\n        math.min(st(L)(j), st(R - (1 << j) + 1)(j))\n    }\n\n    val arr = Array(7, 2, 3, 0, 5, 10)\n    build(arr)\n    println(s"Min [0, 4]: ${query(0, 4)}")\n    println(s"Min [4, 5]: ${query(4, 5)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc min(a, b int) int {\n    if a < b { return a }\n    return b\n}\n\nvar st [][]int\nvar logTable []int\nvar n int\n\nfunc build(arr []int) {\n    n = len(arr)\n    logTable = make([]int, n+1)\n    for i := 2; i <= n; i++ {\n        logTable[i] = logTable[i/2] + 1\n    }\n    \n    K := logTable[n] + 1\n    st = make([][]int, n)\n    for i := range st {\n        st[i] = make([]int, K)\n        st[i][0] = arr[i]\n    }\n    \n    for j := 1; (1 << j) <= n; j++ {\n        for i := 0; i+(1<<j) <= n; i++ {\n            st[i][j] = min(st[i][j-1], st[i+(1<<(j-1))][j-1])\n        }\n    }\n}\n\nfunc query(L, R int) int {\n    j := logTable[R-L+1]\n    return min(st[L][j], st[R-(1<<j)+1][j])\n}\n\nfunc main() {\n    arr := []int{7, 2, 3, 0, 5, 10}\n    build(arr)\n    fmt.Printf("Min [0, 4]: %d\\n", query(0, 4))\n    fmt.Printf("Min [4, 5]: %d\\n", query(4, 5))\n}',
        rust: 'use std::cmp;\n\nstruct SparseTable {\n    st: Vec<Vec<i32>>,\n    log_table: Vec<usize>,\n}\n\nimpl SparseTable {\n    fn new(arr: &[i32]) -> Self {\n        let n = arr.len();\n        let mut log_table = vec![0; n + 1];\n        for i in 2..=n {\n            log_table[i] = log_table[i / 2] + 1;\n        }\n        \n        let k = log_table[n] + 1;\n        let mut st = vec![vec![0; k]; n];\n        \n        for i in 0..n {\n            st[i][0] = arr[i];\n        }\n        \n        for j in 1..k {\n            let mut i = 0;\n            while i + (1 << j) <= n {\n                st[i][j] = cmp::min(st[i][j - 1], st[i + (1 << (j - 1))][j - 1]);\n                i += 1;\n            }\n        }\n        SparseTable { st, log_table }\n    }\n\n    fn query(&self, l: usize, r: usize) -> i32 {\n        let j = self.log_table[r - l + 1];\n        cmp::min(self.st[l][j], self.st[r - (1 << j) + 1][j])\n    }\n}\n\nfn main() {\n    let arr = vec![7, 2, 3, 0, 5, 10];\n    let table = SparseTable::new(&arr);\n    println!("Min [0, 4]: {}", table.query(0, 4));\n    println!("Min [4, 5]: {}", table.query(4, 5));\n}',
      },
    },
    {
      name: "Segment Tree",
      href: "/algorithms/range_structures/segment-tree",
      type: "Hard",
      related: [
        {
          name: "Fenwick Tree (BIT)",
          href: "/algorithms/range_structures/fenwick",
        },
        {
          name: "Sparse Table",
          href: "/algorithms/range_structures/sparse-table",
        },
        {
          name: "Square Root Decomposition",
          href: "/algorithms/range_structures/sqrt-decomp",
        },
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Segment Tree",
        },
        {
          tag: "p",
          text: "A Segment Tree is a binary tree built over an array, where each leaf represents a single array element, and each internal node represents the AGGREGATE (sum, min, max, or any associative operation) of its entire subtree's range. This structure allows both range queries AND point/range updates in O(log n), making it the most general-purpose and flexible range structure in this section — it works for essentially any associative operation, not just sum or idempotent operations like Sparse Table requires.",
        },
        {
          tag: "p",
          text: "The tree is conventionally stored in a flat array (not pointer-based nodes), using the same index arithmetic as a binary heap: node i's children are at 2i+1 and 2i+2. A query or update walks down from the root, recursively splitting the requested range against each node's covered range — fully contained, fully disjoint, or partially overlapping — and only recursing into children when partial overlap requires it.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Range queries (sum, min, max, GCD, or any associative combiner) on an array that ALSO needs to support updates — the single most general-purpose range structure when both capabilities are needed simultaneously",
            "Competitive programming problems requiring range updates (add a value to an entire range) combined with range queries — solved with 'lazy propagation', an extension that defers update work until a node is actually visited by a later query",
            "Computational geometry sweep-line algorithms, where a Segment Tree often tracks coverage or intersection counts across a dynamically changing set of intervals",
            "Any problem where Fenwick Tree's simpler structure doesn't directly support the needed operation (Fenwick Tree is naturally suited to invertible operations like sum; Segment Tree handles non-invertible ones like min/max just as easily)",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Segment Tree is strictly more general than Fenwick Tree — anything a Fenwick Tree can do, a Segment Tree can also do, often with the same O(log n) bounds. Fenwick Tree's advantage is purely implementation simplicity and a smaller constant factor for the specific case of prefix-sum-style queries.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(log n) query/update",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1) query",
          },
          {
            tag: "p",
            text: "If the queried range happens to EXACTLY match a single node's covered range (e.g. querying the entire array, which exactly matches the root), the query resolves immediately without needing to recurse into any children at all.",
          },
          {
            tag: "ul",
            items: [
              "Exact node-range match: O(1), since no further recursion is needed once a node's range exactly equals the query range",
              "This is a favourable-input case, not the general bound for arbitrary range queries",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(log n) query, O(log n) update",
          },
          {
            tag: "p",
            text: "A typical range query recurses down the tree, and at each level, at most a constant number of nodes are 'partially overlapping' and require further recursion — bounding the total visited nodes by the tree's height, O(log n).",
          },
          {
            tag: "ul",
            items: [
              "Query: at each of the O(log n) levels, at most O(1) nodes require splitting into both children (the rest are either fully contained — answered immediately — or fully disjoint — skipped immediately): O(log n) total",
              "Update (point update): follows a single root-to-leaf path, updating O(log n) ancestors along the way: O(log n)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(log n) query, O(log n) update",
          },
          {
            tag: "p",
            text: "No query range or update position increases the cost beyond the tree's fixed height — this holds regardless of how 'awkwardly' a range query happens to be positioned relative to the tree's node boundaries.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches average exactly: O(log n) for both query and update, since tree height is structurally fixed at ⌈log₂ n⌉ regardless of query/update pattern",
              "This guaranteed bound (no adversarial input degrades it) is a key structural advantage shared with Fenwick Tree, in contrast to data structures whose performance can vary with access pattern",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n)",
          },
          {
            tag: "p",
            text: "The flat-array representation of the tree always requires space proportional to n, typically allocated as an array of size 4n (a conventional safe upper bound that accommodates the tree's structure regardless of whether n is a power of 2).",
          },
          {
            tag: "ul",
            items: [
              "Tree array: O(n) (commonly sized 4n as a simple, safe, non-tight upper bound)",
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
            text: "Space usage is fixed by the original array's length alone, regardless of the specific values stored or which aggregate operation the tree is built around.",
          },
          {
            tag: "ul",
            items: ["Same O(n) bound regardless of value distribution or query/update history"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "No input array configuration increases space beyond the fixed tree-array allocation — this is both the floor and ceiling for the structure's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — a tight implementation using exactly 2n (for a 'iterative bottom-up' Segment Tree variant restricted to n being a power of 2) is possible, but the conventional 4n bound remains O(n) regardless",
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
          text: "Sum-based Segment Tree (the same template generalises directly to min/max/GCD by swapping the combine operation):",
        },
        {
          tag: "code",
          language: "text",
          text: "function build(arr, node, start, end):\n    if start == end:\n        tree[node] ← arr[start]\n        return\n    mid ← (start + end) / 2\n    build(arr, 2*node + 1, start, mid)\n    build(arr, 2*node + 2, mid + 1, end)\n    tree[node] ← tree[2*node + 1] + tree[2*node + 2]\n\nfunction update(node, start, end, idx, value):\n    if start == end:\n        tree[node] ← value\n        return\n    mid ← (start + end) / 2\n    if idx <= mid:\n        update(2*node + 1, start, mid, idx, value)\n    else:\n        update(2*node + 2, mid + 1, end, idx, value)\n    tree[node] ← tree[2*node + 1] + tree[2*node + 2]\n\nfunction query(node, start, end, L, R):              // query range [L, R]\n    if R < start or end < L:\n        return IDENTITY                                // fully disjoint — contributes nothing\n    if L <= start and end <= R:\n        return tree[node]                               // fully contained — return directly\n    mid ← (start + end) / 2\n    return query(2*node+1, start, mid, L, R) + query(2*node+2, mid+1, end, L, R)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "build: recursively split the array's range in half until reaching single-element leaves, then combine each pair of children's values bottom-up to populate every internal node with its subtree's aggregate.",
            "update: walk down to the specific leaf corresponding to the index being updated, change its value, then recombine every ancestor on the path back up to the root, since each ancestor's stored aggregate depends on this leaf.",
            "query: at each node, check the relationship between the node's covered range and the query range — fully disjoint (contribute nothing, return the operation's identity value, e.g. 0 for sum), fully contained (return this node's precomputed aggregate directly, no further recursion needed), or partially overlapping (recurse into both children and combine their results).",
            "The query's total work is bounded because at each tree level, only the nodes whose range is partially (not fully) overlapping with the query range require further recursion — and there are at most O(1) such 'boundary' nodes per level, giving O(log n) total across all levels.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By construction (and maintained by every update), each internal node's stored value is exactly the combined aggregate of its entire subtree's range — this invariant is established during build (bottom-up combination) and correctly re-established after every update (by recombining every ancestor on the path from the changed leaf back to the root). The query function's three-way case split correctly and completely partitions any possible relationship between a node's range and the query range: fully outside contributes the identity element (correctly adding nothing to the combined result), fully inside returns the exact precomputed answer for that sub-range (correct by the maintained invariant), and partial overlap is correctly handled by recursively combining the contributions from both children, which together exactly cover the node's full range. Since these three cases are exhaustive and each correctly resolves its scenario, the overall query result is exactly the correct aggregate over the full requested range [L, R].",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct SegmentTreeNode {\n    int start;\n    int end;\n    int value;\n    SegmentTreeNode* left;\n    SegmentTreeNode* right;\n\n    SegmentTreeNode(int s, int e) {\n        start = s; end = e; value = 0;\n        left = nullptr; right = nullptr;\n    }\n};\n\nSegmentTreeNode* build(vector<int>& arr, int start, int end) {\n    SegmentTreeNode* node = new SegmentTreeNode(start, end);\n    if (start == end) {\n        node->value = arr[start];\n        return node;\n    }\n    int mid = (start + end) / 2;\n    node->left = build(arr, start, mid);\n    node->right = build(arr, mid + 1, end);\n    node->value = node->left->value + node->right->value;\n    return node;\n}\n\nvoid update(SegmentTreeNode* node, int idx, int val) {\n    if (node->start == node->end) {\n        node->value = val;\n        return;\n    }\n    int mid = (node->start + node->end) / 2;\n    if (idx <= mid) update(node->left, idx, val);\n    else update(node->right, idx, val);\n    node->value = node->left->value + node->right->value;\n}\n\nint query(SegmentTreeNode* node, int l, int r) {\n    if (r < node->start || l > node->end) return 0;\n    if (l <= node->start && r >= node->end) return node->value;\n    return query(node->left, l, r) + query(node->right, l, r);\n}\n\nint main() {\n    vector<int> arr = {1, 3, 5, 7, 9, 11};\n    SegmentTreeNode* root = build(arr, 0, arr.size() - 1);\n    cout << "Sum [1, 3]: " << query(root, 1, 3) << "\n";\n    update(root, 2, 10);\n    cout << "Sum [1, 3] after update: " << query(root, 1, 3) << "\n";\n    return 0;\n}',
        python:
          'class SegmentTreeNode:\n    def __init__(self, start, end):\n        self.start = start\n        self.end = end\n        self.value = 0\n        self.left = None\n        self.right = None\n\ndef build(arr, start, end):\n    node = SegmentTreeNode(start, end)\n    if start == end:\n        node.value = arr[start]\n        return node\n    mid = (start + end) // 2\n    node.left = build(arr, start, mid)\n    node.right = build(arr, mid + 1, end)\n    node.value = node.left.value + node.right.value\n    return node\n\ndef update(node, idx, val):\n    if node.start == node.end:\n        node.value = val\n        return\n    mid = (node.start + node.end) // 2\n    if idx <= mid:\n        update(node.left, idx, val)\n    else:\n        update(node.right, idx, val)\n    node.value = node.left.value + node.right.value\n\ndef query(node, l, r):\n    if r < node.start or l > node.end:\n        return 0\n    if l <= node.start and r >= node.end:\n        return node.value\n    return query(node.left, l, r) + query(node.right, l, r)\n\nif __name__ == "__main__":\n    arr = [1, 3, 5, 7, 9, 11]\n    root = build(arr, 0, len(arr) - 1)\n    print(f"Sum [1, 3]: {query(root, 1, 3)}")\n    update(root, 2, 10)\n    print(f"Sum [1, 3] after update: {query(root, 1, 3)}")',
        java: 'public class Main {\n    static class SegmentTreeNode {\n        int start, end, value;\n        SegmentTreeNode left, right;\n        SegmentTreeNode(int s, int e) { start = s; end = e; }\n    }\n\n    static SegmentTreeNode build(int[] arr, int start, int end) {\n        SegmentTreeNode node = new SegmentTreeNode(start, end);\n        if (start == end) {\n            node.value = arr[start];\n            return node;\n        }\n        int mid = (start + end) / 2;\n        node.left = build(arr, start, mid);\n        node.right = build(arr, mid + 1, end);\n        node.value = node.left.value + node.right.value;\n        return node;\n    }\n\n    static void update(SegmentTreeNode node, int idx, int val) {\n        if (node.start == node.end) {\n            node.value = val;\n            return;\n        }\n        int mid = (node.start + node.end) / 2;\n        if (idx <= mid) update(node.left, idx, val);\n        else update(node.right, idx, val);\n        node.value = node.left.value + node.right.value;\n    }\n\n    static int query(SegmentTreeNode node, int l, int r) {\n        if (r < node.start || l > node.end) return 0;\n        if (l <= node.start && r >= node.end) return node.value;\n        return query(node.left, l, r) + query(node.right, l, r);\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 3, 5, 7, 9, 11};\n        SegmentTreeNode root = build(arr, 0, arr.length - 1);\n        System.out.println("Sum [1, 3]: " + query(root, 1, 3));\n        update(root, 2, 10);\n        System.out.println("Sum [1, 3] after update: " + query(root, 1, 3));\n    }\n}',
        js: 'class SegmentTreeNode {\n    constructor(start, end) {\n        this.start = start; this.end = end; this.value = 0;\n        this.left = null; this.right = null;\n    }\n}\n\nfunction build(arr, start, end) {\n    const node = new SegmentTreeNode(start, end);\n    if (start === end) {\n        node.value = arr[start];\n        return node;\n    }\n    const mid = Math.floor((start + end) / 2);\n    node.left = build(arr, start, mid);\n    node.right = build(arr, mid + 1, end);\n    node.value = node.left.value + node.right.value;\n    return node;\n}\n\nfunction update(node, idx, val) {\n    if (node.start === node.end) {\n        node.value = val;\n        return;\n    }\n    const mid = Math.floor((node.start + node.end) / 2);\n    if (idx <= mid) update(node.left, idx, val);\n    else update(node.right, idx, val);\n    node.value = node.left.value + node.right.value;\n}\n\nfunction query(node, l, r) {\n    if (r < node.start || l > node.end) return 0;\n    if (l <= node.start && r >= node.end) return node.value;\n    return query(node.left, l, r) + query(node.right, l, r);\n}\n\nconst arr = [1, 3, 5, 7, 9, 11];\nconst root = build(arr, 0, arr.length - 1);\nconsole.log("Sum [1, 3]:", query(root, 1, 3));\nupdate(root, 2, 10);\nconsole.log("Sum [1, 3] after update:", query(root, 1, 3));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct SegmentTreeNode {\n    int start, end, value;\n    struct SegmentTreeNode *left, *right;\n} Node;\n\nNode* build(int* arr, int start, int end) {\n    Node* node = (Node*)malloc(sizeof(Node));\n    node->start = start; node->end = end;\n    if (start == end) {\n        node->value = arr[start];\n        node->left = node->right = NULL;\n        return node;\n    }\n    int mid = (start + end) / 2;\n    node->left = build(arr, start, mid);\n    node->right = build(arr, mid + 1, end);\n    node->value = node->left->value + node->right->value;\n    return node;\n}\n\nvoid update(Node* node, int idx, int val) {\n    if (node->start == node->end) {\n        node->value = val;\n        return;\n    }\n    int mid = (node->start + node->end) / 2;\n    if (idx <= mid) update(node->left, idx, val);\n    else update(node->right, idx, val);\n    node->value = node->left->value + node->right->value;\n}\n\nint query(Node* node, int l, int r) {\n    if (r < node->start || l > node->end) return 0;\n    if (l <= node->start && r >= node->end) return node->value;\n    return query(node->left, l, r) + query(node->right, l, r);\n}\n\nint main() {\n    int arr[] = {1, 3, 5, 7, 9, 11};\n    Node* root = build(arr, 0, 5);\n    printf("Sum [1, 3]: %d\\n", query(root, 1, 3));\n    update(root, 2, 10);\n    printf("Sum [1, 3] after update: %d\\n", query(root, 1, 3));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    class SegmentTreeNode {\n        public int start, end, value;\n        public SegmentTreeNode left, right;\n        public SegmentTreeNode(int s, int e) { start = s; end = e; }\n    }\n\n    static SegmentTreeNode Build(int[] arr, int start, int end) {\n        var node = new SegmentTreeNode(start, end);\n        if (start == end) {\n            node.value = arr[start];\n            return node;\n        }\n        int mid = (start + end) / 2;\n        node.left = Build(arr, start, mid);\n        node.right = Build(arr, mid + 1, end);\n        node.value = node.left.value + node.right.value;\n        return node;\n    }\n\n    static void Update(SegmentTreeNode node, int idx, int val) {\n        if (node.start == node.end) {\n            node.value = val;\n            return;\n        }\n        int mid = (node.start + node.end) / 2;\n        if (idx <= mid) Update(node.left, idx, val);\n        else Update(node.right, idx, val);\n        node.value = node.left.value + node.right.value;\n    }\n\n    static int Query(SegmentTreeNode node, int l, int r) {\n        if (r < node.start || l > node.end) return 0;\n        if (l <= node.start && r >= node.end) return node.value;\n        return Query(node.left, l, r) + Query(node.right, l, r);\n    }\n\n    static void Main() {\n        int[] arr = {1, 3, 5, 7, 9, 11};\n        var root = Build(arr, 0, arr.Length - 1);\n        Console.WriteLine($"Sum [1, 3]: {Query(root, 1, 3)}");\n        Update(root, 2, 10);\n        Console.WriteLine($"Sum [1, 3] after update: {Query(root, 1, 3)}");\n    }\n}',
        swift:
          'class SegmentTreeNode {\n    var start: Int, end: Int, value: Int = 0\n    var left: SegmentTreeNode?, right: SegmentTreeNode?\n    init(_ s: Int, _ e: Int) { start = s; end = e }\n}\n\nfunc build(_ arr: [Int], _ start: Int, _ end: Int) -> SegmentTreeNode {\n    let node = SegmentTreeNode(start, end)\n    if start == end {\n        node.value = arr[start]\n        return node\n    }\n    let mid = (start + end) / 2\n    node.left = build(arr, start, mid)\n    node.right = build(arr, mid + 1, end)\n    node.value = node.left!.value + node.right!.value\n    return node\n}\n\nfunc update(_ node: SegmentTreeNode, _ idx: Int, _ val: Int) {\n    if node.start == node.end {\n        node.value = val\n        return\n    }\n    let mid = (node.start + node.end) / 2\n    if idx <= mid { update(node.left!, idx, val) }\n    else { update(node.right!, idx, val) }\n    node.value = node.left!.value + node.right!.value\n}\n\nfunc query(_ node: SegmentTreeNode, _ l: Int, _ r: Int) -> Int {\n    if r < node.start || l > node.end { return 0 }\n    if l <= node.start && r >= node.end { return node.value }\n    return query(node.left!, l, r) + query(node.right!, l, r)\n}\n\nlet arr = [1, 3, 5, 7, 9, 11]\nlet root = build(arr, 0, arr.count - 1)\nprint("Sum [1, 3]: \\(query(root, 1, 3))")\nupdate(root, 2, 10)\nprint("Sum [1, 3] after update: \\(query(root, 1, 3))")',
        kotlin:
          'class SegmentTreeNode(var start: Int, var end: Int) {\n    var value = 0\n    var left: SegmentTreeNode? = null\n    var right: SegmentTreeNode? = null\n}\n\nfun build(arr: IntArray, start: Int, end: Int): SegmentTreeNode {\n    val node = SegmentTreeNode(start, end)\n    if (start == end) {\n        node.value = arr[start]\n        return node\n    }\n    val mid = (start + end) / 2\n    node.left = build(arr, start, mid)\n    node.right = build(arr, mid + 1, end)\n    node.value = node.left!!.value + node.right!!.value\n    return node\n}\n\nfun update(node: SegmentTreeNode, idx: Int, `val`: Int) {\n    if (node.start == node.end) {\n        node.value = `val`\n        return\n    }\n    val mid = (node.start + node.end) / 2\n    if (idx <= mid) update(node.left!!, idx, `val`)\n    else update(node.right!!, idx, `val`)\n    node.value = node.left!!.value + node.right!!.value\n}\n\nfun query(node: SegmentTreeNode, l: Int, r: Int): Int {\n    if (r < node.start || l > node.end) return 0\n    if (l <= node.start && r >= node.end) return node.value\n    return query(node.left!!, l, r) + query(node.right!!, l, r)\n}\n\nfun main() {\n    val arr = intArrayOf(1, 3, 5, 7, 9, 11)\n    val root = build(arr, 0, arr.size - 1)\n    println("Sum [1, 3]: ${query(root, 1, 3)}")\n    update(root, 2, 10)\n    println("Sum [1, 3] after update: ${query(root, 1, 3)}")\n}',
        scala:
          'class SegmentTreeNode(val start: Int, val end: Int) {\n    var value: Int = 0\n    var left: SegmentTreeNode = _\n    var right: SegmentTreeNode = _\n}\n\nobject Main extends App {\n    def build(arr: Array[Int], start: Int, end: Int): SegmentTreeNode = {\n        val node = new SegmentTreeNode(start, end)\n        if (start == end) {\n            node.value = arr(start)\n            return node\n        }\n        val mid = (start + end) / 2\n        node.left = build(arr, start, mid)\n        node.right = build(arr, mid + 1, end)\n        node.value = node.left.value + node.right.value\n        node\n    }\n\n    def update(node: SegmentTreeNode, idx: Int, value: Int): Unit = {\n        if (node.start == node.end) {\n            node.value = value\n            return\n        }\n        val mid = (node.start + node.end) / 2\n        if (idx <= mid) update(node.left, idx, value)\n        else update(node.right, idx, value)\n        node.value = node.left.value + node.right.value\n    }\n\n    def query(node: SegmentTreeNode, l: Int, r: Int): Int = {\n        if (r < node.start || l > node.end) return 0\n        if (l <= node.start && r >= node.end) return node.value\n        query(node.left, l, r) + query(node.right, l, r)\n    }\n\n    val arr = Array(1, 3, 5, 7, 9, 11)\n    val root = build(arr, 0, arr.length - 1)\n    println(s"Sum [1, 3]: ${query(root, 1, 3)}")\n    update(root, 2, 10)\n    println(s"Sum [1, 3] after update: ${query(root, 1, 3)}")\n}',
        go: 'package main\n\nimport "fmt"\n\ntype SegmentTreeNode struct {\n    start, end, value int\n    left, right       *SegmentTreeNode\n}\n\nfunc build(arr []int, start, end int) *SegmentTreeNode {\n    node := &SegmentTreeNode{start: start, end: end}\n    if start == end {\n        node.value = arr[start]\n        return node\n    }\n    mid := (start + end) / 2\n    node.left = build(arr, start, mid)\n    node.right = build(arr, mid+1, end)\n    node.value = node.left.value + node.right.value\n    return node\n}\n\nfunc update(node *SegmentTreeNode, idx, val int) {\n    if node.start == node.end {\n        node.value = val\n        return\n    }\n    mid := (node.start + node.end) / 2\n    if idx <= mid {\n        update(node.left, idx, val)\n    } else {\n        update(node.right, idx, val)\n    }\n    node.value = node.left.value + node.right.value\n}\n\nfunc query(node *SegmentTreeNode, l, r int) int {\n    if r < node.start || l > node.end {\n        return 0\n    }\n    if l <= node.start && r >= node.end {\n        return node.value\n    }\n    return query(node.left, l, r) + query(node.right, l, r)\n}\n\nfunc main() {\n    arr := []int{1, 3, 5, 7, 9, 11}\n    root := build(arr, 0, len(arr)-1)\n    fmt.Printf("Sum [1, 3]: %d\\n", query(root, 1, 3))\n    update(root, 2, 10)\n    fmt.Printf("Sum [1, 3] after update: %d\\n", query(root, 1, 3))\n}',
        rust: 'struct SegmentTreeNode {\n    start: usize,\n    end: usize,\n    value: i32,\n    left: Option<Box<SegmentTreeNode>>,\n    right: Option<Box<SegmentTreeNode>>,\n}\n\nfn build(arr: &[i32], start: usize, end: usize) -> Option<Box<SegmentTreeNode>> {\n    let mut node = Box::new(SegmentTreeNode {\n        start, end, value: 0, left: None, right: None,\n    });\n    if start == end {\n        node.value = arr[start];\n        return Some(node);\n    }\n    let mid = (start + end) / 2;\n    node.left = build(arr, start, mid);\n    node.right = build(arr, mid + 1, end);\n    node.value = node.left.as_ref().unwrap().value + node.right.as_ref().unwrap().value;\n    Some(node)\n}\n\nfn update(node: &mut SegmentTreeNode, idx: usize, val: i32) {\n    if node.start == node.end {\n        node.value = val;\n        return;\n    }\n    let mid = (node.start + node.end) / 2;\n    if idx <= mid {\n        update(node.left.as_mut().unwrap(), idx, val);\n    } else {\n        update(node.right.as_mut().unwrap(), idx, val);\n    }\n    node.value = node.left.as_ref().unwrap().value + node.right.as_ref().unwrap().value;\n}\n\nfn query(node: &SegmentTreeNode, l: usize, r: usize) -> i32 {\n    if r < node.start || l > node.end { return 0; }\n    if l <= node.start && r >= node.end { return node.value; }\n    query(node.left.as_ref().unwrap(), l, r) + query(node.right.as_ref().unwrap(), l, r)\n}\n\nfn main() {\n    let arr = vec![1, 3, 5, 7, 9, 11];\n    let mut root = build(&arr, 0, arr.len() - 1).unwrap();\n    println!("Sum [1, 3]: {}", query(&root, 1, 3));\n    update(&mut root, 2, 10);\n    println!("Sum [1, 3] after update: {}", query(&root, 1, 3));\n}',
      },
    },
  ],
  desc: "Segment trees, BIT/Fenwick, range queries",
  complexity: "O(log n)",
  featured: true,
};

export default RANGE_STRUCTURES_SECTION;

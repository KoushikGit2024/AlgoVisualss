const ARRAYS_SECTION = {
  name: "Arrays",
  href: "/algorithms/arrays",
  iconId: "Array",
  hoverIconId: "Array",
  about: [
    {
      tag: "h1",
      text: "Arrays",
    },
    {
      tag: "p",
      text: "Think of an array like a row of numbered lockers sitting side-by-side in a hallway. Because every locker has the exact same width and sits right next to its neighbor in memory, if you know locker #0's address, you can jump straight to locker #42 in a single calculation—O(1) random access. That contiguous layout also makes CPUs love arrays: reading one element pulls its neighbors into ultra-fast cache automatically.",
    },
    {
      tag: "p",
      text: "The catch? Beginners often write two nested loops ('check every pair' or 'recompute every subarray') and accidentally turn a clean O(n) problem into a sluggish O(n²) bottleneck. Every pattern in this section is a reusable trick for avoiding redundant scans—whether by halving a sorted array (Binary Search), sliding a reusable window, or precomputing prefix totals once.",
    },
    {
      tag: "h2",
      text: "How to spot the right array pattern",
    },
    {
      tag: "ul",
      items: [
        "Is the array sorted or monotonic? Reach for Binary Search or Two Pointers first.",
        "Asked for a contiguous subarray sum, max, or length? Check Sliding Window, Prefix Sum, or Kadane's Algorithm.",
        "Need in-place partitioning or a majority vote in O(1) memory? Dutch National Flag and Boyer-Moore shine.",
      ],
    },
    {
      tag: "h2",
      text: "Arrays roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Binary Search](/algorithms/arrays/binary-search)",
          "Easy",
          "Halve a sorted or monotonic search space on every comparison",
          "O(log n)",
          "O(1)",
        ],
        [
          "[Two Pointers](/algorithms/arrays/two-pointers)",
          "Easy",
          "Coordinate two moving indices to collapse nested O(n²) scans into O(n)",
          "O(n)",
          "O(1)",
        ],
        [
          "[Prefix Sum](/algorithms/arrays/prefix-sum)",
          "Easy",
          "Precompute cumulative totals so any subarray sum answers in O(1)",
          "O(n) build / O(1) query",
          "O(n)",
        ],
        [
          "[Sliding Window](/algorithms/arrays/sliding-window)",
          "Medium",
          "Grow and shrink a contiguous window without recounting overlapping elements",
          "O(n)",
          "O(1) – O(k)",
        ],
        [
          "[Kadane's Algorithm](/algorithms/arrays/kadanes)",
          "Medium",
          "Drop negative running sums to find the maximum subarray in one pass",
          "O(n)",
          "O(1)",
        ],
        [
          "[Dutch National Flag](/algorithms/arrays/dutch-national-flag)",
          "Medium",
          "Partition elements into three zones in place using low, mid, and high pointers",
          "O(n)",
          "O(1)",
        ],
        [
          "[Boyer-Moore Majority](/algorithms/arrays/boyer-moore)",
          "Medium",
          "Pair off distinct elements so the true majority element survives in O(1) space",
          "O(n)",
          "O(1)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Before writing a nested loop over an array, ask: 'Can I keep a running state as I sweep once left-to-right, or sort first to unlock Two Pointers / Binary Search?'",
    },
  ],
  items: [
    {
      name: "Binary Search",
      href: "/algorithms/arrays/binary-search",
      type: "Easy",
      about: [
        {
          tag: "h1",
          text: "Binary Search",
        },
        {
          tag: "p",
          text: "Suppose someone hands you a 1,000-page dictionary and asks you to find the word 'Mantis'. You would never start at page 1 and flip one page at a time—you open straight to the middle, check whether 'Mantis' comes before or after that page, and immediately throw away half the book.",
        },
        {
          tag: "p",
          text: "That is Binary Search in a nutshell. Whenever your search space is sorted (or even just monotonic—false for a while, then true forever), checking the midpoint cuts the remaining candidates in half on every single step. Instead of a million checks, you need at most 20.",
        },
        {
          tag: "h2",
          text: "When to reach for Binary Search",
        },
        {
          tag: "ul",
          items: [
            "Looking up an exact target or insertion boundary (lower_bound / upper_bound) in a sorted array.",
            "Searching on the answer space itself (e.g., 'what is the minimum ship capacity to deliver packages in D days?').",
            "Finding a peak element or pivot in a rotated sorted array where one half is always guaranteed to be ordered.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Always compute mid = left + (right - left) / 2 rather than (left + right) / 2 to avoid 32-bit signed integer overflow on large indices.",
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
            text: "If target happens to sit at the very first midpoint ⌊(n − 1) / 2⌋, the algorithm returns after a single comparison without shrinking the interval.",
          },
          {
            tag: "ul",
            items: [
              "Initialise left and right — O(1)",
              "First probe arr[mid] == target succeeds immediately — 1 comparison",
              "Total best-case work: O(1)",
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
            text: "Each unsuccessful comparison halves the remaining search space from size k to at most ⌊k / 2⌋. Across all equally likely target positions, the expected number of probes is approximately log₂(n) − 1.",
          },
          {
            tag: "ul",
            items: [
              "Search interval size shrinks: n → n/2 → n/4 → … → 1",
              "Each iteration performs O(1) arithmetic and one comparison",
              "Expected iterations: Θ(log₂ n) → O(log n) average",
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
            text: "The worst case occurs when target is absent or sits at an extreme boundary that is only isolated once the interval shrinks to size 1.",
          },
          {
            tag: "ul",
            items: [
              "After k iterations, at most n / 2^k elements remain",
              "Loop terminates once n / 2^k < 1, i.e., k = ⌊log₂ n⌋ + 1 iterations",
              "Even for n = 1,000,000,000 elements, worst case is at most 30 comparisons — O(log n)",
            ],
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
            text: "Iterative Binary Search operates directly on the input array using only three scalar integer variables.",
          },
          {
            tag: "ul",
            items: [
              "left, right, and mid integer indices — O(1)",
              "Zero heap allocations or auxiliary arrays",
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
            text: "Memory usage is completely independent of the input size n and the target position.",
          },
          {
            tag: "ul",
            items: [
              "No copies or slices of the array are created",
              "Iterative loop avoids recursion stack frames",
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
            text: "Even when the search runs all ⌊log₂ n⌋ + 1 iterations without finding the target, no additional memory is allocated.",
          },
          {
            tag: "ul",
            items: [
              "Iterative version: strictly O(1) auxiliary space",
              "Note: a recursive implementation uses O(log n) call-stack space for the active frames",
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
          text: "Below is the canonical closed-interval iterative Binary Search template. Keeping both endpoints inclusive ([left, right]) makes the loop termination condition and midpoint update crystal clear and prevents infinite loops.",
        },
        {
          tag: "code",
          language: "text",
          text: "function binarySearch(arr, target):\n    left  ← 0\n    right ← length(arr) − 1\n\n    while left ≤ right:\n        mid ← left + ⌊(right − left) / 2⌋     // avoids integer overflow\n\n        if arr[mid] == target:\n            return mid                         // target found\n        else if arr[mid] < target:\n            left ← mid + 1                     // discard left half including mid\n        else:\n            right ← mid − 1                    // discard right half including mid\n\n    return −1                                  // target not present",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Set left = 0 and right = n − 1 so the entire sorted array [left, right] is our active search interval.",
            "Continue looping while left ≤ right — even when left == right, that single remaining element still needs to be checked.",
            "Compute mid = left + ⌊(right − left) / 2⌋ instead of (left + right) / 2 so large indices cannot overflow a 32-bit signed integer.",
            "Compare arr[mid] against target: if they match, return mid immediately.",
            "If arr[mid] < target, every index ≤ mid is strictly smaller than target (by sorted order), so safely advance left = mid + 1.",
            "If arr[mid] > target, every index ≥ mid is strictly larger than target, so safely pull right = mid − 1.",
            "If the loop exits with left > right, the active interval is empty and target does not exist in the array — return −1.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Trace arr = [2, 5, 8, 12, 16, 23, 38], target = 23. Start with left = 0, right = 6 → mid = 3, arr[3] = 12 < 23, so left becomes 4. Next, left = 4, right = 6 → mid = 5, arr[5] = 23 == target → return 5. Only 2 comparisons were needed instead of scanning 6 elements linearly. Loop invariant: if target exists in arr, it is guaranteed to lie inside arr[left..right] at the start of every iteration.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint binarySearch(const vector<int>& arr, int target) {\n    int left = 0, right = (int)arr.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    vector<int> arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n    int target = 23;\n    int idx = binarySearch(arr, target);\n    cout << "Found at index: " << idx << endl;\n    return 0;\n}',
        python:
          'def binary_search(arr: list[int], target: int) -> int:\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = left + (right - left) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint("Found at index:", binary_search([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23))',
        java: 'public class BinarySearch {\n    public static int search(int[] arr, int target) {\n        int left = 0, right = arr.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n    public static void main(String[] args) {\n        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n        System.out.println("Found at index: " + search(arr, 23));\n    }\n}',
        js: 'function binarySearch(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = left + Math.floor((right - left) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}\n\nconsole.log("Found at index:", binarySearch([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 23));',
        c: '#include <stdio.h>\n\nint binarySearch(const int *arr, int n, int target) {\n    int left = 0, right = n - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}\n\nint main(void) {\n    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n    printf("Found at index: %d\\n", binarySearch(arr, 10, 23));\n    return 0;\n}',
        "c#": 'using System;\n\nclass BinarySearchDemo {\n    static int Search(int[] arr, int target) {\n        int left = 0, right = arr.Length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n    static void Main() {\n        Console.WriteLine("Found at index: " + Search(new[]{2,5,8,12,16,23,38,56,72,91}, 23));\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc binarySearch(arr []int, target int) int {\n    left, right := 0, len(arr)-1\n    for left <= right {\n        mid := left + (right-left)/2\n        if arr[mid] == target { return mid }\n        if arr[mid] < target { left = mid + 1 } else { right = mid - 1 }\n    }\n    return -1\n}\n\nfunc main() {\n    fmt.Println("Found at index:", binarySearch([]int{2,5,8,12,16,23,38,56,72,91}, 23))\n}',
        rust: 'fn binary_search(arr: &[i32], target: i32) -> Option<usize> {\n    let (mut left, mut right) = (0usize, arr.len());\n    while left < right {\n        let mid = left + (right - left) / 2;\n        if arr[mid] == target { return Some(mid); }\n        if arr[mid] < target { left = mid + 1; } else { right = mid; }\n    }\n    None\n}\n\nfn main() {\n    println!("Found at index: {:?}", binary_search(&[2,5,8,12,16,23,38,56,72,91], 23));\n}',
        swift:
          'func binarySearch(_ arr: [Int], _ target: Int) -> Int {\n    var left = 0, right = arr.count - 1\n    while left <= right {\n        let mid = left + (right - left) / 2\n        if arr[mid] == target { return mid }\n        if arr[mid] < target { left = mid + 1 } else { right = mid - 1 }\n    }\n    return -1\n}\n\nprint("Found at index:", binarySearch([2,5,8,12,16,23,38,56,72,91], 23))',
        kotlin:
          'fun binarySearch(arr: IntArray, target: Int): Int {\n    var left = 0\n    var right = arr.lastIndex\n    while (left <= right) {\n        val mid = left + (right - left) / 2\n        when {\n            arr[mid] == target -> return mid\n            arr[mid] < target -> left = mid + 1\n            else -> right = mid - 1\n        }\n    }\n    return -1\n}\n\nfun main() {\n    println("Found at index: ${binarySearch(intArrayOf(2,5,8,12,16,23,38,56,72,91), 23)}")\n}',
        scala:
          'object Main extends App {\n  def binarySearch(arr: Array[Int], target: Int): Int = {\n    var left = 0\n    var right = arr.length - 1\n    while (left <= right) {\n      val mid = left + (right - left) / 2\n      if (arr(mid) == target) return mid\n      if (arr(mid) < target) left = mid + 1 else right = mid - 1\n    }\n    -1\n  }\n  println("Found at index: " + binarySearch(Array(2,5,8,12,16,23,38,56,72,91), 23))\n}',
      },
      related: [
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Binary Search Tree",
          href: "/algorithms/trees/bst",
        },
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Longest Increasing Subsequence",
          href: "/algorithms/dynamic_programming/lis",
        },
      ],
    },
    {
      name: "Two Pointers",
      href: "/algorithms/arrays/two-pointers",
      type: "Easy",
      related: [
        {
          name: "Binary Search",
          href: "/algorithms/arrays/binary-search",
        },
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
        {
          name: "Valid Palindrome",
          href: "/algorithms/strings/palindrome",
        },
        {
          name: "Dutch National Flag",
          href: "/algorithms/arrays/dutch-national-flag",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Two Pointers",
        },
        {
          tag: "p",
          text: "The Two Pointers pattern uses two index variables that move through a sequence according to a rule, instead of one index moving alone or two nested loops moving independently. The two most common variants are opposite-direction (one pointer starts at each end and they move toward each other) and same-direction (both pointers start near the beginning and move forward at different rates, sometimes called the 'fast and slow' or 'read/write' variant).",
        },
        {
          tag: "p",
          text: "Its value is asymptotic: a brute-force search for a pair or triplet satisfying a condition typically costs O(n²) or O(n³) with nested loops. In highly concurrent environments — like a server-authoritative multiplayer backend matching game states — nested loops introduce unacceptable latency. Two Pointers exploits sorted order (or a monotonic property) to discard half the remaining search space on every step, collapsing that to O(n).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The array or string is sorted, or can be sorted without breaking the problem's constraints",
            "You're looking for a pair, triplet, or subarray that satisfies a numeric condition — target sum, target product, closest difference",
            "You need an in-place answer with O(1) extra space (removing duplicates, partitioning, reversing)",
            "You're merging two already-sorted sequences",
            "You're checking a structural property like palindrome symmetry",
          ],
        },
        {
          tag: "h2",
          text: "Variant comparison",
        },
        {
          tag: "table",
          headers: ["Variant", "Pointer Movement", "Classic Problems"],
          rows: [
            [
              "Opposite-direction",
              "left starts at 0, right starts at n−1, they move toward each other",
              "Two Sum II, Container With Most Water, Valid Palindrome",
            ],
            [
              "Same-direction (fast/slow)",
              "Both start at 0; fast advances every step, slow advances conditionally",
              "Remove Duplicates from Sorted Array, Move Zeroes",
            ],
            [
              "Three pointers",
              "One fixed/anchored, two opposite-direction pointers scan the remainder",
              "3Sum, 3Sum Closest, Dutch National Flag",
            ],
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Two Pointers and Sliding Window are siblings: Sliding Window is really 'same-direction Two Pointers' where the region between the pointers represents a window whose contents matter, not just the two boundary values.",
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
            text: "Even when the answer is found on the very first comparison, the algorithm is still classified O(n) — Two Pointers has no way to know in advance where the answer lies, so it cannot skip the O(1) setup cost relative to input size n.",
          },
          {
            tag: "ol",
            items: [
              "Initialise left = 0 and right = n − 1 — O(1)",
              "arr[left] + arr[right] equals target on the very first check",
              "Loop exits after exactly 1 iteration — O(1) inner work",
              "Classification remains O(n) because correctness depends on the pointers being able to reach any element of an n-sized input",
            ],
          },
          {
            tag: "note",
            variant: "tip",
            text: "'Best case O(1) work done' and 'best case time complexity classification' are different things — always classify by what the algorithm is capable of needing, not by the luckiest possible input.",
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n)",
          },
          {
            tag: "p",
            text: "On a uniformly random sorted array, the expected number of iterations before the pointers meet or the answer is found is proportional to n. Each iteration moves exactly one pointer by one position, so the two pointers can make at most n − 1 combined moves before colliding.",
          },
          {
            tag: "ul",
            items: [
              "left only increases, right only decreases — neither pointer revisits a position",
              "Total combined pointer movement across the whole run is bounded by n",
              "Each iteration does O(1) work: one addition, one comparison, one pointer update",
              "n iterations × O(1) per iteration = O(n) average",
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
            text: "The worst case happens when no valid pair exists at all, or the only valid pair sits at the final possible comparison — the pointers must walk all the way to the middle of the array before the loop condition left < right fails.",
          },
          {
            tag: "ul",
            items: [
              "left advances from 0 up to ⌊n/2⌋",
              "right retreats from n − 1 down to ⌈n/2⌉",
              "Total comparisons made: n − 1, which is Θ(n)",
              "This matches the Ω(n) lower bound for any algorithm that must inspect every element at least once in the worst case — Two Pointers is asymptotically optimal here",
            ],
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
            text: "Two Pointers operates in-place on the original array. The only memory used is a fixed, small number of scalar variables.",
          },
          {
            tag: "ul",
            items: [
              "left index — O(1)",
              "right index — O(1)",
              "a temporary sum/comparison variable — O(1)",
              "no auxiliary arrays, hash sets, or recursive call stack",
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
            text: "Memory usage never depends on the values inside the array or how many iterations run — it is structurally constant.",
          },
          {
            tag: "ul",
            items: [
              "The algorithm reads the input array directly without copying it",
              "Loop variables remain fixed-size integers regardless of n",
              "Iterative implementation — no growing call stack",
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
            text: "Even traversing the entire array without success allocates nothing beyond the two index variables already accounted for.",
          },
          {
            tag: "ul",
            items: [
              "2 integer pointers + O(1) temporaries, regardless of n",
              "If the caller wants the actual pair returned, that's O(1) to store two indices, not O(n)",
            ],
          },
          {
            tag: "note",
            variant: "warning",
            text: "If a problem asks you to collect ALL valid pairs (not just one), the output itself can be O(n) or larger — that space belongs to the result set, not to the algorithm's auxiliary footprint.",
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
          text: "Below is the canonical opposite-direction template, solving 'Two-Sum II': given a 1-indexed sorted array, return the positions of the two nums that add up to a target.",
        },
        {
          tag: "code",
          language: "text",
          text: "function twoSum(arr, target):\n            left  ← 0\n            right ← length(arr) − 1\n\n            while left < right:\n                sum_current ← arr[left] + arr[right]\n\n                if sum_current == target:\n                    return [left + 1, right + 1]      // found\n                else if sum_current < target:\n                    left ← left + 1                    // need a larger sum\n                else:\n                    right ← right − 1                  // need a smaller sum\n\n            return NOT_FOUND",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise left to the first index (0) and right to the last index (n − 1).",
            "Enter the loop: continue as long as left < right — they haven't crossed or met.",
            "Compute sum_current = arr[left] + arr[right] in O(1).",
            "If sum_current equals target → pair found. Return 1-based indices immediately.",
            "If sum_current is too small, arr[left] is too small. Increment left to move to a strictly larger value (array is sorted ascending).",
            "If sum_current is too large, arr[right] is too large. Decrement right to move to a strictly smaller value.",
            "Each iteration discards at least one index permanently — the search space strictly shrinks.",
            "If the loop exits without returning, no valid pair exists for the given target.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Loop invariant: at the start of every iteration, if a valid pair exists in the original array, at least one such pair lies within arr[left..right]. Each branch only discards index positions that are provably part of no valid pair given the sorted order, so the invariant is preserved until either a pair is found or the search space is exhausted.",
        },
        {
          tag: "h2",
          text: "Termination proof",
        },
        {
          tag: "p",
          text: "Every iteration strictly increases left or strictly decreases right by exactly one. The quantity (right − left) therefore strictly decreases on every iteration and starts at a finite value (n − 1), so the loop condition left < right is guaranteed to become false after at most n − 1 iterations.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    int left = 0;\n    int right = nums.size() - 1;\n    int sum;\n\n    while (left < right) {\n        sum = nums[left] + nums[right];\n        \n        if (sum == target) {\n            // Returning 1-based indices as per classic Two Sum II rules\n            return {left + 1, right + 1};\n        } else if (sum < target) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n    return {-1, -1};\n}\n\nint main() {\n    vector<int> nums = {2, 7, 11, 15};\n    int target = 9;\n    vector<int> result = twoSum(nums, target);\n    cout << "Indices: " << result[0] << ", " << result[1] << endl;\n    return 0;\n}',
        python:
          'def two_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    \n    while left < right:\n        current_sum = nums[left] + nums[right]\n        if current_sum == target:\n            return [left + 1, right + 1]\n        elif current_sum < target:\n            left += 1\n        else:\n            right -= 1\n            \n    return [-1, -1]\n\nif __name__ == "__main__":\n    nums = [2, 7, 11, 15]\n    target = 9\n    result = two_sum(nums, target)\n    print(f"Indices: {result[0]}, {result[1]}")',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static int[] twoSum(int[] nums, int target) {\n        int left = 0;\n        int right = nums.length - 1;\n        \n        while (left < right) {\n            int sum = nums[left] + nums[right];\n            if (sum == target) {\n                return new int[]{left + 1, right + 1};\n            } else if (sum < target) {\n                left++;\n            } else {\n                right--;\n            }\n        }\n        return new int[]{-1, -1};\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {2, 7, 11, 15};\n        int target = 9;\n        int[] result = twoSum(nums, target);\n        System.out.println("Indices: " + result[0] + ", " + result[1]);\n    }\n}',
        js: 'function twoSum(nums, target) {\n    let left = 0;\n    let right = nums.length - 1;\n    \n    while (left < right) {\n        const sum = nums[left] + nums[right];\n        if (sum === target) {\n            return [left + 1, right + 1];\n        } else if (sum < target) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n    return [-1, -1];\n}\n\nconst nums = [2, 7, 11, 15];\nconst target = 9;\nconst result = twoSum(nums, target);\nconsole.log("Indices:", result[0], ",", result[1]);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    int left = 0;\n    int right = numsSize - 1;\n    int* result = (int*)malloc(2 * sizeof(int));\n    *returnSize = 2;\n    \n    while (left < right) {\n        int sum = nums[left] + nums[right];\n        if (sum == target) {\n            result[0] = left + 1;\n            result[1] = right + 1;\n            return result;\n        } else if (sum < target) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n    \n    result[0] = -1;\n    result[1] = -1;\n    return result;\n}\n\nint main() {\n    int nums[] = {2, 7, 11, 15};\n    int target = 9;\n    int returnSize;\n    int* result = twoSum(nums, 4, target, &returnSize);\n    printf("Indices: %d, %d\\n", result[0], result[1]);\n    free(result);\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    public static int[] TwoSum(int[] nums, int target) {\n        int left = 0;\n        int right = nums.Length - 1;\n        \n        while (left < right) {\n            int sum = nums[left] + nums[right];\n            if (sum == target) {\n                return new int[] { left + 1, right + 1 };\n            } else if (sum < target) {\n                left++;\n            } else {\n                right--;\n            }\n        }\n        return new int[] { -1, -1 };\n    }\n\n    static void Main() {\n        int[] nums = { 2, 7, 11, 15 };\n        int target = 9;\n        int[] result = TwoSum(nums, target);\n        Console.WriteLine($"Indices: {result[0]}, {result[1]}");\n    }\n}',
        swift:
          'func twoSum(_ nums: [Int], _ target: Int) -> [Int] {\n    var left = 0\n    var right = nums.count - 1\n    \n    while left < right {\n        let sum = nums[left] + nums[right]\n        if sum == target {\n            return [left + 1, right + 1]\n        } else if sum < target {\n            left += 1\n        } else {\n            right -= 1\n        }\n    }\n    return [-1, -1]\n}\n\nlet nums = [2, 7, 11, 15]\nlet result = twoSum(nums, 9)\nprint("Indices: \\(result[0]), \\(result[1])")',
        kotlin:
          'fun twoSum(nums: IntArray, target: Int): IntArray {\n    var left = 0\n    var right = nums.size - 1\n    \n    while (left < right) {\n        val sum = nums[left] + nums[right]\n        if (sum == target) {\n            return intArrayOf(left + 1, right + 1)\n        } else if (sum < target) {\n            left++\n        } else {\n            right--\n        }\n    }\n    return intArrayOf(-1, -1)\n}\n\nfun main() {\n    val nums = intArrayOf(2, 7, 11, 15)\n    val target = 9\n    val result = twoSum(nums, target)\n    println("Indices: ${result[0]}, ${result[1]}")\n}',
        scala:
          'object Main extends App {\n    def twoSum(nums: Array[Int], target: Int): Array[Int] = {\n        var left = 0\n        var right = nums.length - 1\n        \n        while (left < right) {\n            val sum = nums(left) + nums(right)\n            if (sum == target) {\n                return Array(left + 1, right + 1)\n            } else if (sum < target) {\n                left += 1\n            } else {\n                right -= 1\n            }\n        }\n        Array(-1, -1)\n    }\n\n    val nums = Array(2, 7, 11, 15)\n    val target = 9\n    val result = twoSum(nums, target)\n    println(s"Indices: ${result(0)}, ${result(1)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc twoSum(nums []int, target int) []int {\n    left := 0\n    right := len(nums) - 1\n    \n    for left < right {\n        sum := nums[left] + nums[right]\n        if sum == target {\n            return []int{left + 1, right + 1}\n        } else if sum < target {\n            left++\n        } else {\n            right--\n        }\n    }\n    return []int{-1, -1}\n}\n\nfunc main() {\n    nums := []int{2, 7, 11, 15}\n    target := 9\n    result := twoSum(nums, target)\n    fmt.Printf("Indices: %d, %d\\n", result[0], result[1])\n}',
        rust: 'fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {\n    let mut left = 0;\n    let mut right = nums.len() - 1;\n    \n    while left < right {\n        let sum = nums[left] + nums[right];\n        if sum == target {\n            return vec![(left + 1) as i32, (right + 1) as i32];\n        } else if sum < target {\n            left += 1;\n        } else {\n            right -= 1;\n        }\n    }\n    vec![-1, -1]\n}\n\nfn main() {\n    let nums = vec![2, 7, 11, 15];\n    let target = 9;\n    let result = two_sum(nums, target);\n    println!("Indices: {}, {}", result[0], result[1]);\n}',
      },
    },
    {
      name: "Prefix Sum",
      href: "/algorithms/arrays/prefix-sum",
      type: "Easy",
      related: [
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
        {
          name: "Fenwick Tree (BIT)",
          href: "/algorithms/range_structures/fenwick",
        },
        {
          name: "Segment Tree",
          href: "/algorithms/range_structures/segment-tree",
        },
        {
          name: "Two Sum",
          href: "/algorithms/hash_maps/two-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Prefix Sum",
        },
        {
          tag: "p",
          text: "A prefix sum array precomputes the cumulative sum of all elements up to each index, so that the sum of any contiguous range [i, j] of the original array can be answered in O(1) time afterward, instead of O(j − i) per query.",
        },
        {
          tag: "p",
          text: "Formally, arr_prefix[i] = arr[0] + arr[1] + ... + arr[i−1] (with arr_prefix[0] = 0 by convention). The sum of the original range arr[i..j] inclusive is then simply arr_prefix[j+1] − arr_prefix[i] — a single subtraction.",
        },
        {
          tag: "p",
          text: "Prefix sums are excellent for offline batch processing before transmission. If a sensor gateway logs offline data metrics and needs to query cumulative totals before dispatching them via long-range networks like LoRa, prefix sums reduce processing time to O(1) per query. It is also heavily used in 2D array analysis, such as validating move bounds or scoring regions on a grid-based game board.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need to answer many range-sum queries on a static (non-changing) array",
            "The problem involves 'subarray sum equals K' — pair with a hash map of prefix sums seen so far to find such subarrays in O(n)",
            "2D variant: precompute a 2D prefix sum to answer rectangle-sum queries in O(1)",
            "Difference-array variant: the same idea in reverse, used for efficient range-update operations",
          ],
        },
        {
          tag: "table",
          headers: ["Operation", "Without Prefix Sum", "With Prefix Sum"],
          rows: [
            ["Single range-sum query", "O(j − i)", "O(1) after O(n) preprocessing"],
            ["m range-sum queries", "O(m · n) worst case", "O(n + m)"],
            [
              "Subarray sum equals K (count)",
              "O(n²) brute force",
              "O(n) with hash map of running prefix sums",
            ],
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "'Subarray sum equals K' is really a Two Sum problem in disguise: you're looking for two prefix sums whose difference is K. A hash map tracking seen prefixes resolves it in O(n).",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n) build / O(1) query",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n) build, O(1) per query",
          },
          {
            tag: "p",
            text: "Building the prefix array always requires visiting every element once — there is no shortcut even for the simplest possible input — and once built, every query is answered with a single subtraction regardless of the range size.",
          },
          {
            tag: "ul",
            items: [
              "Build loop: arr_prefix[i] = arr_prefix[i−1] + arr[i−1] for all i — Θ(n)",
              "Each query: arr_prefix[j+1] − arr_prefix[i] — O(1), always exactly one subtraction",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n) build, O(1) per query",
          },
          {
            tag: "p",
            text: "Build cost and per-query cost are both structurally fixed and don't depend on the values in the array, only on its length and the number of queries m.",
          },
          {
            tag: "ul",
            items: [
              "Build: n additions, one per index — Θ(n)",
              "m queries × O(1) each = O(m)",
              "Total for n elements and m queries: O(n + m)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n) build, O(1) per query",
          },
          {
            tag: "p",
            text: "There is no input that makes arr_prefix-sum construction or querying slower than the bounds above — both are structurally guaranteed regardless of array contents.",
          },
          {
            tag: "ul",
            items: [
              "Build remains Θ(n) in every case — a single linear scan with no conditional branching",
              "Query remains O(1) in every case — always exactly one subtraction",
              "Compare to brute force which is O(n) per query and O(nm) total — prefix sum wins decisively as m grows",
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
            text: "The prefix sum array itself must store one cumulative value per original element (plus one sentinel at index 0), so it always requires Θ(n) space, regardless of the values being summed.",
          },
          {
            tag: "ul",
            items: [
              "prefix array of length n + 1 — Θ(n)",
              "No way to avoid this allocation if O(1) queries are required",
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
            text: "Space usage is identical for every input of a given length n — it's purely a function of array length, not content.",
          },
          {
            tag: "ul",
            items: [
              "1 array of n+1 integers — Θ(n)",
              "Optional hash map for the 'subarray sum = K' variant adds up to O(n) more in the worst case",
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
            text: "No input increases the space beyond the fixed prefix array.",
          },
          {
            tag: "ul",
            items: [
              "1D prefix sum: O(n)",
              "2D prefix sum: O(rows × cols)",
              "Can be reduced to O(1) extra space if you're allowed to overwrite the input array in place",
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
          text: "Build the prefix array once in O(n), then answer any range-sum query in O(1):",
        },
        {
          tag: "code",
          language: "text",
          text: "function buildPrefixSum(arr):\n            n ← length(arr)\n            arr_prefix ← array of size n + 1, all zero\n            for i from 1 to n:\n                arr_prefix[i] ← arr_prefix[i − 1] + arr[i − 1]\n            return arr_prefix\n\n        function rangeSum(arr_prefix, i, j):        // inclusive range [i, j] over original arr\n            return arr_prefix[j + 1] − arr_prefix[i]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Allocate a prefix array of size n + 1 and set arr_prefix[0] = 0 — this sentinel represents 'sum of zero elements', avoiding off-by-one issues.",
            "For each index i from 1 to n, compute arr_prefix[i] = arr_prefix[i-1] + arr[i-1]. This accumulates the running total.",
            "To query the inclusive range [i, j], compute arr_prefix[j+1] − arr_prefix[i].",
            "arr_prefix[j+1] holds the sum of arr[0..j] (everything up to and including j).",
            "arr_prefix[i] holds the sum of arr[0..i-1] (everything before i).",
            "Subtracting removes the unwanted arr_prefix, leaving exactly arr[i..j].",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By definition, arr_prefix[k] = Σ(arr[0..k-1]). The sum of arr[i..j] is Σ(arr[0..j]) − Σ(arr[0..i-1]) = arr_prefix[j+1] − arr_prefix[i]. This is just basic algebra on cumulative sums — the prefix array is built once in O(n) so that every subsequent query is a single subtraction instead of a fresh O(range length) loop.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n\nusing namespace std;\n\n// Build phase: O(n) Time, O(n) Space\nvector<int> buildPrefixSum(const vector<int>& nums) {\n    vector<int> arr_prefix(nums.size() + 1, 0);\n    for (size_t i = 0; i < nums.size(); i++) {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n    }\n    return arr_prefix;\n}\n\n// Query phase: O(1) Time\nint sumRange(const vector<int>& arr_prefix, int left, int right) {\n    return arr_prefix[right + 1] - arr_prefix[left];\n}\n\nint main() {\n    vector<int> nums = {-2, 0, 3, -5, 2, -1};\n    vector<int> arr_prefix = buildPrefixSum(nums);\n    \n    cout << "Sum [0, 2]: " << sumRange(arr_prefix, 0, 2) << endl;\n    cout << "Sum [2, 5]: " << sumRange(arr_prefix, 2, 5) << endl;\n    cout << "Sum [0, 5]: " << sumRange(arr_prefix, 0, 5) << endl;\n    \n    return 0;\n}',
        python:
          'def build_prefix_sum(nums):\n    arr_prefix = [0] * (len(nums) + 1)\n    for i in range(len(nums)):\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i]\n    return arr_prefix\n\ndef sum_range(arr_prefix, left: int, right: int) -> int:\n    return arr_prefix[right + 1] - arr_prefix[left]\n\nif __name__ == "__main__":\n    nums = [-2, 0, 3, -5, 2, -1]\n    arr_prefix = build_prefix_sum(nums)\n    \n    print(f"Sum [0, 2]: {sum_range(arr_prefix, 0, 2)}")\n    print(f"Sum [2, 5]: {sum_range(arr_prefix, 2, 5)}")\n    print(f"Sum [0, 5]: {sum_range(arr_prefix, 0, 5)}")',
        java: 'public class Main {\n    public static int[] buildPrefixSum(int[] nums) {\n        int[] arr_prefix = new int[nums.length + 1];\n        for (int i = 0; i < nums.length; i++) {\n            arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n        }\n        return arr_prefix;\n    }\n\n    public static int sumRange(int[] arr_prefix, int left, int right) {\n        return arr_prefix[right + 1] - arr_prefix[left];\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-2, 0, 3, -5, 2, -1};\n        int[] arr_prefix = buildPrefixSum(nums);\n        \n        System.out.println("Sum [0, 2]: " + sumRange(arr_prefix, 0, 2));\n        System.out.println("Sum [2, 5]: " + sumRange(arr_prefix, 2, 5));\n        System.out.println("Sum [0, 5]: " + sumRange(arr_prefix, 0, 5));\n    }\n}',
        js: 'function buildPrefixSum(nums) {\n    const arr_prefix = new Array(nums.length + 1).fill(0);\n    for (let i = 0; i < nums.length; i++) {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n    }\n    return arr_prefix;\n}\n\nfunction sumRange(arr_prefix, left, right) {\n    return arr_prefix[right + 1] - arr_prefix[left];\n}\n\nconst nums = [-2, 0, 3, -5, 2, -1];\nconst arr_prefix = buildPrefixSum(nums);\n\nconsole.log("Sum [0, 2]:", sumRange(arr_prefix, 0, 2));\nconsole.log("Sum [2, 5]:", sumRange(arr_prefix, 2, 5));\nconsole.log("Sum [0, 5]:", sumRange(arr_prefix, 0, 5));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nint* buildPrefixSum(int* nums, int numsSize) {\n    int* arr_prefix = (int*)malloc((numsSize + 1) * sizeof(int));\n    arr_prefix[0] = 0;\n    for (int i = 0; i < numsSize; i++) {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n    }\n    return arr_prefix;\n}\n\nint sumRange(int* arr_prefix, int left, int right) {\n    return arr_prefix[right + 1] - arr_prefix[left];\n}\n\nint main() {\n    int nums[] = {-2, 0, 3, -5, 2, -1};\n    int* arr_prefix = buildPrefixSum(nums, 6);\n    \n    printf("Sum [0, 2]: %d\\n", sumRange(arr_prefix, 0, 2));\n    printf("Sum [2, 5]: %d\\n", sumRange(arr_prefix, 2, 5));\n    printf("Sum [0, 5]: %d\\n", sumRange(arr_prefix, 0, 5));\n    \n    free(arr_prefix);\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[] BuildPrefixSum(int[] nums) {\n        int[] arr_prefix = new int[nums.Length + 1];\n        for (int i = 0; i < nums.Length; i++) {\n            arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n        }\n        return arr_prefix;\n    }\n\n    static int SumRange(int[] arr_prefix, int left, int right) {\n        return arr_prefix[right + 1] - arr_prefix[left];\n    }\n\n    static void Main() {\n        int[] nums = {-2, 0, 3, -5, 2, -1};\n        int[] arr_prefix = BuildPrefixSum(nums);\n        \n        Console.WriteLine($"Sum [0, 2]: {SumRange(arr_prefix, 0, 2)}");\n        Console.WriteLine($"Sum [2, 5]: {SumRange(arr_prefix, 2, 5)}");\n        Console.WriteLine($"Sum [0, 5]: {SumRange(arr_prefix, 0, 5)}");\n    }\n}',
        swift:
          'func buildPrefixSum(_ nums: [Int]) -> [Int] {\n    var arr_prefix = Array(repeating: 0, count: nums.count + 1)\n    for i in 0..<nums.count {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i]\n    }\n    return arr_prefix\n}\n\nfunc sumRange(_ arr_prefix: [Int], _ left: Int, _ right: Int) -> Int {\n    return arr_prefix[right + 1] - arr_prefix[left]\n}\n\nlet nums = [-2, 0, 3, -5, 2, -1]\nlet arr_prefix = buildPrefixSum(nums)\n\nprint("Sum [0, 2]: \\(sumRange(arr_prefix, 0, 2))")\nprint("Sum [2, 5]: \\(sumRange(arr_prefix, 2, 5))")\nprint("Sum [0, 5]: \\(sumRange(arr_prefix, 0, 5))")',
        kotlin:
          'fun buildPrefixSum(nums: IntArray): IntArray {\n    val arr_prefix = IntArray(nums.size + 1)\n    for (i in nums.indices) {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i]\n    }\n    return arr_prefix\n}\n\nfun sumRange(arr_prefix: IntArray, left: Int, right: Int): Int {\n    return arr_prefix[right + 1] - arr_prefix[left]\n}\n\nfun main() {\n    val nums = intArrayOf(-2, 0, 3, -5, 2, -1)\n    val arr_prefix = buildPrefixSum(nums)\n    \n    println("Sum [0, 2]: ${sumRange(arr_prefix, 0, 2)}")\n    println("Sum [2, 5]: ${sumRange(arr_prefix, 2, 5)}")\n    println("Sum [0, 5]: ${sumRange(arr_prefix, 0, 5)}")\n}',
        scala:
          'object Main extends App {\n    def buildPrefixSum(nums: Array[Int]): Array[Int] = {\n        val arr_prefix = new Array[Int](nums.length + 1)\n        for (i <- nums.indices) {\n            arr_prefix(i + 1) = arr_prefix(i) + nums(i)\n        }\n        arr_prefix\n    }\n\n    def sumRange(arr_prefix: Array[Int], left: Int, right: Int): Int = {\n        arr_prefix(right + 1) - arr_prefix(left)\n    }\n\n    val nums = Array(-2, 0, 3, -5, 2, -1)\n    val arr_prefix = buildPrefixSum(nums)\n    \n    println(s"Sum [0, 2]: ${sumRange(arr_prefix, 0, 2)}")\n    println(s"Sum [2, 5]: ${sumRange(arr_prefix, 2, 5)}")\n    println(s"Sum [0, 5]: ${sumRange(arr_prefix, 0, 5)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc buildPrefixSum(nums []int) []int {\n    arr_prefix := make([]int, len(nums)+1)\n    for i := 0; i < len(nums); i++ {\n        arr_prefix[i+1] = arr_prefix[i] + nums[i]\n    }\n    return arr_prefix\n}\n\nfunc sumRange(arr_prefix []int, left int, right int) int {\n    return arr_prefix[right+1] - arr_prefix[left]\n}\n\nfunc main() {\n    nums := []int{-2, 0, 3, -5, 2, -1}\n    arr_prefix := buildPrefixSum(nums)\n    \n    fmt.Printf("Sum [0, 2]: %d\\n", sumRange(arr_prefix, 0, 2))\n    fmt.Printf("Sum [2, 5]: %d\\n", sumRange(arr_prefix, 2, 5))\n    fmt.Printf("Sum [0, 5]: %d\\n", sumRange(arr_prefix, 0, 5))\n}',
        rust: 'fn build_prefix_sum(nums: &[i32]) -> Vec<i32> {\n    let mut arr_prefix = vec![0; nums.len() + 1];\n    for i in 0..nums.len() {\n        arr_prefix[i + 1] = arr_prefix[i] + nums[i];\n    }\n    arr_prefix\n}\n\nfn sum_range(arr_prefix: &[i32], left: usize, right: usize) -> i32 {\n    arr_prefix[right + 1] - arr_prefix[left]\n}\n\nfn main() {\n    let nums = vec![-2, 0, 3, -5, 2, -1];\n    let arr_prefix = build_prefix_sum(&nums);\n    \n    println!("Sum [0, 2]: {}", sum_range(&arr_prefix, 0, 2));\n    println!("Sum [2, 5]: {}", sum_range(&arr_prefix, 2, 5));\n    println!("Sum [0, 5]: {}", sum_range(&arr_prefix, 0, 5));\n}',
      },
    },
    {
      name: "Sliding Window",
      href: "/algorithms/arrays/sliding-window",
      type: "Medium",
      related: [
        {
          name: "Longest Substring Without Repeating Characters",
          href: "/algorithms/strings/longest-substring",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Sliding Window",
        },
        {
          tag: "p",
          text: "Sliding Window maintains a contiguous range [left, right] over an array or string and incrementally adjusts its boundaries instead of recomputing the range's properties from scratch at every position. It comes in two flavours: a fixed-size window (the width never changes — it just slides) and a variable-size window (the width grows and shrinks based on a condition).",
        },
        {
          tag: "p",
          text: "This pattern is incredibly useful in stream processing and IoT environments. For example, maintaining a rolling average of PM2.5 and PM10 air quality readings from a network of low-power sensor nodes, or limiting API requests in a distributed backend (Token Bucket/Sliding Window Log algorithms).",
        },
        {
          tag: "p",
          text: "The technique converts a brute-force O(n·k) (recompute every window of size k from scratch) or O(n²) (try every possible window) into O(n), because each element enters the window exactly once and leaves it at most once — giving amortised O(1) work per index.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The problem mentions a 'contiguous subarray' or 'substring' with some constraint (sum, distinct characters, frequency)",
            "You need the longest/shortest/count of windows satisfying a condition",
            "The window size is either fixed (given directly) or naturally monotonic — once a window becomes invalid, shrinking from the left can only help, never hurt",
            "You're tracking a running aggregate (sum, count, frequency map) that can be updated incrementally rather than recomputed",
          ],
        },
        {
          tag: "table",
          headers: ["Window Type", "How it Moves", "Example Problems"],
          rows: [
            [
              "Fixed-size",
              "right and left both advance by 1 every step, width stays k",
              "Max sum subarray of size k, average of subarrays",
            ],
            [
              "Variable-size (shrinkable)",
              "right always advances; left only advances while window is invalid/too-big",
              "Longest substring without repeats, min window substring",
            ],
            [
              "Variable-size (counting)",
              "Count all valid windows rather than finding just one extremum",
              "Number of subarrays with sum exactly K",
            ],
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Sliding Window requires a monotonic validity property (expanding the window makes a condition monotonically easier or harder to satisfy). If negative numbers break monotonicity on subarray sums, switch to Prefix Sum + Hash Map.",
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
            text: "The right pointer always sweeps the full array once — there's no early exit, since the longest/shortest valid window could end at the very last index.",
          },
          {
            tag: "ul",
            items: [
              "right traverses indices 0 to n − 1 exactly once — n steps",
              "left only ever moves forward, never backward, bounding its total movement across the whole algorithm by n",
              "Best case still requires reading every element at least once to confirm no better window exists later",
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
            text: "This is the key amortised-analysis argument: although there appear to be two nested-looking pointers, neither pointer ever resets or moves backward, so the combined work across the entire run is linear, not quadratic.",
          },
          {
            tag: "ul",
            items: [
              "right makes exactly n forward moves over the whole algorithm",
              "left makes at most n forward moves (it can never exceed right)",
              "Total pointer movements ≤ 2n → O(n)",
              "Per-step work (updating a sum or frequency map by one element) is O(1) amortised",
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
            text: "Even in pathological cases — e.g. a string where every character is identical, forcing the window to repeatedly shrink — the total number of left-pointer moves across the entire algorithm is still bounded by n, because left cannot move past right.",
          },
          {
            tag: "ul",
            items: [
              "Worst-case total iterations of the outer (right) loop: n",
              "Worst-case total iterations of the inner (left) shrink loop, summed across the whole run: ≤ n",
              "Combined: O(n) + O(n) = O(n), not O(n²) — this is the entire point of the amortised argument",
            ],
          },
          {
            tag: "note",
            variant: "warning",
            text: "A common implementation mistake is resetting or rescanning the window from scratch after every shrink — that turns the technique back into O(n²) and defeats its purpose.",
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(1) – O(k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "For numeric-sum windows (e.g. max sum subarray of size k), only the running sum and the two pointers are needed — no auxiliary collection.",
          },
          {
            tag: "ul",
            items: ["left, right pointers — O(1)", "windowSum accumulator — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(k) or O(Σ)",
          },
          {
            tag: "p",
            text: "When the window must track which elements it contains (distinct characters, frequency counts), a hash map or fixed-size array is needed, bounded by the window size k or the alphabet size Σ.",
          },
          {
            tag: "ul",
            items: [
              "Frequency map holds at most min(window size, alphabet size) entries",
              "For ASCII/lowercase-letter problems this is effectively O(1) since Σ ≤ 26 or 128",
              "For arbitrary numeric arrays, the map can grow up to O(k)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(min(n, Σ))",
          },
          {
            tag: "p",
            text: "In the worst case the window grows to cover nearly the entire input before shrinking, so any per-element tracking structure can hold up to that many distinct entries.",
          },
          {
            tag: "ul",
            items: [
              "Frequency/count map: up to min(n, alphabet size) entries",
              "Two pointers: O(1)",
              "No recursion — purely iterative",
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
          text: "Variable-size shrinkable window — 'Longest Substring Without Repeating Characters':",
        },
        {
          tag: "code",
          language: "text",
          text: "function lengthOfLongestSubstring(str_s):\n            seen   ← empty hash set\n            left   ← 0\n            best   ← 0\n\n            for right from 0 to length(s) − 1:\n                while str_s[right] is in seen:\n                    remove str_s[left] from seen\n                    left ← left + 1\n\n                add str_s[right] to seen\n                best ← max(best, right − left + 1)\n\n            return best",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "right scans forward one character at a time, always trying to extend the current valid window.",
            "Before admitting str_s[right] into the window, check whether it already exists in the 'seen' set — which would create a duplicate.",
            "If a duplicate is found, shrink from the left: remove str_s[left] from the set and advance left. Repeat until the duplicate is gone.",
            "Once the window is valid again (no duplicates), add str_s[right] to the set.",
            "Update best if the current window length (right − left + 1) exceeds the previous best.",
            "Continue until right reaches the end of the string. Return best.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at the top of every outer-loop iteration, str_s[left..right−1] contains no duplicate characters. The inner while-loop restores this invariant whenever adding str_s[right] would violate it, by removing characters from the left until the conflict is resolved — and because left only ever moves forward, no valid window is ever skipped over.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n#include <unordered_set>\n#include <algorithm>\n\nusing namespace std;\n\nint lengthOfLongestSubstring(string str) {\n    unordered_set<char> seen;\n    int left = 0;\n    int maxLength = 0;\n    \n    for (int right = 0; right < (int)str.length(); right++) {\n        while (seen.count(str[right])) {\n            seen.erase(str[left]);\n            left++;\n        }\n        seen.insert(str[right]);\n        maxLength = max(maxLength, right - left + 1);\n    }\n    \n    return maxLength;\n}\n\nint main() {\n    string str = "abcabcbb";\n    cout << "Longest Substring Length: " << lengthOfLongestSubstring(str) << endl;\n    return 0;\n}',
        python:
          'def length_of_longest_substring(str: str) -> int:\n    window_chars = set()\n    left = 0\n    max_length = 0\n    \n    for right in range(len(str)):\n        while str[right] in window_chars:\n            window_chars.remove(str[left])\n            left += 1\n            \n        window_chars.add(str[right])\n        max_length = max(max_length, right - left + 1)\n        \n    return max_length\n\nif __name__ == "__main__":\n    str = "abcabcbb"\n    print(f"Longest Substring Length: {length_of_longest_substring(str)}")',
        java: 'import java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n    public static int lengthOfLongestSubstring(String str) {\n        Set<Character> seen = new HashSet<>();\n        int left = 0;\n        int maxLength = 0;\n        \n        for (int right = 0; right < str.length(); right++) {\n            while (seen.contains(str.charAt(right))) {\n                seen.remove(str.charAt(left));\n                left++;\n            }\n            seen.add(str.charAt(right));\n            maxLength = Math.max(maxLength, right - left + 1);\n        }\n        \n        return maxLength;\n    }\n\n    public static void main(String[] args) {\n        String str = "abcabcbb";\n        System.out.println("Longest Substring Length: " + lengthOfLongestSubstring(str));\n    }\n}',
        js: 'function lengthOfLongestSubstring(str) {\n    const seen = new Set();\n    let left = 0;\n    let maxLength = 0;\n    \n    for (let right = 0; right < str.length; right++) {\n        while (seen.has(str[right])) {\n            seen.delete(str[left]);\n            left++;\n        }\n        seen.add(str[right]);\n        maxLength = Math.max(maxLength, right - left + 1);\n    }\n    \n    return maxLength;\n}\n\nconst str = "abcabcbb";\nconsole.log("Longest Substring Length:", lengthOfLongestSubstring(str));',
        c: '#include <stdio.h>\n#include <string.h>\n\nint lengthOfLongestSubstring(char* str) {\n    int map[256] = {0};\n    int left = 0, right = 0;\n    int maxLength = 0;\n    \n    while (str[right] != \'\\0\') {\n        while (map[(unsigned char)str[right]] > 0) {\n            map[(unsigned char)str[left]]--;\n            left++;\n        }\n        map[(unsigned char)str[right]]++;\n        int currentLength = right - left + 1;\n        if (currentLength > maxLength) maxLength = currentLength;\n        right++;\n    }\n    return maxLength;\n}\n\nint main() {\n    char str[] = "abcabcbb";\n    printf("Longest Substring Length: %d\\n", lengthOfLongestSubstring(str));\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    public static int LengthOfLongestSubstring(string str) {\n        HashSet<char> seen = new HashSet<char>();\n        int left = 0, maxLength = 0;\n        \n        for (int right = 0; right < str.Length; right++) {\n            while (seen.Contains(str[right])) {\n                seen.Remove(str[left]);\n                left++;\n            }\n            seen.Add(str[right]);\n            maxLength = Math.Max(maxLength, right - left + 1);\n        }\n        return maxLength;\n    }\n\n    static void Main() {\n        string str = "abcabcbb";\n        Console.WriteLine($"Longest Substring Length: {LengthOfLongestSubstring(str)}");\n    }\n}',
        swift:
          'func lengthOfLongestSubstring(_ str: String) -> Int {\n    var seen = Set<Character>()\n    var left = str.startIndex\n    var maxLength = 0\n    \n    for right in str.indices {\n        while seen.contains(str[right]) {\n            seen.remove(str[left])\n            left = str.index(after: left)\n        }\n        seen.insert(str[right])\n        let distance = str.distance(from: left, to: right) + 1\n        maxLength = max(maxLength, distance)\n    }\n    return maxLength\n}\n\nlet str = "abcabcbb"\nprint("Longest Substring Length: \\(lengthOfLongestSubstring(str))")',
        kotlin:
          'import kotlin.math.max\n\nfun lengthOfLongestSubstring(str: String): Int {\n    val seen = mutableSetOf<Char>()\n    var left = 0\n    var maxLength = 0\n    \n    for (right in str.indices) {\n        while (seen.contains(str[right])) {\n            seen.remove(str[left])\n            left++\n        }\n        seen.add(str[right])\n        maxLength = max(maxLength, right - left + 1)\n    }\n    return maxLength\n}\n\nfun main() {\n    val str = "abcabcbb"\n    println("Longest Substring Length: ${lengthOfLongestSubstring(str)}")\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def lengthOfLongestSubstring(str: String): Int = {\n        val seen = mutable.Set[Char]()\n        var left = 0\n        var maxLength = 0\n        \n        for (right <- 0 until str.length) {\n            while (seen.contains(str(right))) {\n                seen.remove(str(left))\n                left += 1\n            }\n            seen.add(str(right))\n            maxLength = math.max(maxLength, right - left + 1)\n        }\n        maxLength\n    }\n\n    val str = "abcabcbb"\n    println(s"Longest Substring Length: ${lengthOfLongestSubstring(str)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc lengthOfLongestSubstring(str string) int {\n    seen := make(map[byte]bool)\n    left := 0\n    maxLength := 0\n    \n    for right := 0; right < len(str); right++ {\n        for seen[str[right]] {\n            delete(seen, str[left])\n            left++\n        }\n        seen[str[right]] = true\n        if right-left+1 > maxLength {\n            maxLength = right - left + 1\n        }\n    }\n    return maxLength\n}\n\nfunc main() {\n    str := "abcabcbb"\n    fmt.Printf("Longest Substring Length: %d\\n", lengthOfLongestSubstring(str))\n}',
        rust: 'use std::collections::HashSet;\nuse std::cmp;\n\nfn length_of_longest_substring(str: String) -> i32 {\n    let chars: Vec<char> = str.chars().collect();\n    let mut seen = HashSet::new();\n    let mut left = 0;\n    let mut max_length = 0;\n    \n    for right in 0..chars.len() {\n        while seen.contains(&chars[right]) {\n            seen.remove(&chars[left]);\n            left += 1;\n        }\n        seen.insert(chars[right]);\n        max_length = cmp::max(max_length, right - left + 1);\n    }\n    max_length as i32\n}\n\nfn main() {\n    let str = String::from("abcabcbb");\n    println!("Longest Substring Length: {}", length_of_longest_substring(str));\n}',
      },
    },
    {
      name: "Kadane's Algorithm",
      href: "/algorithms/arrays/kadanes",
      type: "Medium",
      related: [
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
        {
          name: "Gas Station",
          href: "/algorithms/greedy/gas-station",
        },
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Kadane's Algorithm",
        },
        {
          tag: "p",
          text: "Kadane's Algorithm finds the maximum sum of any contiguous subarray within a one-dimensional array of numbers (which may include negatives) in a single linear pass. It was devised by Jay Kadane in 1984 and remains the textbook example of how dynamic programming can collapse an apparently O(n²) problem into O(n) by recognising overlapping subproblems.",
        },
        {
          tag: "p",
          text: "In backend architecture, Kadane's can be adapted to find the maximum contiguous burst of server latency, detect peak activity windows over an active Socket.IO connection, or isolate anomalies in telemetry data. At every position, the best subarray ending exactly at that position is either 'extend the previous best subarray' or 'start fresh from here'.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The problem asks for the maximum (or minimum) sum of a contiguous subarray",
            "Negative numbers are present, otherwise the answer would trivially be the whole array",
            "You need O(n) time with O(1) space — Kadane beats both brute force (O(n²)) and the divide-and-conquer approach (O(n log n))",
            "Variants: maximum product subarray, maximum sum circular subarray, maximum sum with at most one deletion",
          ],
        },
        {
          tag: "blockquote",
          text: "Kadane's is a 1-state dynamic program in disguise: dp[i] = max(arr[i], dp[i-1] + arr[i]), with the answer being max(dp). The 'algorithm' is just computing that recurrence without storing the whole dp array.",
        },
        {
          tag: "note",
          variant: "info",
          text: "If every number in the array is negative, the correct answer is the single largest (least negative) element, not zero — a common off-by-logic bug is initialising the running sum to 0 instead of arr[0].",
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
            text: "Kadane's always scans every element exactly once — there is no early-exit condition, because the maximum subarray could end at any position, including the very last index. So best case equals worst case: a single Θ(n) pass.",
          },
          {
            tag: "ul",
            items: [
              "Initialise sum_current = arr[0], sum_max = arr[0] — O(1)",
              "For each of the remaining n − 1 elements, do exactly one comparison and one addition",
              "No data pattern allows the loop to terminate early — total work is always n − 1 steps",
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
            text: "Because the algorithm performs identical O(1) work at every index regardless of the values encountered, there is no notion of 'lucky' or 'unlucky' input that changes the iteration count — average case is identical to best and worst.",
          },
          {
            tag: "ul",
            items: [
              "Each iteration: sum_current = max(arr[i], sum_current + arr[i]) — O(1)",
              "Each iteration: sum_max = max(sum_max, sum_current) — O(1)",
              "n iterations of O(1) work = O(n) regardless of distribution of positive/negative values",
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
            text: "The worst case is identical to the average and best case in iteration count, since Kadane's has no conditional early termination — it always processes the full array exactly once.",
          },
          {
            tag: "ul",
            items: [
              "All n elements are visited once: Θ(n)",
              "No nested loops or recursion — strictly linear regardless of how many sign changes occur in the array",
              "This matches the Ω(n) lower bound, since any correct algorithm must inspect every element at least once (any unread element could be part of the optimal subarray)",
            ],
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
            text: "Only two scalar accumulators are required: the running sum ending at the current index, and the best sum seen so far.",
          },
          {
            tag: "ul",
            items: ["sum_current — O(1)", "sum_max — O(1)", "loop index i — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage is completely independent of input values — it is always exactly two accumulators.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array is built, unlike the divide-and-conquer maximum-subarray approach",
              "No recursion stack — the algorithm is a single iterative loop",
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
            text: "Even tracking the start/end indices of the optimal subarray (a common follow-up requirement) only adds two more O(1) scalars.",
          },
          {
            tag: "ul",
            items: [
              "sum_current, sum_max: O(1)",
              "optional tempStart, bestStart, bestEnd indices: O(1) each",
              "Total auxiliary space remains O(1) regardless of n",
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
          text: "The pseudocode below returns both the maximum subarray sum and the [start, end] indices that produce it.",
        },
        {
          tag: "code",
          language: "text",
          text: "function maxSubArray(arr):\n            sum_current ← arr[0]\n            sum_max     ← arr[0]\n\n            for i from 1 to length(arr) − 1:\n                if arr[i] > sum_current + arr[i]:\n                    sum_current ← arr[i]        // start fresh at i\n                else:\n                    sum_current ← sum_current + arr[i]   // extend previous run\n\n                if sum_current > sum_max:\n                    sum_max ← sum_current\n\n            return sum_max",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Seed both sum_current and sum_max with arr[0] — a subarray of length 1 is always valid, and initialising to 0 would fail on all-negative arrays.",
            "For every index i from 1 onward, decide: does adding arr[i] to the existing run beat starting a brand-new run at i alone?",
            "If arr[i] > sum_current + arr[i], the existing run is a net drag (sum_current is negative) — discard it and restart from i.",
            "Otherwise, extending is beneficial — add arr[i] to sum_current.",
            "After updating sum_current, compare it to sum_max and update the global best if improved.",
            "Repeat through every element; sum_max after the final iteration holds the answer.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By induction: sum_current after processing index i always equals the maximum sum of any subarray that ends exactly at i. The base case (i = 0) holds trivially. For the inductive step, the maximum subarray ending at i either includes index i−1's optimal subarray extended by arr[i], or it is just arr[i] alone — Kadane's explicitly computes max of those two options at every step, so the invariant holds for all i, and sum_max (the running max of all these per-position optima) is therefore the true global maximum.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nint maxSubArray(vector<int>& nums) {\n    if (nums.empty()) return 0;\n    \n    // Initialize both to the first element to correctly handle\n    // arrays containing exclusively negative numbers.\n    int sum_current = nums[0];\n    int sum_max = nums[0];\n    \n    for (size_t i = 1; i < nums.size(); i++) {\n        // Is it better to append to the previous subarray,\n        // or start a brand new one here?\n        sum_current = max(nums[i], sum_current + nums[i]);\n        \n        // Track the global maximum across all evaluated local maxima.\n        sum_max = max(sum_max, sum_current);\n    }\n    \n    return sum_max;\n}\n\nint main() {\n    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n    cout << "Max Subarray Sum: " << maxSubArray(nums) << endl;\n    return 0;\n}',
        python:
          'def max_sub_array(nums):\n    if not nums:\n        return 0\n        \n    current_sum = max_sum = nums[0]\n    \n    for num in nums[1:]:\n        current_sum = max(num, current_sum + num)\n        max_sum = max(max_sum, current_sum)\n        \n    return max_sum\n\nif __name__ == "__main__":\n    nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n    print(f"Max Subarray Sum: {max_sub_array(nums)}")',
        java: 'public class Main {\n    public static int maxSubArray(int[] nums) {\n        if (nums == null || nums.length == 0) return 0;\n        \n        int sum_current = nums[0];\n        int sum_max = nums[0];\n        \n        for (int i = 1; i < nums.length; i++) {\n            sum_current = Math.max(nums[i], sum_current + nums[i]);\n            sum_max = Math.max(sum_max, sum_current);\n        }\n        \n        return sum_max;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n        System.out.println("Max Subarray Sum: " + maxSubArray(nums));\n    }\n}',
        js: 'function maxSubArray(nums) {\n    if (nums.length === 0) return 0;\n    \n    let sum_current = nums[0];\n    let sum_max = nums[0];\n    \n    for (let i = 1; i < nums.length; i++) {\n        sum_current = Math.max(nums[i], sum_current + nums[i]);\n        sum_max = Math.max(sum_max, sum_current);\n    }\n    \n    return sum_max;\n}\n\nconst nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];\nconsole.log("Max Subarray Sum:", maxSubArray(nums));',
        c: '#include <stdio.h>\n\nint maxSubArray(int* nums, int numsSize) {\n    if (numsSize == 0) return 0;\n    \n    int sum_current = nums[0];\n    int sum_max = nums[0];\n    \n    for (int i = 1; i < numsSize; i++) {\n        sum_current = (nums[i] > sum_current + nums[i]) ? nums[i] : sum_current + nums[i];\n        if (sum_current > sum_max) sum_max = sum_current;\n    }\n    \n    return sum_max;\n}\n\nint main() {\n    int nums[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n    printf("Max Subarray Sum: %d\\n", maxSubArray(nums, 9));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    public static int MaxSubArray(int[] nums) {\n        if (nums == null || nums.Length == 0) return 0;\n        \n        int sum_current = nums[0];\n        int sum_max = nums[0];\n        \n        for (int i = 1; i < nums.Length; i++) {\n            sum_current = Math.Max(nums[i], sum_current + nums[i]);\n            sum_max = Math.Max(sum_max, sum_current);\n        }\n        \n        return sum_max;\n    }\n\n    static void Main() {\n        int[] nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};\n        Console.WriteLine($"Max Subarray Sum: {MaxSubArray(nums)}");\n    }\n}',
        swift:
          'func maxSubArray(_ nums: [Int]) -> Int {\n    guard !nums.isEmpty else { return 0 }\n    \n    var sum_current = nums[0]\n    var sum_max = nums[0]\n    \n    for i in 1..<nums.count {\n        sum_current = max(nums[i], sum_current + nums[i])\n        sum_max = max(sum_max, sum_current)\n    }\n    \n    return sum_max\n}\n\nlet nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nprint("Max Subarray Sum: \\(maxSubArray(nums))")',
        kotlin:
          'import kotlin.math.max\n\nfun maxSubArray(nums: IntArray): Int {\n    if (nums.isEmpty()) return 0\n    \n    var sum_current = nums[0]\n    var sum_max = nums[0]\n    \n    for (i in 1 until nums.size) {\n        sum_current = max(nums[i], sum_current + nums[i])\n        sum_max = max(sum_max, sum_current)\n    }\n    \n    return sum_max\n}\n\nfun main() {\n    val nums = intArrayOf(-2, 1, -3, 4, -1, 2, 1, -5, 4)\n    println("Max Subarray Sum: ${maxSubArray(nums)}")\n}',
        scala:
          'object Main extends App {\n    def maxSubArray(nums: Array[Int]): Int = {\n        if (nums.isEmpty) return 0\n        \n        var sum_current = nums(0)\n        var sum_max = nums(0)\n        \n        for (i <- 1 until nums.length) {\n            sum_current = math.max(nums(i), sum_current + nums(i))\n            sum_max = math.max(sum_max, sum_current)\n        }\n        \n        sum_max\n    }\n\n    val nums = Array(-2, 1, -3, 4, -1, 2, 1, -5, 4)\n    println(s"Max Subarray Sum: ${maxSubArray(nums)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc maxSubArray(nums []int) int {\n    if len(nums) == 0 { return 0 }\n    \n    sum_current := nums[0]\n    sum_max := nums[0]\n    \n    for i := 1; i < len(nums); i++ {\n        if nums[i] > sum_current+nums[i] {\n            sum_current = nums[i]\n        } else {\n            sum_current += nums[i]\n        }\n        if sum_current > sum_max {\n            sum_max = sum_current\n        }\n    }\n    \n    return sum_max\n}\n\nfunc main() {\n    nums := []int{-2, 1, -3, 4, -1, 2, 1, -5, 4}\n    fmt.Printf("Max Subarray Sum: %d\\n", maxSubArray(nums))\n}',
        rust: 'use std::cmp;\n\nfn max_sub_array(nums: Vec<i32>) -> i32 {\n    if nums.is_empty() { return 0; }\n    \n    let mut current_sum = nums[0];\n    let mut max_sum = nums[0];\n    \n    for &num in nums.iter().skip(1) {\n        current_sum = cmp::max(num, current_sum + num);\n        max_sum = cmp::max(max_sum, current_sum);\n    }\n    \n    max_sum\n}\n\nfn main() {\n    let nums = vec![-2, 1, -3, 4, -1, 2, 1, -5, 4];\n    println!("Max Subarray Sum: {}", max_sub_array(nums));\n}',
      },
    },
    {
      name: "Dutch National Flag",
      href: "/algorithms/arrays/dutch-national-flag",
      type: "Medium",
      related: [
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Counting Sort",
          href: "/algorithms/sorting/counting-sort",
        },
        {
          name: "Boyer-Moore Majority",
          href: "/algorithms/arrays/boyer-moore",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Dutch National Flag Algorithm",
        },
        {
          tag: "p",
          text: "The Dutch National Flag algorithm partitions an array into three contiguous regions — elements less than a pivot, elements equal to the pivot, and elements greater than the pivot — in a single linear pass with O(1) extra space. It was proposed by Edsger Dijkstra, named after the three horizontal bands (red, white, blue) of the Dutch flag, which is exactly the three-way grouping the algorithm produces.",
        },
        {
          tag: "p",
          text: "It uses three pointers: left marks the boundary of the 'less than' region, mid scans the unclassified region, and right marks the boundary of the 'greater than' region. Each element is examined once and placed into its correct region via constant-time swaps.",
        },
        {
          tag: "p",
          text: "In right-throughput microservices, minimizing memory allocations is vital. By sorting or categorizing priority states (e.g., routing urgent, normal, and left priority data packets) strictly in-place, this algorithm prevents garbage collection spikes and minimizes overall application footprint.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The classic application: 'Sort Colors' — sort an array of 0s, 1s, and 2s in place in one pass",
            "Any 3-way partitioning problem: partition around a pivot for quicksort with many duplicate keys (3-way quicksort avoids O(n²) degeneration on arrays with many equal elements)",
            "You need O(n) time and O(1) space, and a full sort (O(n log n)) would be wasteful for only 3 distinct categories",
          ],
        },
        {
          tag: "table",
          headers: ["Pointer", "Meaning", "Invariant"],
          rows: [
            [
              "left",
              "Next position to place a 'less than pivot' element",
              "arr[0 .. left-1] are all < pivot",
            ],
            ["mid", "Current element being classified", "arr[left .. mid-1] are all == pivot"],
            [
              "right",
              "Next position (from the right) to place a 'greater than pivot' element",
              "arr[right+1 .. n-1] are all > pivot",
            ],
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The region arr[mid .. right] is always 'unclassified' — the algorithm's entire job is to shrink that middle region to nothing while maintaining the three sorted bands around it.",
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
            text: "Even if the array is already perfectly partitioned, mid must still scan from 0 to right to confirm every element is correctly classified — there is no way to verify a 3-way partition without examining every element.",
          },
          {
            tag: "ul",
            items: [
              "mid scans from index 0 toward right — every position is visited exactly once",
              "Each visit does O(1) classification work (one comparison, possibly one swap)",
              "Best case is still Θ(n) because correctness requires inspecting every element at least once",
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
            text: "Unlike a swap-based algorithm where some swaps could 'undo' progress, this algorithm guarantees mid always moves forward except in exactly one case (swap with right), so total work stays linear regardless of the distribution of the three values.",
          },
          {
            tag: "ul",
            items: [
              "mid increments after every comparison except when swapping with right (in which case mid stays to re-examine the newly swapped-in element)",
              "left only ever increases, right only ever decreases — together they bound the total number of swaps to at most n",
              "Combined iteration + swap work: O(n)",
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
            text: "Even in the worst arrangement (e.g. the array sorted in exactly the opposite order needed, like all 2s first, then 1s, then 0s) the total work is still bounded by n, because every element is moved at most a constant number of times before settling into its final region.",
          },
          {
            tag: "ul",
            items: [
              "mid traverses at most n positions total",
              "Each element is swapped at most once into its final resting region",
              "Total operations bounded by a small constant multiple of n → O(n), matching the Ω(n) lower bound",
            ],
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
            text: "All partitioning happens in-place via swaps within the original array — only three integer pointers are needed.",
          },
          {
            tag: "ul",
            items: [
              "left, mid, right — three O(1) integer pointers",
              "one temporary variable used during swap — O(1)",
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
            text: "Memory usage never grows with n — it is always exactly three pointers and a swap temporary, regardless of how the 0/1/2 (or pivot-relative) values are distributed.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array is ever allocated, unlike a counting-sort-based 3-way partition which would need O(k) extra space for counts",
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
            text: "No input increases the auxiliary footprint beyond the fixed three pointers — this holds even for the maximally 'scrambled' input that requires the most swaps.",
          },
          {
            tag: "ul",
            items: [
              "left, mid, right, temp — 4 scalars total, O(1)",
              "In-place sorting means the output uses the same memory as the input — no separate result array",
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
          text: "Classic 'Sort Colors' formulation: partition an array of 0s, 1s, and 2s in place.",
        },
        {
          tag: "code",
          language: "text",
          text: "function sortColors(arr):\n            left  ← 0\n            mid  ← 0\n            right ← length(arr) − 1\n\n            while mid <= right:\n                if arr[mid] == 0:\n                    swap(arr[left], arr[mid])\n                    left ← left + 1\n                    mid ← mid + 1\n                else if arr[mid] == 1:\n                    mid ← mid + 1\n                else:                              // arr[mid] == 2\n                    swap(arr[mid], arr[right])\n                    right ← right − 1\n                    // mid is NOT incremented here —\n                    // the newly swapped-in element must still be classified",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise left = 0, mid = 0, right = n − 1.",
            "Loop while mid ≤ right — any elements from mid to right are still unclassified.",
            "Case arr[mid] == 0: swap arr[left] with arr[mid]. The element now at mid came from the boundary of the classified region and is known to be a 1, so it's safe to advance both left and mid.",
            "Case arr[mid] == 1: it's already in the correct middle region. Simply advance mid.",
            "Case arr[mid] == 2: swap arr[mid] with arr[right] and decrement right. Do NOT advance mid — the element just brought from the right end is unknown and must be re-examined next iteration.",
            "When mid > right, the unclassified region is empty. All three invariants hold simultaneously: the array is fully partitioned into [0s][1s][2s].",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Three loop invariants are maintained at all times: arr[0..left-1] are all 0, arr[left..mid-1] are all 1, and arr[right+1..n-1] are all 2. The region arr[mid..right] is always unclassified. Every iteration either shrinks the unclassified region from the left (0 or 1 case) or from the right (2 case), and the loop terminates exactly when the unclassified region is empty (mid > right), at which point the three invariants together describe a fully sorted three-way partition.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nvoid sortColors(vector<int>& nums) {\n    int left = 0;\n    int mid = 0;\n    int right = nums.size() - 1;\n    \n    while (mid <= right) {\n        if (nums[mid] == 0) {\n            // Swap 0 to the front and advance both pointers.\n            swap(nums[left], nums[mid]);\n            left++;\n            mid++;\n        } else if (nums[mid] == 1) {\n            // 1 is already in the correct middle location.\n            mid++;\n        } else {\n            // Swap 2 to the back. Crucially, do NOT advance mid here,\n            // because the element we just pulled from 'right' into 'mid'\n            // has not been evaluated yet.\n            swap(nums[mid], nums[right]);\n            right--;\n        }\n    }\n}\n\nint main() {\n    vector<int> nums = {2, 0, 2, 1, 1, 0};\n    sortColors(nums);\n    \n    cout << \"Sorted Array: \";\n    for (int num : nums) cout << num << \" \";\n    cout << endl;\n    \n    return 0;\n}",
        python:
          'def sort_colors(nums):\n    left, mid, right = 0, 0, len(nums) - 1\n    \n    while mid <= right:\n        if nums[mid] == 0:\n            nums[left], nums[mid] = nums[mid], nums[left]\n            left += 1\n            mid += 1\n        elif nums[mid] == 1:\n            mid += 1\n        else:\n            nums[mid], nums[right] = nums[right], nums[mid]\n            right -= 1\n\nif __name__ == "__main__":\n    nums = [2, 0, 2, 1, 1, 0]\n    sort_colors(nums)\n    print(f"Sorted Array: {nums}")',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static void sortColors(int[] nums) {\n        int left = 0;\n        int mid = 0;\n        int right = nums.length - 1;\n        \n        while (mid <= right) {\n            if (nums[mid] == 0) {\n                int temp = nums[left];\n                nums[left] = nums[mid];\n                nums[mid] = temp;\n                left++;\n                mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int temp = nums[mid];\n                nums[mid] = nums[right];\n                nums[right] = temp;\n                right--;\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {2, 0, 2, 1, 1, 0};\n        sortColors(nums);\n        System.out.println("Sorted Array: " + Arrays.toString(nums));\n    }\n}',
        js: 'function sortColors(nums) {\n    let left = 0;\n    let mid = 0;\n    let right = nums.length - 1;\n    \n    while (mid <= right) {\n        if (nums[mid] === 0) {\n            [nums[left], nums[mid]] = [nums[mid], nums[left]];\n            left++;\n            mid++;\n        } else if (nums[mid] === 1) {\n            mid++;\n        } else {\n            [nums[mid], nums[right]] = [nums[right], nums[mid]];\n            right--;\n        }\n    }\n}\n\nconst nums = [2, 0, 2, 1, 1, 0];\nsortColors(nums);\nconsole.log("Sorted Array:", nums);',
        c: '#include <stdio.h>\n\nvoid swap(int* a, int* b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nvoid sortColors(int* nums, int numsSize) {\n    int left = 0;\n    int mid = 0;\n    int right = numsSize - 1;\n    \n    while (mid <= right) {\n        if (nums[mid] == 0) {\n            swap(&nums[left], &nums[mid]);\n            left++;\n            mid++;\n        } else if (nums[mid] == 1) {\n            mid++;\n        } else {\n            swap(&nums[mid], &nums[right]);\n            right--;\n        }\n    }\n}\n\nint main() {\n    int nums[] = {2, 0, 2, 1, 1, 0};\n    sortColors(nums, 6);\n    \n    printf("Sorted Array: ");\n    for (int i = 0; i < 6; i++) printf("%d ", nums[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    public static void SortColors(int[] nums) {\n        int left = 0;\n        int mid = 0;\n        int right = nums.Length - 1;\n        \n        while (mid <= right) {\n            if (nums[mid] == 0) {\n                int temp = nums[left];\n                nums[left] = nums[mid];\n                nums[mid] = temp;\n                left++;\n                mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int temp = nums[mid];\n                nums[mid] = nums[right];\n                nums[right] = temp;\n                right--;\n            }\n        }\n    }\n\n    static void Main() {\n        int[] nums = {2, 0, 2, 1, 1, 0};\n        SortColors(nums);\n        Console.WriteLine("Sorted Array: [" + string.Join(", ", nums) + "]");\n    }\n}',
        swift:
          'func sortColors(_ nums: inout [Int]) {\n    var left = 0\n    var mid = 0\n    var right = nums.count - 1\n    \n    while mid <= right {\n        if nums[mid] == 0 {\n            nums.swapAt(left, mid)\n            left += 1\n            mid += 1\n        } else if nums[mid] == 1 {\n            mid += 1\n        } else {\n            nums.swapAt(mid, right)\n            right -= 1\n        }\n    }\n}\n\nvar nums = [2, 0, 2, 1, 1, 0]\nsortColors(&nums)\nprint("Sorted Array: \\(nums)")',
        kotlin:
          'fun sortColors(nums: IntArray) {\n    var left = 0\n    var mid = 0\n    var right = nums.size - 1\n    \n    while (mid <= right) {\n        when (nums[mid]) {\n            0 -> {\n                val temp = nums[left]\n                nums[left] = nums[mid]\n                nums[mid] = temp\n                left++\n                mid++\n            }\n            1 -> mid++\n            2 -> {\n                val temp = nums[mid]\n                nums[mid] = nums[right]\n                nums[right] = temp\n                right--\n            }\n        }\n    }\n}\n\nfun main() {\n    val nums = intArrayOf(2, 0, 2, 1, 1, 0)\n    sortColors(nums)\n    println("Sorted Array: ${nums.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def sortColors(nums: Array[Int]): Unit = {\n        var left = 0\n        var mid = 0\n        var right = nums.length - 1\n        \n        while (mid <= right) {\n            if (nums(mid) == 0) {\n                val temp = nums(left)\n                nums(left) = nums(mid)\n                nums(mid) = temp\n                left += 1\n                mid += 1\n            } else if (nums(mid) == 1) {\n                mid += 1\n            } else {\n                val temp = nums(mid)\n                nums(mid) = nums(right)\n                nums(right) = temp\n                right -= 1\n            }\n        }\n    }\n\n    val nums = Array(2, 0, 2, 1, 1, 0)\n    sortColors(nums)\n    println(s"Sorted Array: ${nums.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc sortColors(nums []int) {\n    left, mid, right := 0, 0, len(nums)-1\n    \n    for mid <= right {\n        if nums[mid] == 0 {\n            nums[left], nums[mid] = nums[mid], nums[left]\n            left++\n            mid++\n        } else if nums[mid] == 1 {\n            mid++\n        } else {\n            nums[mid], nums[right] = nums[right], nums[mid]\n            right--\n        }\n    }\n}\n\nfunc main() {\n    nums := []int{2, 0, 2, 1, 1, 0}\n    sortColors(nums)\n    fmt.Printf("Sorted Array: %v\\n", nums)\n}',
        rust: 'fn sort_colors(nums: &mut Vec<i32>) {\n    let mut left = 0usize;\n    let mut mid = 0usize;\n    let mut right = nums.len() - 1;\n\n    // NOTE: \'right\' is a usize (unsigned), so it cannot safely go below 0\n    // the way a signed int could. The explicit bounds check below prevents\n    // an underflow panic when the very last element resolves to color "2" —\n    // every other language here relies on a signed int naturally reaching -1\n    // to end the loop, which is not a safe option in Rust.\n    while mid <= right {\n        if nums[mid] == 0 {\n            nums.swap(left, mid);\n            left += 1;\n            mid += 1;\n        } else if nums[mid] == 1 {\n            mid += 1;\n        } else {\n            nums.swap(mid, right);\n            if right == 0 { break; }\n            right -= 1;\n        }\n    }\n}\n\nfn main() {\n    let mut nums = vec![2, 0, 2, 1, 1, 0];\n    sort_colors(&mut nums);\n    println!("Sorted Array: {:?}", nums);\n}',
      },
    },
    {
      name: "Boyer-Moore Majority",
      href: "/algorithms/arrays/boyer-moore",
      type: "Medium",
      related: [
        {
          name: "Single Number",
          href: "/algorithms/bit_manipulation/single-number",
        },
        {
          name: "Top K Frequent Elements",
          href: "/algorithms/heap/top-k-frequent",
        },
        {
          name: "Two Sum",
          href: "/algorithms/hash_maps/two-sum",
        },
        {
          name: "Dutch National Flag",
          href: "/algorithms/arrays/dutch-national-flag",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Boyer-Moore Majority Vote Algorithm",
        },
        {
          tag: "p",
          text: "Boyer-Moore Majority Vote finds the majority element of an array — the element that appears more than ⌊n/2⌋ times — in a single linear pass using only O(1) extra space, with no hash map required. It was devised by Robert S. Boyer and J Strother Moore in 1981.",
        },
        {
          tag: "p",
          text: "The intuition is a 'cancellation' game: keep a running candidate and a counter. Every time you see the candidate again, increment the counter; every time you see something else, decrement it. If the counter hits zero, discard the current candidate and adopt the new element as the candidate. Because the true majority element outnumbers every other element combined, it can never be fully cancelled out.",
        },
        {
          tag: "p",
          text: "In distributed backend systems, finding consensus or leader election among nodes often utilizes variations of this logic. Identifying a strict majority allows systems to tolerate failures and continue functioning securely.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The problem guarantees a majority element exists (appears more than n/2 times)",
            "You need O(n) time and O(1) space — beats sorting (O(n log n)) and hash-map counting (O(n) space)",
            "Variant: 'Majority Element II' asks for elements appearing more than ⌊n/3⌋ times, solved with two candidates and two counters tracked simultaneously",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Boyer-Moore only finds a candidate — if the problem does not guarantee a majority element exists, you must verify the candidate with a second pass that counts its actual occurrences.",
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
            text: "The algorithm always performs a single full pass through the array to determine the final candidate — there's no shortcut even if the first element happens to be the eventual majority element.",
          },
          {
            tag: "ul",
            items: [
              "Initialise candidate = none, count = 0 — O(1)",
              "Iterate all n elements once, doing O(1) work per element",
              "No early exit: even a 'lucky' input still requires the full count mechanism to produce a verified candidate",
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
            text: "Every element triggers exactly one comparison and one increment/decrement of the counter (or one candidate reassignment), regardless of the array's value distribution.",
          },
          {
            tag: "ul",
            items: [
              "n iterations, O(1) work each: compare element to candidate, then ++count or --count or reassign",
              "Total: O(n)",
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
            text: "Even with maximal candidate-switching (the count hits zero repeatedly), each switch is still O(1), so the total work stays linear.",
          },
          {
            tag: "ul",
            items: [
              "If using the two-pass verified version: pass 1 finds the candidate (O(n)), pass 2 confirms its count (O(n))",
              "2 × O(n) = O(n) — constant factor does not change the asymptotic class",
              "Matches the Ω(n) lower bound since every element must be read at least once",
            ],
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
            text: "Only a candidate variable and an integer counter are maintained — no hash map of element frequencies is ever built.",
          },
          {
            tag: "ul",
            items: ["candidate — O(1)", "count — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Space usage is completely independent of how many distinct values appear or how often the candidate changes.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array, set, or map — a direct contrast with the hash-counting approach which needs O(n) space in the worst case",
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
            text: "Even in the optional verification pass, only one more integer counter is added.",
          },
          {
            tag: "ul",
            items: [
              "candidate, count, verificationCount — all O(1)",
              "Total auxiliary space stays O(1) regardless of n",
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
          text: "Phase 1 finds the surviving candidate; Phase 2 (optional) verifies it when a majority is not guaranteed.",
        },
        {
          tag: "code",
          language: "text",
          text: "function majorityElement(arr):\n            candidate ← null\n            count     ← 0\n\n            // Phase 1: find a candidate via cancellation\n            for x in arr:\n                if count == 0:\n                    candidate ← x\n                    count ← 1\n                else if x == candidate:\n                    count ← count + 1\n                else:\n                    count ← count − 1\n\n            // Phase 2 (optional — only needed when majority is not guaranteed):\n            verifyCount ← 0\n            for x in arr:\n                if x == candidate:\n                    verifyCount ← verifyCount + 1\n            if verifyCount > length(arr) / 2:\n                return candidate\n            else:\n                return NO_MAJORITY_EXISTS",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise candidate = null and count = 0.",
            "For each element x: if count is 0, adopt x as the new candidate and set count = 1.",
            "If x matches the current candidate, increment count — x is 'voting' for it.",
            "If x does not match, decrement count — x cancels one vote for the candidate.",
            "After one full pass, the surviving candidate is the only element that could possibly be the majority.",
            "(Optional) Run a second pass to count how many times the candidate actually appears.",
            "If it appears more than n/2 times, return it. Otherwise, no true majority exists.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Think of it as pairing off a non-majority element with a majority element to mutually 'cancel'. Since the majority element occurs more than n/2 times, it cannot be fully cancelled out by all the remaining (fewer than n/2) elements combined — at least one uncancelled instance of the majority element must remain as the final candidate when the array is exhausted.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nint majorityElement(vector<int>& nums) {\n    int candidate = 0;\n    int count = 0;\n    \n    for (int i=0 ; i < nums.size() ; i++) {\n        if (count == 0) {\n            // Pick a new candidate when the count drops to 0\n            candidate = nums[i];\n        }\n        // If the current number matches the candidate, increment the vote.\n        // Otherwise, decrement the vote (cancelling it out).\n        count += (nums[i] == candidate) ? 1 : -1;\n    }\n    \n    return candidate;\n}\n\nint main() {\n    vector<int> nums = {2, 2, 1, 1, 1, 2, 2};\n    cout << "Majority Element: " << majorityElement(nums) << endl;\n    return 0;\n}',
        python:
          'def majority_element(nums):\n    candidate = None\n    count = 0\n    \n    for num in nums:\n        if count == 0:\n            candidate = num\n            \n        count += 1 if num == candidate else -1\n        \n    return candidate\n\nif __name__ == "__main__":\n    nums = [2, 2, 1, 1, 1, 2, 2]\n    print(f"Majority Element: {majority_element(nums)}")',
        java: 'public class Main {\n    public static int majorityElement(int[] nums) {\n        int candidate = 0;\n        int count = 0;\n        \n        for (int num : nums) {\n            if (count == 0) {\n                candidate = num;\n            }\n            count += (num == candidate) ? 1 : -1;\n        }\n        \n        return candidate;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {2, 2, 1, 1, 1, 2, 2};\n        System.out.println("Majority Element: " + majorityElement(nums));\n    }\n}',
        js: 'function majorityElement(nums) {\n    let candidate = null;\n    let count = 0;\n    \n    for (const num of nums) {\n        if (count === 0) {\n            candidate = num;\n        }\n        count += (num === candidate) ? 1 : -1;\n    }\n    \n    return candidate;\n}\n\nconst nums = [2, 2, 1, 1, 1, 2, 2];\nconsole.log("Majority Element:", majorityElement(nums));',
        c: '#include <stdio.h>\n\nint majorityElement(int* nums, int numsSize) {\n    int candidate = 0;\n    int count = 0;\n    \n    for (int i = 0; i < numsSize; i++) {\n        if (count == 0) {\n            candidate = nums[i];\n        }\n        count += (nums[i] == candidate) ? 1 : -1;\n    }\n    \n    return candidate;\n}\n\nint main() {\n    int nums[] = {2, 2, 1, 1, 1, 2, 2};\n    printf("Majority Element: %d\\n", majorityElement(nums, 7));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    public static int MajorityElement(int[] nums) {\n        int candidate = 0;\n        int count = 0;\n        \n        foreach (int num in nums) {\n            if (count == 0) {\n                candidate = num;\n            }\n            count += (num == candidate) ? 1 : -1;\n        }\n        \n        return candidate;\n    }\n\n    static void Main() {\n        int[] nums = {2, 2, 1, 1, 1, 2, 2};\n        Console.WriteLine($"Majority Element: {MajorityElement(nums)}");\n    }\n}',
        swift:
          'func majorityElement(_ nums: [Int]) -> Int {\n    var candidate = 0\n    var count = 0\n    \n    for num in nums {\n        if count == 0 {\n            candidate = num\n        }\n        count += (num == candidate) ? 1 : -1\n    }\n    \n    return candidate\n}\n\nlet nums = [2, 2, 1, 1, 1, 2, 2]\nprint("Majority Element: \\(majorityElement(nums))")',
        kotlin:
          'fun majorityElement(nums: IntArray): Int {\n    var candidate = 0\n    var count = 0\n    \n    for (num in nums) {\n        if (count == 0) {\n            candidate = num\n        }\n        count += if (num == candidate) 1 else -1\n    }\n    \n    return candidate\n}\n\nfun main() {\n    val nums = intArrayOf(2, 2, 1, 1, 1, 2, 2)\n    println("Majority Element: ${majorityElement(nums)}")\n}',
        scala:
          'object Main extends App {\n    def majorityElement(nums: Array[Int]): Int = {\n        var candidate = 0\n        var count = 0\n        \n        for (num <- nums) {\n            if (count == 0) candidate = num\n            if (num == candidate) count += 1 else count -= 1\n        }\n        \n        candidate\n    }\n\n    val nums = Array(2, 2, 1, 1, 1, 2, 2)\n    println(s"Majority Element: ${majorityElement(nums)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc majorityElement(nums []int) int {\n    candidate := 0\n    count := 0\n    \n    for _, num := range nums {\n        if count == 0 {\n            candidate = num\n        }\n        if num == candidate {\n            count++\n        } else {\n            count--\n        }\n    }\n    \n    return candidate\n}\n\nfunc main() {\n    nums := []int{2, 2, 1, 1, 1, 2, 2}\n    fmt.Printf("Majority Element: %d\\n", majorityElement(nums))\n}',
        rust: 'fn majority_element(nums: Vec<i32>) -> i32 {\n    let mut candidate = 0;\n    let mut count = 0;\n    \n    for num in nums {\n        if count == 0 {\n            candidate = num;\n        }\n        if num == candidate { count += 1; } else { count -= 1; }\n    }\n    \n    candidate\n}\n\nfn main() {\n    let nums = vec![2, 2, 1, 1, 1, 2, 2];\n    println!("Majority Element: {}", majority_element(nums));\n}',
      },
    },
  ],
  desc: "Two pointers, sliding window, prefix sums",
  complexity: "O(n)",
  featured: true,
};

export default ARRAYS_SECTION;

const RECURSION_SECTION = {
  name: "Recursion",
  href: "/algorithms/recursion",
  iconId: "Recursion",
  hoverIconId: "Recursion",
  about: [
    {
      tag: "h1",
      text: "Recursion & Backtracking",
    },
    {
      tag: "p",
      text: "Imagine exploring a maze with a spool of yarn: at every fork you pick one corridor, unroll the yarn as you walk, and if you hit a dead end, you rewind back to the last fork and try the next corridor. That 'choose → explore → unchoose' rhythm is Backtracking—recursion's systematic way of searching huge combinatorial spaces without getting lost.",
    },
    {
      tag: "p",
      text: "Every backtracking problem shares the exact same skeleton: a base case that records a valid solution, a loop over available choices, a constraint check (pruning) that kills invalid branches early, and a cleanup step that undoes the choice before trying the next one. Master Subsets, Permutations, and Combination Sum first, and classic constraint puzzles like N-Queens and Sudoku click right into place.",
    },
    {
      tag: "h2",
      text: "Recursion roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Subsets](/algorithms/recursion/subsets)",
          "Medium",
          "Branch on include/exclude at each index to generate all 2^n subsets",
          "O(2ⁿ)",
          "O(n)",
        ],
        [
          "[Permutations](/algorithms/recursion/permutations)",
          "Medium",
          "Build every ordering by choosing each unused element in turn and backtracking",
          "O(n · n!)",
          "O(n)",
        ],
        [
          "[Combination Sum](/algorithms/recursion/combination-sum)",
          "Medium",
          "Explore candidates summing to target while pruning branches that overshoot",
          "O(2^target)",
          "O(target)",
        ],
        [
          "[N-Queens](/algorithms/recursion/n-queens)",
          "Hard",
          "Place queens row-by-row, pruning conflicts on columns and both diagonals",
          "O(n!)",
          "O(n)",
        ],
        [
          "[Sudoku Solver](/algorithms/recursion/sudoku)",
          "Hard",
          "Fill empty cells with valid digits 1–9 and backtrack whenever a constraint breaks",
          "O(9^m)",
          "O(m)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "The speed difference between a slow and fast backtracking solution is almost always pruning: reject impossible choices BEFORE recursing rather than waiting until the leaf.",
    },
  ],
  items: [
    {
      name: "Subsets",
      href: "/algorithms/recursion/subsets",
      type: "Medium",
      related: [
        {
          name: "Permutations",
          href: "/algorithms/recursion/permutations",
        },
        {
          name: "Combination Sum",
          href: "/algorithms/recursion/combination-sum",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Counting Bits",
          href: "/algorithms/bit_manipulation/counting-bits",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Subsets (Power Set)",
        },
        {
          tag: "p",
          text: "Given a set of n distinct elements, generate every possible subset, including the empty set and the full set itself — known as the power set. A set of n elements has exactly 2ⁿ subsets, since each element independently either is or isn't included, giving 2 choices per element and 2ⁿ total combinations.",
        },
        {
          tag: "p",
          text: "It's the simplest possible backtracking problem, with no pruning needed at all — EVERY combination of include/exclude choices produces a valid subset, so the entire search tree is explored in full, with no branches ever being abandoned early. This makes it the ideal first example for understanding the bare backtracking template before adding pruning logic for harder problems.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Generating all possible subsets/combinations of a set, with no validity constraint beyond 'is a subset'",
            "As the conceptual foundation before tackling Combination Sum (below), which adds a pruning condition (running sum must not exceed target) on top of this exact same include/exclude recursive structure",
            "Bitmask enumeration: each subset corresponds directly to one of 2ⁿ binary numbers from 0 to 2ⁿ−1, where bit i indicates whether element i is included — an iterative alternative to the recursive approach shown here",
            "Power-set generation appears as a sub-step in many combinatorial and set-cover style problems",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Subsets is unique among the problems in this section: it requires NO pruning logic whatsoever, since there's no invalid subset — this makes it the cleanest possible illustration of the raw backtracking template's shape.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(2ⁿ)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(2ⁿ)",
          },
          {
            tag: "p",
            text: "Since every possible include/exclude combination is a valid subset, the recursion always explores the full binary decision tree regardless of the input elements' values — there's no pruning opportunity, so best case equals worst case exactly.",
          },
          {
            tag: "ul",
            items: [
              "Each of the n elements independently doubles the number of partial solutions: 2ⁿ total leaf nodes in the recursion tree",
              "Each leaf corresponds to exactly one complete subset, recorded in O(1) amortised (or O(n) if copying the subset, common when the working array is reused across recursive calls)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(2ⁿ)",
          },
          {
            tag: "p",
            text: "Every input of size n produces exactly the same recursion tree shape (a complete binary tree of depth n), regardless of the actual element values — there's no value-dependent branching since there's no pruning condition at all.",
          },
          {
            tag: "ul",
            items: [
              "2ⁿ total subsets generated, each requiring O(n) to copy out (if subsets are returned as new arrays): O(n · 2ⁿ) total work including output construction, often simplified to O(2ⁿ) when only counting the branching factor",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(2ⁿ)",
          },
          {
            tag: "p",
            text: "No input changes the size of the search tree — it's always exactly 2ⁿ leaves for n elements, since the problem itself (not any specific input value) determines the tree's shape.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(2ⁿ), or O(n · 2ⁿ) including output-copying overhead",
              "This is provably optimal: any correct algorithm must output all 2ⁿ subsets, so Ω(2ⁿ) is an unavoidable lower bound for this problem",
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
            text: "The recursion depth is always exactly n (one recursive call per element's include/exclude decision), and the working 'current subset' array never exceeds n elements.",
          },
          {
            tag: "ul",
            items: ["Recursion call stack: O(n)", "Working subset array: up to O(n) elements"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Auxiliary space (excluding the unavoidable O(2ⁿ · n) needed to STORE the full output) is fixed by recursion depth alone, which is always exactly n regardless of input values.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary space for the recursion stack and working array",
              "Output storage (if all subsets are collected): O(n · 2ⁿ), since there are 2ⁿ subsets each up to length n — this is typically counted separately as 'output space' rather than algorithmic auxiliary space",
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
            text: "No input increases the auxiliary space beyond the fixed recursion depth of n — this is a hallmark of backtracking algorithms where the auxiliary footprint (separate from output) scales with PATH length, not total search tree size.",
          },
          {
            tag: "ul",
            items: ["O(n) auxiliary space, identical across all cases, excluding output storage"],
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
          text: "function subsets(nums):\n    result ← empty list\n    current ← empty list\n\n    function backtrack(start):\n        result.append(copy of current)        // every partial state is itself a valid subset\n\n        for i from start to length(nums) − 1:\n            current.append(nums[i])             // choose: include nums[i]\n            backtrack(i + 1)                     // explore\n            current.removeLast()                 // un-choose: backtrack\n\n    backtrack(0)\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Record the current partial subset as a valid result IMMEDIATELY upon entering each recursive call — unlike most backtracking problems, EVERY partial state here (including the empty set) is itself a complete, valid answer.",
            "Then, try including each remaining element (from the current 'start' position onward, to avoid generating duplicate subsets in different orders) one at a time.",
            "For each choice, append it to the current working subset, recurse to explore all subsets that extend from this new state, then remove it again before trying the next candidate — this 'undo' step is what allows the single shared 'current' array to be reused across the entire exploration.",
            "The 'start' parameter (rather than always starting from index 0) is the key device that ensures each subset is generated exactly once, never as a different ordering of the same elements.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Every subset corresponds to exactly one path through the recursion tree, determined entirely by which elements were 'included' along that path — and since the algorithm explores every combination of include-or-skip choices (constrained only by the strictly-increasing 'start' index, which doesn't restrict WHICH subsets are reachable, only ensures each is reached exactly once), every one of the 2ⁿ possible subsets is generated exactly once. The append-before-recursing-then-remove-after pattern correctly restores 'current' to its prior state before trying the next sibling choice, ensuring no element from an abandoned branch incorrectly persists into a later, unrelated branch.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<vector<int>> res;\n\nvoid generateSubsets(vector<int>& nums, vector<int>& curr, int i) {\n    if (i == nums.size()) {\n        res.push_back(curr);\n        return;\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, curr, i + 1);\n\n    // Take nums[i]\n    curr.push_back(nums[i]);\n    generateSubsets(nums, curr, i + 1);\n    curr.pop_back();\n}\n\nint main() {\n    vector<int> nums = {1, 2, 3};\n    vector<int> curr;\n    generateSubsets(nums, curr, 0);\n\n    cout << "Subsets:" << endl;\n    for (auto subset : res) {\n        cout << "{ ";\n        for (int value : subset) cout << value << " ";\n        cout << "}" << endl;\n    }\n    return 0;\n}',
        python:
          'res = []\n\ndef generate_subsets(nums, curr, i):\n    if i == len(nums):\n        res.append(list(curr))\n        return\n\n    # Don\'t take nums[i]\n    generate_subsets(nums, curr, i + 1)\n\n    # Take nums[i]\n    curr.append(nums[i])\n    generate_subsets(nums, curr, i + 1)\n    curr.pop()\n\nif __name__ == "__main__":\n    nums = [1, 2, 3]\n    generate_subsets(nums, [], 0)\n    print("Subsets:")\n    for subset in res:\n        print(f"{{ {\' \'.join(map(str, subset))} }}")',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<List<Integer>> res = new ArrayList<>();\n\n    public static void generateSubsets(int[] nums, List<Integer> curr, int i) {\n        if (i == nums.length) {\n            res.add(new ArrayList<>(curr));\n            return;\n        }\n\n        // Don\'t take nums[i]\n        generateSubsets(nums, curr, i + 1);\n\n        // Take nums[i]\n        curr.add(nums[i]);\n        generateSubsets(nums, curr, i + 1);\n        curr.remove(curr.size() - 1);\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        generateSubsets(nums, new ArrayList<>(), 0);\n\n        System.out.println("Subsets:");\n        for (List<Integer> subset : res) {\n            System.out.print("{ ");\n            for (int val : subset) System.out.print(val + " ");\n            System.out.println("}");\n        }\n    }\n}',
        js: 'const res = [];\n\nfunction generateSubsets(nums, curr, i) {\n    if (i === nums.length) {\n        res.push([...curr]);\n        return;\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, curr, i + 1);\n\n    // Take nums[i]\n    curr.push(nums[i]);\n    generateSubsets(nums, curr, i + 1);\n    curr.pop();\n}\n\nconst nums = [1, 2, 3];\ngenerateSubsets(nums, [], 0);\n\nconsole.log("Subsets:");\nres.forEach(subset => {\n    console.log("{ " + subset.join(" ") + (subset.length ? " " : "") + "}");\n});',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nvoid generateSubsets(int* nums, int numsSize, int* curr, int currSize, int i) {\n    if (i == numsSize) {\n        printf("{ ");\n        for (int j = 0; j < currSize; j++) {\n            printf("%d ", curr[j]);\n        }\n        printf("}\\n");\n        return;\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, numsSize, curr, currSize, i + 1);\n\n    // Take nums[i]\n    curr[currSize] = nums[i];\n    generateSubsets(nums, numsSize, curr, currSize + 1, i + 1);\n}\n\nint main() {\n    int nums[] = {1, 2, 3};\n    int curr[3];\n    printf("Subsets:\\n");\n    generateSubsets(nums, 3, curr, 0, 0);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static List<List<int>> res = new List<List<int>>();\n\n    static void GenerateSubsets(int[] nums, List<int> curr, int i) {\n        if (i == nums.Length) {\n            res.Add(new List<int>(curr));\n            return;\n        }\n\n        // Don\'t take nums[i]\n        GenerateSubsets(nums, curr, i + 1);\n\n        // Take nums[i]\n        curr.Add(nums[i]);\n        GenerateSubsets(nums, curr, i + 1);\n        curr.RemoveAt(curr.Count - 1);\n    }\n\n    static void Main() {\n        int[] nums = {1, 2, 3};\n        GenerateSubsets(nums, new List<int>(), 0);\n\n        Console.WriteLine("Subsets:");\n        foreach (var subset in res) {\n            Console.WriteLine($"{{ {string.Join(" ", subset)} {(subset.Count > 0 ? "" : "")}}}");\n        }\n    }\n}',
        swift:
          'var res = [[Int]]()\n\nfunc generateSubsets(_ nums: [Int], _ curr: inout [Int], _ i: Int) {\n    if i == nums.count {\n        res.append(curr)\n        return\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, &curr, i + 1)\n\n    // Take nums[i]\n    curr.append(nums[i])\n    generateSubsets(nums, &curr, i + 1)\n    curr.removeLast()\n}\n\nlet nums = [1, 2, 3]\nvar curr = [Int]()\ngenerateSubsets(nums, &curr, 0)\n\nprint("Subsets:")\nfor subset in res {\n    let str = subset.map { String($0) }.joined(separator: " ")\n    print("{ \\(str)\\(_: subset.isEmpty ? "" : " ")}")\n}',
        kotlin:
          'val res = mutableListOf<List<Int>>()\n\nfun generateSubsets(nums: IntArray, curr: MutableList<Int>, i: Int) {\n    if (i == nums.size) {\n        res.add(curr.toList())\n        return\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, curr, i + 1)\n\n    // Take nums[i]\n    curr.add(nums[i])\n    generateSubsets(nums, curr, i + 1)\n    curr.removeAt(curr.size - 1)\n}\n\nfun main() {\n    val nums = intArrayOf(1, 2, 3)\n    generateSubsets(nums, mutableListOf(), 0)\n\n    println("Subsets:")\n    for (subset in res) {\n        print("{ ")\n        for (value in subset) print("$value ")\n        println("}")\n    }\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nobject Main extends App {\n    val res = ListBuffer[List[Int]]()\n\n    def generateSubsets(nums: Array[Int], curr: ListBuffer[Int], i: Int): Unit = {\n        if (i == nums.length) {\n            res += curr.toList\n            return\n        }\n\n        // Don\'t take nums[i]\n        generateSubsets(nums, curr, i + 1)\n\n        // Take nums[i]\n        curr += nums(i)\n        generateSubsets(nums, curr, i + 1)\n        curr.remove(curr.length - 1)\n    }\n\n    val nums = Array(1, 2, 3)\n    generateSubsets(nums, ListBuffer[Int](), 0)\n\n    println("Subsets:")\n    for (subset <- res) {\n        println(s"{ ${subset.mkString(" ")} ${if(subset.nonEmpty) " " else ""}}")\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nvar res [][]int\n\nfunc generateSubsets(nums []int, curr []int, i int) {\n    if i == len(nums) {\n        temp := make([]int, len(curr))\n        copy(temp, curr)\n        res = append(res, temp)\n        return\n    }\n\n    // Don\'t take nums[i]\n    generateSubsets(nums, curr, i+1)\n\n    // Take nums[i]\n    curr = append(curr, nums[i])\n    generateSubsets(nums, curr, i+1)\n    curr = curr[:len(curr)-1] // Pop\n}\n\nfunc main() {\n    nums := []int{1, 2, 3}\n    generateSubsets(nums, []int{}, 0)\n\n    fmt.Println("Subsets:")\n    for _, subset := range res {\n        fmt.Printf("{ ")\n        for _, val := range subset {\n            fmt.Printf("%d ", val)\n        }\n        fmt.Printf("}\\n")\n    }\n}',
        rust: 'fn generate_subsets(nums: &Vec<i32>, curr: &mut Vec<i32>, i: usize, res: &mut Vec<Vec<i32>>) {\n    if i == nums.len() {\n        res.push(curr.clone());\n        return;\n    }\n\n    // Don\'t take nums[i]\n    generate_subsets(nums, curr, i + 1, res);\n\n    // Take nums[i]\n    curr.push(nums[i]);\n    generate_subsets(nums, curr, i + 1, res);\n    curr.pop();\n}\n\nfn main() {\n    let nums = vec![1, 2, 3];\n    let mut curr = Vec::new();\n    let mut res = Vec::new();\n    \n    generate_subsets(&nums, &mut curr, 0, &mut res);\n\n    println!("Subsets:");\n    for subset in res {\n        print!("{{ ");\n        for val in subset {\n            print!("{} ", val);\n        }\n        println!("}}");\n    }\n}',
      },
    },
    {
      name: "Permutations",
      href: "/algorithms/recursion/permutations",
      type: "Medium",
      related: [
        {
          name: "Subsets",
          href: "/algorithms/recursion/subsets",
        },
        {
          name: "Combination Sum",
          href: "/algorithms/recursion/combination-sum",
        },
        {
          name: "N-Queens",
          href: "/algorithms/recursion/n-queens",
        },
        {
          name: "Travelling Salesperson",
          href: "/algorithms/dynamic_programming/tsp",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Permutations",
        },
        {
          tag: "p",
          text: "Given a collection of n distinct elements, generate every possible ordering (permutation) of them. There are exactly n! distinct permutations of n distinct elements (n choices for the first position, n−1 remaining choices for the second, and so on down to 1 choice for the last position), and backtracking generates each one by building an ordering incrementally, choosing one new 'next element' at a time from whatever hasn't been used yet.",
        },
        {
          tag: "p",
          text: "Unlike Subsets (where the 'start index' trick prevents revisiting elements out of order), Permutations genuinely needs every element to be triable at every position, just excluding elements ALREADY USED in the current partial ordering — this is typically tracked with an explicit 'used' boolean array or set, checked and updated at every recursive step.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Generating every possible ordering/arrangement of a set of items — scheduling problems considering every possible task order, generating all possible passwords/codes from a fixed character set",
            "As the conceptual foundation for permutation-based puzzles like the Travelling Salesperson Problem's brute-force baseline (before the Held-Karp DP optimisation covered in the Dynamic Programming section)",
            "Any problem requiring exhaustive exploration of 'in what ORDER could these things happen', as distinct from Subsets/Combinations, which only care about WHICH things are included, not their order",
            "Generating anagrams of a word (a direct, literal application of permutation generation to characters)",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "If the input contains DUPLICATE elements and the problem asks for UNIQUE permutations only, an extra pruning rule is needed: when iterating candidates at a given recursive level, skip a duplicate value if its identical predecessor in the candidate list was NOT used in this branch — otherwise the same permutation gets generated multiple times redundantly.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n · n!)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n · n!)",
          },
          {
            tag: "p",
            text: "Every permutation of n distinct elements must be generated, and there are exactly n! of them regardless of the specific element values — there's no pruning opportunity (unlike N-Queens or Sudoku), since every ordering of distinct elements is a valid permutation.",
          },
          {
            tag: "ul",
            items: [
              "n! total permutations to generate, with no input-dependent variation, since all elements are distinct and every full-length ordering is automatically valid",
              "Each complete permutation takes O(n) to construct/copy out, giving O(n · n!) total",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n · n!)",
          },
          {
            tag: "p",
            text: "The recursion tree's shape and size is fixed entirely by n (it has exactly n! leaves, by the standard factorial-counting argument for permutations), regardless of the actual element values, since there's no pruning condition that could vary by input.",
          },
          {
            tag: "ul",
            items: [
              "n! leaves, each requiring O(n) to copy the completed permutation into the result list: O(n · n!) total",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n · n!)",
          },
          {
            tag: "p",
            text: "No input changes the size of the search tree — it's always exactly n! leaves for n distinct elements, since (unlike N-Queens or Sudoku) there's no constraint that could prune any branch early; every partial ordering of distinct, not-yet-used elements is always extendable to a valid full permutation.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n · n!)",
              "This is provably optimal: any correct algorithm must output all n! permutations, so Ω(n · n!) (accounting for the cost of writing out each permutation) is an unavoidable lower bound",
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
            text: "The recursion depth is always exactly n (one recursive call per position being filled in the permutation), and the 'used' tracking array/set and the working permutation array are each bounded by n elements.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack: O(n)",
              "used[] tracking array: O(n)",
              "Working permutation array: O(n)",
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
            text: "Auxiliary space (separate from the unavoidable O(n · n!) needed to STORE the full output) is fixed by n alone, since recursion depth and tracking-structure size don't depend on which specific permutation is currently being explored.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary space for recursion stack, used-tracking, and the working array, regardless of input values",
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
            text: "No input increases the auxiliary space beyond the fixed n-deep recursion and n-sized tracking structures — this holds regardless of how many total permutations are eventually generated.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary space, identical across all cases, excluding the O(n · n!) output storage if all permutations must be collected and returned",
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
          text: "function permute(nums):\n    result ← empty list\n    current ← empty list\n    used ← array of length(nums), all false\n\n    function backtrack():\n        if length(current) == length(nums):\n            result.append(copy of current)\n            return\n\n        for i from 0 to length(nums) − 1:\n            if used[i]: continue                // skip already-used elements\n\n            used[i] ← true\n            current.append(nums[i])              // choose\n\n            backtrack()\n\n            current.removeLast()                 // un-choose\n            used[i] ← false\n\n    backtrack()\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "When the current partial permutation reaches the full length of the input, it's a complete, valid permutation — record it.",
            "Otherwise, try every element of the input as the NEXT element to append, skipping any element already marked as used in the current partial ordering.",
            "For each unused candidate, mark it used, append it to the current ordering, and recurse to fill the remaining positions.",
            "After the recursive call returns (having explored every completion stemming from this choice), undo it: remove the just-appended element and mark it unused again, before trying the next candidate for this position.",
            "Because every element is tried at every position (subject only to the 'not currently used' restriction, not any fixed starting index like Subsets uses), every possible ORDERING is reachable, not just every combination.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Every permutation corresponds to exactly one root-to-leaf path through the recursion tree, where the path's sequence of choices directly determines the resulting ordering. Since at every recursive level the algorithm tries EVERY currently-unused element (not restricted by any starting index or ordering constraint, unlike Subsets), every possible sequencing of the n elements is reachable as some path through the tree — and the 'used' array correctly ensures no element appears twice within a single permutation, since an element marked used is excluded from consideration until it's explicitly un-marked during backtracking. The choose-recurse-undo pattern correctly restores the used array and current list to their exact prior state before exploring each sibling branch, guaranteeing no cross-contamination between independent permutation candidates.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<vector<int>> res;\n\nvoid generatePermutations(vector<int>& nums, int curr) {\n    if (curr == nums.size()) {\n        res.push_back(nums);\n        return;\n    }\n    for (int i = curr; i < nums.size(); i++) {\n        swap(nums[curr], nums[i]);\n        generatePermutations(nums, curr + 1);\n        swap(nums[curr], nums[i]);\n    }\n}\n\nint main() {\n    vector<int> nums = {1, 2, 3};\n    generatePermutations(nums, 0);\n\n    cout << "Permutations:" << endl;\n    for (auto permutation : res) {\n        cout << "{ ";\n        for (int value : permutation) cout << value << " ";\n        cout << "}" << endl;\n    }\n    return 0;\n}',
        python:
          'res = []\n\ndef generate_permutations(nums, curr):\n    if curr == len(nums):\n        res.append(list(nums))\n        return\n    for i in range(curr, len(nums)):\n        nums[curr], nums[i] = nums[i], nums[curr]\n        generate_permutations(nums, curr + 1)\n        nums[curr], nums[i] = nums[i], nums[curr]\n\nif __name__ == "__main__":\n    nums = [1, 2, 3]\n    generate_permutations(nums, 0)\n    print("Permutations:")\n    for perm in res:\n        print(f"{{ {\' \'.join(map(str, perm))} }}")',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<List<Integer>> res = new ArrayList<>();\n\n    static void swap(int[] nums, int i, int j) {\n        int temp = nums[i];\n        nums[i] = nums[j];\n        nums[j] = temp;\n    }\n\n    static void generatePermutations(int[] nums, int curr) {\n        if (curr == nums.length) {\n            List<Integer> perm = new ArrayList<>();\n            for (int n : nums) perm.add(n);\n            res.add(perm);\n            return;\n        }\n        for (int i = curr; i < nums.length; i++) {\n            swap(nums, curr, i);\n            generatePermutations(nums, curr + 1);\n            swap(nums, curr, i);\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        generatePermutations(nums, 0);\n\n        System.out.println("Permutations:");\n        for (List<Integer> perm : res) {\n            System.out.print("{ ");\n            for (int val : perm) System.out.print(val + " ");\n            System.out.println("}");\n        }\n    }\n}',
        js: 'const res = [];\n\nfunction swap(nums, i, j) {\n    const temp = nums[i];\n    nums[i] = nums[j];\n    nums[j] = temp;\n}\n\nfunction generatePermutations(nums, curr) {\n    if (curr === nums.length) {\n        res.push([...nums]);\n        return;\n    }\n    for (let i = curr; i < nums.length; i++) {\n        swap(nums, curr, i);\n        generatePermutations(nums, curr + 1);\n        swap(nums, curr, i);\n    }\n}\n\nconst nums = [1, 2, 3];\ngeneratePermutations(nums, 0);\n\nconsole.log("Permutations:");\nres.forEach(perm => {\n    console.log("{ " + perm.join(" ") + " }");\n});',
        c: '#include <stdio.h>\n\nvoid swap(int* a, int* b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}\n\nvoid generatePermutations(int* nums, int size, int curr) {\n    if (curr == size) {\n        printf("{ ");\n        for (int i = 0; i < size; i++) {\n            printf("%d ", nums[i]);\n        }\n        printf("}\\n");\n        return;\n    }\n    for (int i = curr; i < size; i++) {\n        swap(&nums[curr], &nums[i]);\n        generatePermutations(nums, size, curr + 1);\n        swap(&nums[curr], &nums[i]);\n    }\n}\n\nint main() {\n    int nums[] = {1, 2, 3};\n    printf("Permutations:\\n");\n    generatePermutations(nums, 3, 0);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static List<List<int>> res = new List<List<int>>();\n\n    static void Swap(int[] nums, int i, int j) {\n        int temp = nums[i];\n        nums[i] = nums[j];\n        nums[j] = temp;\n    }\n\n    static void GeneratePermutations(int[] nums, int curr) {\n        if (curr == nums.Length) {\n            res.Add(new List<int>(nums));\n            return;\n        }\n        for (int i = curr; i < nums.Length; i++) {\n            Swap(nums, curr, i);\n            GeneratePermutations(nums, curr + 1);\n            Swap(nums, curr, i);\n        }\n    }\n\n    static void Main() {\n        int[] nums = {1, 2, 3};\n        GeneratePermutations(nums, 0);\n\n        Console.WriteLine("Permutations:");\n        foreach (var perm in res) {\n            Console.WriteLine($"{{ {string.Join(" ", perm)} }}");\n        }\n    }\n}',
        swift:
          'var res = [[Int]]()\n\nfunc generatePermutations(_ nums: inout [Int], _ curr: Int) {\n    if curr == nums.count {\n        res.append(nums)\n        return\n    }\n    for i in curr..<nums.count {\n        nums.swapAt(curr, i)\n        generatePermutations(&nums, curr + 1)\n        nums.swapAt(curr, i)\n    }\n}\n\nvar nums = [1, 2, 3]\ngeneratePermutations(&nums, 0)\n\nprint("Permutations:")\nfor perm in res {\n    print("{ \\(perm.map { String($0) }.joined(separator: " ")) }")\n}',
        kotlin:
          'val res = mutableListOf<List<Int>>()\n\nfun generatePermutations(nums: IntArray, curr: Int) {\n    if (curr == nums.size) {\n        res.add(nums.toList())\n        return\n    }\n    for (i in curr until nums.size) {\n        val temp = nums[curr]\n        nums[curr] = nums[i]\n        nums[i] = temp\n        \n        generatePermutations(nums, curr + 1)\n        \n        nums[i] = nums[curr]\n        nums[curr] = temp\n    }\n}\n\nfun main() {\n    val nums = intArrayOf(1, 2, 3)\n    generatePermutations(nums, 0)\n\n    println("Permutations:")\n    for (perm in res) {\n        println("{ ${perm.joinToString(" ")} }")\n    }\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nobject Main extends App {\n    val res = ListBuffer[List[Int]]()\n\n    def generatePermutations(nums: Array[Int], curr: Int): Unit = {\n        if (curr == nums.length) {\n            res += nums.toList\n            return\n        }\n        for (i <- curr until nums.length) {\n            val temp = nums(curr)\n            nums(curr) = nums(i)\n            nums(i) = temp\n            \n            generatePermutations(nums, curr + 1)\n            \n            nums(i) = nums(curr)\n            nums(curr) = temp\n        }\n    }\n\n    val nums = Array(1, 2, 3)\n    generatePermutations(nums, 0)\n\n    println("Permutations:")\n    for (perm <- res) {\n        println(s"{ ${perm.mkString(" ")} }")\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nvar res [][]int\n\nfunc generatePermutations(nums []int, curr int) {\n    if curr == len(nums) {\n        temp := make([]int, len(nums))\n        copy(temp, nums)\n        res = append(res, temp)\n        return\n    }\n    for i := curr; i < len(nums); i++ {\n        nums[curr], nums[i] = nums[i], nums[curr]\n        generatePermutations(nums, curr+1)\n        nums[curr], nums[i] = nums[i], nums[curr]\n    }\n}\n\nfunc main() {\n    nums := []int{1, 2, 3}\n    generatePermutations(nums, 0)\n\n    fmt.Println("Permutations:")\n    for _, perm := range res {\n        fmt.Printf("{ ")\n        for _, val := range perm {\n            fmt.Printf("%d ", val)\n        }\n        fmt.Printf("}\\n")\n    }\n}',
        rust: 'fn generate_permutations(nums: &mut Vec<i32>, curr: usize, res: &mut Vec<Vec<i32>>) {\n    if curr == nums.len() {\n        res.push(nums.clone());\n        return;\n    }\n    for i in curr..nums.len() {\n        nums.swap(curr, i);\n        generate_permutations(nums, curr + 1, res);\n        nums.swap(curr, i);\n    }\n}\n\nfn main() {\n    let mut nums = vec![1, 2, 3];\n    let mut res = Vec::new();\n    generate_permutations(&mut nums, 0, &mut res);\n\n    println!("Permutations:");\n    for perm in res {\n        print!("{{ ");\n        for val in perm {\n            print!("{} ", val);\n        }\n        println!("}}");\n    }\n}',
      },
    },
    {
      name: "Combination Sum",
      href: "/algorithms/recursion/combination-sum",
      type: "Medium",
      related: [
        {
          name: "Subsets",
          href: "/algorithms/recursion/subsets",
        },
        {
          name: "Coin Change",
          href: "/algorithms/dynamic_programming/coin-change",
        },
        {
          name: "Permutations",
          href: "/algorithms/recursion/permutations",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Combination Sum",
        },
        {
          tag: "p",
          text: "Given a set of distinct candidate numbers and a target value, find every unique combination of candidates that sums exactly to the target — where the SAME candidate number may be reused an unlimited number of times within a single combination (this 'unlimited reuse' is what distinguishes it from a standard Subsets-style problem). For example, with candidates [2, 3, 6, 7] and target 7, valid combinations include [7] and [2, 2, 3].",
        },
        {
          tag: "p",
          text: "This is Subsets' include/exclude template with two key modifications: a PRUNING condition (abandon a branch the moment the running sum exceeds the target, since adding more positive candidates can only increase it further) and ALLOWING REPEAT USE of the same candidate (achieved by recursing with the SAME starting index when a candidate is chosen, rather than advancing past it, since reuse is permitted).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Finding all ways to make a target sum using a given set of values, with unlimited reuse permitted — directly related to (and a generalisation of) the Coin Change problem from the Dynamic Programming section, but here enumerating every combination rather than just counting or minimising",
            "Any 'find all valid combinations satisfying a numeric constraint' backtracking problem, where the running partial-sum naturally provides a pruning signal (abandon as soon as the constraint is provably violated)",
            "As a direct illustration of how a single extra pruning check (running sum > target) transforms the un-prunable Subsets template into a dramatically more efficient search for sum-constrained problems",
            "Demonstrates the same-index-recursion trick for permitting unlimited element reuse, as distinct from Permutations/Subsets' use-once requirement",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Sorting the candidates first allows an even stronger pruning rule: once a candidate exceeds the REMAINING target (target minus running sum), every later candidate (being even larger, since the list is sorted) can be skipped immediately too, without even checking them individually.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(2^target)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(2^target)",
          },
          {
            tag: "p",
            text: "The pruning condition (abandon once running sum exceeds target) can terminate many branches early, but the conventionally cited worst-case bound represents the search tree's structural ceiling without accounting for how much pruning actually occurs for a favourable candidate set.",
          },
          {
            tag: "ul",
            items: [
              "Without effective pruning, the search tree's depth is bounded by target (since the smallest candidate value is at least 1, and the running sum strictly increases with each choice), and branching factor is bounded by the number of candidates — loosely bounded by 2^target in the conventional simplified classification",
              "Effective pruning (especially with sorted candidates) can dramatically reduce the actual explored nodes for favourable candidate/target combinations",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(2^target)",
          },
          {
            tag: "p",
            text: "This is the standard conventionally-cited bound for this class of bounded-sum combinatorial search, reflecting the structural worst-case shape of the search tree, though pruning meaningfully reduces typical real-world runtime below this bound for most candidate sets.",
          },
          {
            tag: "ul",
            items: [
              "Each recursive call does O(1) work (one comparison against the target, one addition to the running sum) beyond the branching itself",
              "The exponential bound comes from the search tree's structural depth-times-branching-factor shape, not from expensive per-node work",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(2^target)",
          },
          {
            tag: "p",
            text: "No specific candidate set or target value increases the asymptotic classification beyond this conventional bound — it represents the structural ceiling of the bounded-sum search tree, with the running-sum pruning condition reducing the constant factor substantially in most practical cases without changing the worst-case asymptotic class.",
          },
          {
            tag: "ul",
            items: [
              "O(2^target) is the standard worst-case bound conventionally cited for this problem class",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(target)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(target / minCandidate)",
          },
          {
            tag: "p",
            text: "The recursion depth is bounded by how many times the SMALLEST candidate value could be added before reaching the target (since that's the maximum possible combination length), and the working combination array is bounded by the same length.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack: O(target / minCandidate), often simplified to O(target) when the minimum candidate value is treated as a constant",
              "Working combination array: same bound",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(target)",
          },
          {
            tag: "p",
            text: "Auxiliary space (separate from the output storage needed to collect all valid combinations) is fixed by the maximum possible recursion depth, which depends on the target value and the smallest available candidate, not on the specific combination being explored at any moment.",
          },
          {
            tag: "ul",
            items: [
              "O(target) auxiliary space for recursion stack and working array, conventionally simplified assuming a roughly constant minimum candidate value",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(target)",
          },
          {
            tag: "p",
            text: "No candidate set or target value increases the auxiliary space beyond the bound imposed by the longest possible valid combination — this holds regardless of how many total valid combinations are found.",
          },
          {
            tag: "ul",
            items: [
              "O(target) auxiliary space, identical across all cases, excluding the space needed to store all valid combinations in the final output",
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
          text: "function combinationSum(candidates, target):\n    result ← empty list\n    current ← empty list\n\n    function backtrack(start, remaining):\n        if remaining == 0:\n            result.append(copy of current)\n            return\n        if remaining < 0:\n            return                              // pruned: overshot the target\n\n        for i from start to length(candidates) − 1:\n            current.append(candidates[i])         // choose\n            backtrack(i, remaining − candidates[i])  // same index i: allows reuse of this candidate\n            current.removeLast()                  // un-choose\n\n    backtrack(0, target)\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Track the REMAINING target (target minus the running sum of the current partial combination) rather than the running sum directly — this makes the base case check ('remaining == 0') and the pruning check ('remaining < 0') both simple and direct.",
            "If remaining reaches exactly 0, the current partial combination sums exactly to the original target — record it as a valid result.",
            "If remaining goes negative, this branch has overshot the target and can never recover (since all candidates are positive) — prune immediately by returning without further exploration.",
            "Otherwise, try each candidate from the current 'start' index onward (not from the beginning, to avoid generating the same combination in multiple different orders — e.g. [2,3] and [3,2] should be counted as the same combination, not two different ones).",
            "Critically, when recursing after choosing candidate i, pass i again (not i+1) as the new start index — this is what permits the SAME candidate to be chosen again in a later recursive call, enabling unlimited reuse.",
            "After the recursive call returns, undo the choice (remove the just-appended candidate) before trying the next candidate.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Using the non-decreasing 'start' index (never going backward to a smaller index, while still allowing the SAME index to repeat) guarantees every combination is generated in exactly one canonical non-decreasing order, preventing the same set of values from being counted multiple times as different permutations of themselves. The remaining < 0 pruning check is provably safe because every candidate value is positive (given as a problem constraint) — once remaining goes negative, no further additions of positive candidates could ever bring it back to exactly 0, so abandoning that branch immediately loses no valid solutions. The remaining == 0 base case directly and correctly captures the problem's requirement: the current partial combination sums exactly to the target, which is precisely what's being recorded as a result.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<vector<int>> res;\n\nvoid combinationSum(vector<int>& nums, vector<int>& curr, int i, int sum) {\n    if (sum == 0) {\n        res.push_back(curr);\n        return;\n    }\n    if (i == nums.size() || sum < 0) return;\n\n    // Take current number\n    curr.push_back(nums[i]);\n    combinationSum(nums, curr, i, sum - nums[i]);\n    curr.pop_back();\n\n    // Skip current number\n    combinationSum(nums, curr, i + 1, sum);\n}\n\nint main() {\n    vector<int> nums = {2, 3, 6, 7};\n    int sum = 7;\n    vector<int> curr;\n    combinationSum(nums, curr, 0, sum);\n\n    cout << "Combinations:" << endl;\n    for (auto combination : res) {\n        cout << "{ ";\n        for (int value : combination) cout << value << " ";\n        cout << "}" << endl;\n    }\n    return 0;\n}',
        python:
          'res = []\n\ndef combination_sum(nums, curr, i, target):\n    if target == 0:\n        res.append(list(curr))\n        return\n    if i == len(nums) or target < 0:\n        return\n\n    # Take current number\n    curr.append(nums[i])\n    combination_sum(nums, curr, i, target - nums[i])\n    curr.pop()\n\n    # Skip current number\n    combination_sum(nums, curr, i + 1, target)\n\nif __name__ == "__main__":\n    nums = [2, 3, 6, 7]\n    target = 7\n    combination_sum(nums, [], 0, target)\n\n    print("Combinations:")\n    for combo in res:\n        print(f"{{ {\' \'.join(map(str, combo))} }}")',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<List<Integer>> res = new ArrayList<>();\n\n    static void combinationSum(int[] nums, List<Integer> curr, int i, int sum) {\n        if (sum == 0) {\n            res.add(new ArrayList<>(curr));\n            return;\n        }\n        if (i == nums.length || sum < 0) return;\n\n        // Take current number\n        curr.add(nums[i]);\n        combinationSum(nums, curr, i, sum - nums[i]);\n        curr.remove(curr.size() - 1);\n\n        // Skip current number\n        combinationSum(nums, curr, i + 1, sum);\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {2, 3, 6, 7};\n        int sum = 7;\n        combinationSum(nums, new ArrayList<>(), 0, sum);\n\n        System.out.println("Combinations:");\n        for (List<Integer> combination : res) {\n            System.out.print("{ ");\n            for (int val : combination) System.out.print(val + " ");\n            System.out.println("}");\n        }\n    }\n}',
        js: 'const res = [];\n\nfunction combinationSum(nums, curr, i, sum) {\n    if (sum === 0) {\n        res.push([...curr]);\n        return;\n    }\n    if (i === nums.length || sum < 0) return;\n\n    // Take current number\n    curr.push(nums[i]);\n    combinationSum(nums, curr, i, sum - nums[i]);\n    curr.pop();\n\n    // Skip current number\n    combinationSum(nums, curr, i + 1, sum);\n}\n\nconst nums = [2, 3, 6, 7];\nconst sum = 7;\ncombinationSum(nums, [], 0, sum);\n\nconsole.log("Combinations:");\nres.forEach(combination => {\n    console.log("{ " + combination.join(" ") + " }");\n});',
        c: '#include <stdio.h>\n\nvoid combinationSum(int* nums, int numsSize, int* curr, int currSize, int i, int sum) {\n    if (sum == 0) {\n        printf("{ ");\n        for (int j = 0; j < currSize; j++) {\n            printf("%d ", curr[j]);\n        }\n        printf("}\\n");\n        return;\n    }\n    if (i == numsSize || sum < 0) return;\n\n    // Take current number\n    curr[currSize] = nums[i];\n    combinationSum(nums, numsSize, curr, currSize + 1, i, sum - nums[i]);\n\n    // Skip current number\n    combinationSum(nums, numsSize, curr, currSize, i + 1, sum);\n}\n\nint main() {\n    int nums[] = {2, 3, 6, 7};\n    int sum = 7;\n    int curr[100]; // Assuming max combination length < 100\n    printf("Combinations:\\n");\n    combinationSum(nums, 4, curr, 0, 0, sum);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static List<List<int>> res = new List<List<int>>();\n\n    static void CombinationSum(int[] nums, List<int> curr, int i, int sum) {\n        if (sum == 0) {\n            res.Add(new List<int>(curr));\n            return;\n        }\n        if (i == nums.Length || sum < 0) return;\n\n        // Take current number\n        curr.Add(nums[i]);\n        CombinationSum(nums, curr, i, sum - nums[i]);\n        curr.RemoveAt(curr.Count - 1);\n\n        // Skip current number\n        CombinationSum(nums, curr, i + 1, sum);\n    }\n\n    static void Main() {\n        int[] nums = {2, 3, 6, 7};\n        int sum = 7;\n        CombinationSum(nums, new List<int>(), 0, sum);\n\n        Console.WriteLine("Combinations:");\n        foreach (var combination in res) {\n            Console.WriteLine($"{{ {string.Join(" ", combination)} }}");\n        }\n    }\n}',
        swift:
          'var res = [[Int]]()\n\nfunc combinationSum(_ nums: [Int], _ curr: inout [Int], _ i: Int, _ sum: Int) {\n    if sum == 0 {\n        res.append(curr)\n        return\n    }\n    if i == nums.count || sum < 0 { return }\n\n    // Take current number\n    curr.append(nums[i])\n    combinationSum(nums, &curr, i, sum - nums[i])\n    curr.removeLast()\n\n    // Skip current number\n    combinationSum(nums, &curr, i + 1, sum)\n}\n\nlet nums = [2, 3, 6, 7]\nlet sum = 7\nvar curr = [Int]()\ncombinationSum(nums, &curr, 0, sum)\n\nprint("Combinations:")\nfor combination in res {\n    print("{ \\(combination.map { String($0) }.joined(separator: " ")) }")\n}',
        kotlin:
          'val res = mutableListOf<List<Int>>()\n\nfun combinationSum(nums: IntArray, curr: MutableList<Int>, i: Int, sum: Int) {\n    if (sum == 0) {\n        res.add(curr.toList())\n        return\n    }\n    if (i == nums.size || sum < 0) return\n\n    // Take current number\n    curr.add(nums[i])\n    combinationSum(nums, curr, i, sum - nums[i])\n    curr.removeAt(curr.size - 1)\n\n    // Skip current number\n    combinationSum(nums, curr, i + 1, sum)\n}\n\nfun main() {\n    val nums = intArrayOf(2, 3, 6, 7)\n    val sum = 7\n    combinationSum(nums, mutableListOf(), 0, sum)\n\n    println("Combinations:")\n    for (combination in res) {\n        println("{ ${combination.joinToString(" ")} }")\n    }\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nobject Main extends App {\n    val res = ListBuffer[List[Int]]()\n\n    def combinationSum(nums: Array[Int], curr: ListBuffer[Int], i: Int, sum: Int): Unit = {\n        if (sum == 0) {\n            res += curr.toList\n            return\n        }\n        if (i == nums.length || sum < 0) return\n\n        // Take current number\n        curr += nums(i)\n        combinationSum(nums, curr, i, sum - nums(i))\n        curr.remove(curr.length - 1)\n\n        // Skip current number\n        combinationSum(nums, curr, i + 1, sum)\n    }\n\n    val nums = Array(2, 3, 6, 7)\n    val sum = 7\n    combinationSum(nums, ListBuffer[Int](), 0, sum)\n\n    println("Combinations:")\n    for (combination <- res) {\n        println(s"{ ${combination.mkString(" ")} }")\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nvar res [][]int\n\nfunc combinationSum(nums []int, curr []int, i int, sum int) {\n    if sum == 0 {\n        temp := make([]int, len(curr))\n        copy(temp, curr)\n        res = append(res, temp)\n        return\n    }\n    if i == len(nums) || sum < 0 {\n        return\n    }\n\n    // Take current number\n    curr = append(curr, nums[i])\n    combinationSum(nums, curr, i, sum-nums[i])\n    curr = curr[:len(curr)-1]\n\n    // Skip current number\n    combinationSum(nums, curr, i+1, sum)\n}\n\nfunc main() {\n    nums := []int{2, 3, 6, 7}\n    sum := 7\n    combinationSum(nums, []int{}, 0, sum)\n\n    fmt.Println("Combinations:")\n    for _, combination := range res {\n        fmt.Printf("{ ")\n        for _, val := range combination {\n            fmt.Printf("%d ", val)\n        }\n        fmt.Printf("}\\n")\n    }\n}',
        rust: 'fn combination_sum(nums: &Vec<i32>, curr: &mut Vec<i32>, i: usize, sum: i32, res: &mut Vec<Vec<i32>>) {\n    if sum == 0 {\n        res.push(curr.clone());\n        return;\n    }\n    if i == nums.len() || sum < 0 {\n        return;\n    }\n\n    // Take current number\n    curr.push(nums[i]);\n    combination_sum(nums, curr, i, sum - nums[i], res);\n    curr.pop();\n\n    // Skip current number\n    combination_sum(nums, curr, i + 1, sum, res);\n}\n\nfn main() {\n    let nums = vec![2, 3, 6, 7];\n    let sum = 7;\n    let mut curr = Vec::new();\n    let mut res = Vec::new();\n\n    combination_sum(&nums, &mut curr, 0, sum, &mut res);\n\n    println!("Combinations:");\n    for combination in res {\n        print!("{{ ");\n        for val in combination {\n            print!("{} ", val);\n        }\n        println!("}}");\n    }\n}',
      },
    },
    {
      name: "N-Queens",
      href: "/algorithms/recursion/n-queens",
      type: "Hard",
      related: [
        {
          name: "Sudoku Solver",
          href: "/algorithms/recursion/sudoku",
        },
        {
          name: "Permutations",
          href: "/algorithms/recursion/permutations",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Word Search II",
          href: "/algorithms/tries/word-search-ii",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "N-Queens",
        },
        {
          tag: "p",
          text: "Place n queens on an n×n chessboard such that no two queens attack each other — meaning no two share a row, column, or diagonal. This is the quintessential constraint-satisfaction backtracking problem: place queens one row at a time, and the moment a placement conflicts with any previously placed queen, abandon that branch immediately rather than continuing to build out a doomed board.",
        },
        {
          tag: "p",
          text: "The key efficiency insight is placing exactly ONE queen per row, in row order — this automatically guarantees no two queens ever share a row, reducing the search from 'choose n cells out of n² total' down to 'choose 1 column per row', which is what brings the raw search space down from a much larger binomial coefficient to a more tractable n!-bounded exploration with column and diagonal pruning on top.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal N-Queens problem (counting solutions, or finding/printing all of them) — a classic benchmark for backtracking algorithm implementations and constraint-satisfaction solvers",
            "Any 'place n non-conflicting items on a grid with row/column/diagonal exclusion rules' problem — the one-choice-per-row template generalises directly",
            "As a teaching example for constraint propagation: tracking which columns and diagonals are 'under attack' incrementally (rather than re-scanning the whole board on every placement) is a standard real-world optimisation technique demonstrated here",
            "A canonical benchmark problem for comparing backtracking implementations, constraint solvers, and even genetic/local-search algorithm performance",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Diagonal conflicts can be checked in O(1) using two simple invariants: cells on the same 'positive' diagonal share the value (row − col), and cells on the same 'negative' diagonal share the value (row + col) — tracking sets of used (row−col) and (row+col) values avoids any need to re-scan the board for diagonal conflicts.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n!)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n!)",
          },
          {
            tag: "p",
            text: "Even with effective column/diagonal pruning, the algorithm must still explore enough of the search tree to confirm correctness — the n! bound represents the search tree's structural upper bound (each row has at most n column choices, and the first row's choice eliminates options for later rows, roughly bounding the tree by a factorial-like shape), which holds regardless of how favourable the specific n happens to be.",
          },
          {
            tag: "ul",
            items: [
              "Row 1: up to n column choices; Row 2: up to n−1 remaining viable columns (after row 1's column is excluded); and so on — bounding total work by roughly n!",
              "Pruning (column and diagonal conflict checks) significantly reduces the ACTUAL explored nodes in practice, but the asymptotic worst-case classification remains O(n!)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n!)",
          },
          {
            tag: "p",
            text: "The standard classification for N-Queens' backtracking search is O(n!), reflecting the structural shape of the full search tree before pruning is accounted for — actual measured runtime is typically dramatically smaller due to early pruning of invalid branches, but this isn't captured by the simplified asymptotic notation conventionally used for this problem.",
          },
          {
            tag: "ul",
            items: [
              "Each row's column choice is checked in O(1) against tracked column/diagonal conflict sets",
              "The overall n! bound comes from the search tree's structure (n choices for row 1, at most n−1 for row 2, etc.), not from per-node cost, which stays O(1) thanks to the incremental conflict tracking",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n!)",
          },
          {
            tag: "p",
            text: "No specific value of n increases the asymptotic classification beyond this bound — it's the standard, widely-cited worst-case complexity for backtracking-based N-Queens, representing the size of the search tree being explored, with effective pruning reducing the CONSTANT factor dramatically but not the asymptotic class.",
          },
          {
            tag: "ul",
            items: [
              "O(n!) is the conventional bound; note that the TRUE number of valid solutions grows much more slowly than n! (related to a sequence with no simple closed form), but the SEARCH effort (including pruned dead-ends) is what this bound describes",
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
            text: "The recursion depth is always exactly n (one recursive call per row), and the tracking structures for used columns and diagonals are each bounded by n entries.",
          },
          {
            tag: "ul",
            items: ["Recursion stack: O(n)", "Column-used set, two diagonal-used sets: O(n) each"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Auxiliary space is fixed by board size n alone, regardless of how many solutions exist or how much pruning occurs during the search.",
          },
          {
            tag: "ul",
            items: [
              "O(n) for recursion depth + conflict-tracking sets, regardless of the number of valid solutions found",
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
            text: "No board size or solution count increases the auxiliary space beyond the fixed per-row tracking structures — this is independent of how many total solutions exist or how deep the search tree's pruned branches extend before being abandoned.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary space, identical across all cases, excluding the space needed to STORE all found solutions if the problem requires returning every solution rather than just a count",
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
          text: "function solveNQueens(n):\n    solutions ← empty list\n    colUsed ← empty set\n    diag1Used ← empty set            // row − col\n    diag2Used ← empty set            // row + col\n    placement ← array of size n      // placement[row] = column\n\n    function backtrack(row):\n        if row == n:\n            solutions.append(copy of placement)\n            return\n\n        for col from 0 to n − 1:\n            if col in colUsed or (row − col) in diag1Used or (row + col) in diag2Used:\n                continue                              // pruned: conflict\n\n            placement[row] ← col\n            colUsed.add(col); diag1Used.add(row − col); diag2Used.add(row + col)\n\n            backtrack(row + 1)\n\n            colUsed.remove(col); diag1Used.remove(row − col); diag2Used.remove(row + col)  // undo\n\n    backtrack(0)\n    return solutions",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Process the board one row at a time, placing exactly one queen per row — this structurally guarantees no two queens ever share a row.",
            "For each row, try every column from 0 to n−1 as the candidate placement for this row's queen.",
            "Before committing to a column, check the three conflict-tracking sets: is this column already used by an earlier queen, or does this position share a diagonal (either direction) with an earlier queen? If any check fails, skip (prune) this column entirely.",
            "If the placement is valid, commit it: record the column, mark the column and both diagonals as used, then recurse to the next row.",
            "After the recursive call returns (having explored every possibility stemming from this placement), undo the commitment — unmark the column and diagonals — before trying the next column candidate for this row.",
            "When row reaches n, every row has a valid, non-conflicting queen placement — record this complete configuration as one valid solution.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Placing exactly one queen per row, by construction, eliminates row conflicts entirely without needing to check for them. The column-conflict check directly enforces the column constraint. The two diagonal-tracking sets correctly enforce diagonal constraints because cells on the same 'positive-slope' diagonal share an identical (row − col) value, and cells on the same 'negative-slope' diagonal share an identical (row + col) value — these are standard, easily-verified algebraic facts about grid coordinates, so checking membership in these two sets is exactly equivalent to checking for any diagonal conflict with EVERY previously placed queen, in O(1) rather than re-scanning all prior placements. The undo step correctly restores all three tracking sets to their exact prior state before trying the next column, ensuring that an abandoned (pruned or fully-explored) branch's placements never incorrectly persist into a sibling branch's exploration.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<vector<vector<int>>> res;\n\nbool isSafe(vector<vector<int>>& board, int row, int col) {\n    for (int r = 0; r < row; r++)\n        if (board[r][col] == 1) return false;\n\n    for (int r = row - 1, c = col - 1; r >= 0 && c >= 0; r--, c--)\n        if (board[r][c] == 1) return false;\n\n    for (int r = row - 1, c = col + 1; r >= 0 && c < board.size(); r--, c++)\n        if (board[r][c] == 1) return false;\n\n    return true;\n}\n\nvoid solve(vector<vector<int>>& board, int row) {\n    if (row == board.size()) {\n        res.push_back(board);\n        return;\n    }\n\n    for (int col = 0; col < board.size(); col++) {\n        if (!isSafe(board, row, col)) continue;\n        board[row][col] = 1;\n        solve(board, row + 1);\n        board[row][col] = 0;\n    }\n}\n\nint main() {\n    int n = 4;\n    vector<vector<int>> board(n, vector<int>(n, 0));\n    solve(board, 0);\n\n    for (auto solution : res) {\n        for (auto row : solution) {\n            for (int cell : row) cout << cell << " ";\n            cout << endl;\n        }\n        cout << endl;\n    }\n    return 0;\n}',
        python:
          'res = []\n\ndef is_safe(board, row, col, n):\n    for r in range(row):\n        if board[r][col] == 1: return False\n    \n    r, c = row - 1, col - 1\n    while r >= 0 and c >= 0:\n        if board[r][c] == 1: return False\n        r -= 1; c -= 1\n    \n    r, c = row - 1, col + 1\n    while r >= 0 and c < n:\n        if board[r][c] == 1: return False\n        r -= 1; c += 1\n    \n    return True\n\ndef solve(board, row, n):\n    if row == n:\n        res.append([list(r) for r in board])\n        return\n\n    for col in range(n):\n        if not is_safe(board, row, col, n): continue\n        board[row][col] = 1\n        solve(board, row + 1, n)\n        board[row][col] = 0\n\nif __name__ == "__main__":\n    n = 4\n    board = [[0]*n for _ in range(n)]\n    solve(board, 0, n)\n    \n    for solution in res:\n        for row in solution:\n            print(" ".join(map(str, row)))\n        print()',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<int[][]> res = new ArrayList<>();\n\n    static boolean isSafe(int[][] board, int row, int col) {\n        for (int r = 0; r < row; r++)\n            if (board[r][col] == 1) return false;\n\n        for (int r = row - 1, c = col - 1; r >= 0 && c >= 0; r--, c--)\n            if (board[r][c] == 1) return false;\n\n        for (int r = row - 1, c = col + 1; r >= 0 && c < board.length; r--, c++)\n            if (board[r][c] == 1) return false;\n\n        return true;\n    }\n\n    static void solve(int[][] board, int row) {\n        if (row == board.length) {\n            int[][] copy = new int[board.length][board.length];\n            for (int i = 0; i < board.length; i++)\n                System.arraycopy(board[i], 0, copy[i], 0, board.length);\n            res.add(copy);\n            return;\n        }\n\n        for (int col = 0; col < board.length; col++) {\n            if (!isSafe(board, row, col)) continue;\n            board[row][col] = 1;\n            solve(board, row + 1);\n            board[row][col] = 0;\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 4;\n        int[][] board = new int[n][n];\n        solve(board, 0);\n\n        for (int[][] solution : res) {\n            for (int[] row : solution) {\n                for (int cell : row) System.out.print(cell + " ");\n                System.out.println();\n            }\n            System.out.println();\n        }\n    }\n}',
        js: 'const res = [];\n\nfunction isSafe(board, row, col) {\n    for (let r = 0; r < row; r++) {\n        if (board[r][col] === 1) return false;\n    }\n    for (let r = row - 1, c = col - 1; r >= 0 && c >= 0; r--, c--) {\n        if (board[r][c] === 1) return false;\n    }\n    for (let r = row - 1, c = col + 1; r >= 0 && c < board.length; r--, c++) {\n        if (board[r][c] === 1) return false;\n    }\n    return true;\n}\n\nfunction solve(board, row) {\n    if (row === board.length) {\n        res.push(board.map(r => [...r]));\n        return;\n    }\n\n    for (let col = 0; col < board.length; col++) {\n        if (!isSafe(board, row, col)) continue;\n        board[row][col] = 1;\n        solve(board, row + 1);\n        board[row][col] = 0;\n    }\n}\n\nconst n = 4;\nconst board = Array.from({length: n}, () => Array(n).fill(0));\nsolve(board, 0);\n\nfor (const solution of res) {\n    for (const r of solution) {\n        console.log(r.join(" "));\n    }\n    console.log("");\n}',
        c: '#include <stdio.h>\n\nvoid printBoard(int board[4][4], int n) {\n    for (int r = 0; r < n; r++) {\n        for (int c = 0; c < n; c++) {\n            printf("%d ", board[r][c]);\n        }\n        printf("\\n");\n    }\n    printf("\\n");\n}\n\nint isSafe(int board[4][4], int row, int col, int n) {\n    for (int r = 0; r < row; r++)\n        if (board[r][col] == 1) return 0;\n\n    for (int r = row - 1, c = col - 1; r >= 0 && c >= 0; r--, c--)\n        if (board[r][c] == 1) return 0;\n\n    for (int r = row - 1, c = col + 1; r >= 0 && c < n; r--, c++)\n        if (board[r][c] == 1) return 0;\n\n    return 1;\n}\n\nvoid solve(int board[4][4], int row, int n) {\n    if (row == n) {\n        printBoard(board, n);\n        return;\n    }\n\n    for (int col = 0; col < n; col++) {\n        if (!isSafe(board, row, col, n)) continue;\n        board[row][col] = 1;\n        solve(board, row + 1, n);\n        board[row][col] = 0;\n    }\n}\n\nint main() {\n    int n = 4;\n    int board[4][4] = {0};\n    solve(board, 0, n);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static List<int[][]> res = new List<int[][]>();\n\n    static bool IsSafe(int[][] board, int row, int col) {\n        for (int r = 0; r < row; r++)\n            if (board[r][col] == 1) return false;\n\n        for (int r = row - 1, c = col - 1; r >= 0 && c >= 0; r--, c--)\n            if (board[r][c] == 1) return false;\n\n        for (int r = row - 1, c = col + 1; r >= 0 && c < board.Length; r--, c++)\n            if (board[r][c] == 1) return false;\n\n        return true;\n    }\n\n    static void Solve(int[][] board, int row) {\n        if (row == board.Length) {\n            int[][] copy = new int[board.Length][];\n            for (int i = 0; i < board.Length; i++) {\n                copy[i] = new int[board.Length];\n                Array.Copy(board[i], copy[i], board.Length);\n            }\n            res.Add(copy);\n            return;\n        }\n\n        for (int col = 0; col < board.Length; col++) {\n            if (!IsSafe(board, row, col)) continue;\n            board[row][col] = 1;\n            Solve(board, row + 1);\n            board[row][col] = 0;\n        }\n    }\n\n    static void Main() {\n        int n = 4;\n        int[][] board = new int[n][];\n        for (int i = 0; i < n; i++) board[i] = new int[n];\n        Solve(board, 0);\n\n        foreach (var solution in res) {\n            foreach (var row in solution) {\n                Console.WriteLine(string.Join(" ", row));\n            }\n            Console.WriteLine();\n        }\n    }\n}',
        swift:
          'var res = [[[Int]]]()\n\nfunc isSafe(_ board: [[Int]], _ row: Int, _ col: Int) -> Bool {\n    let n = board.count\n    for r in 0..<row {\n        if board[r][col] == 1 { return false }\n    }\n    \n    var r = row - 1, c = col - 1\n    while r >= 0 && c >= 0 {\n        if board[r][c] == 1 { return false }\n        r -= 1; c -= 1\n    }\n    \n    r = row - 1; c = col + 1\n    while r >= 0 && c < n {\n        if board[r][c] == 1 { return false }\n        r -= 1; c += 1\n    }\n    return true\n}\n\nfunc solve(_ board: inout [[Int]], _ row: Int) {\n    let n = board.count\n    if row == n {\n        res.append(board)\n        return\n    }\n\n    for col in 0..<n {\n        if !isSafe(board, row, col) { continue }\n        board[row][col] = 1\n        solve(&board, row + 1)\n        board[row][col] = 0\n    }\n}\n\nlet n = 4\nvar board = Array(repeating: Array(repeating: 0, count: n), count: n)\nsolve(&board, 0)\n\nfor solution in res {\n    for row in solution {\n        print(row.map { String($0) }.joined(separator: " "))\n    }\n    print()\n}',
        kotlin:
          'val res = mutableListOf<Array<IntArray>>()\n\nfun isSafe(board: Array<IntArray>, row: Int, col: Int): Boolean {\n    val n = board.size\n    for (r in 0 until row) {\n        if (board[r][col] == 1) return false\n    }\n    \n    var r = row - 1\n    var c = col - 1\n    while (r >= 0 && c >= 0) {\n        if (board[r][c] == 1) return false\n        r--; c--\n    }\n    \n    r = row - 1\n    c = col + 1\n    while (r >= 0 && c < n) {\n        if (board[r][c] == 1) return false\n        r--; c++\n    }\n    return true\n}\n\nfun solve(board: Array<IntArray>, row: Int) {\n    val n = board.size\n    if (row == n) {\n        res.add(Array(n) { i -> board[i].clone() })\n        return\n    }\n\n    for (col in 0 until n) {\n        if (!isSafe(board, row, col)) continue\n        board[row][col] = 1\n        solve(board, row + 1)\n        board[row][col] = 0\n    }\n}\n\nfun main() {\n    val n = 4\n    val board = Array(n) { IntArray(n) }\n    solve(board, 0)\n\n    for (solution in res) {\n        for (row in solution) {\n            println(row.joinToString(" "))\n        }\n        println()\n    }\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nobject Main extends App {\n    val res = ListBuffer[Array[Array[Int]]]()\n\n    def isSafe(board: Array[Array[Int]], row: Int, col: Int): Boolean = {\n        val n = board.length\n        for (r <- 0 until row) if (board(r)(col) == 1) return false\n        \n        var r = row - 1; var c = col - 1\n        while (r >= 0 && c >= 0) {\n            if (board(r)(c) == 1) return false\n            r -= 1; c -= 1\n        }\n        \n        r = row - 1; c = col + 1\n        while (r >= 0 && c < n) {\n            if (board(r)(c) == 1) return false\n            r -= 1; c += 1\n        }\n        true\n    }\n\n    def solve(board: Array[Array[Int]], row: Int): Unit = {\n        val n = board.length\n        if (row == n) {\n            res += board.map(_.clone)\n            return\n        }\n\n        for (col <- 0 until n) {\n            if (isSafe(board, row, col)) {\n                board(row)(col) = 1\n                solve(board, row + 1)\n                board(row)(col) = 0\n            }\n        }\n    }\n\n    val n = 4\n    val board = Array.fill(n, n)(0)\n    solve(board, 0)\n\n    for (solution <- res) {\n        for (row <- solution) {\n            println(row.mkString(" "))\n        }\n        println()\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nvar res [][][]int\n\nfunc isSafe(board [][]int, row, col, n int) bool {\n    for r := 0; r < row; r++ {\n        if board[r][col] == 1 {\n            return false\n        }\n    }\n    for r, c := row-1, col-1; r >= 0 && c >= 0; r, c = r-1, c-1 {\n        if board[r][c] == 1 {\n            return false\n        }\n    }\n    for r, c := row-1, col+1; r >= 0 && c < n; r, c = r-1, c+1 {\n        if board[r][c] == 1 {\n            return false\n        }\n    }\n    return true\n}\n\nfunc solve(board [][]int, row, n int) {\n    if row == n {\n        copyBoard := make([][]int, n)\n        for i := 0; i < n; i++ {\n            copyBoard[i] = make([]int, n)\n            copy(copyBoard[i], board[i])\n        }\n        res = append(res, copyBoard)\n        return\n    }\n\n    for col := 0; col < n; col++ {\n        if !isSafe(board, row, col, n) {\n            continue\n        }\n        board[row][col] = 1\n        solve(board, row+1, n)\n        board[row][col] = 0\n    }\n}\n\nfunc main() {\n    n := 4\n    board := make([][]int, n)\n    for i := range board {\n        board[i] = make([]int, n)\n    }\n    solve(board, 0, n)\n\n    for _, solution := range res {\n        for _, row := range solution {\n            for _, cell := range row {\n                fmt.Printf("%d ", cell)\n            }\n            fmt.Println()\n        }\n        fmt.Println()\n    }\n}',
        rust: 'fn is_safe(board: &Vec<Vec<i32>>, row: usize, col: usize, n: usize) -> bool {\n    for r in 0..row {\n        if board[r][col] == 1 { return false; }\n    }\n    \n    let mut r = row as isize - 1;\n    let mut c = col as isize - 1;\n    while r >= 0 && c >= 0 {\n        if board[r as usize][c as usize] == 1 { return false; }\n        r -= 1; c -= 1;\n    }\n    \n    let mut r = row as isize - 1;\n    let mut c = col as isize + 1;\n    while r >= 0 && c < n as isize {\n        if board[r as usize][c as usize] == 1 { return false; }\n        r -= 1; c += 1;\n    }\n    true\n}\n\nfn solve(board: &mut Vec<Vec<i32>>, row: usize, n: usize, res: &mut Vec<Vec<Vec<i32>>>) {\n    if row == n {\n        res.push(board.clone());\n        return;\n    }\n\n    for col in 0..n {\n        if !is_safe(board, row, col, n) { continue; }\n        board[row][col] = 1;\n        solve(board, row + 1, n, res);\n        board[row][col] = 0;\n    }\n}\n\nfn main() {\n    let n = 4;\n    let mut board = vec![vec![0; n]; n];\n    let mut res = Vec::new();\n    solve(&mut board, 0, n, &mut res);\n\n    for solution in res {\n        for row in solution {\n            for cell in row {\n                print!("{} ", cell);\n            }\n            println!();\n        }\n        println!();\n    }\n}',
      },
    },
    {
      name: "Sudoku Solver",
      href: "/algorithms/recursion/sudoku",
      type: "Hard",
      related: [
        {
          name: "N-Queens",
          href: "/algorithms/recursion/n-queens",
        },
        {
          name: "Word Search II",
          href: "/algorithms/tries/word-search-ii",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Combination Sum",
          href: "/algorithms/recursion/combination-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Sudoku Solver",
        },
        {
          tag: "p",
          text: "Given a partially filled 9×9 Sudoku grid, fill in the remaining empty cells with digits 1-9 such that every row, every column, and every 3×3 sub-box contains each digit exactly once. It's solved with the exact same backtracking shape as N-Queens — try a value, recurse, undo if it leads to a dead end — but with THREE simultaneous constraints (row, column, box) instead of N-Queens' three (row, column, diagonal), and a variable number of empty cells (m) instead of a fixed n choices.",
        },
        {
          tag: "p",
          text: "The most direct implementation scans for the next empty cell, tries each digit 1-9 that doesn't violate any of the three constraints, recurses, and backtracks on failure. A significant real-world optimisation (constraint propagation / minimum-remaining-values heuristic) instead always picks the EMPTY CELL WITH THE FEWEST valid candidate digits next, which dramatically reduces the practical branching factor compared to always scanning cells in a fixed left-to-right, top-to-bottom order.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal Sudoku-solving problem, and any structurally similar constraint-satisfaction puzzle with row/column/region-style 'each value exactly once' rules",
            "General constraint satisfaction problems (CSPs) — Sudoku is a clean, well-known instance of the broader CSP framework that also includes graph coloring, scheduling with resource constraints, and logic puzzles",
            "As a demonstration of backtracking applied to a problem with MULTIPLE simultaneous constraints checked together (row AND column AND box), compared to N-Queens' simpler row/column/diagonal set",
            "Teaching constraint propagation and heuristic ordering (minimum-remaining-values) as practical optimisations layered on top of the basic backtracking template",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Using bitmasks (one integer per row, column, and box, with bit i representing 'digit i+1 is already used') instead of explicit constraint-checking loops can reduce each O(1)-amortised validity check to genuinely O(1) bitwise operations, a meaningful practical speedup for Sudoku solvers despite not changing the asymptotic worst-case bound.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(9^m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(9^m)",
          },
          {
            tag: "p",
            text: "The bound 9^m (where m is the number of empty cells) represents the structural size of the search tree if every cell genuinely had all 9 digits as viable candidates — pruning from row/column/box constraints reduces the ACTUAL number of candidates checked per cell in practice, but the conventional worst-case classification doesn't capture this reduction.",
          },
          {
            tag: "ul",
            items: [
              "Up to 9 candidate digits per empty cell, with m empty cells total: structurally bounded by 9^m",
              "In practice, the constraint checks (especially with a well-chosen puzzle that has a unique solution) prune the vast majority of this tree almost immediately, making real-world solve times far faster than the raw bound suggests",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(9^m)",
          },
          {
            tag: "p",
            text: "This is the conventionally cited bound for the algorithm's worst-case search tree shape, though real Sudoku puzzles (which are specifically constructed to have unique or near-unique solutions) are typically solved with vastly less effort than this bound implies, due to aggressive constraint-driven pruning at nearly every cell.",
          },
          {
            tag: "ul",
            items: [
              "Each cell's candidate check (row + column + box membership) costs O(1) with bitmask tracking, or O(9) with naive linear scanning of each constraint group",
              "The overall 9^m bound comes from the search tree's structural shape, not from per-node cost",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(9^m)",
          },
          {
            tag: "p",
            text: "No specific puzzle configuration increases the asymptotic classification beyond this bound — it represents the absolute structural ceiling of the search tree for m empty cells, with effective constraint pruning dramatically reducing the constant factor in virtually all practical cases without changing the asymptotic class.",
          },
          {
            tag: "ul",
            items: [
              "O(9^m) is the standard worst-case bound; a maximally adversarial (or maximally under-constrained) board with very few initially filled cells approaches this bound most closely, since fewer initial constraints mean less early pruning opportunity",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(m)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(m)",
          },
          {
            tag: "p",
            text: "The recursion depth is bounded by the number of empty cells m (one recursive call per cell being filled), and the constraint-tracking structures (whether bitmasks or sets) are bounded by the fixed board size (9 rows, 9 columns, 9 boxes), independent of m.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack: O(m)",
              "Constraint tracking (bitmasks/sets for 9 rows, 9 columns, 9 boxes): O(1), since the board size is fixed at 9×9 regardless of m",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(m)",
          },
          {
            tag: "p",
            text: "Auxiliary space is fixed by the number of empty cells alone, since the board itself is a fixed-size 9×9 grid and the constraint-tracking overhead doesn't scale with m at all.",
          },
          {
            tag: "ul",
            items: [
              "O(m) recursion depth, regardless of how many candidate digits are tried per cell or how much pruning occurs",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(m)",
          },
          {
            tag: "p",
            text: "No puzzle configuration increases auxiliary space beyond the recursion depth bound of m — this holds regardless of how deep the pruned-and-abandoned branches of the search tree extend before backtracking.",
          },
          {
            tag: "ul",
            items: [
              "O(m) auxiliary space, identical across all cases — the fixed 9×9 board size keeps the constraint-tracking overhead constant regardless of puzzle difficulty",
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
          text: "function solveSudoku(board):\n    emptyCell ← findNextEmptyCell(board)\n    if emptyCell is null:\n        return true                          // no empty cells left — solved\n\n    (row, col) ← emptyCell\n\n    for digit from 1 to 9:\n        if isValid(board, row, col, digit):\n            board[row][col] ← digit          // make the choice\n\n            if solveSudoku(board):\n                return true                  // propagate success upward\n\n            board[row][col] ← EMPTY           // undo: this digit didn't lead to a solution\n\n    return false                              // no digit worked — trigger backtrack in caller\n\nfunction isValid(board, row, col, digit):\n    for i from 0 to 8:\n        if board[row][i] == digit: return false       // row conflict\n        if board[i][col] == digit: return false       // column conflict\n\n    boxRow ← (row / 3) * 3; boxCol ← (col / 3) * 3\n    for r from boxRow to boxRow + 2:\n        for c from boxCol to boxCol + 2:\n            if board[r][c] == digit: return false      // box conflict\n\n    return true",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Find the next empty cell. If there are none left, the board is completely and validly filled — return success immediately, propagating it back up through every pending recursive call.",
            "For the found empty cell, try each digit 1 through 9 as a candidate.",
            "Before committing a candidate, check all three constraints simultaneously: does this digit already appear in the same row, the same column, or the same 3×3 box? If any check fails, skip this digit.",
            "If valid, place the digit and recurse to solve the rest of the board with this cell now filled.",
            "If the recursive call returns success, propagate that success immediately back up — no further digits need to be tried for this cell, and no further backtracking is needed at this level.",
            "If the recursive call returns failure (this digit led to an unsolvable dead end somewhere deeper), undo the placement (reset the cell to empty) and try the next candidate digit.",
            "If every digit 1-9 has been tried for this cell and all failed, return failure — this signals the CALLER (the cell that was filled one step earlier) that ITS choice was wrong, triggering backtracking one level further up.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The isValid check directly and completely enforces all three Sudoku constraints for the candidate cell against every already-filled cell in its row, column, and box — so any digit that passes this check is guaranteed not to immediately violate the puzzle's rules. The recursive structure ensures that a digit is only considered 'successful' if EVERY remaining empty cell can also be validly filled given this choice (since success only propagates upward when the deepest recursive call — corresponding to the last empty cell — itself succeeds), correctly capturing the requirement that a valid Sudoku solution must satisfy ALL constraints simultaneously across the ENTIRE board, not just locally. The undo-on-failure step correctly ensures that a dead-end branch's placement doesn't incorrectly persist and affect the validity checks of subsequent candidate digits tried for the same cell, or for cells explored after backtracking to an earlier level.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint rowMask[9] = {0};\nint colMask[9] = {0};\nint boxMask[9] = {0};\n\nvector<int> emptyRows;\nvector<int> emptyCols;\n\nbool solve(vector<vector<int>>& board, int idx) {\n    if (idx == emptyRows.size()) return true;\n\n    int r = emptyRows[idx];\n    int c = emptyCols[idx];\n    int box = (r / 3) * 3 + (c / 3);\n\n    for (int num = 1; num <= 9; num++) {\n        int mask = 1 << num;\n        if (!(rowMask[r] & mask) && !(colMask[c] & mask) && !(boxMask[box] & mask)) {\n            board[r][c] = num;\n            rowMask[r] |= mask;\n            colMask[c] |= mask;\n            boxMask[box] |= mask;\n\n            if (solve(board, idx + 1)) return true;\n\n            board[r][c] = 0;\n            rowMask[r] &= ~mask;\n            colMask[c] &= ~mask;\n            boxMask[box] &= ~mask;\n        }\n    }\n    return false;\n}\n\nint main() {\n    vector<vector<int>> board = {\n        {5,3,0,0,7,0,0,0,0}, {6,0,0,1,9,5,0,0,0}, {0,9,8,0,0,0,0,6,0},\n        {8,0,0,0,6,0,0,0,3}, {4,0,0,8,0,3,0,0,1}, {7,0,0,0,2,0,0,0,6},\n        {0,6,0,0,0,0,2,8,0}, {0,0,0,4,1,9,0,0,5}, {0,0,0,0,8,0,0,7,9}\n    };\n\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            if (board[r][c] != 0) {\n                int num = board[r][c];\n                int box = (r / 3) * 3 + (c / 3);\n                int mask = 1 << num;\n                rowMask[r] |= mask;\n                colMask[c] |= mask;\n                boxMask[box] |= mask;\n            } else {\n                emptyRows.push_back(r);\n                emptyCols.push_back(c);\n            }\n        }\n    }\n\n    solve(board, 0);\n\n    for (auto row : board) {\n        for (int cell : row) cout << cell << " ";\n        cout << endl;\n    }\n    return 0;\n}',
        python:
          'row_mask = [0]*9\ncol_mask = [0]*9\nbox_mask = [0]*9\nempty_cells = []\n\ndef solve(board, idx):\n    if idx == len(empty_cells): return True\n    \n    r, c = empty_cells[idx]\n    box = (r // 3) * 3 + (c // 3)\n    \n    for num in range(1, 10):\n        mask = 1 << num\n        if not (row_mask[r] & mask) and not (col_mask[c] & mask) and not (box_mask[box] & mask):\n            board[r][c] = num\n            row_mask[r] |= mask\n            col_mask[c] |= mask\n            box_mask[box] |= mask\n            \n            if solve(board, idx + 1): return True\n            \n            board[r][c] = 0\n            row_mask[r] &= ~mask\n            col_mask[c] &= ~mask\n            box_mask[box] &= ~mask\n    return False\n\nif __name__ == "__main__":\n    board = [\n        [5,3,0,0,7,0,0,0,0], [6,0,0,1,9,5,0,0,0], [0,9,8,0,0,0,0,6,0],\n        [8,0,0,0,6,0,0,0,3], [4,0,0,8,0,3,0,0,1], [7,0,0,0,2,0,0,0,6],\n        [0,6,0,0,0,0,2,8,0], [0,0,0,4,1,9,0,0,5], [0,0,0,0,8,0,0,7,9]\n    ]\n    \n    for r in range(9):\n        for c in range(9):\n            if board[r][c] != 0:\n                num = board[r][c]\n                box = (r // 3) * 3 + (c // 3)\n                mask = 1 << num\n                row_mask[r] |= mask\n                col_mask[c] |= mask\n                box_mask[box] |= mask\n            else:\n                empty_cells.append((r, c))\n                \n    solve(board, 0)\n    for row in board:\n        print(" ".join(map(str, row)))',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static int[] rowMask = new int[9];\n    static int[] colMask = new int[9];\n    static int[] boxMask = new int[9];\n    static List<Integer> emptyRows = new ArrayList<>();\n    static List<Integer> emptyCols = new ArrayList<>();\n\n    static boolean solve(int[][] board, int idx) {\n        if (idx == emptyRows.size()) return true;\n\n        int r = emptyRows.get(idx);\n        int c = emptyCols.get(idx);\n        int box = (r / 3) * 3 + (c / 3);\n\n        for (int num = 1; num <= 9; num++) {\n            int mask = 1 << num;\n            if ((rowMask[r] & mask) == 0 && (colMask[c] & mask) == 0 && (boxMask[box] & mask) == 0) {\n                board[r][c] = num;\n                rowMask[r] |= mask;\n                colMask[c] |= mask;\n                boxMask[box] |= mask;\n\n                if (solve(board, idx + 1)) return true;\n\n                board[r][c] = 0;\n                rowMask[r] &= ~mask;\n                colMask[c] &= ~mask;\n                boxMask[box] &= ~mask;\n            }\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] board = {\n            {5,3,0,0,7,0,0,0,0}, {6,0,0,1,9,5,0,0,0}, {0,9,8,0,0,0,0,6,0},\n            {8,0,0,0,6,0,0,0,3}, {4,0,0,8,0,3,0,0,1}, {7,0,0,0,2,0,0,0,6},\n            {0,6,0,0,0,0,2,8,0}, {0,0,0,4,1,9,0,0,5}, {0,0,0,0,8,0,0,7,9}\n        };\n\n        for (int r = 0; r < 9; r++) {\n            for (int c = 0; c < 9; c++) {\n                if (board[r][c] != 0) {\n                    int mask = 1 << board[r][c];\n                    rowMask[r] |= mask;\n                    colMask[c] |= mask;\n                    boxMask[(r / 3) * 3 + (c / 3)] |= mask;\n                } else {\n                    emptyRows.add(r);\n                    emptyCols.add(c);\n                }\n            }\n        }\n\n        solve(board, 0);\n\n        for (int[] row : board) {\n            for (int cell : row) System.out.print(cell + " ");\n            System.out.println();\n        }\n    }\n}',
        js: 'const rowMask = new Int32Array(9);\nconst colMask = new Int32Array(9);\nconst boxMask = new Int32Array(9);\nconst emptyCells = [];\n\nfunction solve(board, idx) {\n    if (idx === emptyCells.length) return true;\n\n    const [r, c] = emptyCells[idx];\n    const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);\n\n    for (let num = 1; num <= 9; num++) {\n        const mask = 1 << num;\n        if (!(rowMask[r] & mask) && !(colMask[c] & mask) && !(boxMask[box] & mask)) {\n            board[r][c] = num;\n            rowMask[r] |= mask;\n            colMask[c] |= mask;\n            boxMask[box] |= mask;\n\n            if (solve(board, idx + 1)) return true;\n\n            board[r][c] = 0;\n            rowMask[r] &= ~mask;\n            colMask[c] &= ~mask;\n            boxMask[box] &= ~mask;\n        }\n    }\n    return false;\n}\n\nconst board = [\n    [5,3,0,0,7,0,0,0,0], [6,0,0,1,9,5,0,0,0], [0,9,8,0,0,0,0,6,0],\n    [8,0,0,0,6,0,0,0,3], [4,0,0,8,0,3,0,0,1], [7,0,0,0,2,0,0,0,6],\n    [0,6,0,0,0,0,2,8,0], [0,0,0,4,1,9,0,0,5], [0,0,0,0,8,0,0,7,9]\n];\n\nfor (let r = 0; r < 9; r++) {\n    for (let c = 0; c < 9; c++) {\n        if (board[r][c] !== 0) {\n            const mask = 1 << board[r][c];\n            rowMask[r] |= mask;\n            colMask[c] |= mask;\n            boxMask[Math.floor(r / 3) * 3 + Math.floor(c / 3)] |= mask;\n        } else {\n            emptyCells.push([r, c]);\n        }\n    }\n}\n\nsolve(board, 0);\nboard.forEach(row => console.log(row.join(" ")));',
        c: '#include <stdio.h>\n\nint rowMask[9] = {0};\nint colMask[9] = {0};\nint boxMask[9] = {0};\n\nint emptyRows[81];\nint emptyCols[81];\nint emptyCount = 0;\n\nint solve(int board[9][9], int idx) {\n    if (idx == emptyCount) return 1;\n\n    int r = emptyRows[idx];\n    int c = emptyCols[idx];\n    int box = (r / 3) * 3 + (c / 3);\n\n    for (int num = 1; num <= 9; num++) {\n        int mask = 1 << num;\n        if (!(rowMask[r] & mask) && !(colMask[c] & mask) && !(boxMask[box] & mask)) {\n            board[r][c] = num;\n            rowMask[r] |= mask;\n            colMask[c] |= mask;\n            boxMask[box] |= mask;\n\n            if (solve(board, idx + 1)) return 1;\n\n            board[r][c] = 0;\n            rowMask[r] &= ~mask;\n            colMask[c] &= ~mask;\n            boxMask[box] &= ~mask;\n        }\n    }\n    return 0;\n}\n\nint main() {\n    int board[9][9] = {\n        {5,3,0,0,7,0,0,0,0}, {6,0,0,1,9,5,0,0,0}, {0,9,8,0,0,0,0,6,0},\n        {8,0,0,0,6,0,0,0,3}, {4,0,0,8,0,3,0,0,1}, {7,0,0,0,2,0,0,0,6},\n        {0,6,0,0,0,0,2,8,0}, {0,0,0,4,1,9,0,0,5}, {0,0,0,0,8,0,0,7,9}\n    };\n\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            if (board[r][c] != 0) {\n                int mask = 1 << board[r][c];\n                rowMask[r] |= mask;\n                colMask[c] |= mask;\n                boxMask[(r / 3) * 3 + (c / 3)] |= mask;\n            } else {\n                emptyRows[emptyCount] = r;\n                emptyCols[emptyCount] = c;\n                emptyCount++;\n            }\n        }\n    }\n\n    solve(board, 0);\n\n    for (int r = 0; r < 9; r++) {\n        for (int c = 0; c < 9; c++) {\n            printf("%d ", board[r][c]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int[] rowMask = new int[9];\n    static int[] colMask = new int[9];\n    static int[] boxMask = new int[9];\n    static List<int> emptyRows = new List<int>();\n    static List<int> emptyCols = new List<int>();\n\n    static bool Solve(int[][] board, int idx) {\n        if (idx == emptyRows.Count) return true;\n\n        int r = emptyRows[idx];\n        int c = emptyCols[idx];\n        int box = (r / 3) * 3 + (c / 3);\n\n        for (int num = 1; num <= 9; num++) {\n            int mask = 1 << num;\n            if ((rowMask[r] & mask) == 0 && (colMask[c] & mask) == 0 && (boxMask[box] & mask) == 0) {\n                board[r][c] = num;\n                rowMask[r] |= mask;\n                colMask[c] |= mask;\n                boxMask[box] |= mask;\n\n                if (Solve(board, idx + 1)) return true;\n\n                board[r][c] = 0;\n                rowMask[r] &= ~mask;\n                colMask[c] &= ~mask;\n                boxMask[box] &= ~mask;\n            }\n        }\n        return false;\n    }\n\n    static void Main() {\n        int[][] board = new int[][] {\n            new int[] {5,3,0,0,7,0,0,0,0}, new int[] {6,0,0,1,9,5,0,0,0}, new int[] {0,9,8,0,0,0,0,6,0},\n            new int[] {8,0,0,0,6,0,0,0,3}, new int[] {4,0,0,8,0,3,0,0,1}, new int[] {7,0,0,0,2,0,0,0,6},\n            new int[] {0,6,0,0,0,0,2,8,0}, new int[] {0,0,0,4,1,9,0,0,5}, new int[] {0,0,0,0,8,0,0,7,9}\n        };\n\n        for (int r = 0; r < 9; r++) {\n            for (int c = 0; c < 9; c++) {\n                if (board[r][c] != 0) {\n                    int mask = 1 << board[r][c];\n                    rowMask[r] |= mask;\n                    colMask[c] |= mask;\n                    boxMask[(r / 3) * 3 + (c / 3)] |= mask;\n                } else {\n                    emptyRows.Add(r);\n                    emptyCols.Add(c);\n                }\n            }\n        }\n\n        Solve(board, 0);\n\n        foreach (var row in board) {\n            Console.WriteLine(string.Join(" ", row));\n        }\n    }\n}',
        swift:
          'var rowMask = Array(repeating: 0, count: 9)\nvar colMask = Array(repeating: 0, count: 9)\nvar boxMask = Array(repeating: 0, count: 9)\nvar emptyCells = [(Int, Int)]()\n\nfunc solve(_ board: inout [[Int]], _ idx: Int) -> Bool {\n    if idx == emptyCells.count { return true }\n\n    let r = emptyCells[idx].0\n    let c = emptyCells[idx].1\n    let box = (r / 3) * 3 + (c / 3)\n\n    for num in 1...9 {\n        let mask = 1 << num\n        if (rowMask[r] & mask) == 0 && (colMask[c] & mask) == 0 && (boxMask[box] & mask) == 0 {\n            board[r][c] = num\n            rowMask[r] |= mask\n            colMask[c] |= mask\n            boxMask[box] |= mask\n\n            if solve(&board, idx + 1) { return true }\n\n            board[r][c] = 0\n            rowMask[r] &= ~mask\n            colMask[c] &= ~mask\n            boxMask[box] &= ~mask\n        }\n    }\n    return false\n}\n\nvar board = [\n    [5,3,0,0,7,0,0,0,0], [6,0,0,1,9,5,0,0,0], [0,9,8,0,0,0,0,6,0],\n    [8,0,0,0,6,0,0,0,3], [4,0,0,8,0,3,0,0,1], [7,0,0,0,2,0,0,0,6],\n    [0,6,0,0,0,0,2,8,0], [0,0,0,4,1,9,0,0,5], [0,0,0,0,8,0,0,7,9]\n]\n\nfor r in 0..<9 {\n    for c in 0..<9 {\n        if board[r][c] != 0 {\n            let mask = 1 << board[r][c]\n            rowMask[r] |= mask\n            colMask[c] |= mask\n            boxMask[(r / 3) * 3 + (c / 3)] |= mask\n        } else {\n            emptyCells.append((r, c))\n        }\n    }\n}\n\n_ = solve(&board, 0)\nfor row in board {\n    print(row.map { String($0) }.joined(separator: " "))\n}',
        kotlin:
          'val rowMask = IntArray(9)\nval colMask = IntArray(9)\nval boxMask = IntArray(9)\nval emptyRows = mutableListOf<Int>()\nval emptyCols = mutableListOf<Int>()\n\nfun solve(board: Array<IntArray>, idx: Int): Boolean {\n    if (idx == emptyRows.size) return true\n\n    val r = emptyRows[idx]\n    val c = emptyCols[idx]\n    val box = (r / 3) * 3 + (c / 3)\n\n    for (num in 1..9) {\n        val mask = 1 shl num\n        if ((rowMask[r] and mask) == 0 && (colMask[c] and mask) == 0 && (boxMask[box] and mask) == 0) {\n            board[r][c] = num\n            rowMask[r] = rowMask[r] or mask\n            colMask[c] = colMask[c] or mask\n            boxMask[box] = boxMask[box] or mask\n\n            if (solve(board, idx + 1)) return true\n\n            board[r][c] = 0\n            rowMask[r] = rowMask[r] and mask.inv()\n            colMask[c] = colMask[c] and mask.inv()\n            boxMask[box] = boxMask[box] and mask.inv()\n        }\n    }\n    return false\n}\n\nfun main() {\n    val board = arrayOf(\n        intArrayOf(5,3,0,0,7,0,0,0,0), intArrayOf(6,0,0,1,9,5,0,0,0), intArrayOf(0,9,8,0,0,0,0,6,0),\n        intArrayOf(8,0,0,0,6,0,0,0,3), intArrayOf(4,0,0,8,0,3,0,0,1), intArrayOf(7,0,0,0,2,0,0,0,6),\n        intArrayOf(0,6,0,0,0,0,2,8,0), intArrayOf(0,0,0,4,1,9,0,0,5), intArrayOf(0,0,0,0,8,0,0,7,9)\n    )\n\n    for (r in 0..8) {\n        for (c in 0..8) {\n            if (board[r][c] != 0) {\n                val mask = 1 shl board[r][c]\n                rowMask[r] = rowMask[r] or mask\n                colMask[c] = colMask[c] or mask\n                boxMask[(r / 3) * 3 + (c / 3)] = boxMask[(r / 3) * 3 + (c / 3)] or mask\n            } else {\n                emptyRows.add(r)\n                emptyCols.add(c)\n            }\n        }\n    }\n\n    solve(board, 0)\n    for (row in board) {\n        println(row.joinToString(" "))\n    }\n}',
        scala:
          'object Main extends App {\n    val rowMask = Array.fill(9)(0)\n    val colMask = Array.fill(9)(0)\n    val boxMask = Array.fill(9)(0)\n    val emptyCells = scala.collection.mutable.ArrayBuffer[(Int, Int)]()\n\n    def solve(board: Array[Array[Int]], idx: Int): Boolean = {\n        if (idx == emptyCells.length) return true\n\n        val (r, c) = emptyCells(idx)\n        val box = (r / 3) * 3 + (c / 3)\n\n        for (num <- 1 to 9) {\n            val mask = 1 << num\n            if ((rowMask(r) & mask) == 0 && (colMask(c) & mask) == 0 && (boxMask(box) & mask) == 0) {\n                board(r)(c) = num\n                rowMask(r) |= mask\n                colMask(c) |= mask\n                boxMask(box) |= mask\n\n                if (solve(board, idx + 1)) return true\n\n                board(r)(c) = 0\n                rowMask(r) &= ~mask\n                colMask(c) &= ~mask\n                boxMask(box) &= ~mask\n            }\n        }\n        false\n    }\n\n    val board = Array(\n        Array(5,3,0,0,7,0,0,0,0), Array(6,0,0,1,9,5,0,0,0), Array(0,9,8,0,0,0,0,6,0),\n        Array(8,0,0,0,6,0,0,0,3), Array(4,0,0,8,0,3,0,0,1), Array(7,0,0,0,2,0,0,0,6),\n        Array(0,6,0,0,0,0,2,8,0), Array(0,0,0,4,1,9,0,0,5), Array(0,0,0,0,8,0,0,7,9)\n    )\n\n    for (r <- 0 until 9; c <- 0 until 9) {\n        if (board(r)(c) != 0) {\n            val mask = 1 << board(r)(c)\n            rowMask(r) |= mask\n            colMask(c) |= mask\n            boxMask((r / 3) * 3 + (c / 3)) |= mask\n        } else {\n            emptyCells.append((r, c))\n        }\n    }\n\n    solve(board, 0)\n    board.foreach(r => println(r.mkString(" ")))\n}',
        go: 'package main\n\nimport "fmt"\n\nvar rowMask, colMask, boxMask [9]int\nvar emptyCells [][2]int\n\nfunc solve(board [][]int, idx int) bool {\n    if idx == len(emptyCells) {\n        return true\n    }\n\n    r, c := emptyCells[idx][0], emptyCells[idx][1]\n    box := (r/3)*3 + (c / 3)\n\n    for num := 1; num <= 9; num++ {\n        mask := 1 << num\n        if rowMask[r]&mask == 0 && colMask[c]&mask == 0 && boxMask[box]&mask == 0 {\n            board[r][c] = num\n            rowMask[r] |= mask\n            colMask[c] |= mask\n            boxMask[box] |= mask\n\n            if solve(board, idx+1) {\n                return true\n            }\n\n            board[r][c] = 0\n            rowMask[r] &= ^mask\n            colMask[c] &= ^mask\n            boxMask[box] &= ^mask\n        }\n    }\n    return false\n}\n\nfunc main() {\n    board := [][]int{\n        {5, 3, 0, 0, 7, 0, 0, 0, 0}, {6, 0, 0, 1, 9, 5, 0, 0, 0}, {0, 9, 8, 0, 0, 0, 0, 6, 0},\n        {8, 0, 0, 0, 6, 0, 0, 0, 3}, {4, 0, 0, 8, 0, 3, 0, 0, 1}, {7, 0, 0, 0, 2, 0, 0, 0, 6},\n        {0, 6, 0, 0, 0, 0, 2, 8, 0}, {0, 0, 0, 4, 1, 9, 0, 0, 5}, {0, 0, 0, 0, 8, 0, 0, 7, 9},\n    }\n\n    for r := 0; r < 9; r++ {\n        for c := 0; c < 9; c++ {\n            if board[r][c] != 0 {\n                mask := 1 << board[r][c]\n                rowMask[r] |= mask\n                colMask[c] |= mask\n                boxMask[(r/3)*3+(c/3)] |= mask\n            } else {\n                emptyCells = append(emptyCells, [2]int{r, c})\n            }\n        }\n    }\n\n    solve(board, 0)\n    for _, row := range board {\n        for _, val := range row {\n            fmt.Printf("%d ", val)\n        }\n        fmt.Println()\n    }\n}',
        rust: 'fn solve(\n    board: &mut Vec<Vec<i32>>,\n    idx: usize,\n    empty_cells: &Vec<(usize, usize)>,\n    row_mask: &mut [i32; 9],\n    col_mask: &mut [i32; 9],\n    box_mask: &mut [i32; 9]\n) -> bool {\n    if idx == empty_cells.len() { return true; }\n\n    let (r, c) = empty_cells[idx];\n    let bx = (r / 3) * 3 + (c / 3);\n\n    for num in 1..=9 {\n        let mask = 1 << num;\n        if (row_mask[r] & mask) == 0 && (col_mask[c] & mask) == 0 && (box_mask[bx] & mask) == 0 {\n            board[r][c] = num;\n            row_mask[r] |= mask;\n            col_mask[c] |= mask;\n            box_mask[bx] |= mask;\n\n            if solve(board, idx + 1, empty_cells, row_mask, col_mask, box_mask) {\n                return true;\n            }\n\n            board[r][c] = 0;\n            row_mask[r] &= !mask;\n            col_mask[c] &= !mask;\n            box_mask[bx] &= !mask;\n        }\n    }\n    false\n}\n\nfn main() {\n    let mut board = vec![\n        vec![5,3,0,0,7,0,0,0,0], vec![6,0,0,1,9,5,0,0,0], vec![0,9,8,0,0,0,0,6,0],\n        vec![8,0,0,0,6,0,0,0,3], vec![4,0,0,8,0,3,0,0,1], vec![7,0,0,0,2,0,0,0,6],\n        vec![0,6,0,0,0,0,2,8,0], vec![0,0,0,4,1,9,0,0,5], vec![0,0,0,0,8,0,0,7,9]\n    ];\n\n    let mut row_mask = [0; 9];\n    let mut col_mask = [0; 9];\n    let mut box_mask = [0; 9];\n    let mut empty_cells = Vec::new();\n\n    for r in 0..9 {\n        for c in 0..9 {\n            if board[r][c] != 0 {\n                let mask = 1 << board[r][c];\n                row_mask[r] |= mask;\n                col_mask[c] |= mask;\n                box_mask[(r / 3) * 3 + (c / 3)] |= mask;\n            } else {\n                empty_cells.push((r, c));\n            }\n        }\n    }\n\n    solve(&mut board, 0, &empty_cells, &mut row_mask, &mut col_mask, &mut box_mask);\n\n    for row in board {\n        for cell in row {\n            print!("{} ", cell);\n        }\n        println!();\n    }\n}',
      },
    },
  ],
  desc: "Backtracking, permutations, divide & conquer",
  complexity: "O(2ⁿ)",
  featured: true,
};

export default RECURSION_SECTION;

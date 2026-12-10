const SORTING_SECTION = {
  name: "Sorting",
  href: "/algorithms/sorting",
  iconId: "Sorting",
  hoverIconId: "Sorting",
  about: [
    {
      tag: "h1",
      text: "Sorting",
    },
    {
      tag: "p",
      text: "Imagine trying to find a friend's name in a shuffled stack of 10,000 paper forms versus an alphabetized binder. Sorting is the great enabler of computer science: once data is in order, duplicates sit right next to each other, medians sit right in the middle, intervals merge in a single sweep, and lookups drop from O(n) to O(log n).",
    },
    {
      tag: "p",
      text: "Why do 12 different sorting algorithms exist? Because real-world data is not all the same. Simple O(n²) sorts like Insertion Sort are shockingly fast on tiny or nearly sorted arrays. Divide-and-conquer champions like Merge Sort and Quick Sort hit the O(n log n) comparison barrier. Non-comparison sorts (Counting, Radix, Bucket) break past O(n log n) entirely when keys have structure—and production languages combine the best of all worlds into hybrids like Timsort (Python/Java) and Introsort (C++ std::sort).",
    },
    {
      tag: "h2",
      text: "Three questions that pick the right sort",
    },
    {
      tag: "ul",
      items: [
        "Do equal keys need to preserve their original order (stability)? Choose Merge Sort, Timsort, Insertion Sort, or Counting/Radix Sort.",
        "Is extra memory tight? Quick Sort, Heap Sort, and Introsort sort in place without O(n) scratch arrays.",
        "Are keys small integers or fixed-length digits? Counting Sort and Radix Sort run in linear time.",
      ],
    },
    {
      tag: "h2",
      text: "Sorting roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Bubble Sort](/algorithms/sorting/bubble-sort)",
          "Easy",
          "Repeatedly swap adjacent out-of-order pairs until the largest values bubble right",
          "O(n²)",
          "O(1)",
        ],
        [
          "[Selection Sort](/algorithms/sorting/selection-sort)",
          "Easy",
          "Repeatedly pick the smallest remaining element and lock it into place",
          "O(n²)",
          "O(1)",
        ],
        [
          "[Insertion Sort](/algorithms/sorting/insertion-sort)",
          "Easy",
          "Insert each element into its proper spot in the already-sorted left prefix",
          "O(n²)",
          "O(1)",
        ],
        [
          "[Merge Sort](/algorithms/sorting/merge-sort)",
          "Medium",
          "Split in half, sort recursively, and merge two sorted halves stably",
          "O(n log n)",
          "O(n)",
        ],
        [
          "[Quick Sort](/algorithms/sorting/quick-sort)",
          "Medium",
          "Partition around a pivot so smaller items go left and larger go right",
          "O(n log n) avg / O(n²) worst",
          "O(log n)",
        ],
        [
          "[Heap Sort](/algorithms/sorting/heap-sort)",
          "Medium",
          "Build a max-heap in place and repeatedly extract the largest element",
          "O(n log n)",
          "O(1)",
        ],
        [
          "[Counting Sort](/algorithms/sorting/counting-sort)",
          "Medium",
          "Count frequency of bounded integer keys to sort without comparisons",
          "O(n + k)",
          "O(k)",
        ],
        [
          "[Radix Sort](/algorithms/sorting/radix-sort)",
          "Medium",
          "Sort integers digit-by-digit using a stable counting pass per place value",
          "O(d(n + k))",
          "O(n + k)",
        ],
        [
          "[Bucket Sort](/algorithms/sorting/bucket-sort)",
          "Medium",
          "Distribute uniformly spread values into buckets, sort each, and concatenate",
          "O(n + k)",
          "O(n + k)",
        ],
        [
          "[Shell Sort](/algorithms/sorting/shell-sort)",
          "Medium",
          "Run gapped insertion sorts to move far-away elements quickly before a final pass",
          "O(n log² n)",
          "O(1)",
        ],
        [
          "[Timsort](/algorithms/sorting/tim-sort)",
          "Hard",
          "Detect natural runs, sort small runs with insertion sort, and merge smartly",
          "O(n)",
          "O(n)",
        ],
        [
          "[Introsort](/algorithms/sorting/intro-sort)",
          "Hard",
          "Start with Quick Sort, switch to Heap Sort on deep recursion and Insertion Sort on tiny slices",
          "O(n log n)",
          "O(log n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Any comparison-based sort needs at least Omega(n log n) comparisons in the worst case—so if you need faster than O(n log n), you must exploit the value range or digits of the keys.",
    },
  ],
  items: [
    {
      name: "Bubble Sort",
      href: "/algorithms/sorting/bubble-sort",
      type: "Easy",
      about: [
        {
          tag: "h1",
          text: "Bubble Sort",
        },
        {
          tag: "p",
          text: "Bubble Sort repeatedly steps through the array, comparing each pair of adjacent elements and swapping them if they're in the wrong order. Larger elements 'bubble up' toward the end of the array on each pass, exactly like air bubbles rising through water — hence the name.",
        },
        {
          tag: "p",
          text: "It is rarely used in production code due to its O(n²) average and worst-case time, but it remains pedagogically valuable as the simplest possible sorting algorithm to reason about, and the optimised version (with an early-exit flag) actually achieves O(n) on already-sorted input, which is faster in that one specific case than several 'better' algorithms.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable — equal elements never cross each other since swaps only happen on strict inequality",
            "In-place — O(1) auxiliary space",
            "Adaptive (with the early-exit optimisation) — finishes in O(n) if no swaps occur in a full pass",
            "Each full pass guarantees the largest unsorted element reaches its final position",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Use it only for teaching, for verifying a tiny array by hand, or when code simplicity matters far more than runtime on inputs of trivial size.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n²)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n)",
          },
          {
            tag: "p",
            text: "Achieved only with the early-exit optimisation, on an already-sorted array: a single pass makes zero swaps, the 'swapped' flag stays false, and the algorithm terminates immediately.",
          },
          {
            tag: "ul",
            items: [
              "One pass of n − 1 comparisons is still required to confirm the array is sorted — Θ(n)",
              "Zero swaps occur",
              "Without the early-exit flag, the naive version always runs all n − 1 passes regardless of input, giving O(n²) even in the best case",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n²)",
          },
          {
            tag: "p",
            text: "For a randomly ordered array, roughly half of all adjacent pairs are initially out of order, and the algorithm needs close to the full n − 1 passes to fully sort, each pass comparing roughly the remaining unsorted length.",
          },
          {
            tag: "ul",
            items: [
              "Pass i compares (n − i) adjacent pairs",
              "Total comparisons ≈ (n−1) + (n−2) + ... + 1 = n(n−1)/2",
              "n(n−1)/2 simplifies to O(n²)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "The worst case is a reverse-sorted array: every single adjacent pair is out of order on every pass, forcing the maximum possible number of comparisons and swaps.",
          },
          {
            tag: "ul",
            items: [
              "Full n − 1 passes are required, each shrinking the unsorted region by exactly one element",
              "Total comparisons: n(n−1)/2 → O(n²)",
              "Total swaps also reach the same Θ(n²) bound, since every comparison in this case triggers a swap",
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
            text: "Sorting happens entirely in-place on the original array; only a loop counter and a temporary swap variable are needed.",
          },
          {
            tag: "ul",
            items: [
              "Loop indices i, j — O(1)",
              "One temp variable for swapping — O(1)",
              "Boolean swapped flag — O(1)",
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
            text: "No auxiliary array is ever created — memory usage is identical regardless of input distribution.",
          },
          {
            tag: "ul",
            items: ["Same fixed handful of scalars as best case, independent of n"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Even maximal swapping doesn't allocate new memory — swaps happen in-place within the existing array.",
          },
          {
            tag: "ul",
            items: [
              "No recursion, no auxiliary structures — space stays O(1) regardless of swap count",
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
          text: "function bubbleSort(arr):\n    n ← length(arr)\n    for i from 0 to n − 2:\n        swapped ← false\n        for j from 0 to n − i − 2:\n            if arr[j] > arr[j + 1]:\n                swap(arr[j], arr[j + 1])\n                swapped ← true\n        if not swapped:\n            break              // already sorted — early exit\n    return arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Outer loop runs up to n − 1 times, one per guaranteed 'placement' of the next-largest element.",
            "Inner loop scans the still-unsorted prefix, comparing each adjacent pair.",
            "Whenever a pair is out of order, swap them — this pushes the larger value one step closer to its final sorted position.",
            "The inner loop's upper bound shrinks by one each outer iteration (n − i − 2), since the last i elements are already known to be sorted in place.",
            "If an entire inner pass completes with zero swaps, the array is already sorted — exit early.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: after the i-th outer iteration, the i largest elements are in their correct final positions at the end of the array. Each inner pass guarantees the current maximum of the unsorted region 'bubbles' all the way to the right because every adjacent out-of-order pair it encounters gets swapped. By induction, after n − 1 passes the entire array is sorted.",
        },
      ],
      related: [
        {
          name: "Selection Sort",
          href: "/algorithms/sorting/selection-sort",
        },
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
        {
          name: "Shell Sort",
          href: "/algorithms/sorting/shell-sort",
        },
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid bubbleSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        bool swapped = false;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                swap(arr[j], arr[j + 1]);\n                swapped = true;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main() {\n    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};\n    bubbleSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        swapped = False\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n\nif __name__ == "__main__":\n    arr = [64, 34, 25, 12, 22, 11, 90]\n    bubble_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static void bubbleSort(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n - 1; i++) {\n            boolean swapped = false;\n            for (int j = 0; j < n - i - 1; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                    swapped = true;\n                }\n            }\n            if (!swapped) break;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {64, 34, 25, 12, 22, 11, 90};\n        bubbleSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function bubbleSort(arr) {\n    const n = arr.length;\n    for (let i = 0; i < n - 1; i++) {\n        let swapped = false;\n        for (let j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n                swapped = true;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nconst arr = [64, 34, 25, 12, 22, 11, 90];\nbubbleSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid bubbleSort(int* arr, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main() {\n    int arr[] = {64, 34, 25, 12, 22, 11, 90};\n    int n = sizeof(arr) / sizeof(arr[0]);\n    bubbleSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void BubbleSort(int[] arr) {\n        int n = arr.Length;\n        for (int i = 0; i < n - 1; i++) {\n            bool swapped = false;\n            for (int j = 0; j < n - i - 1; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                    swapped = true;\n                }\n            }\n            if (!swapped) break;\n        }\n    }\n\n    static void Main() {\n        int[] arr = {64, 34, 25, 12, 22, 11, 90};\n        BubbleSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func bubbleSort(_ arr: inout [Int]) {\n    let n = arr.count\n    for i in 0..<n - 1 {\n        var swapped = false\n        for j in 0..<n - i - 1 {\n            if arr[j] > arr[j + 1] {\n                arr.swapAt(j, j + 1)\n                swapped = true\n            }\n        }\n        if !swapped { break }\n    }\n}\n\nvar arr = [64, 34, 25, 12, 22, 11, 90]\nbubbleSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun bubbleSort(arr: IntArray) {\n    val n = arr.size\n    for (i in 0 until n - 1) {\n        var swapped = false\n        for (j in 0 until n - i - 1) {\n            if (arr[j] > arr[j + 1]) {\n                val temp = arr[j]\n                arr[j] = arr[j + 1]\n                arr[j + 1] = temp\n                swapped = true\n            }\n        }\n        if (!swapped) break\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(64, 34, 25, 12, 22, 11, 90)\n    bubbleSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def bubbleSort(arr: Array[Int]): Unit = {\n        val n = arr.length\n        var i = 0\n        while (i < n - 1) {\n            var swapped = false\n            for (j <- 0 until n - i - 1) {\n                if (arr(j) > arr(j + 1)) {\n                    val temp = arr(j)\n                    arr(j) = arr(j + 1)\n                    arr(j + 1) = temp\n                    swapped = true\n                }\n            }\n            if (!swapped) i = n\n            else i += 1\n        }\n    }\n\n    val arr = Array(64, 34, 25, 12, 22, 11, 90)\n    bubbleSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc bubbleSort(arr []int) {\n    n := len(arr)\n    for i := 0; i < n-1; i++ {\n        swapped := false\n        for j := 0; j < n-i-1; j++ {\n            if arr[j] > arr[j+1] {\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                swapped = true\n            }\n        }\n        if !swapped {\n            break\n        }\n    }\n}\n\nfunc main() {\n    arr := []int{64, 34, 25, 12, 22, 11, 90}\n    bubbleSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn bubble_sort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    for i in 0..n - 1 {\n        let mut swapped = false;\n        for j in 0..n - i - 1 {\n            if arr[j] > arr[j + 1] {\n                arr.swap(j, j + 1);\n                swapped = true;\n            }\n        }\n        if !swapped { break; }\n    }\n}\n\nfn main() {\n    let mut arr = vec![64, 34, 25, 12, 22, 11, 90];\n    bubble_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Selection Sort",
      href: "/algorithms/sorting/selection-sort",
      type: "Easy",
      related: [
        {
          name: "Bubble Sort",
          href: "/algorithms/sorting/bubble-sort",
        },
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
        {
          name: "Heap Sort",
          href: "/algorithms/sorting/heap-sort",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Selection Sort",
        },
        {
          tag: "p",
          text: "Selection Sort divides the array into a sorted prefix and an unsorted suffix. On each pass, it scans the entire unsorted suffix to find the minimum element, then swaps it into the next position of the sorted prefix — growing the sorted region by exactly one element per pass.",
        },
        {
          tag: "p",
          text: "It is rarely the right choice for large datasets due to its unconditional O(n²) comparisons even on already-sorted input, but it has one genuinely useful property: it performs at most n − 1 swaps total, the fewest of any comparison-based sort, which matters when swaps are expensive (e.g. writing to flash memory or very large records) even though comparisons are cheap.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Not stable in its standard form (the minimum-finding swap can jump an element past an equal one)",
            "In-place — O(1) auxiliary space",
            "Always exactly n − 1 swaps regardless of input — useful when write/swap cost dominates over comparison cost",
            "Not adaptive — always O(n²) comparisons even on already-sorted data, unlike Bubble or Insertion Sort",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Choose Selection Sort specifically when minimising the NUMBER of writes matters more than minimising comparisons — for example, sorting data on a medium with expensive or limited write cycles.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n²)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n²)",
          },
          {
            tag: "p",
            text: "Selection Sort always scans the entire remaining unsorted suffix to find the minimum, even if the array is already perfectly sorted — there is no early-exit mechanism.",
          },
          {
            tag: "ul",
            items: [
              "Pass i still scans all n − i remaining elements to confirm which is the minimum, regardless of whether they're already in order",
              "Total comparisons: (n−1) + (n−2) + ... + 1 = n(n−1)/2 → O(n²)",
              "This is identical to the worst case — Selection Sort has no input-sensitive shortcut",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n²)",
          },
          {
            tag: "p",
            text: "Since the comparison count is fixed by the algorithm's structure (always scan the full remaining suffix) and not by the values encountered, average case is identical to best and worst case in comparison count.",
          },
          {
            tag: "ul",
            items: [
              "n(n−1)/2 comparisons total, regardless of value distribution",
              "Swap count varies by distribution (0 to n−1 swaps) but doesn't change the asymptotic class, since comparisons dominate",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "The comparison count for Selection Sort is provably constant across all inputs of a given length — the algorithm structurally requires scanning the full unsorted suffix every single pass.",
          },
          {
            tag: "ul",
            items: [
              "n(n−1)/2 comparisons, identical to best and average case",
              "Maximum n − 1 swaps occurs when the array is in exactly reverse order",
              "O(n²) is both the floor and ceiling for this algorithm's comparison count",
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
            text: "Sorting is entirely in-place — only a few index variables track the current pass boundary and the running minimum's position.",
          },
          {
            tag: "ul",
            items: ["minIndex, i, j loop variables — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never grows with n or with input value distribution — it's always the same fixed handful of scalars.",
          },
          {
            tag: "ul",
            items: ["No auxiliary array — identical memory footprint regardless of input"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Even the maximum possible n − 1 swaps don't require any additional memory beyond a single temp variable used during each swap.",
          },
          {
            tag: "ul",
            items: ["minIndex, loop counters, one swap temp — O(1) regardless of n"],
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
          text: "function selectionSort(arr):\n    n ← length(arr)\n    for i from 0 to n − 2:\n        minIndex ← i\n        for j from i + 1 to n − 1:\n            if arr[j] < arr[minIndex]:\n                minIndex ← j\n        if minIndex != i:\n            swap(arr[i], arr[minIndex])\n    return arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Outer loop tracks the boundary between the sorted prefix (indices 0..i-1) and unsorted suffix (indices i..n-1).",
            "Inner loop scans the entire unsorted suffix to find the index of its minimum element.",
            "After the scan, swap the found minimum into position i — extending the sorted prefix by one element.",
            "Repeat for the next position until only one element remains (which is trivially in its correct place).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at the start of iteration i, arr[0..i-1] contains the i smallest elements of the array, in sorted order. The inner loop correctly identifies the true minimum of the remaining elements arr[i..n-1], and swapping it into position i extends the invariant to i+1 elements. By induction, after n − 1 outer iterations, the entire array satisfies the invariant for i = n, meaning it's fully sorted.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid selectionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++)\n            if (arr[j] < arr[minIdx]) minIdx = j;\n        if (minIdx != i) swap(arr[i], arr[minIdx]);\n    }\n}\n\nint main() {\n    vector<int> arr = {64, 25, 12, 22, 11};\n    selectionSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def selection_sort(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        min_idx = i\n        for j in range(i + 1, n):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        if min_idx != i:\n            arr[i], arr[min_idx] = arr[min_idx], arr[i]\n\nif __name__ == "__main__":\n    arr = [64, 25, 12, 22, 11]\n    selection_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static void selectionSort(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n - 1; i++) {\n            int minIdx = i;\n            for (int j = i + 1; j < n; j++)\n                if (arr[j] < arr[minIdx]) minIdx = j;\n            if (minIdx != i) {\n                int temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp;\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {64, 25, 12, 22, 11};\n        selectionSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function selectionSort(arr) {\n    const n = arr.length;\n    for (let i = 0; i < n - 1; i++) {\n        let minIdx = i;\n        for (let j = i + 1; j < n; j++)\n            if (arr[j] < arr[minIdx]) minIdx = j;\n        if (minIdx !== i)\n            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];\n    }\n}\n\nconst arr = [64, 25, 12, 22, 11];\nselectionSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid selectionSort(int* arr, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++)\n            if (arr[j] < arr[minIdx]) minIdx = j;\n        if (minIdx != i) {\n            int temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp;\n        }\n    }\n}\n\nint main() {\n    int arr[] = {64, 25, 12, 22, 11};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    selectionSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void SelectionSort(int[] arr) {\n        int n = arr.Length;\n        for (int i = 0; i < n - 1; i++) {\n            int minIdx = i;\n            for (int j = i + 1; j < n; j++)\n                if (arr[j] < arr[minIdx]) minIdx = j;\n            if (minIdx != i) {\n                int temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp;\n            }\n        }\n    }\n\n    static void Main() {\n        int[] arr = {64, 25, 12, 22, 11};\n        SelectionSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func selectionSort(_ arr: inout [Int]) {\n    let n = arr.count\n    for i in 0..<n - 1 {\n        var minIdx = i\n        for j in (i + 1)..<n {\n            if arr[j] < arr[minIdx] { minIdx = j }\n        }\n        if minIdx != i { arr.swapAt(i, minIdx) }\n    }\n}\n\nvar arr = [64, 25, 12, 22, 11]\nselectionSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun selectionSort(arr: IntArray) {\n    val n = arr.size\n    for (i in 0 until n - 1) {\n        var minIdx = i\n        for (j in i + 1 until n)\n            if (arr[j] < arr[minIdx]) minIdx = j\n        if (minIdx != i) {\n            val temp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = temp\n        }\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(64, 25, 12, 22, 11)\n    selectionSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def selectionSort(arr: Array[Int]): Unit = {\n        val n = arr.length\n        for (i <- 0 until n - 1) {\n            var minIdx = i\n            for (j <- i + 1 until n)\n                if (arr(j) < arr(minIdx)) minIdx = j\n            if (minIdx != i) {\n                val temp = arr(i); arr(i) = arr(minIdx); arr(minIdx) = temp\n            }\n        }\n    }\n\n    val arr = Array(64, 25, 12, 22, 11)\n    selectionSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc selectionSort(arr []int) {\n    n := len(arr)\n    for i := 0; i < n-1; i++ {\n        minIdx := i\n        for j := i + 1; j < n; j++ {\n            if arr[j] < arr[minIdx] { minIdx = j }\n        }\n        if minIdx != i {\n            arr[i], arr[minIdx] = arr[minIdx], arr[i]\n        }\n    }\n}\n\nfunc main() {\n    arr := []int{64, 25, 12, 22, 11}\n    selectionSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn selection_sort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    for i in 0..n - 1 {\n        let mut min_idx = i;\n        for j in i + 1..n {\n            if arr[j] < arr[min_idx] { min_idx = j; }\n        }\n        if min_idx != i { arr.swap(i, min_idx); }\n    }\n}\n\nfn main() {\n    let mut arr = vec![64, 25, 12, 22, 11];\n    selection_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Insertion Sort",
      href: "/algorithms/sorting/insertion-sort",
      type: "Easy",
      related: [
        {
          name: "Shell Sort",
          href: "/algorithms/sorting/shell-sort",
        },
        {
          name: "Timsort",
          href: "/algorithms/sorting/tim-sort",
        },
        {
          name: "Introsort",
          href: "/algorithms/sorting/intro-sort",
        },
        {
          name: "Bubble Sort",
          href: "/algorithms/sorting/bubble-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Insertion Sort",
        },
        {
          tag: "p",
          text: "Insertion Sort builds the sorted array one element at a time, exactly the way most people sort a hand of playing cards: take the next unsorted card and insert it into its correct position among the already-sorted cards to its left, shifting larger cards rightward to make room.",
        },
        {
          tag: "p",
          text: "Despite its O(n²) worst case, it has the best real-world performance of any simple sort on small or nearly-sorted arrays, which is precisely why Timsort and Introsort both fall back to Insertion Sort for small sub-arrays — its left constant factors and adaptiveness beat the overhead of recursive divide-and-conquer algorithms below a certain size threshold.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable — equal elements are never moved past each other, since shifting only happens for strictly-greater elements",
            "In-place — O(1) auxiliary space",
            "Highly adaptive — O(n) on already-sorted or nearly-sorted data, since the inner shifting loop barely runs",
            "Online — can sort a stream of data as it arrives, inserting each new element into the already-sorted portion without needing the full dataset upfront",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Insertion Sort is the right default for small arrays (typically under ~16–64 elements) and for data that's already mostly sorted, which is exactly why production sort implementations switch to it below a size threshold.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n²)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n)",
          },
          {
            tag: "p",
            text: "On an already-sorted array, every new element is already greater than or equal to everything before it, so the inner shifting loop terminates after a single comparison for each outer iteration.",
          },
          {
            tag: "ul",
            items: [
              "Outer loop runs n − 1 times — one per element being inserted",
              "Inner loop performs exactly 1 comparison per outer iteration (immediately finds the correct, already-correct, position)",
              "Total: O(n) comparisons, zero shifts needed",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n²)",
          },
          {
            tag: "p",
            text: "For a randomly ordered array, each new element needs to shift past roughly half of the already-sorted prefix on average before finding its correct position.",
          },
          {
            tag: "ul",
            items: [
              "Element at position i is expected to require ~i/2 shifts on average",
              "Summing over all i from 1 to n−1: Σ(i/2) ≈ n²/4 → O(n²)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "The worst case is a reverse-sorted array: every new element is smaller than everything already placed, forcing it to shift all the way to the front of the sorted prefix.",
          },
          {
            tag: "ul",
            items: [
              "Element at position i requires exactly i shifts in the worst case",
              "Total shifts: 1 + 2 + ... + (n−1) = n(n−1)/2 → O(n²)",
              "Comparisons follow the same O(n²) bound, since each shift is preceded by a comparison",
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
            text: "Sorting happens entirely in-place by shifting elements within the original array — only one temporary variable holds the element currently being inserted.",
          },
          {
            tag: "ul",
            items: ["key (the element being inserted) — O(1)", "i, j loop indices — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage is identical for any input, since shifting elements within the array requires no additional storage proportional to n.",
          },
          {
            tag: "ul",
            items: ["No auxiliary array — same fixed footprint as best/worst case"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Even when every element requires the maximum possible number of shifts, no extra memory beyond the single key variable is needed.",
          },
          {
            tag: "ul",
            items: ["O(1) regardless of the number of shifts performed"],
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
          text: "function insertionSort(arr):\n    for i from 1 to length(arr) − 1:\n        key ← arr[i]\n        j ← i − 1\n\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] ← arr[j]      // shift element rightward\n            j ← j − 1\n\n        arr[j + 1] ← key             // insert key into its correct slot\n    return arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Treat arr[0] as a trivially-sorted prefix of length 1.",
            "For each subsequent element (the 'key'), compare it against elements in the sorted prefix, working right to left.",
            "Shift each larger element one position to the right to make room.",
            "Stop shifting once you find an element ≤ key, or reach the start of the array.",
            "Insert key into the now-vacated slot — the sorted prefix has grown by one element.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at the start of outer-loop iteration i, arr[0..i-1] is sorted. The inner while-loop finds the correct insertion point for arr[i] within that sorted prefix by shifting all elements greater than key one step to the right, then places key into the gap. This extends the sorted prefix to arr[0..i] while preserving sorted order, so by induction the entire array is sorted once the outer loop completes.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid insertionSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 1; i < n; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nint main() {\n    vector<int> arr = {12, 11, 13, 5, 6};\n    insertionSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n\nif __name__ == "__main__":\n    arr = [12, 11, 13, 5, 6]\n    insertion_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static void insertionSort(int[] arr) {\n        for (int i = 1; i < arr.length; i++) {\n            int key = arr[i], j = i - 1;\n            while (j >= 0 && arr[j] > key) {\n                arr[j + 1] = arr[j]; j--;\n            }\n            arr[j + 1] = key;\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {12, 11, 13, 5, 6};\n        insertionSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function insertionSort(arr) {\n    for (let i = 1; i < arr.length; i++) {\n        const key = arr[i];\n        let j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j]; j--;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nconst arr = [12, 11, 13, 5, 6];\ninsertionSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid insertionSort(int* arr, int n) {\n    for (int i = 1; i < n; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j]; j--;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nint main() {\n    int arr[] = {12, 11, 13, 5, 6};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    insertionSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void InsertionSort(int[] arr) {\n        for (int i = 1; i < arr.Length; i++) {\n            int key = arr[i], j = i - 1;\n            while (j >= 0 && arr[j] > key) {\n                arr[j + 1] = arr[j]; j--;\n            }\n            arr[j + 1] = key;\n        }\n    }\n\n    static void Main() {\n        int[] arr = {12, 11, 13, 5, 6};\n        InsertionSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func insertionSort(_ arr: inout [Int]) {\n    for i in 1..<arr.count {\n        let key = arr[i]\n        var j = i - 1\n        while j >= 0 && arr[j] > key {\n            arr[j + 1] = arr[j]; j -= 1\n        }\n        arr[j + 1] = key\n    }\n}\n\nvar arr = [12, 11, 13, 5, 6]\ninsertionSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun insertionSort(arr: IntArray) {\n    for (i in 1 until arr.size) {\n        val key = arr[i]; var j = i - 1\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j]; j--\n        }\n        arr[j + 1] = key\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(12, 11, 13, 5, 6)\n    insertionSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def insertionSort(arr: Array[Int]): Unit = {\n        for (i <- 1 until arr.length) {\n            val key = arr(i); var j = i - 1\n            while (j >= 0 && arr(j) > key) {\n                arr(j + 1) = arr(j); j -= 1\n            }\n            arr(j + 1) = key\n        }\n    }\n\n    val arr = Array(12, 11, 13, 5, 6)\n    insertionSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc insertionSort(arr []int) {\n    for i := 1; i < len(arr); i++ {\n        key := arr[i]; j := i - 1\n        for j >= 0 && arr[j] > key {\n            arr[j+1] = arr[j]; j--\n        }\n        arr[j+1] = key\n    }\n}\n\nfunc main() {\n    arr := []int{12, 11, 13, 5, 6}\n    insertionSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn insertion_sort(arr: &mut Vec<i32>) {\n    for i in 1..arr.len() {\n        let key = arr[i];\n        let mut j = i;\n        while j > 0 && arr[j - 1] > key {\n            arr[j] = arr[j - 1];\n            j -= 1;\n        }\n        arr[j] = key;\n    }\n}\n\nfn main() {\n    let mut arr = vec![12, 11, 13, 5, 6];\n    insertion_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Merge Sort",
      href: "/algorithms/sorting/merge-sort",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Merge Sort",
        },
        {
          tag: "p",
          text: "Merge Sort is a divide-and-conquer algorithm invented by John von Neumann in 1945. It recursively splits the array in half until each piece has one element (trivially sorted), then repeatedly merges sorted halves back together into larger and larger sorted runs until the whole array is sorted.",
        },
        {
          tag: "p",
          text: "Its defining strength is a guaranteed O(n log n) bound in every case — best, average, and worst — making it the algorithm of choice whenever predictable performance matters more than average-case speed, and it's the classic example used to teach the Master Theorem for analysing recursive algorithms.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable — the merge step takes from the left run on ties, preserving original relative order",
            "Not in-place — requires O(n) auxiliary space for the merge buffer",
            "Guaranteed O(n log n) regardless of input order — no pathological worst case unlike Quick Sort",
            "Excellent for external sorting (data too large for memory) and for linked lists, where it can run in O(1) extra space",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Merge Sort is the standard choice when stability is required and worst-case guarantees matter more than average-case constant factors — e.g. sorting by one key after already having sorted by another.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n)",
          },
          {
            tag: "p",
            text: "Merge Sort always recurses to the same depth and always merges every pair of runs in full, regardless of whether the input is already sorted — there's no early exit, so best case equals worst case.",
          },
          {
            tag: "ul",
            items: [
              "Recursion depth is always ⌈log₂ n⌉, since the array is halved each level regardless of content",
              "Each of the log n levels performs a full O(n) merge across all sub-arrays at that level",
              "Total: O(n) per level × O(log n) levels = O(n log n)",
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
            text: "The recurrence T(n) = 2T(n/2) + O(n) — split into two halves, recursively sort each, then merge in linear time — solves to O(n log n) by the Master Theorem, regardless of the values in the array.",
          },
          {
            tag: "ul",
            items: [
              "T(n) = 2T(n/2) + cn, with T(1) = O(1)",
              "Master Theorem case 2 (a = 2, b = 2, f(n) = Θ(n^(log_b a))) gives T(n) = Θ(n log n)",
              "This holds for any input distribution, since merging is always linear regardless of value order",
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
            text: "Unlike Quick Sort, there is no input arrangement that degrades Merge Sort's performance — the divide step always splits evenly by position (not by value), so the recursion tree is always perfectly balanced.",
          },
          {
            tag: "ul",
            items: [
              "Recursion tree always has exactly ⌈log₂ n⌉ levels, with total work O(n) per level",
              "No adversarial input can force deeper recursion or costlier merges",
              "O(n log n) is the proven worst case — and this matches the comparison-sort lower bound, making Merge Sort asymptotically optimal",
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
            text: "The merge step needs a temporary buffer to hold the merged result before copying it back, sized to the portion of the array being merged — summing to O(n) across the whole algorithm at any given recursion level.",
          },
          {
            tag: "ul",
            items: [
              "Temporary merge buffer: O(n) total auxiliary array space",
              "Recursion call stack: O(log n)",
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
            text: "Space usage is identical for every input — it depends only on array length, not on value order, since the merge buffer size is fixed by the algorithm's structure.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary array (standard top-down implementation)",
              "O(log n) recursion stack depth",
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
            text: "No input increases space usage beyond the standard merge buffer — this is the same in every case, a useful contrast to Quick Sort's space variability.",
          },
          {
            tag: "ul",
            items: [
              "O(n) for the auxiliary array used during merging",
              "O(log n) recursion depth, same as best/average case",
              "An in-place merge variant exists but increases time complexity — the standard trade-off is O(n) space for O(n log n) guaranteed time",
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
          text: "function mergeSort(arr):\n    if length(arr) <= 1:\n        return arr\n\n    mid   ← length(arr) / 2\n    left  ← mergeSort(arr[0 .. mid-1])\n    right ← mergeSort(arr[mid .. end])\n    return merge(left, right)\n\nfunction merge(left, right):\n    result ← empty array\n    i ← 0; j ← 0\n\n    while i < length(left) and j < length(right):\n        if left[i] <= right[j]:\n            append left[i] to result; i ← i + 1\n        else:\n            append right[j] to result; j ← j + 1\n\n    append remaining left[i..] to result\n    append remaining right[j..] to result\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Base case: an array of length 0 or 1 is trivially already sorted.",
            "Divide: split the array at its midpoint into two halves.",
            "Conquer: recursively sort each half independently.",
            "Combine: merge the two now-sorted halves into one sorted array by repeatedly taking the smaller of the two fronts.",
            "Ties go to the left half (left[i] <= right[j]) — this preserves the original relative order of equal elements, making the sort stable.",
            "Once one half is exhausted, append the remainder of the other half directly, since it's already sorted.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By strong induction on array length: arrays of length ≤ 1 are trivially sorted (base case). Assuming both halves of length < n are correctly sorted by the recursive calls, the merge step produces a fully sorted array by always selecting the smallest remaining element from the two sorted fronts — a textbook two-pointer merge that's provably correct since both input lists are sorted.",
        },
      ],
      related: [
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Timsort",
          href: "/algorithms/sorting/tim-sort",
        },
        {
          name: "Merge Sorted Lists",
          href: "/algorithms/linked_lists/merge",
        },
        {
          name: "Merge K Sorted Lists",
          href: "/algorithms/heap/merge-k",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid merge(vector<int>& arr, int left, int mid, int right) {\n    vector<int> temp;\n    int i = left, j = mid + 1;\n\n    while (i <= mid && j <= right) {\n        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);\n        else temp.push_back(arr[j++]);\n    }\n    while (i <= mid) temp.push_back(arr[i++]);\n    while (j <= right) temp.push_back(arr[j++]);\n\n    for (int k = 0; k < (int)temp.size(); k++)\n        arr[left + k] = temp[k];\n}\n\nvoid mergeSort(vector<int>& arr, int left, int right) {\n    if (left >= right) return;\n    int mid = left + (right - left) / 2;\n    mergeSort(arr, left, mid);\n    mergeSort(arr, mid + 1, right);\n    merge(arr, left, mid, right);\n}\n\nint main() {\n    vector<int> arr = {38, 27, 43, 3, 9, 82, 10};\n    mergeSort(arr, 0, arr.size() - 1);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nif __name__ == "__main__":\n    arr = [38, 27, 43, 3, 9, 82, 10]\n    arr = merge_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static void mergeSort(int[] arr, int left, int right) {\n        if (left >= right) return;\n        int mid = left + (right - left) / 2;\n        mergeSort(arr, left, mid);\n        mergeSort(arr, mid + 1, right);\n        merge(arr, left, mid, right);\n    }\n\n    static void merge(int[] arr, int left, int mid, int right) {\n        int[] temp = new int[right - left + 1];\n        int i = left, j = mid + 1, k = 0;\n        while (i <= mid && j <= right)\n            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n        while (i <= mid) temp[k++] = arr[i++];\n        while (j <= right) temp[k++] = arr[j++];\n        for (int x = 0; x < temp.length; x++)\n            arr[left + x] = temp[x];\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {38, 27, 43, 3, 9, 82, 10};\n        mergeSort(arr, 0, arr.length - 1);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function mergeSort(arr) {\n    if (arr.length <= 1) return arr;\n    const mid = Math.floor(arr.length / 2);\n    const left = mergeSort(arr.slice(0, mid));\n    const right = mergeSort(arr.slice(mid));\n    return merge(left, right);\n}\n\nfunction merge(left, right) {\n    const result = [];\n    let i = 0, j = 0;\n    while (i < left.length && j < right.length) {\n        if (left[i] <= right[j]) result.push(left[i++]);\n        else result.push(right[j++]);\n    }\n    return result.concat(left.slice(i)).concat(right.slice(j));\n}\n\nconst arr = [38, 27, 43, 3, 9, 82, 10];\nconst sorted = mergeSort(arr);\nconsole.log("Sorted:", sorted);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nvoid merge(int* arr, int left, int mid, int right) {\n    int n = right - left + 1;\n    int* temp = (int*)malloc(n * sizeof(int));\n    int i = left, j = mid + 1, k = 0;\n    while (i <= mid && j <= right)\n        temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n    while (i <= mid) temp[k++] = arr[i++];\n    while (j <= right) temp[k++] = arr[j++];\n    for (int x = 0; x < n; x++) arr[left + x] = temp[x];\n    free(temp);\n}\n\nvoid mergeSort(int* arr, int left, int right) {\n    if (left >= right) return;\n    int mid = left + (right - left) / 2;\n    mergeSort(arr, left, mid);\n    mergeSort(arr, mid + 1, right);\n    merge(arr, left, mid, right);\n}\n\nint main() {\n    int arr[] = {38, 27, 43, 3, 9, 82, 10};\n    int n = sizeof(arr) / sizeof(arr[0]);\n    mergeSort(arr, 0, n - 1);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void MergeSort(int[] arr, int left, int right) {\n        if (left >= right) return;\n        int mid = left + (right - left) / 2;\n        MergeSort(arr, left, mid);\n        MergeSort(arr, mid + 1, right);\n        Merge(arr, left, mid, right);\n    }\n\n    static void Merge(int[] arr, int left, int mid, int right) {\n        int[] temp = new int[right - left + 1];\n        int i = left, j = mid + 1, k = 0;\n        while (i <= mid && j <= right)\n            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n        while (i <= mid) temp[k++] = arr[i++];\n        while (j <= right) temp[k++] = arr[j++];\n        for (int x = 0; x < temp.Length; x++)\n            arr[left + x] = temp[x];\n    }\n\n    static void Main() {\n        int[] arr = {38, 27, 43, 3, 9, 82, 10};\n        MergeSort(arr, 0, arr.Length - 1);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func mergeSort(_ arr: [Int]) -> [Int] {\n    if arr.count <= 1 { return arr }\n    let mid = arr.count / 2\n    let left = mergeSort(Array(arr[..<mid]))\n    let right = mergeSort(Array(arr[mid...]))\n    return merge(left, right)\n}\n\nfunc merge(_ left: [Int], _ right: [Int]) -> [Int] {\n    var result = [Int]()\n    var i = 0, j = 0\n    while i < left.count && j < right.count {\n        if left[i] <= right[j] { result.append(left[i]); i += 1 }\n        else { result.append(right[j]); j += 1 }\n    }\n    result.append(contentsOf: left[i...])\n    result.append(contentsOf: right[j...])\n    return result\n}\n\nlet arr = [38, 27, 43, 3, 9, 82, 10]\nlet sorted = mergeSort(arr)\nprint("Sorted: \\(sorted)")',
        kotlin:
          'fun mergeSort(arr: IntArray): IntArray {\n    if (arr.size <= 1) return arr\n    val mid = arr.size / 2\n    val left = mergeSort(arr.copyOfRange(0, mid))\n    val right = mergeSort(arr.copyOfRange(mid, arr.size))\n    return merge(left, right)\n}\n\nfun merge(left: IntArray, right: IntArray): IntArray {\n    val result = mutableListOf<Int>()\n    var i = 0; var j = 0\n    while (i < left.size && j < right.size) {\n        if (left[i] <= right[j]) result.add(left[i++])\n        else result.add(right[j++])\n    }\n    while (i < left.size) result.add(left[i++])\n    while (j < right.size) result.add(right[j++])\n    return result.toIntArray()\n}\n\nfun main() {\n    val arr = intArrayOf(38, 27, 43, 3, 9, 82, 10)\n    val sorted = mergeSort(arr)\n    println("Sorted: ${sorted.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def mergeSort(arr: Array[Int]): Array[Int] = {\n        if (arr.length <= 1) return arr\n        val mid = arr.length / 2\n        val left = mergeSort(arr.slice(0, mid))\n        val right = mergeSort(arr.slice(mid, arr.length))\n        merge(left, right)\n    }\n\n    def merge(left: Array[Int], right: Array[Int]): Array[Int] = {\n        var i = 0; var j = 0\n        val result = scala.collection.mutable.ArrayBuffer[Int]()\n        while (i < left.length && j < right.length) {\n            if (left(i) <= right(j)) { result += left(i); i += 1 }\n            else { result += right(j); j += 1 }\n        }\n        result ++= left.drop(i)\n        result ++= right.drop(j)\n        result.toArray\n    }\n\n    val arr = Array(38, 27, 43, 3, 9, 82, 10)\n    val sorted = mergeSort(arr)\n    println(s"Sorted: ${sorted.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc mergeSort(arr []int) []int {\n    if len(arr) <= 1 {\n        return arr\n    }\n    mid := len(arr) / 2\n    left := mergeSort(arr[:mid])\n    right := mergeSort(arr[mid:])\n    return merge(left, right)\n}\n\nfunc merge(left, right []int) []int {\n    result := make([]int, 0, len(left)+len(right))\n    i, j := 0, 0\n    for i < len(left) && j < len(right) {\n        if left[i] <= right[j] {\n            result = append(result, left[i]); i++\n        } else {\n            result = append(result, right[j]); j++\n        }\n    }\n    result = append(result, left[i:]...)\n    result = append(result, right[j:]...)\n    return result\n}\n\nfunc main() {\n    arr := []int{38, 27, 43, 3, 9, 82, 10}\n    sorted := mergeSort(arr)\n    fmt.Println("Sorted:", sorted)\n}',
        rust: 'fn merge_sort(arr: Vec<i32>) -> Vec<i32> {\n    if arr.len() <= 1 { return arr; }\n    let mid = arr.len() / 2;\n    let left = merge_sort(arr[..mid].to_vec());\n    let right = merge_sort(arr[mid..].to_vec());\n    merge(left, right)\n}\n\nfn merge(left: Vec<i32>, right: Vec<i32>) -> Vec<i32> {\n    let mut result = Vec::new();\n    let mut i = 0; let mut j = 0;\n    while i < left.len() && j < right.len() {\n        if left[i] <= right[j] { result.push(left[i]); i += 1; }\n        else { result.push(right[j]); j += 1; }\n    }\n    result.extend_from_slice(&left[i..]);\n    result.extend_from_slice(&right[j..]);\n    result\n}\n\nfn main() {\n    let arr = vec![38, 27, 43, 3, 9, 82, 10];\n    let sorted = merge_sort(arr);\n    println!("Sorted: {:?}", sorted);\n}',
      },
    },
    {
      name: "Quick Sort",
      href: "/algorithms/sorting/quick-sort",
      type: "Medium",
      related: [
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Introsort",
          href: "/algorithms/sorting/intro-sort",
        },
        {
          name: "Dutch National Flag",
          href: "/algorithms/arrays/dutch-national-flag",
        },
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Quick Sort",
        },
        {
          tag: "p",
          text: "Quick Sort, devised by Tony Hoare in 1959, is a divide-and-conquer algorithm that picks a 'pivot' element and partitions the array so that everything smaller than the pivot ends up to its left and everything larger ends up to its right, then recursively sorts each side. Unlike Merge Sort, all the real work happens in the partition (divide) step rather than the combine step — there's nothing left to merge once both sides are sorted.",
        },
        {
          tag: "p",
          text: "It is usually the fastest general-purpose comparison sort in practice due to excellent cache locality (in-place partitioning) and left constant factors, despite having a theoretically worse worst case than Merge Sort or Heap Sort.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Not stable in its typical in-place form (equal elements can be reordered during partitioning)",
            "In-place — O(log n) auxiliary space for the recursion stack, not O(n) like Merge Sort",
            "Average O(n log n), but degrades to O(n²) on adversarial or already-sorted input with a naive pivot choice",
            "Pivot selection strategy is critical: random pivot or median-of-three drastically reduces the chance of hitting the worst case",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Always-pick-first-element pivoting is a classic interview trap: it degrades to O(n²) on already-sorted arrays, which are extremely common in real-world data. Randomised or median-of-three pivoting avoids this.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n) avg / O(n²) worst",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n)",
          },
          {
            tag: "p",
            text: "The best case occurs when every chosen pivot splits its partition into two exactly equal halves, producing the same balanced recursion tree shape as Merge Sort.",
          },
          {
            tag: "ul",
            items: [
              "Each partition step costs O(n) at its level (one full pass to classify elements relative to the pivot)",
              "Balanced splits give a recursion depth of O(log n)",
              "Total: O(n) work per level × O(log n) levels = O(n log n)",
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
            text: "Even without perfectly balanced splits, a randomly chosen pivot on random or randomised input produces splits that are 'good enough' on average — the expected recursion depth remains O(log n).",
          },
          {
            tag: "ul",
            items: [
              "Expected partition sizes, even with unequal splits, are within a constant factor of balanced on average",
              "Formal analysis (via expected number of comparisons per element, using harmonic-number summation) gives E[comparisons] = O(n log n)",
              "This is why randomised pivot selection is the standard practical safeguard",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "If the pivot is consistently the smallest or largest remaining element (e.g. always picking the first element on an already-sorted array), each partition only removes one element from consideration, degenerating into something resembling Selection Sort.",
          },
          {
            tag: "ul",
            items: [
              "Partition sizes: n, n−1, n−2, ..., 1 — a fully unbalanced recursion tree",
              "Total comparisons: n + (n−1) + ... + 1 = n(n+1)/2 → O(n²)",
              "Mitigated in practice with randomised pivots, median-of-three pivot selection, or switching to Heap Sort if recursion depth exceeds a threshold (this hybrid is exactly Introsort)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(log n)",
          },
          {
            tag: "p",
            text: "Sorting happens in-place via swaps; the only meaningful memory cost is the recursion call stack, which is shallow when partitions are balanced.",
          },
          {
            tag: "ul",
            items: [
              "Balanced recursion: depth O(log n)",
              "Each stack frame: O(1) — just bounds (left, right)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(log n)",
          },
          {
            tag: "p",
            text: "On average, recursion depth stays logarithmic because tail-call optimisation (recursing on the smaller partition first) bounds the call stack even when splits aren't perfectly even.",
          },
          {
            tag: "ul",
            items: [
              "With the 'recurse on smaller half first' optimisation, stack depth is provably O(log n) even for unequal splits",
              "No auxiliary array — purely in-place swapping",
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
            text: "Without the smaller-half-first optimisation, a maximally unbalanced partition sequence (1 element removed per level) produces n levels of recursion.",
          },
          {
            tag: "ul",
            items: [
              "Naive recursion on adversarial input: O(n) call stack depth",
              "With the smaller-half-first optimisation: guaranteed O(log n) even in the worst case, since the recursed-into half is always ≤ half the remaining size",
              "This optimisation is standard in production-quality implementations",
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
          text: "Lomuto partition scheme, with the last element as pivot:",
        },
        {
          tag: "code",
          language: "text",
          text: 'function quickSort(arr, left, right):\n    if left < right:\n        p ← partition(arr, left, right)\n        quickSort(arr, left, p − 1)\n        quickSort(arr, p + 1, right)\n\nfunction partition(arr, left, right):\n    pivot ← arr[right]\n    i ← left − 1                     // boundary of "< pivot" region\n\n    for j from left to right − 1:\n        if arr[j] < pivot:\n            i ← i + 1\n            swap(arr[i], arr[j])\n\n    swap(arr[i + 1], arr[right])     // place pivot in its final position\n    return i + 1',
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Choose a pivot — here, the last element of the current sub-array.",
            "Walk through the sub-array with j, maintaining the invariant that everything in arr[left..i] is less than the pivot.",
            "Whenever arr[j] is less than the pivot, expand the 'less than' region by incrementing i and swapping arr[i] with arr[j].",
            "After the scan, swap the pivot into position i+1 — everything to its left is smaller, everything to its right is greater or equal.",
            "Recursively apply the same process to the left sub-array (left to p−1) and the right sub-array (p+1 to right).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Partition invariant: at every point during the scan, arr[left..i] contains only elements less than the pivot, and arr[i+1..j-1] contains only elements ≥ the pivot. When the scan completes, swapping the pivot into position i+1 places it exactly between these two correctly-classified regions. By strong induction, recursively partitioning each side (which never includes the already-placed pivot) eventually sorts the entire array, since every element is correctly positioned relative to every pivot it's ever compared against.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint partition(vector<int>& arr, int left, int right) {\n    int pivot = arr[right];\n    int i = left - 1;\n    for (int j = left; j < right; j++) {\n        if (arr[j] < pivot) {\n            i++;\n            swap(arr[i], arr[j]);\n        }\n    }\n    swap(arr[i + 1], arr[right]);\n    return i + 1;\n}\n\nvoid quickSort(vector<int>& arr, int left, int right) {\n    if (left < right) {\n        int p = partition(arr, left, right);\n        quickSort(arr, left, p - 1);\n        quickSort(arr, p + 1, right);\n    }\n}\n\nint main() {\n    vector<int> arr = {10, 7, 8, 9, 1, 5};\n    quickSort(arr, 0, arr.size() - 1);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def partition(arr, left, right):\n    pivot = arr[right]\n    i = left - 1\n    for j in range(left, right):\n        if arr[j] < pivot:\n            i += 1\n            arr[i], arr[j] = arr[j], arr[i]\n    arr[i + 1], arr[right] = arr[right], arr[i + 1]\n    return i + 1\n\ndef quick_sort(arr, left, right):\n    if left < right:\n        p = partition(arr, left, right)\n        quick_sort(arr, left, p - 1)\n        quick_sort(arr, p + 1, right)\n\nif __name__ == "__main__":\n    arr = [10, 7, 8, 9, 1, 5]\n    quick_sort(arr, 0, len(arr) - 1)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static int partition(int[] arr, int left, int right) {\n        int pivot = arr[right], i = left - 1;\n        for (int j = left; j < right; j++) {\n            if (arr[j] < pivot) {\n                i++;\n                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;\n            }\n        }\n        int temp = arr[i + 1]; arr[i + 1] = arr[right]; arr[right] = temp;\n        return i + 1;\n    }\n\n    static void quickSort(int[] arr, int left, int right) {\n        if (left < right) {\n            int p = partition(arr, left, right);\n            quickSort(arr, left, p - 1);\n            quickSort(arr, p + 1, right);\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {10, 7, 8, 9, 1, 5};\n        quickSort(arr, 0, arr.length - 1);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function partition(arr, left, right) {\n    const pivot = arr[right];\n    let i = left - 1;\n    for (let j = left; j < right; j++) {\n        if (arr[j] < pivot) {\n            i++;\n            [arr[i], arr[j]] = [arr[j], arr[i]];\n        }\n    }\n    [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];\n    return i + 1;\n}\n\nfunction quickSort(arr, left, right) {\n    if (left < right) {\n        const p = partition(arr, left, right);\n        quickSort(arr, left, p - 1);\n        quickSort(arr, p + 1, right);\n    }\n}\n\nconst arr = [10, 7, 8, 9, 1, 5];\nquickSort(arr, 0, arr.length - 1);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }\n\nint partition(int* arr, int left, int right) {\n    int pivot = arr[right], i = left - 1;\n    for (int j = left; j < right; j++)\n        if (arr[j] < pivot) { i++; swap(&arr[i], &arr[j]); }\n    swap(&arr[i + 1], &arr[right]);\n    return i + 1;\n}\n\nvoid quickSort(int* arr, int left, int right) {\n    if (left < right) {\n        int p = partition(arr, left, right);\n        quickSort(arr, left, p - 1);\n        quickSort(arr, p + 1, right);\n    }\n}\n\nint main() {\n    int arr[] = {10, 7, 8, 9, 1, 5};\n    int n = sizeof(arr) / sizeof(arr[0]);\n    quickSort(arr, 0, n - 1);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int Partition(int[] arr, int left, int right) {\n        int pivot = arr[right], i = left - 1;\n        for (int j = left; j < right; j++) {\n            if (arr[j] < pivot) {\n                i++;\n                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;\n            }\n        }\n        int t = arr[i + 1]; arr[i + 1] = arr[right]; arr[right] = t;\n        return i + 1;\n    }\n\n    static void QuickSort(int[] arr, int left, int right) {\n        if (left < right) {\n            int p = Partition(arr, left, right);\n            QuickSort(arr, left, p - 1);\n            QuickSort(arr, p + 1, right);\n        }\n    }\n\n    static void Main() {\n        int[] arr = {10, 7, 8, 9, 1, 5};\n        QuickSort(arr, 0, arr.Length - 1);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func partition(_ arr: inout [Int], _ left: Int, _ right: Int) -> Int {\n    let pivot = arr[right]\n    var i = left - 1\n    for j in left..<right {\n        if arr[j] < pivot {\n            i += 1\n            arr.swapAt(i, j)\n        }\n    }\n    arr.swapAt(i + 1, right)\n    return i + 1\n}\n\nfunc quickSort(_ arr: inout [Int], _ left: Int, _ right: Int) {\n    if left < right {\n        let p = partition(&arr, left, right)\n        quickSort(&arr, left, p - 1)\n        quickSort(&arr, p + 1, right)\n    }\n}\n\nvar arr = [10, 7, 8, 9, 1, 5]\nquickSort(&arr, 0, arr.count - 1)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun partition(arr: IntArray, left: Int, right: Int): Int {\n    val pivot = arr[right]; var i = left - 1\n    for (j in left until right) {\n        if (arr[j] < pivot) {\n            i++\n            val temp = arr[i]; arr[i] = arr[j]; arr[j] = temp\n        }\n    }\n    val temp = arr[i + 1]; arr[i + 1] = arr[right]; arr[right] = temp\n    return i + 1\n}\n\nfun quickSort(arr: IntArray, left: Int, right: Int) {\n    if (left < right) {\n        val p = partition(arr, left, right)\n        quickSort(arr, left, p - 1)\n        quickSort(arr, p + 1, right)\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(10, 7, 8, 9, 1, 5)\n    quickSort(arr, 0, arr.size - 1)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def partition(arr: Array[Int], left: Int, right: Int): Int = {\n        val pivot = arr(right); var i = left - 1\n        for (j <- left until right) {\n            if (arr(j) < pivot) {\n                i += 1\n                val temp = arr(i); arr(i) = arr(j); arr(j) = temp\n            }\n        }\n        val temp = arr(i + 1); arr(i + 1) = arr(right); arr(right) = temp\n        i + 1\n    }\n\n    def quickSort(arr: Array[Int], left: Int, right: Int): Unit = {\n        if (left < right) {\n            val p = partition(arr, left, right)\n            quickSort(arr, left, p - 1)\n            quickSort(arr, p + 1, right)\n        }\n    }\n\n    val arr = Array(10, 7, 8, 9, 1, 5)\n    quickSort(arr, 0, arr.length - 1)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc partition(arr []int, left, right int) int {\n    pivot := arr[right]; i := left - 1\n    for j := left; j < right; j++ {\n        if arr[j] < pivot {\n            i++\n            arr[i], arr[j] = arr[j], arr[i]\n        }\n    }\n    arr[i+1], arr[right] = arr[right], arr[i+1]\n    return i + 1\n}\n\nfunc quickSort(arr []int, left, right int) {\n    if left < right {\n        p := partition(arr, left, right)\n        quickSort(arr, left, p-1)\n        quickSort(arr, p+1, right)\n    }\n}\n\nfunc main() {\n    arr := []int{10, 7, 8, 9, 1, 5}\n    quickSort(arr, 0, len(arr)-1)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn partition(arr: &mut Vec<i32>, left: usize, right: usize) -> usize {\n    let pivot = arr[right];\n    let mut i = left;\n    for j in left..right {\n        if arr[j] < pivot {\n            arr.swap(i, j);\n            i += 1;\n        }\n    }\n    arr.swap(i, right);\n    i\n}\n\nfn quick_sort(arr: &mut Vec<i32>, left: usize, right: usize) {\n    if left < right {\n        let p = partition(arr, left, right);\n        if p > 0 { quick_sort(arr, left, p - 1); }\n        quick_sort(arr, p + 1, right);\n    }\n}\n\nfn main() {\n    let mut arr = vec![10, 7, 8, 9, 1, 5];\n    let n = arr.len();\n    quick_sort(&mut arr, 0, n - 1);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Heap Sort",
      href: "/algorithms/sorting/heap-sort",
      type: "Medium",
      related: [
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
        {
          name: "Introsort",
          href: "/algorithms/sorting/intro-sort",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Heap Sort",
        },
        {
          tag: "p",
          text: "Heap Sort uses a binary max-heap (a complete binary tree where every parent is ≥ its children) to sort an array in place. It first transforms the array into a max-heap, then repeatedly extracts the maximum element (always at the root) and moves it to the end of the unsorted region, shrinking the heap by one each time.",
        },
        {
          tag: "p",
          text: "It guarantees O(n log n) in every case like Merge Sort, but unlike Merge Sort it sorts in-place with O(1) auxiliary space — at the cost of poor cache locality (heap operations jump around memory non-sequentially) and not being stable, which is why Quick Sort or Merge Sort are usually preferred in practice despite Heap Sort's strong worst-case guarantee.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Not stable — heap restructuring can reorder equal elements",
            "In-place — O(1) auxiliary space, unlike Merge Sort's O(n)",
            "Guaranteed O(n log n) in every case — no adversarial worst case like Quick Sort",
            "Poor cache performance relative to Quick Sort/Merge Sort due to non-sequential memory access patterns inherent to heap traversal",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Heap Sort's main practical niche is when you need an in-place O(n log n) guarantee with zero risk of O(n²) degradation and can tolerate worse real-world constant factors than Quick Sort.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n)",
          },
          {
            tag: "p",
            text: "Building the initial heap and extracting all n elements always costs the same amount of work regardless of the initial array order — there's no early-exit shortcut for sorted input.",
          },
          {
            tag: "ul",
            items: [
              "Build-heap phase: O(n) (a tighter bound than the naive O(n log n), due to most nodes being near the bottom of the tree and requiring few sift-down operations)",
              "Extraction phase: n extractions, each costing O(log n) to restore the heap property — O(n log n) total",
              "Combined: O(n) + O(n log n) = O(n log n)",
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
            text: "Every extraction always requires a full sift-down to restore the heap invariant, and this cost doesn't meaningfully vary with the input's value distribution — it's driven by tree height, which depends only on n.",
          },
          {
            tag: "ul",
            items: [
              "Each of the n extract-max operations costs O(log n) for the sift-down restoring heap order",
              "n × O(log n) = O(n log n)",
              "No input distribution produces faster or slower sift-downs in any asymptotic sense",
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
            text: "Heap Sort has no adversarial input that degrades its performance — sift-down always costs O(log n) bounded strictly by tree height, regardless of value arrangement.",
          },
          {
            tag: "ul",
            items: [
              "Tree height is always ⌊log₂ n⌋ for a complete binary tree of n nodes, regardless of input values",
              "Worst-case sift-down still only traverses height-many levels: O(log n)",
              "Total worst case: O(n log n), identical to best and average — this predictability is Heap Sort's main selling point over Quick Sort",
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
            text: "The heap is built directly within the original array using index arithmetic (parent = (i-1)/2, children = 2i+1, 2i+2) — no separate heap structure is allocated.",
          },
          {
            tag: "ul",
            items: [
              "Heap lives in-place inside arr — O(1) extra",
              "A few loop counters for sift-down/sift-up — O(1)",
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
            text: "Memory usage never depends on input values — it's structurally fixed by the in-place array-based heap representation.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array, unlike Merge Sort",
              "Iterative sift-down avoids recursion-stack growth in standard implementations",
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
            text: "No input pattern increases memory beyond the fixed handful of scalars used during heap construction and extraction.",
          },
          {
            tag: "ul",
            items: [
              "O(1) regardless of n — this is Heap Sort's key space advantage over Merge Sort's O(n)",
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
          text: "function heapSort(arr):\n    n ← length(arr)\n\n    // Step 1: build max-heap (bottom-up)\n    for i from floor(n / 2) − 1 down to 0:\n        siftDown(arr, n, i)\n\n    // Step 2: repeatedly extract max\n    for end from n − 1 down to 1:\n        swap(arr[0], arr[end])     // move current max to its final position\n        siftDown(arr, end, 0)      // restore heap property on the shrunk heap\n\nfunction siftDown(arr, heapSize, i):\n    largest ← i\n    left ← 2*i + 1\n    right ← 2*i + 2\n\n    if left < heapSize and arr[left] > arr[largest]:\n        largest ← left\n    if right < heapSize and arr[right] > arr[largest]:\n        largest ← right\n\n    if largest != i:\n        swap(arr[i], arr[largest])\n        siftDown(arr, heapSize, largest)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Build phase: starting from the last non-leaf node and working backward to the root, sift each node down so the whole array satisfies the max-heap property (every parent ≥ its children).",
            "The root (index 0) now holds the maximum element of the entire array.",
            "Swap the root with the last element of the current heap region, placing the max in its correct final sorted position.",
            "Shrink the heap by one (exclude the now-sorted last element) and sift down the new root to restore the heap property.",
            "Repeat the extract-and-sift-down step until the heap region has only one element left, at which point the whole array is sorted.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Heap invariant: at every step, arr[0..heapSize-1] satisfies the max-heap property, so arr[0] is guaranteed to be the maximum of that region. After the build phase establishes this invariant once, each extraction correctly removes the true maximum and places it at the end, then siftDown restores the invariant for the now-smaller heap. By induction, after n extractions every element has been placed in its correct sorted position, from largest to smallest.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid siftDown(vector<int>& arr, int n, int i) {\n    int largest = i, left = 2*i+1, right = 2*i+2;\n    if (left < n && arr[left] > arr[largest]) largest = left;\n    if (right < n && arr[right] > arr[largest]) largest = right;\n    if (largest != i) {\n        swap(arr[i], arr[largest]);\n        siftDown(arr, n, largest);\n    }\n}\n\nvoid heapSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = n/2 - 1; i >= 0; i--) siftDown(arr, n, i);\n    for (int i = n-1; i > 0; i--) {\n        swap(arr[0], arr[i]);\n        siftDown(arr, i, 0);\n    }\n}\n\nint main() {\n    vector<int> arr = {12, 11, 13, 5, 6, 7};\n    heapSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def sift_down(arr, n, i):\n    largest = i\n    left, right = 2*i+1, 2*i+2\n    if left < n and arr[left] > arr[largest]: largest = left\n    if right < n and arr[right] > arr[largest]: largest = right\n    if largest != i:\n        arr[i], arr[largest] = arr[largest], arr[i]\n        sift_down(arr, n, largest)\n\ndef heap_sort(arr):\n    n = len(arr)\n    for i in range(n//2 - 1, -1, -1): sift_down(arr, n, i)\n    for i in range(n-1, 0, -1):\n        arr[0], arr[i] = arr[i], arr[0]\n        sift_down(arr, i, 0)\n\nif __name__ == "__main__":\n    arr = [12, 11, 13, 5, 6, 7]\n    heap_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static void siftDown(int[] arr, int n, int i) {\n        int largest = i, left = 2*i+1, right = 2*i+2;\n        if (left < n && arr[left] > arr[largest]) largest = left;\n        if (right < n && arr[right] > arr[largest]) largest = right;\n        if (largest != i) {\n            int temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;\n            siftDown(arr, n, largest);\n        }\n    }\n\n    static void heapSort(int[] arr) {\n        int n = arr.length;\n        for (int i = n/2 - 1; i >= 0; i--) siftDown(arr, n, i);\n        for (int i = n-1; i > 0; i--) {\n            int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;\n            siftDown(arr, i, 0);\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {12, 11, 13, 5, 6, 7};\n        heapSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function siftDown(arr, n, i) {\n    let largest = i, left = 2*i+1, right = 2*i+2;\n    if (left < n && arr[left] > arr[largest]) largest = left;\n    if (right < n && arr[right] > arr[largest]) largest = right;\n    if (largest !== i) {\n        [arr[i], arr[largest]] = [arr[largest], arr[i]];\n        siftDown(arr, n, largest);\n    }\n}\n\nfunction heapSort(arr) {\n    const n = arr.length;\n    for (let i = Math.floor(n/2) - 1; i >= 0; i--) siftDown(arr, n, i);\n    for (let i = n-1; i > 0; i--) {\n        [arr[0], arr[i]] = [arr[i], arr[0]];\n        siftDown(arr, i, 0);\n    }\n}\n\nconst arr = [12, 11, 13, 5, 6, 7];\nheapSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }\n\nvoid siftDown(int* arr, int n, int i) {\n    int largest = i, left = 2*i+1, right = 2*i+2;\n    if (left < n && arr[left] > arr[largest]) largest = left;\n    if (right < n && arr[right] > arr[largest]) largest = right;\n    if (largest != i) { swap(&arr[i], &arr[largest]); siftDown(arr, n, largest); }\n}\n\nvoid heapSort(int* arr, int n) {\n    for (int i = n/2-1; i >= 0; i--) siftDown(arr, n, i);\n    for (int i = n-1; i > 0; i--) { swap(&arr[0], &arr[i]); siftDown(arr, i, 0); }\n}\n\nint main() {\n    int arr[] = {12, 11, 13, 5, 6, 7};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    heapSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void SiftDown(int[] arr, int n, int i) {\n        int largest = i, left = 2*i+1, right = 2*i+2;\n        if (left < n && arr[left] > arr[largest]) largest = left;\n        if (right < n && arr[right] > arr[largest]) largest = right;\n        if (largest != i) {\n            int temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;\n            SiftDown(arr, n, largest);\n        }\n    }\n\n    static void HeapSort(int[] arr) {\n        int n = arr.Length;\n        for (int i = n/2-1; i >= 0; i--) SiftDown(arr, n, i);\n        for (int i = n-1; i > 0; i--) {\n            int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;\n            SiftDown(arr, i, 0);\n        }\n    }\n\n    static void Main() {\n        int[] arr = {12, 11, 13, 5, 6, 7};\n        HeapSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func siftDown(_ arr: inout [Int], _ n: Int, _ i: Int) {\n    var largest = i, left = 2*i+1, right = 2*i+2\n    if left < n && arr[left] > arr[largest] { largest = left }\n    if right < n && arr[right] > arr[largest] { largest = right }\n    if largest != i {\n        arr.swapAt(i, largest)\n        siftDown(&arr, n, largest)\n    }\n}\n\nfunc heapSort(_ arr: inout [Int]) {\n    let n = arr.count\n    for i in stride(from: n/2-1, through: 0, by: -1) { siftDown(&arr, n, i) }\n    for i in stride(from: n-1, through: 1, by: -1) {\n        arr.swapAt(0, i)\n        siftDown(&arr, i, 0)\n    }\n}\n\nvar arr = [12, 11, 13, 5, 6, 7]\nheapSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun siftDown(arr: IntArray, n: Int, i: Int) {\n    var largest = i; val left = 2*i+1; val right = 2*i+2\n    if (left < n && arr[left] > arr[largest]) largest = left\n    if (right < n && arr[right] > arr[largest]) largest = right\n    if (largest != i) {\n        val temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp\n        siftDown(arr, n, largest)\n    }\n}\n\nfun heapSort(arr: IntArray) {\n    val n = arr.size\n    for (i in n/2-1 downTo 0) siftDown(arr, n, i)\n    for (i in n-1 downTo 1) {\n        val temp = arr[0]; arr[0] = arr[i]; arr[i] = temp\n        siftDown(arr, i, 0)\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(12, 11, 13, 5, 6, 7)\n    heapSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def siftDown(arr: Array[Int], n: Int, i: Int): Unit = {\n        var largest = i; val left = 2*i+1; val right = 2*i+2\n        if (left < n && arr(left) > arr(largest)) largest = left\n        if (right < n && arr(right) > arr(largest)) largest = right\n        if (largest != i) {\n            val temp = arr(i); arr(i) = arr(largest); arr(largest) = temp\n            siftDown(arr, n, largest)\n        }\n    }\n\n    def heapSort(arr: Array[Int]): Unit = {\n        val n = arr.length\n        for (i <- n/2-1 to 0 by -1) siftDown(arr, n, i)\n        for (i <- n-1 to 1 by -1) {\n            val temp = arr(0); arr(0) = arr(i); arr(i) = temp\n            siftDown(arr, i, 0)\n        }\n    }\n\n    val arr = Array(12, 11, 13, 5, 6, 7)\n    heapSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc siftDown(arr []int, n, i int) {\n    largest, left, right := i, 2*i+1, 2*i+2\n    if left < n && arr[left] > arr[largest] { largest = left }\n    if right < n && arr[right] > arr[largest] { largest = right }\n    if largest != i {\n        arr[i], arr[largest] = arr[largest], arr[i]\n        siftDown(arr, n, largest)\n    }\n}\n\nfunc heapSort(arr []int) {\n    n := len(arr)\n    for i := n/2 - 1; i >= 0; i-- { siftDown(arr, n, i) }\n    for i := n - 1; i > 0; i-- {\n        arr[0], arr[i] = arr[i], arr[0]\n        siftDown(arr, i, 0)\n    }\n}\n\nfunc main() {\n    arr := []int{12, 11, 13, 5, 6, 7}\n    heapSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn sift_down(arr: &mut Vec<i32>, n: usize, i: usize) {\n    let mut largest = i;\n    let left = 2*i+1; let right = 2*i+2;\n    if left < n && arr[left] > arr[largest] { largest = left; }\n    if right < n && arr[right] > arr[largest] { largest = right; }\n    if largest != i {\n        arr.swap(i, largest);\n        sift_down(arr, n, largest);\n    }\n}\n\nfn heap_sort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    for i in (0..n/2).rev() { sift_down(arr, n, i); }\n    for i in (1..n).rev() {\n        arr.swap(0, i);\n        sift_down(arr, i, 0);\n    }\n}\n\nfn main() {\n    let mut arr = vec![12, 11, 13, 5, 6, 7];\n    heap_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Counting Sort",
      href: "/algorithms/sorting/counting-sort",
      type: "Medium",
      related: [
        {
          name: "Radix Sort",
          href: "/algorithms/sorting/radix-sort",
        },
        {
          name: "Bucket Sort",
          href: "/algorithms/sorting/bucket-sort",
        },
        {
          name: "Dutch National Flag",
          href: "/algorithms/arrays/dutch-national-flag",
        },
        {
          name: "Top K Frequent Elements",
          href: "/algorithms/heap/top-k-frequent",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Counting Sort",
        },
        {
          tag: "p",
          text: "Counting Sort is a non-comparison sorting algorithm that works by counting the number of occurrences of each distinct key value, then using those counts to determine each element's final position directly — without ever comparing two elements to each other.",
        },
        {
          tag: "p",
          text: "Because it sidesteps comparisons entirely, it isn't bound by the Ω(n log n) comparison-sort lower bound, and instead runs in O(n + k) time, where k is the range of possible key values. This makes it extremely fast when k is small relative to n (e.g. sorting grades 0–100, or single-byte values 0–255), but impractical when k is very large or the keys are not small integers.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable, when implemented with the standard cumulative-count placement technique (placing elements from the end of the input, right to left)",
            "Not in-place — requires an O(k) count array and typically an O(n) output array",
            "Best suited to small-range integer keys; impractical for floating-point or very-wide-range keys",
            "Often used as a subroutine inside Radix Sort, which applies Counting Sort digit-by-digit",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "If k (the range of key values) is much larger than n, Counting Sort's O(n + k) bound becomes worse than a comparison sort's O(n log n) — always check the key range before reaching for it.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n + k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n + k)",
          },
          {
            tag: "p",
            text: "Counting Sort always performs the same fixed sequence of passes regardless of input order — there's no early-exit or input-dependent branching, so best case equals worst case exactly.",
          },
          {
            tag: "ul",
            items: [
              "Pass 1: initialise and populate the count array of size k — O(k)",
              "Pass 2: compute prefix sums over the count array — O(k)",
              "Pass 3: place each of the n elements into its final position using the cumulative counts — O(n)",
              "Total: O(n + k), with no input arrangement making it faster or slower",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n + k)",
          },
          {
            tag: "p",
            text: "Since every step is a straightforward linear scan over either the input (size n) or the count array (size k), there is no concept of 'average' differing from best/worst — the algorithm's cost structure is entirely deterministic given n and k.",
          },
          {
            tag: "ul",
            items: [
              "O(n) to scan the input array and increment counts",
              "O(k) to build the cumulative count array",
              "O(n) to place elements into the output array using the cumulative counts",
              "Total: O(n + k), invariant across all input value distributions",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n + k)",
          },
          {
            tag: "p",
            text: "There's no adversarial input that makes Counting Sort slower than its standard bound — every operation is a fixed-cost linear pass, with no comparisons or recursive branching that could blow up.",
          },
          {
            tag: "ul",
            items: [
              "All three passes remain Θ(n) or Θ(k) regardless of value distribution",
              "The only way to degrade performance is to increase k itself (a wider key range), which is a parameter of the problem, not the input arrangement",
              "Total worst case: O(n + k), matching best and average exactly",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "A count array of size k is always needed to track frequency per key, and a separate output array of size n is typically used to assemble the stable result.",
          },
          {
            tag: "ul",
            items: ["Count array: O(k)", "Output array: O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Memory usage is fixed by n and k alone, not by the values' distribution within that range.",
          },
          {
            tag: "ul",
            items: [
              "Count array (size k) + output array (size n), both allocated regardless of input order",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "No input increases the space beyond the fixed count and output arrays — space usage is entirely a function of the problem parameters n and k.",
          },
          {
            tag: "ul",
            items: [
              "O(k) for counts + O(n) for output = O(n + k)",
              "If you only need a non-stable sort and can overwrite counts in place, the output array can sometimes be avoided, reducing space to O(k) plus in-place writes",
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
          text: "function countingSort(arr, k):           // keys assumed in range [0, k]\n    count  ← array of size k + 1, all zero\n    output ← array of size length(arr)\n\n    // Step 1: count occurrences of each key\n    for x in arr:\n        count[x] ← count[x] + 1\n\n    // Step 2: transform counts into cumulative (prefix) counts\n    for i from 1 to k:\n        count[i] ← count[i] + count[i − 1]\n\n    // Step 3: place elements into output, right to left for stability\n    for i from length(arr) − 1 down to 0:\n        x ← arr[i]\n        count[x] ← count[x] − 1\n        output[count[x]] ← x\n\n    return output",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Allocate a count array sized to cover every possible key value from 0 to k.",
            "Scan the input once, incrementing count[value] for every element encountered — this gives the raw frequency of each key.",
            "Convert raw counts into cumulative counts: count[i] now represents 'how many elements are ≤ i', which directly tells you the final index range for that key.",
            "Walk the input array from right to left (this order is what guarantees stability), placing each element at position count[value] − 1 in the output, then decrementing that count.",
            "After processing every element, the output array is fully sorted.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "After the cumulative-count step, count[v] correctly represents the number of elements ≤ v, which equals the index (1-indexed) of the last position any element with value v should occupy in sorted order. Processing the input right-to-left and decrementing count[v] after each placement assigns each occurrence of v to a unique, correctly-ordered slot — and because later (rightward) occurrences are placed first into the highest available slot, earlier occurrences end up in lower slots, preserving their original relative order and making the sort stable.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid countingSort(vector<int>& arr, int k) {\n    vector<int> count(k + 1, 0);\n    vector<int> output(arr.size());\n\n    for (int x : arr) count[x]++;\n    for (int i = 1; i <= k; i++) count[i] += count[i - 1];\n    for (int i = arr.size() - 1; i >= 0; i--) {\n        output[--count[arr[i]]] = arr[i];\n    }\n    arr = output;\n}\n\nint main() {\n    vector<int> arr = {4, 2, 2, 8, 3, 3, 1};\n    int k = *max_element(arr.begin(), arr.end());\n    countingSort(arr, k);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def counting_sort(arr, k):\n    count = [0] * (k + 1)\n    output = [0] * len(arr)\n\n    for x in arr: count[x] += 1\n    for i in range(1, k + 1): count[i] += count[i - 1]\n    for i in range(len(arr) - 1, -1, -1):\n        count[arr[i]] -= 1\n        output[count[arr[i]]] = arr[i]\n    return output\n\nif __name__ == "__main__":\n    arr = [4, 2, 2, 8, 3, 3, 1]\n    k = max(arr)\n    arr = counting_sort(arr, k)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static int[] countingSort(int[] arr, int k) {\n        int[] count = new int[k + 1];\n        int[] output = new int[arr.length];\n\n        for (int x : arr) count[x]++;\n        for (int i = 1; i <= k; i++) count[i] += count[i - 1];\n        for (int i = arr.length - 1; i >= 0; i--)\n            output[--count[arr[i]]] = arr[i];\n        return output;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {4, 2, 2, 8, 3, 3, 1};\n        int k = Arrays.stream(arr).max().getAsInt();\n        arr = countingSort(arr, k);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function countingSort(arr, k) {\n    const count = new Array(k + 1).fill(0);\n    const output = new Array(arr.length);\n\n    for (const x of arr) count[x]++;\n    for (let i = 1; i <= k; i++) count[i] += count[i - 1];\n    for (let i = arr.length - 1; i >= 0; i--)\n        output[--count[arr[i]]] = arr[i];\n    return output;\n}\n\nconst arr = [4, 2, 2, 8, 3, 3, 1];\nconst k = Math.max(...arr);\nconst sorted = countingSort(arr, k);\nconsole.log("Sorted:", sorted);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nvoid countingSort(int* arr, int n, int k) {\n    int* count = (int*)calloc(k + 1, sizeof(int));\n    int* output = (int*)malloc(n * sizeof(int));\n\n    for (int i = 0; i < n; i++) count[arr[i]]++;\n    for (int i = 1; i <= k; i++) count[i] += count[i - 1];\n    for (int i = n - 1; i >= 0; i--)\n        output[--count[arr[i]]] = arr[i];\n    memcpy(arr, output, n * sizeof(int));\n    free(count); free(output);\n}\n\nint main() {\n    int arr[] = {4, 2, 2, 8, 3, 3, 1};\n    int n = sizeof(arr)/sizeof(arr[0]), k = 0;\n    for (int i = 0; i < n; i++) if (arr[i] > k) k = arr[i];\n    countingSort(arr, n, k);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[] CountingSort(int[] arr, int k) {\n        int[] count = new int[k + 1];\n        int[] output = new int[arr.Length];\n\n        foreach (int x in arr) count[x]++;\n        for (int i = 1; i <= k; i++) count[i] += count[i - 1];\n        for (int i = arr.Length - 1; i >= 0; i--)\n            output[--count[arr[i]]] = arr[i];\n        return output;\n    }\n\n    static void Main() {\n        int[] arr = {4, 2, 2, 8, 3, 3, 1};\n        int k = 0;\n        foreach (int x in arr) if (x > k) k = x;\n        arr = CountingSort(arr, k);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func countingSort(_ arr: [Int], _ k: Int) -> [Int] {\n    var count = Array(repeating: 0, count: k + 1)\n    var output = Array(repeating: 0, count: arr.count)\n\n    for x in arr { count[x] += 1 }\n    for i in 1...k { count[i] += count[i - 1] }\n    for i in stride(from: arr.count - 1, through: 0, by: -1) {\n        count[arr[i]] -= 1\n        output[count[arr[i]]] = arr[i]\n    }\n    return output\n}\n\nlet arr = [4, 2, 2, 8, 3, 3, 1]\nlet k = arr.max()!\nlet sorted = countingSort(arr, k)\nprint("Sorted: \\(sorted)")',
        kotlin:
          'fun countingSort(arr: IntArray, k: Int): IntArray {\n    val count = IntArray(k + 1)\n    val output = IntArray(arr.size)\n\n    for (x in arr) count[x]++\n    for (i in 1..k) count[i] += count[i - 1]\n    for (i in arr.indices.reversed()) {\n        count[arr[i]]--\n        output[count[arr[i]]] = arr[i]\n    }\n    return output\n}\n\nfun main() {\n    val arr = intArrayOf(4, 2, 2, 8, 3, 3, 1)\n    val k = arr.max()!!\n    val sorted = countingSort(arr, k)\n    println("Sorted: ${sorted.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def countingSort(arr: Array[Int], k: Int): Array[Int] = {\n        val count = new Array[Int](k + 1)\n        val output = new Array[Int](arr.length)\n\n        for (x <- arr) count(x) += 1\n        for (i <- 1 to k) count(i) += count(i - 1)\n        for (i <- arr.length - 1 to 0 by -1) {\n            count(arr(i)) -= 1\n            output(count(arr(i))) = arr(i)\n        }\n        output\n    }\n\n    val arr = Array(4, 2, 2, 8, 3, 3, 1)\n    val k = arr.max\n    val sorted = countingSort(arr, k)\n    println(s"Sorted: ${sorted.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc countingSort(arr []int, k int) []int {\n    count := make([]int, k+1)\n    output := make([]int, len(arr))\n\n    for _, x := range arr { count[x]++ }\n    for i := 1; i <= k; i++ { count[i] += count[i-1] }\n    for i := len(arr) - 1; i >= 0; i-- {\n        count[arr[i]]--\n        output[count[arr[i]]] = arr[i]\n    }\n    return output\n}\n\nfunc main() {\n    arr := []int{4, 2, 2, 8, 3, 3, 1}\n    k := 0\n    for _, x := range arr { if x > k { k = x } }\n    sorted := countingSort(arr, k)\n    fmt.Println("Sorted:", sorted)\n}',
        rust: 'fn counting_sort(arr: &Vec<i32>, k: usize) -> Vec<i32> {\n    let mut count = vec![0i32; k + 1];\n    let mut output = vec![0i32; arr.len()];\n\n    for &x in arr { count[x as usize] += 1; }\n    for i in 1..=k { count[i] += count[i - 1]; }\n    for i in (0..arr.len()).rev() {\n        count[arr[i] as usize] -= 1;\n        output[count[arr[i] as usize] as usize] = arr[i];\n    }\n    output\n}\n\nfn main() {\n    let arr = vec![4, 2, 2, 8, 3, 3, 1];\n    let k = *arr.iter().max().unwrap() as usize;\n    let sorted = counting_sort(&arr, k);\n    println!("Sorted: {:?}", sorted);\n}',
      },
    },
    {
      name: "Radix Sort",
      href: "/algorithms/sorting/radix-sort",
      type: "Medium",
      related: [
        {
          name: "Counting Sort",
          href: "/algorithms/sorting/counting-sort",
        },
        {
          name: "Bucket Sort",
          href: "/algorithms/sorting/bucket-sort",
        },
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Bit Manipulation",
          href: "/algorithms/bit_manipulation/counting-bits",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Radix Sort",
        },
        {
          tag: "p",
          text: "Radix Sort sorts integers (or fixed-length strings) by processing individual digits, from least-significant digit (LSD) to most-significant digit (MSD), using a stable sub-sort — almost always Counting Sort — at each digit position. After processing all d digits, the array is fully sorted.",
        },
        {
          tag: "p",
          text: "It is another non-comparison sort, and its runtime O(d(n + k)) can beat O(n log n) when d (the number of digits) is small relative to log n — for example, sorting 32-bit integers takes at most a handful of passes regardless of how many billions of elements there are, as long as a sensible base/radix is chosen.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable, as long as the underlying digit sort (Counting Sort) is stable — this is essential, since LSD radix sort relies on stability across passes",
            "Not in-place — inherits Counting Sort's O(n + k) auxiliary space per pass",
            "Performs best when the key's bit-length/digit-count is small and fixed (fixed-width integers, fixed-length strings)",
            "Choice of base (radix) trades off number of passes (d) against per-pass cost (k) — base 256 (byte-wise) is common for integer sorting",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Radix Sort is the standard choice for sorting large arrays of fixed-width integers (IDs, IP addresses, fixed-length strings) where it reliably beats comparison sorts in practice.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(d(n + k))",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(d(n + k))",
          },
          {
            tag: "p",
            text: "Radix Sort always performs exactly d full passes regardless of input order — each pass runs a complete Counting Sort over all n elements, so there is no early-exit shortcut for already-sorted data.",
          },
          {
            tag: "ul",
            items: [
              "d = number of digits in the chosen base/radix representation of the largest key",
              "Each pass: O(n + k) for the underlying Counting Sort, where k is the radix (digit range, e.g. 10 or 256)",
              "Total: d × O(n + k) = O(d(n + k)), unconditionally",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(d(n + k))",
          },
          {
            tag: "p",
            text: "Like Counting Sort, every pass of Radix Sort performs the exact same fixed sequence of operations regardless of key value distribution, so there's no meaningful difference between average and worst case.",
          },
          {
            tag: "ul",
            items: [
              "Every digit position is processed with an identical-cost Counting Sort pass: O(n + k) each",
              "d such passes: O(d(n + k))",
              "When d and k are treated as constants (e.g. fixed 32-bit integers, base 256 → d = 4), this simplifies to O(n) — linear time",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(d(n + k))",
          },
          {
            tag: "p",
            text: "There is no adversarial input arrangement that increases Radix Sort's cost beyond its standard bound, since every digit pass does fixed O(n + k) work regardless of value order.",
          },
          {
            tag: "ul",
            items: [
              "Worst case equals best case equals average case: O(d(n + k))",
              "The only way to increase total cost is to increase d (more digits, e.g. larger keys) or k (a larger radix/base), both of which are problem parameters, not properties of input ordering",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n + k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Each digit pass reuses the same Counting Sort machinery: a count array of size k (the radix) and an output array of size n, both reallocated or reused per pass.",
          },
          {
            tag: "ul",
            items: ["Count array per pass: O(k)", "Output array per pass: O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Memory usage per pass is fixed by n and k, and passes can reuse the same buffers, so total space doesn't multiply by d — it stays O(n + k) regardless of how many digit passes run.",
          },
          {
            tag: "ul",
            items: [
              "Buffers are reused across the d passes rather than allocated d times, so space stays O(n + k), not O(d(n + k))",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "No input increases space beyond the reusable count and output buffers shared across all digit passes.",
          },
          {
            tag: "ul",
            items: [
              "O(n) output buffer + O(k) count buffer, reused per digit pass — O(n + k) total regardless of d",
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
          text: "LSD (least-significant-digit-first) Radix Sort for non-negative integers:",
        },
        {
          tag: "code",
          language: "text",
          text: "function radixSort(arr):\n    maxVal ← maximum element in arr\n    exp    ← 1                       // current digit place: 1, 10, 100, ...\n\n    while maxVal / exp > 0:\n        countingSortByDigit(arr, exp)\n        exp ← exp * 10\n\nfunction countingSortByDigit(arr, exp):\n    n      ← length(arr)\n    output ← array of size n\n    count  ← array of size 10, all zero\n\n    for x in arr:\n        digit ← (x / exp) mod 10\n        count[digit] ← count[digit] + 1\n\n    for i from 1 to 9:\n        count[i] ← count[i] + count[i − 1]\n\n    for i from n − 1 down to 0:\n        digit ← (arr[i] / exp) mod 10\n        count[digit] ← count[digit] − 1\n        output[count[digit]] ← arr[i]\n\n    copy output back into arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Find the maximum value to determine how many digit positions (d) need processing.",
            "For each digit position, starting from the ones place (exp = 1) and moving toward more significant digits, run a stable Counting Sort keyed on just that digit.",
            "Because Counting Sort is stable, elements that tie on the current digit retain their relative order from the previous (less significant) pass.",
            "After processing the most significant digit, the array is fully sorted — the cumulative effect of d stable sorts, each refining the order established by the previous pass.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Correctness rests on a key claim: after sorting by digit position i (using a stable sort and considering only digits 0..i), the array is correctly sorted with respect to the number formed by digits 0..i, with ties broken by original input order. By induction on i, once digit position d−1 (the most significant) is processed, the array is sorted by the full numeric value, since every more-significant digit dominates the comparison and stability preserves the correct tie-breaking established by all the less-significant passes before it.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid countingSortByDigit(vector<int>& arr, int exp) {\n    int n = arr.size();\n    vector<int> output(n), count(10, 0);\n    for (int x : arr) count[(x / exp) % 10]++;\n    for (int i = 1; i < 10; i++) count[i] += count[i - 1];\n    for (int i = n - 1; i >= 0; i--) {\n        int digit = (arr[i] / exp) % 10;\n        output[--count[digit]] = arr[i];\n    }\n    arr = output;\n}\n\nvoid radixSort(vector<int>& arr) {\n    int maxVal = *max_element(arr.begin(), arr.end());\n    for (int exp = 1; maxVal / exp > 0; exp *= 10)\n        countingSortByDigit(arr, exp);\n}\n\nint main() {\n    vector<int> arr = {170, 45, 75, 90, 802, 24, 2, 66};\n    radixSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def counting_sort_by_digit(arr, exp):\n    n = len(arr)\n    output = [0] * n\n    count = [0] * 10\n    for x in arr: count[(x // exp) % 10] += 1\n    for i in range(1, 10): count[i] += count[i - 1]\n    for i in range(n - 1, -1, -1):\n        digit = (arr[i] // exp) % 10\n        count[digit] -= 1\n        output[count[digit]] = arr[i]\n    for i in range(n): arr[i] = output[i]\n\ndef radix_sort(arr):\n    max_val = max(arr)\n    exp = 1\n    while max_val // exp > 0:\n        counting_sort_by_digit(arr, exp)\n        exp *= 10\n\nif __name__ == "__main__":\n    arr = [170, 45, 75, 90, 802, 24, 2, 66]\n    radix_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static void countingSortByDigit(int[] arr, int exp) {\n        int n = arr.length;\n        int[] output = new int[n], count = new int[10];\n        for (int x : arr) count[(x / exp) % 10]++;\n        for (int i = 1; i < 10; i++) count[i] += count[i - 1];\n        for (int i = n - 1; i >= 0; i--) {\n            int digit = (arr[i] / exp) % 10;\n            output[--count[digit]] = arr[i];\n        }\n        System.arraycopy(output, 0, arr, 0, n);\n    }\n\n    static void radixSort(int[] arr) {\n        int maxVal = Arrays.stream(arr).max().getAsInt();\n        for (int exp = 1; maxVal / exp > 0; exp *= 10)\n            countingSortByDigit(arr, exp);\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {170, 45, 75, 90, 802, 24, 2, 66};\n        radixSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function countingSortByDigit(arr, exp) {\n    const n = arr.length;\n    const output = new Array(n), count = new Array(10).fill(0);\n    for (const x of arr) count[Math.floor(x / exp) % 10]++;\n    for (let i = 1; i < 10; i++) count[i] += count[i - 1];\n    for (let i = n - 1; i >= 0; i--) {\n        const digit = Math.floor(arr[i] / exp) % 10;\n        output[--count[digit]] = arr[i];\n    }\n    for (let i = 0; i < n; i++) arr[i] = output[i];\n}\n\nfunction radixSort(arr) {\n    const maxVal = Math.max(...arr);\n    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10)\n        countingSortByDigit(arr, exp);\n}\n\nconst arr = [170, 45, 75, 90, 802, 24, 2, 66];\nradixSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nvoid countingSortByDigit(int* arr, int n, int exp) {\n    int* output = (int*)malloc(n * sizeof(int));\n    int count[10] = {0};\n    for (int i = 0; i < n; i++) count[(arr[i] / exp) % 10]++;\n    for (int i = 1; i < 10; i++) count[i] += count[i - 1];\n    for (int i = n - 1; i >= 0; i--) {\n        int digit = (arr[i] / exp) % 10;\n        output[--count[digit]] = arr[i];\n    }\n    memcpy(arr, output, n * sizeof(int));\n    free(output);\n}\n\nvoid radixSort(int* arr, int n) {\n    int maxVal = arr[0];\n    for (int i = 1; i < n; i++) if (arr[i] > maxVal) maxVal = arr[i];\n    for (int exp = 1; maxVal / exp > 0; exp *= 10)\n        countingSortByDigit(arr, n, exp);\n}\n\nint main() {\n    int arr[] = {170, 45, 75, 90, 802, 24, 2, 66};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    radixSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void CountingSortByDigit(int[] arr, int exp) {\n        int n = arr.Length;\n        int[] output = new int[n], count = new int[10];\n        foreach (int x in arr) count[(x / exp) % 10]++;\n        for (int i = 1; i < 10; i++) count[i] += count[i - 1];\n        for (int i = n - 1; i >= 0; i--) {\n            int digit = (arr[i] / exp) % 10;\n            output[--count[digit]] = arr[i];\n        }\n        Array.Copy(output, arr, n);\n    }\n\n    static void RadixSort(int[] arr) {\n        int maxVal = 0;\n        foreach (int x in arr) if (x > maxVal) maxVal = x;\n        for (int exp = 1; maxVal / exp > 0; exp *= 10)\n            CountingSortByDigit(arr, exp);\n    }\n\n    static void Main() {\n        int[] arr = {170, 45, 75, 90, 802, 24, 2, 66};\n        RadixSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func countingSortByDigit(_ arr: inout [Int], _ exp: Int) {\n    let n = arr.count\n    var output = Array(repeating: 0, count: n)\n    var count = Array(repeating: 0, count: 10)\n    for x in arr { count[(x / exp) % 10] += 1 }\n    for i in 1..<10 { count[i] += count[i - 1] }\n    for i in stride(from: n - 1, through: 0, by: -1) {\n        let digit = (arr[i] / exp) % 10\n        count[digit] -= 1\n        output[count[digit]] = arr[i]\n    }\n    arr = output\n}\n\nfunc radixSort(_ arr: inout [Int]) {\n    let maxVal = arr.max()!\n    var exp = 1\n    while maxVal / exp > 0 {\n        countingSortByDigit(&arr, exp)\n        exp *= 10\n    }\n}\n\nvar arr = [170, 45, 75, 90, 802, 24, 2, 66]\nradixSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun countingSortByDigit(arr: IntArray, exp: Int) {\n    val n = arr.size\n    val output = IntArray(n)\n    val count = IntArray(10)\n    for (x in arr) count[(x / exp) % 10]++\n    for (i in 1..9) count[i] += count[i - 1]\n    for (i in n - 1 downTo 0) {\n        val digit = (arr[i] / exp) % 10\n        count[digit]--\n        output[count[digit]] = arr[i]\n    }\n    output.copyInto(arr)\n}\n\nfun radixSort(arr: IntArray) {\n    val maxVal = arr.max()!!\n    var exp = 1\n    while (maxVal / exp > 0) {\n        countingSortByDigit(arr, exp)\n        exp *= 10\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(170, 45, 75, 90, 802, 24, 2, 66)\n    radixSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def countingSortByDigit(arr: Array[Int], exp: Int): Unit = {\n        val n = arr.length\n        val output = new Array[Int](n)\n        val count = new Array[Int](10)\n        for (x <- arr) count((x / exp) % 10) += 1\n        for (i <- 1 until 10) count(i) += count(i - 1)\n        for (i <- n - 1 to 0 by -1) {\n            val digit = (arr(i) / exp) % 10\n            count(digit) -= 1\n            output(count(digit)) = arr(i)\n        }\n        output.copyToArray(arr)\n    }\n\n    def radixSort(arr: Array[Int]): Unit = {\n        val maxVal = arr.max\n        var exp = 1\n        while (maxVal / exp > 0) {\n            countingSortByDigit(arr, exp)\n            exp *= 10\n        }\n    }\n\n    val arr = Array(170, 45, 75, 90, 802, 24, 2, 66)\n    radixSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc countingSortByDigit(arr []int, exp int) {\n    n := len(arr)\n    output := make([]int, n)\n    count := make([]int, 10)\n    for _, x := range arr { count[(x/exp)%10]++ }\n    for i := 1; i < 10; i++ { count[i] += count[i-1] }\n    for i := n - 1; i >= 0; i-- {\n        digit := (arr[i] / exp) % 10\n        count[digit]--\n        output[count[digit]] = arr[i]\n    }\n    copy(arr, output)\n}\n\nfunc radixSort(arr []int) {\n    maxVal := arr[0]\n    for _, x := range arr { if x > maxVal { maxVal = x } }\n    for exp := 1; maxVal/exp > 0; exp *= 10 {\n        countingSortByDigit(arr, exp)\n    }\n}\n\nfunc main() {\n    arr := []int{170, 45, 75, 90, 802, 24, 2, 66}\n    radixSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn counting_sort_by_digit(arr: &mut Vec<i32>, exp: i32) {\n    let n = arr.len();\n    let mut output = vec![0i32; n];\n    let mut count = vec![0usize; 10];\n    for &x in arr.iter() { count[((x / exp) % 10) as usize] += 1; }\n    for i in 1..10 { count[i] += count[i - 1]; }\n    for i in (0..n).rev() {\n        let digit = ((arr[i] / exp) % 10) as usize;\n        count[digit] -= 1;\n        output[count[digit]] = arr[i];\n    }\n    arr.clone_from_slice(&output);\n}\n\nfn radix_sort(arr: &mut Vec<i32>) {\n    let max_val = *arr.iter().max().unwrap();\n    let mut exp = 1;\n    while max_val / exp > 0 {\n        counting_sort_by_digit(arr, exp);\n        exp *= 10;\n    }\n}\n\nfn main() {\n    let mut arr = vec![170, 45, 75, 90, 802, 24, 2, 66];\n    radix_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Bucket Sort",
      href: "/algorithms/sorting/bucket-sort",
      type: "Medium",
      related: [
        {
          name: "Counting Sort",
          href: "/algorithms/sorting/counting-sort",
        },
        {
          name: "Radix Sort",
          href: "/algorithms/sorting/radix-sort",
        },
        {
          name: "Top K Frequent Elements",
          href: "/algorithms/heap/top-k-frequent",
        },
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Bucket Sort",
        },
        {
          tag: "p",
          text: "Bucket Sort distributes elements into a number of 'buckets' based on their value range, sorts each bucket individually (typically with Insertion Sort, since buckets are expected to be small), and then concatenates the sorted buckets in order to produce the final sorted array.",
        },
        {
          tag: "p",
          text: "It achieves linear expected time when the input is uniformly distributed across a known range — each bucket then receives roughly n/k elements, so sorting all buckets costs O(n) total instead of O(n log n). It degrades to O(n²) if all elements land in a single bucket (e.g. highly skewed or clustered data), making the bucket boundary strategy critical to its performance.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable, as long as the per-bucket sort used is stable (e.g. Insertion Sort)",
            "Not in-place — requires O(n + k) auxiliary space for the buckets",
            "Best suited to uniformly distributed floating-point or numeric data over a known range",
            "Performance is highly sensitive to the distribution of input values relative to the chosen bucket boundaries",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Bucket Sort assumes you know enough about the input distribution to choose sensible bucket ranges — for unknown or adversarial distributions, a comparison sort with a guaranteed bound is safer.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n + k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n + k)",
          },
          {
            tag: "p",
            text: "When input is uniformly distributed across the bucket ranges, each of the k buckets receives roughly n/k elements, and sorting each small bucket with Insertion Sort is fast since bucket sizes are small.",
          },
          {
            tag: "ul",
            items: [
              "Distributing n elements into k buckets: O(n)",
              "Sorting each bucket (expected size n/k) with Insertion Sort: O((n/k)²) per bucket on average, but since buckets are small this stays near-linear in aggregate",
              "Concatenating all k buckets: O(n + k)",
              "Total expected: O(n + k)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n + k)",
          },
          {
            tag: "p",
            text: "For a reasonably uniform distribution, the expected total cost across all buckets remains linear because the sum of squared bucket sizes is minimised when sizes are balanced — a standard result from the analysis of hashing-with-chaining, which Bucket Sort closely resembles.",
          },
          {
            tag: "ul",
            items: [
              "Expected per-bucket size: n/k, giving expected per-bucket sort cost of O((n/k)²)",
              "Summed across k buckets: k × O((n/k)²) = O(n²/k), which is O(n) when k is chosen proportional to n",
              "Total average case: O(n + k)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "If the input distribution is highly skewed and every element lands in the same single bucket, that one bucket must be sorted with Insertion Sort over all n elements, degenerating to the same worst case as plain Insertion Sort.",
          },
          {
            tag: "ul",
            items: [
              "All n elements in one bucket → Insertion Sort on n elements: O(n²)",
              "The remaining k − 1 buckets are empty and cost nothing",
              "This worst case can be mitigated by choosing bucket boundaries adaptively based on the actual data distribution rather than fixed a priori",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n + k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Every element is copied into exactly one bucket, and k bucket containers must be allocated regardless of how the data ends up distributed.",
          },
          {
            tag: "ul",
            items: ["n elements total across all buckets: O(n)", "k bucket containers: O(k)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by n (total elements) and k (number of buckets), regardless of how evenly the elements are distributed among them.",
          },
          {
            tag: "ul",
            items: [
              "Same O(n + k) bound holds for any distribution, since total element count and bucket count don't change",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n + k)",
          },
          {
            tag: "p",
            text: "Even in the degenerate single-bucket case, total space is unchanged — one bucket simply holds all n elements instead of them being spread out.",
          },
          {
            tag: "ul",
            items: [
              "O(n) for element storage (concentrated or spread) + O(k) for bucket containers — space bound doesn't change even though time degrades",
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
          text: "Bucket Sort for floating-point values uniformly distributed in [0, 1):",
        },
        {
          tag: "code",
          language: "text",
          text: "function bucketSort(arr):\n    n ← length(arr)\n    buckets ← array of n empty lists\n\n    // Step 1: distribute elements into buckets\n    for x in arr:\n        bucketIndex ← floor(x * n)\n        append x to buckets[bucketIndex]\n\n    // Step 2: sort each bucket individually\n    for each bucket in buckets:\n        insertionSort(bucket)\n\n    // Step 3: concatenate buckets in order\n    result ← empty array\n    for each bucket in buckets:\n        append all elements of bucket to result\n\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Create n empty buckets, each responsible for a sub-range of the overall value range.",
            "Map each input element to a bucket index based on its value (here, x * n for values uniformly in [0,1)) — elements with similar values land in the same or adjacent buckets.",
            "Sort each bucket individually with a simple algorithm like Insertion Sort, which is efficient because buckets are expected to be small.",
            "Concatenate the sorted buckets in index order — since bucket 0 holds the smallest range and bucket n−1 the largest, the concatenation is already globally sorted.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Correctness depends on two facts: first, the bucket-index function must be monotonic — if x < y then x's bucket index is ≤ y's bucket index, ensuring no element in an earlier bucket is ever greater than an element in a later bucket. Second, each bucket is independently sorted before concatenation. Together, these guarantee that concatenating the buckets in order produces a fully sorted array, since within-bucket order is correct (by the bucket's own sort) and across-bucket order is correct (by the monotonic mapping).",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid bucketSort(vector<float>& arr) {\n    int n = arr.size();\n    vector<vector<float>> buckets(n);\n\n    for (float x : arr)\n        buckets[(int)(x * n)].push_back(x);\n\n    for (auto& bucket : buckets)\n        sort(bucket.begin(), bucket.end());\n\n    int idx = 0;\n    for (auto& bucket : buckets)\n        for (float x : bucket)\n            arr[idx++] = x;\n}\n\nint main() {\n    vector<float> arr = {0.897f, 0.565f, 0.656f, 0.1234f, 0.665f, 0.3434f};\n    bucketSort(arr);\n    cout << "Sorted: ";\n    for (float x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def insertion_sort_bucket(bucket):\n    for i in range(1, len(bucket)):\n        key = bucket[i]; j = i - 1\n        while j >= 0 and bucket[j] > key:\n            bucket[j + 1] = bucket[j]; j -= 1\n        bucket[j + 1] = key\n\ndef bucket_sort(arr):\n    n = len(arr)\n    buckets = [[] for _ in range(n)]\n    for x in arr:\n        buckets[int(x * n)].append(x)\n    for bucket in buckets:\n        insertion_sort_bucket(bucket)\n    result = []\n    for bucket in buckets:\n        result.extend(bucket)\n    return result\n\nif __name__ == "__main__":\n    arr = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]\n    arr = bucket_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.*;\n\npublic class Main {\n    static void bucketSort(float[] arr) {\n        int n = arr.length;\n        List<List<Float>> buckets = new ArrayList<>();\n        for (int i = 0; i < n; i++) buckets.add(new ArrayList<>());\n\n        for (float x : arr) buckets.get((int)(x * n)).add(x);\n        for (List<Float> bucket : buckets) Collections.sort(bucket);\n\n        int idx = 0;\n        for (List<Float> bucket : buckets)\n            for (float x : bucket) arr[idx++] = x;\n    }\n\n    public static void main(String[] args) {\n        float[] arr = {0.897f, 0.565f, 0.656f, 0.1234f, 0.665f, 0.3434f};\n        bucketSort(arr);\n        System.out.print("Sorted: ");\n        for (float x : arr) System.out.print(x + " ");\n        System.out.println();\n    }\n}',
        js: 'function bucketSort(arr) {\n    const n = arr.length;\n    const buckets = Array.from({length: n}, () => []);\n\n    for (const x of arr) buckets[Math.floor(x * n)].push(x);\n    for (const bucket of buckets) bucket.sort((a, b) => a - b);\n\n    return buckets.flat();\n}\n\nconst arr = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434];\nconst sorted = bucketSort(arr);\nconsole.log("Sorted:", sorted);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct Node { float val; struct Node* next; } Node;\n\nvoid insertSorted(Node** head, float val) {\n    Node* newNode = (Node*)malloc(sizeof(Node));\n    newNode->val = val; newNode->next = NULL;\n    if (!*head || (*head)->val >= val) { newNode->next = *head; *head = newNode; return; }\n    Node* curr = *head;\n    while (curr->next && curr->next->val < val) curr = curr->next;\n    newNode->next = curr->next; curr->next = newNode;\n}\n\nvoid bucketSort(float* arr, int n) {\n    Node** buckets = (Node**)calloc(n, sizeof(Node*));\n    for (int i = 0; i < n; i++) insertSorted(&buckets[(int)(arr[i] * n)], arr[i]);\n    int idx = 0;\n    for (int i = 0; i < n; i++) {\n        Node* curr = buckets[i];\n        while (curr) { arr[idx++] = curr->val; Node* tmp = curr; curr = curr->next; free(tmp); }\n    }\n    free(buckets);\n}\n\nint main() {\n    float arr[] = {0.897f, 0.565f, 0.656f, 0.1234f, 0.665f, 0.3434f};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    bucketSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%.4f ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static float[] BucketSort(float[] arr) {\n        int n = arr.Length;\n        var buckets = new List<float>[n];\n        for (int i = 0; i < n; i++) buckets[i] = new List<float>();\n\n        foreach (float x in arr) buckets[(int)(x * n)].Add(x);\n        foreach (var bucket in buckets) bucket.Sort();\n\n        var result = new List<float>();\n        foreach (var bucket in buckets) result.AddRange(bucket);\n        return result.ToArray();\n    }\n\n    static void Main() {\n        float[] arr = {0.897f, 0.565f, 0.656f, 0.1234f, 0.665f, 0.3434f};\n        arr = BucketSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func bucketSort(_ arr: [Double]) -> [Double] {\n    let n = arr.count\n    var buckets = Array(repeating: [Double](), count: n)\n\n    for x in arr { buckets[Int(x * Double(n))].append(x) }\n    for i in 0..<n { buckets[i].sort() }\n\n    return buckets.flatMap { $0 }\n}\n\nlet arr = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]\nlet sorted = bucketSort(arr)\nprint("Sorted: \\(sorted)")',
        kotlin:
          'fun bucketSort(arr: FloatArray): FloatArray {\n    val n = arr.size\n    val buckets = Array(n) { mutableListOf<Float>() }\n\n    for (x in arr) buckets[(x * n).toInt()].add(x)\n    for (bucket in buckets) bucket.sort()\n\n    return buckets.flatMap { it }.toFloatArray()\n}\n\nfun main() {\n    val arr = floatArrayOf(0.897f, 0.565f, 0.656f, 0.1234f, 0.665f, 0.3434f)\n    val sorted = bucketSort(arr)\n    println("Sorted: ${sorted.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def bucketSort(arr: Array[Double]): Array[Double] = {\n        val n = arr.length\n        val buckets = Array.fill(n)(scala.collection.mutable.ArrayBuffer[Double]())\n        for (x <- arr) buckets((x * n).toInt) += x\n        for (b <- buckets) b.sortInPlace()\n        buckets.flatMap(identity)\n    }\n\n    val arr = Array(0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434)\n    val sorted = bucketSort(arr)\n    println(s"Sorted: ${sorted.mkString(", ")}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\nfunc bucketSort(arr []float64) []float64 {\n    n := len(arr)\n    buckets := make([][]float64, n)\n    for i := range buckets { buckets[i] = []float64{} }\n\n    for _, x := range arr { idx := int(x * float64(n)); buckets[idx] = append(buckets[idx], x) }\n    for i := range buckets { sort.Float64s(buckets[i]) }\n\n    result := []float64{}\n    for _, b := range buckets { result = append(result, b...) }\n    return result\n}\n\nfunc main() {\n    arr := []float64{0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434}\n    sorted := bucketSort(arr)\n    fmt.Println("Sorted:", sorted)\n}',
        rust: 'fn bucket_sort(arr: Vec<f64>) -> Vec<f64> {\n    let n = arr.len();\n    let mut buckets: Vec<Vec<f64>> = vec![vec![]; n];\n\n    for &x in &arr {\n        let idx = (x * n as f64) as usize;\n        let idx = idx.min(n - 1);\n        buckets[idx].push(x);\n    }\n    for bucket in &mut buckets { bucket.sort_by(|a, b| a.partial_cmp(b).unwrap()); }\n\n    buckets.into_iter().flatten().collect()\n}\n\nfn main() {\n    let arr = vec![0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434];\n    let sorted = bucket_sort(arr);\n    println!("Sorted: {:?}", sorted);\n}',
      },
    },
    {
      name: "Shell Sort",
      href: "/algorithms/sorting/shell-sort",
      type: "Medium",
      related: [
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
        {
          name: "Bubble Sort",
          href: "/algorithms/sorting/bubble-sort",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Heap Sort",
          href: "/algorithms/sorting/heap-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Shell Sort",
        },
        {
          tag: "p",
          text: "Shell Sort, invented by Donald Shell in 1959, is a generalisation of Insertion Sort that first sorts elements far apart from each other (using a large 'gap'), then progressively reduces the gap, sorting closer and closer pairs, until a final gap of 1 performs an ordinary Insertion Sort — but on data that's already nearly sorted, making that final pass very fast.",
        },
        {
          tag: "p",
          text: "Its purpose is to fix Insertion Sort's biggest weakness: small out-of-place elements near the end of the array normally require many small shifts to reach their correct position. Sorting with a large gap first lets such elements move long distances in a single comparison-swap, dramatically reducing the total shifting work needed by the time the gap reaches 1.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Not stable — elements can be compared and swapped across different gap-sequence sub-arrays, potentially reordering equal elements",
            "In-place — O(1) auxiliary space",
            "Performance is highly dependent on the chosen gap sequence — the original Shell sequence (n/2, n/4, ..., 1) gives O(n²) worst case, but better sequences (Hibbard, Sedgewick, Knuth) achieve as left as O(n^(4/3)) or O(n log² n)",
            "A genuinely practical middle ground between simple O(n²) sorts and complex O(n log n) sorts for medium-sized arrays",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Shell Sort's exact complexity is one of the few sorting algorithms whose tight worst-case bound is still an open or sequence-dependent question — the bound quoted depends entirely on which gap sequence is used.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log² n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n)",
          },
          {
            tag: "p",
            text: "On already-sorted input, each gapped Insertion Sort pass requires only a single comparison per element (just like ordinary Insertion Sort's best case), and there are O(log n) gap passes with a well-chosen sequence.",
          },
          {
            tag: "ul",
            items: [
              "Each of the O(log n) gap passes does O(n) work in the best case (one comparison per element, no shifts)",
              "Total: O(n) per pass × O(log n) passes = O(n log n)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n log² n)",
          },
          {
            tag: "p",
            text: "With Shell's original gap sequence (halving each time: n/2, n/4, ..., 1), empirical and theoretical analysis gives an average case around O(n^1.5) to O(n log² n) depending on the exact sequence — better gap sequences (e.g. Sedgewick's) tighten this further.",
          },
          {
            tag: "ul",
            items: [
              "O(log n) gap passes using the halving sequence",
              "Each pass costs more than O(n) on average since gapped sub-arrays aren't fully sorted yet, but substantially less than a full O(n²) Insertion Sort because most large-distance inversions were already resolved by earlier, larger-gap passes",
              "Commonly cited average bound: O(n log² n) for good gap sequences",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n²)",
          },
          {
            tag: "p",
            text: "With the original Shell gap sequence (powers of 2), certain adversarial inputs can force each gapped pass to do nearly maximal work, giving an O(n²) worst case — better-chosen sequences like Sedgewick's reduce this worst-case bound substantially.",
          },
          {
            tag: "ul",
            items: [
              "Shell's original sequence: proven worst case O(n²)",
              "Hibbard's sequence (2^k − 1): worst case O(n^1.5)",
              "Sedgewick's sequence: worst case O(n^(4/3))",
              "The gap sequence choice is the single biggest lever for improving Shell Sort's worst-case guarantee",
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
            text: "Like Insertion Sort, Shell Sort operates entirely in-place — the gap sequence is either computed on the fly or stored in a small fixed-size array.",
          },
          {
            tag: "ul",
            items: [
              "gap, i, j loop variables — O(1)",
              "Optional precomputed gap sequence array — O(log n), negligible",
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
            text: "Memory usage is identical regardless of input values — it depends only on the (typically small, O(log n)) gap sequence, not on n directly for the working memory.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array proportional to n — same in-place footprint as Insertion Sort",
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
            text: "No input increases memory usage beyond the fixed gap-tracking variables, regardless of how many shifts occur during any given pass.",
          },
          {
            tag: "ul",
            items: ["O(1) extra space, identical to best and average case"],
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
          text: "function shellSort(arr):\n    n ← length(arr)\n    gap ← floor(n / 2)\n\n    while gap > 0:\n        for i from gap to n − 1:\n            temp ← arr[i]\n            j ← i\n\n            while j >= gap and arr[j − gap] > temp:\n                arr[j] ← arr[j − gap]\n                j ← j − gap\n\n            arr[j] ← temp\n\n        gap ← floor(gap / 2)\n\n    return arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Start with a large gap (commonly n/2).",
            "For each gap value, perform an Insertion Sort, but compare and shift elements that are 'gap' positions apart instead of adjacent — this is equivalent to running Insertion Sort independently on 'gap' interleaved sub-arrays.",
            "After completing a full pass at the current gap, halve the gap and repeat.",
            "When the gap finally reaches 1, perform one ordinary Insertion Sort pass — but by this point, the array is already nearly sorted, so this final pass is fast in practice.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Each gapped pass is, by construction, an ordinary Insertion Sort applied independently to 'gap' separate interleaved sub-sequences of the array (indices 0, gap, 2*gap, ...; indices 1, gap+1, 2*gap+1, ...; and so on) — and Insertion Sort is already proven correct for sorting any single sequence. Crucially, the final pass always uses gap = 1, which is a complete, ordinary Insertion Sort over the entire array — and a correct algorithm applied last always produces a correct final result, regardless of how 'pre-sorted' the input already is from earlier passes.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid shellSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int gap = n / 2; gap > 0; gap /= 2) {\n        for (int i = gap; i < n; i++) {\n            int temp = arr[i], j = i;\n            while (j >= gap && arr[j - gap] > temp) {\n                arr[j] = arr[j - gap];\n                j -= gap;\n            }\n            arr[j] = temp;\n        }\n    }\n}\n\nint main() {\n    vector<int> arr = {12, 34, 54, 2, 3};\n    shellSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def shell_sort(arr):\n    n = len(arr)\n    gap = n // 2\n    while gap > 0:\n        for i in range(gap, n):\n            temp = arr[i]; j = i\n            while j >= gap and arr[j - gap] > temp:\n                arr[j] = arr[j - gap]; j -= gap\n            arr[j] = temp\n        gap //= 2\n\nif __name__ == "__main__":\n    arr = [12, 34, 54, 2, 3]\n    shell_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static void shellSort(int[] arr) {\n        int n = arr.length;\n        for (int gap = n / 2; gap > 0; gap /= 2) {\n            for (int i = gap; i < n; i++) {\n                int temp = arr[i], j = i;\n                while (j >= gap && arr[j - gap] > temp) {\n                    arr[j] = arr[j - gap]; j -= gap;\n                }\n                arr[j] = temp;\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {12, 34, 54, 2, 3};\n        shellSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'function shellSort(arr) {\n    const n = arr.length;\n    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {\n        for (let i = gap; i < n; i++) {\n            const temp = arr[i]; let j = i;\n            while (j >= gap && arr[j - gap] > temp) {\n                arr[j] = arr[j - gap]; j -= gap;\n            }\n            arr[j] = temp;\n        }\n    }\n}\n\nconst arr = [12, 34, 54, 2, 3];\nshellSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n\nvoid shellSort(int* arr, int n) {\n    for (int gap = n / 2; gap > 0; gap /= 2) {\n        for (int i = gap; i < n; i++) {\n            int temp = arr[i], j = i;\n            while (j >= gap && arr[j - gap] > temp) {\n                arr[j] = arr[j - gap]; j -= gap;\n            }\n            arr[j] = temp;\n        }\n    }\n}\n\nint main() {\n    int arr[] = {12, 34, 54, 2, 3};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    shellSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static void ShellSort(int[] arr) {\n        int n = arr.Length;\n        for (int gap = n / 2; gap > 0; gap /= 2) {\n            for (int i = gap; i < n; i++) {\n                int temp = arr[i], j = i;\n                while (j >= gap && arr[j - gap] > temp) {\n                    arr[j] = arr[j - gap]; j -= gap;\n                }\n                arr[j] = temp;\n            }\n        }\n    }\n\n    static void Main() {\n        int[] arr = {12, 34, 54, 2, 3};\n        ShellSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'func shellSort(_ arr: inout [Int]) {\n    let n = arr.count\n    var gap = n / 2\n    while gap > 0 {\n        for i in gap..<n {\n            let temp = arr[i]; var j = i\n            while j >= gap && arr[j - gap] > temp {\n                arr[j] = arr[j - gap]; j -= gap\n            }\n            arr[j] = temp\n        }\n        gap /= 2\n    }\n}\n\nvar arr = [12, 34, 54, 2, 3]\nshellSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'fun shellSort(arr: IntArray) {\n    val n = arr.size\n    var gap = n / 2\n    while (gap > 0) {\n        for (i in gap until n) {\n            val temp = arr[i]; var j = i\n            while (j >= gap && arr[j - gap] > temp) {\n                arr[j] = arr[j - gap]; j -= gap\n            }\n            arr[j] = temp\n        }\n        gap /= 2\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(12, 34, 54, 2, 3)\n    shellSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    def shellSort(arr: Array[Int]): Unit = {\n        val n = arr.length\n        var gap = n / 2\n        while (gap > 0) {\n            for (i <- gap until n) {\n                val temp = arr(i); var j = i\n                while (j >= gap && arr(j - gap) > temp) {\n                    arr(j) = arr(j - gap); j -= gap\n                }\n                arr(j) = temp\n            }\n            gap /= 2\n        }\n    }\n\n    val arr = Array(12, 34, 54, 2, 3)\n    shellSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc shellSort(arr []int) {\n    n := len(arr)\n    for gap := n / 2; gap > 0; gap /= 2 {\n        for i := gap; i < n; i++ {\n            temp := arr[i]; j := i\n            for j >= gap && arr[j-gap] > temp {\n                arr[j] = arr[j-gap]; j -= gap\n            }\n            arr[j] = temp\n        }\n    }\n}\n\nfunc main() {\n    arr := []int{12, 34, 54, 2, 3}\n    shellSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn shell_sort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    let mut gap = n / 2;\n    while gap > 0 {\n        for i in gap..n {\n            let temp = arr[i]; let mut j = i;\n            while j >= gap && arr[j - gap] > temp {\n                arr[j] = arr[j - gap]; j -= gap;\n            }\n            arr[j] = temp;\n        }\n        gap /= 2;\n    }\n}\n\nfn main() {\n    let mut arr = vec![12, 34, 54, 2, 3];\n    shell_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Timsort",
      href: "/algorithms/sorting/tim-sort",
      type: "Hard",
      related: [
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
        {
          name: "Introsort",
          href: "/algorithms/sorting/intro-sort",
        },
        {
          name: "Binary Search",
          href: "/algorithms/arrays/binary-search",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Timsort",
        },
        {
          tag: "p",
          text: "Timsort is a hybrid stable sorting algorithm derived from Merge Sort and Insertion Sort, designed by Tim Peters in 2002 for CPython. It is the default sort used by Python's sorted()/list.sort(), Java's Arrays.sort() for objects, and Android's platform sort, because real-world data is rarely random — it usually contains long runs of already-sorted (or reverse-sorted) elements that Timsort exploits directly.",
        },
        {
          tag: "p",
          text: "Timsort identifies naturally occurring ascending or descending 'runs' in the data, extends short runs up to a minimum length using Insertion Sort, then merges runs together using a carefully tuned merge strategy (galloping mode) that adapts based on how lopsided the two runs being merged are.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Stable — critical for sorting by multiple keys in sequence (sort by key2, then stably sort by key1)",
            "Adaptive — runs in O(n) on already-sorted or already-reverse-sorted data, far better than plain Merge Sort's unconditional O(n log n)",
            "Hybrid — uses Insertion Sort for small runs (typically 32–64 elements) where its left overhead beats Merge Sort's overhead",
            "'Galloping mode' accelerates merging when one run is consistently 'winning', using exponential search instead of linear comparison",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Timsort's worst-case O(n log n) guarantee, combined with its excellent real-world performance on partially-sorted data, is why it has become the standard library default in multiple major languages rather than plain Quick Sort or Merge Sort.",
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
            text: "On already fully-sorted (or fully reverse-sorted, which Timsort detects and reverses in O(n)) input, the entire array is identified as a single run, requiring no merging at all.",
          },
          {
            tag: "ul",
            items: [
              "Run detection scans the array once, O(n), and finds it is already one giant ascending run",
              "No merge step is needed since there's only one run",
              "Total: O(n) — dramatically better than plain Merge Sort's unconditional O(n log n)",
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
            text: "For genuinely random data, Timsort behaves like a tuned Merge Sort: it identifies many short runs (extended to a minimum run length via Insertion Sort), then merges them pairwise using a balanced merge strategy.",
          },
          {
            tag: "ul",
            items: [
              "Initial run extension: O(n) total, using Insertion Sort on small chunks (cheap since chunk size is bounded, typically ≤ 64)",
              "Merging follows the same recurrence as Merge Sort: O(n) work per 'level' of merging, O(log n) levels",
              "Total: O(n log n), matching the comparison-sort lower bound",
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
            text: "Timsort's merge strategy uses a 'stack invariant' on run lengths to guarantee balanced merging even on adversarial inputs, preventing the kind of degenerate unbalanced merging that could otherwise blow up the runtime.",
          },
          {
            tag: "ul",
            items: [
              "Merge invariants ensure no merge combines two runs of wildly different size in a way that creates O(n²) behaviour",
              "Worst case matches the proven O(n log n) lower bound for comparison sorts",
              "Galloping mode has its own worst case bounded by the same O(n log n) envelope — it never makes things asymptotically worse than standard merging",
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
            text: "Even with a single run requiring no merging, Timsort allocates a temporary merge buffer up front sized for the worst case it might encounter.",
          },
          {
            tag: "ul",
            items: [
              "Temp merge buffer: up to O(n/2) in the standard implementation",
              "Run-length stack: O(log n) entries",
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
            text: "The merge buffer size scales with the size of the runs being merged, bounded above by O(n) for the final merge of two roughly-equal halves.",
          },
          {
            tag: "ul",
            items: [
              "Temporary buffer for merging: O(n)",
              "Run stack tracking pending merges: O(log n)",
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
            text: "No input increases memory usage beyond the standard merge buffer, which is the same structural cost as plain Merge Sort.",
          },
          {
            tag: "ul",
            items: [
              "O(n) auxiliary space for merge buffers — same as Merge Sort",
              "O(log n) for the run-tracking stack",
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
          text: "Simplified right-level pseudocode (real implementations include galloping mode and a precise merge-stack invariant, omitted here for clarity):",
        },
        {
          tag: "code",
          language: "text",
          text: "MIN_RUN ← 32   // tuned constant, typically 32–64\n\nfunction timSort(arr):\n    n ← length(arr)\n\n    // Step 1: find/extend runs, sort each with insertion sort\n    for start from 0 to n − 1 step MIN_RUN:\n        end ← min(start + MIN_RUN − 1, n − 1)\n        insertionSort(arr, start, end)\n\n    // Step 2: merge runs, doubling the merge size each pass\n    size ← MIN_RUN\n    while size < n:\n        for left from 0 to n − 1 step 2 * size:\n            mid   ← min(left + size − 1, n − 1)\n            right ← min(left + 2 * size − 1, n − 1)\n            if mid < right:\n                merge(arr, left, mid, right)\n        size ← size * 2\n\n    return arr",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Scan the array in chunks of MIN_RUN elements (in practice, Timsort first detects naturally occurring runs and only falls back to fixed-size chunks when needed).",
            "Sort each chunk with Insertion Sort — efficient because chunks are small and Insertion Sort has left constant-factor overhead.",
            "Merge adjacent sorted runs pairwise, doubling the merge size each pass — exactly like the bottom-up iterative version of Merge Sort.",
            "Continue merging until the entire array is covered by a single sorted run.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Correctness follows from two well-established sub-algorithms composed together: Insertion Sort is correct for small runs (proven by its own loop invariant), and the merge step is the same provably-correct two-pointer merge used in Merge Sort. Since merging two sorted sequences always produces a sorted sequence, and the algorithm always merges pairs of already-sorted runs, induction on the number of merge passes shows the whole array ends up sorted.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nconst int MIN_RUN = 32;\n\nvoid insertionSort(vector<int>& arr, int left, int right) {\n    for (int i = left + 1; i <= right; i++) {\n        int key = arr[i];\n        int j = i - 1;\n        while (j >= left && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nvoid merge(vector<int>& arr, int left, int mid, int right) {\n    vector<int> temp;\n    int i = left, j = mid + 1;\n    while (i <= mid && j <= right) {\n        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);\n        else temp.push_back(arr[j++]);\n    }\n    while (i <= mid) temp.push_back(arr[i++]);\n    while (j <= right) temp.push_back(arr[j++]);\n    for (int k = 0; k < (int)temp.size(); k++)\n        arr[left + k] = temp[k];\n}\n\nvoid timSort(vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n; i += MIN_RUN)\n        insertionSort(arr, i, min(i + MIN_RUN - 1, n - 1));\n\n    for (int size = MIN_RUN; size < n; size *= 2) {\n        for (int left = 0; left < n; left += 2 * size) {\n            int mid = min(left + size - 1, n - 1);\n            int right = min(left + 2 * size - 1, n - 1);\n            if (mid < right) merge(arr, left, mid, right);\n        }\n    }\n}\n\nint main() {\n    vector<int> arr = {5, 21, 7, 23, 19, 3, 11, 14, 8, 2};\n    timSort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'def insertion_sort(arr, left, right):\n    for i in range(left + 1, right + 1):\n        key = arr[i]\n        j = i - 1\n        while j >= left and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n\ndef merge(arr, left, mid, right):\n    left_part = arr[left:mid + 1]\n    right_part = arr[mid + 1:right + 1]\n    i = j = 0\n    k = left\n    while i < len(left_part) and j < len(right_part):\n        if left_part[i] <= right_part[j]:\n            arr[k] = left_part[i]; i += 1\n        else:\n            arr[k] = right_part[j]; j += 1\n        k += 1\n    while i < len(left_part): arr[k] = left_part[i]; i += 1; k += 1\n    while j < len(right_part): arr[k] = right_part[j]; j += 1; k += 1\n\ndef tim_sort(arr):\n    MIN_RUN = 32\n    n = len(arr)\n    for i in range(0, n, MIN_RUN):\n        insertion_sort(arr, i, min(i + MIN_RUN - 1, n - 1))\n    size = MIN_RUN\n    while size < n:\n        for left in range(0, n, 2 * size):\n            mid = min(left + size - 1, n - 1)\n            right = min(left + 2 * size - 1, n - 1)\n            if mid < right:\n                merge(arr, left, mid, right)\n        size *= 2\n\nif __name__ == "__main__":\n    arr = [5, 21, 7, 23, 19, 3, 11, 14, 8, 2]\n    tim_sort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static final int MIN_RUN = 32;\n\n    static void insertionSort(int[] arr, int left, int right) {\n        for (int i = left + 1; i <= right; i++) {\n            int key = arr[i];\n            int j = i - 1;\n            while (j >= left && arr[j] > key) {\n                arr[j + 1] = arr[j]; j--;\n            }\n            arr[j + 1] = key;\n        }\n    }\n\n    static void merge(int[] arr, int left, int mid, int right) {\n        int[] temp = new int[right - left + 1];\n        int i = left, j = mid + 1, k = 0;\n        while (i <= mid && j <= right)\n            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n        while (i <= mid) temp[k++] = arr[i++];\n        while (j <= right) temp[k++] = arr[j++];\n        for (int x = 0; x < temp.length; x++) arr[left + x] = temp[x];\n    }\n\n    static void timSort(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n; i += MIN_RUN)\n            insertionSort(arr, i, Math.min(i + MIN_RUN - 1, n - 1));\n        for (int size = MIN_RUN; size < n; size *= 2) {\n            for (int left = 0; left < n; left += 2 * size) {\n                int mid = Math.min(left + size - 1, n - 1);\n                int right = Math.min(left + 2 * size - 1, n - 1);\n                if (mid < right) merge(arr, left, mid, right);\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {5, 21, 7, 23, 19, 3, 11, 14, 8, 2};\n        timSort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'const MIN_RUN = 32;\n\nfunction insertionSort(arr, left, right) {\n    for (let i = left + 1; i <= right; i++) {\n        const key = arr[i];\n        let j = i - 1;\n        while (j >= left && arr[j] > key) {\n            arr[j + 1] = arr[j]; j--;\n        }\n        arr[j + 1] = key;\n    }\n}\n\nfunction merge(arr, left, mid, right) {\n    const leftPart = arr.slice(left, mid + 1);\n    const rightPart = arr.slice(mid + 1, right + 1);\n    let i = 0, j = 0, k = left;\n    while (i < leftPart.length && j < rightPart.length) {\n        if (leftPart[i] <= rightPart[j]) arr[k++] = leftPart[i++];\n        else arr[k++] = rightPart[j++];\n    }\n    while (i < leftPart.length) arr[k++] = leftPart[i++];\n    while (j < rightPart.length) arr[k++] = rightPart[j++];\n}\n\nfunction timSort(arr) {\n    const n = arr.length;\n    for (let i = 0; i < n; i += MIN_RUN)\n        insertionSort(arr, i, Math.min(i + MIN_RUN - 1, n - 1));\n    for (let size = MIN_RUN; size < n; size *= 2) {\n        for (let left = 0; left < n; left += 2 * size) {\n            const mid = Math.min(left + size - 1, n - 1);\n            const right = Math.min(left + 2 * size - 1, n - 1);\n            if (mid < right) merge(arr, left, mid, right);\n        }\n    }\n}\n\nconst arr = [5, 21, 7, 23, 19, 3, 11, 14, 8, 2];\ntimSort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#define MIN_RUN 32\n\nvoid insertionSort(int* arr, int left, int right) {\n    for (int i = left + 1; i <= right; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= left && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n        arr[j + 1] = key;\n    }\n}\n\nvoid merge(int* arr, int left, int mid, int right) {\n    int n = right - left + 1;\n    int* temp = (int*)malloc(n * sizeof(int));\n    int i = left, j = mid + 1, k = 0;\n    while (i <= mid && j <= right)\n        temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n    while (i <= mid) temp[k++] = arr[i++];\n    while (j <= right) temp[k++] = arr[j++];\n    for (int x = 0; x < n; x++) arr[left + x] = temp[x];\n    free(temp);\n}\n\nvoid timSort(int* arr, int n) {\n    for (int i = 0; i < n; i += MIN_RUN)\n        insertionSort(arr, i, (i + MIN_RUN - 1 < n - 1) ? i + MIN_RUN - 1 : n - 1);\n    for (int size = MIN_RUN; size < n; size *= 2) {\n        for (int left = 0; left < n; left += 2 * size) {\n            int mid = left + size - 1 < n - 1 ? left + size - 1 : n - 1;\n            int right = left + 2 * size - 1 < n - 1 ? left + 2 * size - 1 : n - 1;\n            if (mid < right) merge(arr, left, mid, right);\n        }\n    }\n}\n\nint main() {\n    int arr[] = {5, 21, 7, 23, 19, 3, 11, 14, 8, 2};\n    int n = sizeof(arr) / sizeof(arr[0]);\n    timSort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    const int MIN_RUN = 32;\n\n    static void InsertionSort(int[] arr, int left, int right) {\n        for (int i = left + 1; i <= right; i++) {\n            int key = arr[i], j = i - 1;\n            while (j >= left && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n            arr[j + 1] = key;\n        }\n    }\n\n    static void Merge(int[] arr, int left, int mid, int right) {\n        int[] temp = new int[right - left + 1];\n        int i = left, j = mid + 1, k = 0;\n        while (i <= mid && j <= right)\n            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];\n        while (i <= mid) temp[k++] = arr[i++];\n        while (j <= right) temp[k++] = arr[j++];\n        for (int x = 0; x < temp.Length; x++) arr[left + x] = temp[x];\n    }\n\n    static void TimSort(int[] arr) {\n        int n = arr.Length;\n        for (int i = 0; i < n; i += MIN_RUN)\n            InsertionSort(arr, i, Math.Min(i + MIN_RUN - 1, n - 1));\n        for (int size = MIN_RUN; size < n; size *= 2) {\n            for (int left = 0; left < n; left += 2 * size) {\n                int mid = Math.Min(left + size - 1, n - 1);\n                int right = Math.Min(left + 2 * size - 1, n - 1);\n                if (mid < right) Merge(arr, left, mid, right);\n            }\n        }\n    }\n\n    static void Main() {\n        int[] arr = {5, 21, 7, 23, 19, 3, 11, 14, 8, 2};\n        TimSort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'let MIN_RUN = 32\n\nfunc insertionSort(_ arr: inout [Int], _ left: Int, _ right: Int) {\n    for i in (left + 1)...right {\n        let key = arr[i]\n        var j = i - 1\n        while j >= left && arr[j] > key {\n            arr[j + 1] = arr[j]; j -= 1\n        }\n        arr[j + 1] = key\n    }\n}\n\nfunc merge(_ arr: inout [Int], _ left: Int, _ mid: Int, _ right: Int) {\n    let leftPart = Array(arr[left...mid])\n    let rightPart = Array(arr[(mid + 1)...right])\n    var i = 0, j = 0, k = left\n    while i < leftPart.count && j < rightPart.count {\n        if leftPart[i] <= rightPart[j] { arr[k] = leftPart[i]; i += 1 }\n        else { arr[k] = rightPart[j]; j += 1 }\n        k += 1\n    }\n    while i < leftPart.count { arr[k] = leftPart[i]; i += 1; k += 1 }\n    while j < rightPart.count { arr[k] = rightPart[j]; j += 1; k += 1 }\n}\n\nfunc timSort(_ arr: inout [Int]) {\n    let n = arr.count\n    var i = 0\n    while i < n {\n        insertionSort(&arr, i, min(i + MIN_RUN - 1, n - 1))\n        i += MIN_RUN\n    }\n    var size = MIN_RUN\n    while size < n {\n        var left = 0\n        while left < n {\n            let mid = min(left + size - 1, n - 1)\n            let right = min(left + 2 * size - 1, n - 1)\n            if mid < right { merge(&arr, left, mid, right) }\n            left += 2 * size\n        }\n        size *= 2\n    }\n}\n\nvar arr = [5, 21, 7, 23, 19, 3, 11, 14, 8, 2]\ntimSort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'const val MIN_RUN = 32\n\nfun insertionSort(arr: IntArray, left: Int, right: Int) {\n    for (i in left + 1..right) {\n        val key = arr[i]; var j = i - 1\n        while (j >= left && arr[j] > key) { arr[j + 1] = arr[j]; j-- }\n        arr[j + 1] = key\n    }\n}\n\nfun merge(arr: IntArray, left: Int, mid: Int, right: Int) {\n    val temp = IntArray(right - left + 1)\n    var i = left; var j = mid + 1; var k = 0\n    while (i <= mid && j <= right)\n        temp[k++] = if (arr[i] <= arr[j]) arr[i++] else arr[j++]\n    while (i <= mid) temp[k++] = arr[i++]\n    while (j <= right) temp[k++] = arr[j++]\n    for (x in temp.indices) arr[left + x] = temp[x]\n}\n\nfun timSort(arr: IntArray) {\n    val n = arr.size\n    var i = 0\n    while (i < n) {\n        insertionSort(arr, i, minOf(i + MIN_RUN - 1, n - 1))\n        i += MIN_RUN\n    }\n    var size = MIN_RUN\n    while (size < n) {\n        var left = 0\n        while (left < n) {\n            val mid = minOf(left + size - 1, n - 1)\n            val right = minOf(left + 2 * size - 1, n - 1)\n            if (mid < right) merge(arr, left, mid, right)\n            left += 2 * size\n        }\n        size *= 2\n    }\n}\n\nfun main() {\n    val arr = intArrayOf(5, 21, 7, 23, 19, 3, 11, 14, 8, 2)\n    timSort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'object Main extends App {\n    val MIN_RUN = 32\n\n    def insertionSort(arr: Array[Int], left: Int, right: Int): Unit = {\n        for (i <- left + 1 to right) {\n            val key = arr(i); var j = i - 1\n            while (j >= left && arr(j) > key) { arr(j + 1) = arr(j); j -= 1 }\n            arr(j + 1) = key\n        }\n    }\n\n    def merge(arr: Array[Int], left: Int, mid: Int, right: Int): Unit = {\n        val temp = new Array[Int](right - left + 1)\n        var i = left; var j = mid + 1; var k = 0\n        while (i <= mid && j <= right) {\n            temp(k) = if (arr(i) <= arr(j)) { val v = arr(i); i += 1; v }\n                      else { val v = arr(j); j += 1; v }\n            k += 1\n        }\n        while (i <= mid) { temp(k) = arr(i); i += 1; k += 1 }\n        while (j <= right) { temp(k) = arr(j); j += 1; k += 1 }\n        for (x <- temp.indices) arr(left + x) = temp(x)\n    }\n\n    def timSort(arr: Array[Int]): Unit = {\n        val n = arr.length\n        var i = 0\n        while (i < n) { insertionSort(arr, i, math.min(i + MIN_RUN - 1, n - 1)); i += MIN_RUN }\n        var size = MIN_RUN\n        while (size < n) {\n            var left = 0\n            while (left < n) {\n                val mid = math.min(left + size - 1, n - 1)\n                val right = math.min(left + 2 * size - 1, n - 1)\n                if (mid < right) merge(arr, left, mid, right)\n                left += 2 * size\n            }\n            size *= 2\n        }\n    }\n\n    val arr = Array(5, 21, 7, 23, 19, 3, 11, 14, 8, 2)\n    timSort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport "fmt"\n\nconst MIN_RUN = 32\n\nfunc insertionSort(arr []int, left, right int) {\n    for i := left + 1; i <= right; i++ {\n        key := arr[i]; j := i - 1\n        for j >= left && arr[j] > key { arr[j+1] = arr[j]; j-- }\n        arr[j+1] = key\n    }\n}\n\nfunc merge(arr []int, left, mid, right int) {\n    temp := make([]int, right-left+1)\n    i, j, k := left, mid+1, 0\n    for i <= mid && j <= right {\n        if arr[i] <= arr[j] { temp[k] = arr[i]; i++ } else { temp[k] = arr[j]; j++ }\n        k++\n    }\n    for i <= mid { temp[k] = arr[i]; i++; k++ }\n    for j <= right { temp[k] = arr[j]; j++; k++ }\n    for x := range temp { arr[left+x] = temp[x] }\n}\n\nfunc timSort(arr []int) {\n    n := len(arr)\n    for i := 0; i < n; i += MIN_RUN {\n        end := i + MIN_RUN - 1\n        if end > n-1 { end = n - 1 }\n        insertionSort(arr, i, end)\n    }\n    for size := MIN_RUN; size < n; size *= 2 {\n        for left := 0; left < n; left += 2 * size {\n            mid := left + size - 1\n            if mid > n-1 { mid = n - 1 }\n            right := left + 2*size - 1\n            if right > n-1 { right = n - 1 }\n            if mid < right { merge(arr, left, mid, right) }\n        }\n    }\n}\n\nfunc main() {\n    arr := []int{5, 21, 7, 23, 19, 3, 11, 14, 8, 2}\n    timSort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'const MIN_RUN: usize = 32;\n\nfn insertion_sort(arr: &mut Vec<i32>, left: usize, right: usize) {\n    for i in (left + 1)..=right {\n        let key = arr[i];\n        let mut j = i;\n        while j > left && arr[j - 1] > key {\n            arr[j] = arr[j - 1];\n            j -= 1;\n        }\n        arr[j] = key;\n    }\n}\n\nfn merge(arr: &mut Vec<i32>, left: usize, mid: usize, right: usize) {\n    let left_part = arr[left..=mid].to_vec();\n    let right_part = arr[(mid + 1)..=right].to_vec();\n    let mut i = 0; let mut j = 0; let mut k = left;\n    while i < left_part.len() && j < right_part.len() {\n        if left_part[i] <= right_part[j] { arr[k] = left_part[i]; i += 1; }\n        else { arr[k] = right_part[j]; j += 1; }\n        k += 1;\n    }\n    while i < left_part.len() { arr[k] = left_part[i]; i += 1; k += 1; }\n    while j < right_part.len() { arr[k] = right_part[j]; j += 1; k += 1; }\n}\n\nfn tim_sort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    let mut i = 0;\n    while i < n {\n        let end = (i + MIN_RUN - 1).min(n - 1);\n        insertion_sort(arr, i, end);\n        i += MIN_RUN;\n    }\n    let mut size = MIN_RUN;\n    while size < n {\n        let mut left = 0;\n        while left < n {\n            let mid = (left + size - 1).min(n - 1);\n            let right = (left + 2 * size - 1).min(n - 1);\n            if mid < right { merge(arr, left, mid, right); }\n            left += 2 * size;\n        }\n        size *= 2;\n    }\n}\n\nfn main() {\n    let mut arr = vec![5, 21, 7, 23, 19, 3, 11, 14, 8, 2];\n    tim_sort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
    {
      name: "Introsort",
      href: "/algorithms/sorting/intro-sort",
      type: "Hard",
      related: [
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Heap Sort",
          href: "/algorithms/sorting/heap-sort",
        },
        {
          name: "Insertion Sort",
          href: "/algorithms/sorting/insertion-sort",
        },
        {
          name: "Timsort",
          href: "/algorithms/sorting/tim-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Introsort",
        },
        {
          tag: "p",
          text: "Introsort ('introspective sort'), designed by David Musser in 1997, is a hybrid algorithm that begins as Quick Sort but monitors its own recursion depth, switching to Heap Sort if the depth exceeds a threshold (typically 2·log₂ n) to guarantee O(n log n) worst-case time — directly solving Quick Sort's biggest weakness without sacrificing its excellent average-case speed.",
        },
        {
          tag: "p",
          text: "It also falls back to Insertion Sort for small sub-arrays (typically below ~16 elements), exactly like Timsort does, since Insertion Sort's left overhead beats recursive divide-and-conquer at small sizes. This three-way hybrid (Quick Sort + Heap Sort + Insertion Sort) is the algorithm behind C++'s std::sort and .NET's Array.Sort, making it arguably the most widely deployed general-purpose comparison sort in production systems today.",
        },
        {
          tag: "h2",
          text: "Key properties",
        },
        {
          tag: "ul",
          items: [
            "Not stable — inherits Quick Sort's in-place partitioning, which doesn't preserve relative order of equal elements",
            "In-place — O(log n) auxiliary space (recursion stack), same as Quick Sort",
            "Guaranteed O(n log n) worst case — the Heap Sort fallback eliminates Quick Sort's O(n²) pathological case entirely",
            "Combines the practical speed of Quick Sort, the worst-case safety of Heap Sort, and the small-array efficiency of Insertion Sort",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Introsort is the practical answer to 'why not just always use Quick Sort' — it gets Quick Sort's real-world speed with none of its worst-case risk, which is exactly why it backs the standard library sort in C++ and .NET.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log n)",
          },
          {
            tag: "p",
            text: "Identical to Quick Sort's best case — when partitions are balanced, recursion never approaches the depth threshold, so the algorithm runs as plain Quick Sort with O(n log n) total work.",
          },
          {
            tag: "ul",
            items: [
              "Balanced partitions: O(n) work per level × O(log n) levels = O(n log n)",
              "Depth threshold (2 log₂ n) is never reached, so the Heap Sort fallback is never triggered",
              "Small sub-arrays below the cutoff are handled by Insertion Sort, contributing only a lower-order O(n) term",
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
            text: "For typical inputs, Introsort behaves exactly like Quick Sort with good pivot selection, achieving the same expected O(n log n) bound, while the depth-monitoring safeguard sits idle (or rarely triggers) since random/typical pivots rarely produce pathologically unbalanced splits.",
          },
          {
            tag: "ul",
            items: [
              "Expected behaviour matches standard randomised/median-of-three Quick Sort analysis: O(n log n)",
              "Insertion Sort handles the many small sub-arrays generated near the base of the recursion, which is faster in practice than recursing all the way down with Quick Sort alone",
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
            text: "This is Introsort's entire reason for existing: the moment recursion depth would exceed the threshold (signalling Quick Sort is degenerating toward its O(n²) worst case), the algorithm switches that sub-array to Heap Sort, which has a proven O(n log n) worst-case bound regardless of input.",
          },
          {
            tag: "ul",
            items: [
              "Depth threshold guarantees Quick-Sort-style recursion never proceeds past O(log n) levels without triggering the Heap Sort fallback",
              "Heap Sort on the remaining problematic sub-array costs O(m log m) where m is that sub-array's size — never worse than O(n log n) for the whole array",
              "Combined worst case: O(n log n), strictly better than plain Quick Sort's O(n²) worst case",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(log n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(log n)",
          },
          {
            tag: "p",
            text: "When operating as Quick Sort with balanced partitions, the recursion stack depth stays logarithmic, identical to Quick Sort's own best case.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack: O(log n)",
              "No Heap Sort fallback triggered, so no additional heap-related space needed",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(log n)",
          },
          {
            tag: "p",
            text: "Average space usage matches Quick Sort's, since the depth-limiting mechanism rarely triggers on typical inputs and Heap Sort (when it does trigger) operates in-place with O(1) extra space anyway.",
          },
          {
            tag: "ul",
            items: [
              "O(log n) for the Quick-Sort-style recursion stack",
              "Heap Sort fallback (if triggered) adds no extra space beyond O(1), since Heap Sort is itself in-place",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(log n)",
          },
          {
            tag: "p",
            text: "Because the depth threshold caps Quick-Sort-style recursion at O(log n) levels before forcing a switch to in-place Heap Sort, the worst-case space never reaches Quick Sort's pathological O(n) call-stack scenario.",
          },
          {
            tag: "ul",
            items: [
              "Quick-Sort-style recursion stack: capped at O(log n) by design",
              "Heap Sort fallback: O(1) extra space (it's in-place)",
              "Total worst-case space: O(log n), a direct improvement over plain Quick Sort's worst-case O(n)",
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
          text: "function introsort(arr):\n    maxDepth ← 2 * floor(log2(length(arr)))\n    introsortHelper(arr, 0, length(arr) − 1, maxDepth)\n\nfunction introsortHelper(arr, left, right, depthLimit):\n    size ← right − left + 1\n\n    if size < INSERTION_THRESHOLD:        // e.g. 16\n        insertionSort(arr, left, right)\n        return\n\n    if depthLimit == 0:\n        heapSort(arr, left, right)          // depth exceeded — bail out to safe O(n log n)\n        return\n\n    pivotIndex ← partition(arr, left, right)   // Quick Sort partition (e.g. median-of-three pivot)\n    introsortHelper(arr, left, pivotIndex − 1, depthLimit − 1)\n    introsortHelper(arr, pivotIndex + 1, right, depthLimit − 1)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Compute a depth limit up front, typically 2·⌊log₂ n⌋ — generous enough to allow normal Quick-Sort-style recursion, but tight enough to catch pathological cases before they spiral into O(n²).",
            "At each recursive call, first check if the current sub-array is small enough to hand off to Insertion Sort, which is faster than further recursion at small sizes.",
            "If not small, check whether the remaining depth budget has been exhausted — if so, abandon Quick-Sort-style partitioning entirely and sort this sub-array with Heap Sort, guaranteeing O(m log m).",
            "Otherwise, perform a normal Quick Sort partition step and recurse into both halves with one less depth budget remaining.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Each of the three sub-algorithms (Insertion Sort, Quick Sort's partition-and-recurse, Heap Sort) is independently proven correct for sorting any sub-array passed to it. Introsort's correctness follows immediately because every code path leads to one of these three correct sorting procedures being applied to every sub-array — the depth-limit switch only changes WHICH correct algorithm finishes the job, never whether the result ends up sorted. The worst-case time guarantee follows because the depth limit caps how much 'wasted' unbalanced partitioning work Quick Sort can do before control is handed to the provably-bounded Heap Sort.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <cmath>\nusing namespace std;\n\nconst int INSERTION_THRESHOLD = 16;\n\nvoid insertionSort(vector<int>& arr, int left, int right) {\n    for (int i = left + 1; i <= right; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= left && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n        arr[j + 1] = key;\n    }\n}\n\nvoid siftDown(vector<int>& arr, int n, int i, int offset) {\n    int largest = i, l = 2*i+1, r = 2*i+2;\n    if (l < n && arr[offset+l] > arr[offset+largest]) largest = l;\n    if (r < n && arr[offset+r] > arr[offset+largest]) largest = r;\n    if (largest != i) {\n        swap(arr[offset+i], arr[offset+largest]);\n        siftDown(arr, n, largest, offset);\n    }\n}\n\nvoid heapSort(vector<int>& arr, int left, int right) {\n    int n = right - left + 1;\n    for (int i = n/2-1; i >= 0; i--) siftDown(arr, n, i, left);\n    for (int i = n-1; i > 0; i--) {\n        swap(arr[left], arr[left+i]);\n        siftDown(arr, i, 0, left);\n    }\n}\n\nint partition(vector<int>& arr, int left, int right) {\n    int pivot = arr[right], i = left - 1;\n    for (int j = left; j < right; j++)\n        if (arr[j] < pivot) { i++; swap(arr[i], arr[j]); }\n    swap(arr[i+1], arr[right]);\n    return i + 1;\n}\n\nvoid introsortHelper(vector<int>& arr, int left, int right, int depthLimit) {\n    int size = right - left + 1;\n    if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return; }\n    if (depthLimit == 0) { heapSort(arr, left, right); return; }\n    int p = partition(arr, left, right);\n    introsortHelper(arr, left, p - 1, depthLimit - 1);\n    introsortHelper(arr, p + 1, right, depthLimit - 1);\n}\n\nvoid introsort(vector<int>& arr) {\n    int maxDepth = 2 * (int)log2(arr.size());\n    introsortHelper(arr, 0, arr.size() - 1, maxDepth);\n}\n\nint main() {\n    vector<int> arr = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5};\n    introsort(arr);\n    cout << "Sorted: ";\n    for (int x : arr) cout << x << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'import math\n\nINSERTION_THRESHOLD = 16\n\ndef insertion_sort(arr, left, right):\n    for i in range(left + 1, right + 1):\n        key = arr[i]; j = i - 1\n        while j >= left and arr[j] > key:\n            arr[j + 1] = arr[j]; j -= 1\n        arr[j + 1] = key\n\ndef sift_down(arr, n, i, offset):\n    largest = i; l = 2*i+1; r = 2*i+2\n    if l < n and arr[offset+l] > arr[offset+largest]: largest = l\n    if r < n and arr[offset+r] > arr[offset+largest]: largest = r\n    if largest != i:\n        arr[offset+i], arr[offset+largest] = arr[offset+largest], arr[offset+i]\n        sift_down(arr, n, largest, offset)\n\ndef heap_sort(arr, left, right):\n    n = right - left + 1\n    for i in range(n//2-1, -1, -1): sift_down(arr, n, i, left)\n    for i in range(n-1, 0, -1):\n        arr[left], arr[left+i] = arr[left+i], arr[left]\n        sift_down(arr, i, 0, left)\n\ndef partition(arr, left, right):\n    pivot = arr[right]; i = left - 1\n    for j in range(left, right):\n        if arr[j] < pivot:\n            i += 1; arr[i], arr[j] = arr[j], arr[i]\n    arr[i+1], arr[right] = arr[right], arr[i+1]\n    return i + 1\n\ndef introsort_helper(arr, left, right, depth_limit):\n    size = right - left + 1\n    if size < INSERTION_THRESHOLD: insertion_sort(arr, left, right); return\n    if depth_limit == 0: heap_sort(arr, left, right); return\n    p = partition(arr, left, right)\n    introsort_helper(arr, left, p - 1, depth_limit - 1)\n    introsort_helper(arr, p + 1, right, depth_limit - 1)\n\ndef introsort(arr):\n    max_depth = 2 * int(math.log2(len(arr)))\n    introsort_helper(arr, 0, len(arr) - 1, max_depth)\n\nif __name__ == "__main__":\n    arr = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]\n    introsort(arr)\n    print("Sorted:", arr)',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    static final int INSERTION_THRESHOLD = 16;\n\n    static void insertionSort(int[] arr, int left, int right) {\n        for (int i = left + 1; i <= right; i++) {\n            int key = arr[i], j = i - 1;\n            while (j >= left && arr[j] > key) { arr[j+1] = arr[j]; j--; }\n            arr[j+1] = key;\n        }\n    }\n\n    static void siftDown(int[] arr, int n, int i, int offset) {\n        int largest = i, l = 2*i+1, r = 2*i+2;\n        if (l < n && arr[offset+l] > arr[offset+largest]) largest = l;\n        if (r < n && arr[offset+r] > arr[offset+largest]) largest = r;\n        if (largest != i) {\n            int temp = arr[offset+i]; arr[offset+i] = arr[offset+largest]; arr[offset+largest] = temp;\n            siftDown(arr, n, largest, offset);\n        }\n    }\n\n    static void heapSort(int[] arr, int left, int right) {\n        int n = right - left + 1;\n        for (int i = n/2-1; i >= 0; i--) siftDown(arr, n, i, left);\n        for (int i = n-1; i > 0; i--) {\n            int temp = arr[left]; arr[left] = arr[left+i]; arr[left+i] = temp;\n            siftDown(arr, i, 0, left);\n        }\n    }\n\n    static int partition(int[] arr, int left, int right) {\n        int pivot = arr[right], i = left - 1;\n        for (int j = left; j < right; j++)\n            if (arr[j] < pivot) { i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }\n        int t = arr[i+1]; arr[i+1] = arr[right]; arr[right] = t;\n        return i + 1;\n    }\n\n    static void introsortHelper(int[] arr, int left, int right, int depthLimit) {\n        int size = right - left + 1;\n        if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return; }\n        if (depthLimit == 0) { heapSort(arr, left, right); return; }\n        int p = partition(arr, left, right);\n        introsortHelper(arr, left, p - 1, depthLimit - 1);\n        introsortHelper(arr, p + 1, right, depthLimit - 1);\n    }\n\n    static void introsort(int[] arr) {\n        int maxDepth = 2 * (int)(Math.log(arr.length) / Math.log(2));\n        introsortHelper(arr, 0, arr.length - 1, maxDepth);\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5};\n        introsort(arr);\n        System.out.println("Sorted: " + Arrays.toString(arr));\n    }\n}',
        js: 'const INSERTION_THRESHOLD = 16;\n\nfunction insertionSort(arr, left, right) {\n    for (let i = left + 1; i <= right; i++) {\n        const key = arr[i]; let j = i - 1;\n        while (j >= left && arr[j] > key) { arr[j+1] = arr[j]; j--; }\n        arr[j+1] = key;\n    }\n}\n\nfunction siftDown(arr, n, i, offset) {\n    let largest = i, l = 2*i+1, r = 2*i+2;\n    if (l < n && arr[offset+l] > arr[offset+largest]) largest = l;\n    if (r < n && arr[offset+r] > arr[offset+largest]) largest = r;\n    if (largest !== i) {\n        [arr[offset+i], arr[offset+largest]] = [arr[offset+largest], arr[offset+i]];\n        siftDown(arr, n, largest, offset);\n    }\n}\n\nfunction heapSort(arr, left, right) {\n    const n = right - left + 1;\n    for (let i = Math.floor(n/2)-1; i >= 0; i--) siftDown(arr, n, i, left);\n    for (let i = n-1; i > 0; i--) {\n        [arr[left], arr[left+i]] = [arr[left+i], arr[left]];\n        siftDown(arr, i, 0, left);\n    }\n}\n\nfunction partition(arr, left, right) {\n    const pivot = arr[right]; let i = left - 1;\n    for (let j = left; j < right; j++)\n        if (arr[j] < pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }\n    [arr[i+1], arr[right]] = [arr[right], arr[i+1]];\n    return i + 1;\n}\n\nfunction introsortHelper(arr, left, right, depthLimit) {\n    const size = right - left + 1;\n    if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return; }\n    if (depthLimit === 0) { heapSort(arr, left, right); return; }\n    const p = partition(arr, left, right);\n    introsortHelper(arr, left, p - 1, depthLimit - 1);\n    introsortHelper(arr, p + 1, right, depthLimit - 1);\n}\n\nfunction introsort(arr) {\n    const maxDepth = 2 * Math.floor(Math.log2(arr.length));\n    introsortHelper(arr, 0, arr.length - 1, maxDepth);\n}\n\nconst arr = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];\nintrosort(arr);\nconsole.log("Sorted:", arr);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n#define INSERTION_THRESHOLD 16\n\nvoid insertionSort(int* arr, int left, int right) {\n    for (int i = left + 1; i <= right; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= left && arr[j] > key) { arr[j+1] = arr[j]; j--; }\n        arr[j+1] = key;\n    }\n}\n\nvoid siftDown(int* arr, int n, int i, int offset) {\n    int largest = i, l = 2*i+1, r = 2*i+2;\n    if (l < n && arr[offset+l] > arr[offset+largest]) largest = l;\n    if (r < n && arr[offset+r] > arr[offset+largest]) largest = r;\n    if (largest != i) {\n        int tmp = arr[offset+i]; arr[offset+i] = arr[offset+largest]; arr[offset+largest] = tmp;\n        siftDown(arr, n, largest, offset);\n    }\n}\n\nvoid heapSort(int* arr, int left, int right) {\n    int n = right - left + 1;\n    for (int i = n/2-1; i >= 0; i--) siftDown(arr, n, i, left);\n    for (int i = n-1; i > 0; i--) {\n        int tmp = arr[left]; arr[left] = arr[left+i]; arr[left+i] = tmp;\n        siftDown(arr, i, 0, left);\n    }\n}\n\nint partition(int* arr, int left, int right) {\n    int pivot = arr[right], i = left - 1;\n    for (int j = left; j < right; j++)\n        if (arr[j] < pivot) { i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }\n    int t = arr[i+1]; arr[i+1] = arr[right]; arr[right] = t;\n    return i + 1;\n}\n\nvoid introsortHelper(int* arr, int left, int right, int depthLimit) {\n    int size = right - left + 1;\n    if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return; }\n    if (depthLimit == 0) { heapSort(arr, left, right); return; }\n    int p = partition(arr, left, right);\n    introsortHelper(arr, left, p - 1, depthLimit - 1);\n    introsortHelper(arr, p + 1, right, depthLimit - 1);\n}\n\nvoid introsort(int* arr, int n) {\n    int maxDepth = 2 * (int)(log2(n));\n    introsortHelper(arr, 0, n - 1, maxDepth);\n}\n\nint main() {\n    int arr[] = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    introsort(arr, n);\n    printf("Sorted: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    const int INSERTION_THRESHOLD = 16;\n\n    static void InsertionSort(int[] arr, int left, int right) {\n        for (int i = left + 1; i <= right; i++) {\n            int key = arr[i], j = i - 1;\n            while (j >= left && arr[j] > key) { arr[j+1] = arr[j]; j--; }\n            arr[j+1] = key;\n        }\n    }\n\n    static void SiftDown(int[] arr, int n, int i, int offset) {\n        int largest = i, l = 2*i+1, r = 2*i+2;\n        if (l < n && arr[offset+l] > arr[offset+largest]) largest = l;\n        if (r < n && arr[offset+r] > arr[offset+largest]) largest = r;\n        if (largest != i) {\n            int tmp = arr[offset+i]; arr[offset+i] = arr[offset+largest]; arr[offset+largest] = tmp;\n            SiftDown(arr, n, largest, offset);\n        }\n    }\n\n    static void HeapSort(int[] arr, int left, int right) {\n        int n = right - left + 1;\n        for (int i = n/2-1; i >= 0; i--) SiftDown(arr, n, i, left);\n        for (int i = n-1; i > 0; i--) {\n            int tmp = arr[left]; arr[left] = arr[left+i]; arr[left+i] = tmp;\n            SiftDown(arr, i, 0, left);\n        }\n    }\n\n    static int Partition(int[] arr, int left, int right) {\n        int pivot = arr[right], i = left - 1;\n        for (int j = left; j < right; j++)\n            if (arr[j] < pivot) { i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t; }\n        int tmp2 = arr[i+1]; arr[i+1] = arr[right]; arr[right] = tmp2;\n        return i + 1;\n    }\n\n    static void IntrosortHelper(int[] arr, int left, int right, int depthLimit) {\n        int size = right - left + 1;\n        if (size < INSERTION_THRESHOLD) { InsertionSort(arr, left, right); return; }\n        if (depthLimit == 0) { HeapSort(arr, left, right); return; }\n        int p = Partition(arr, left, right);\n        IntrosortHelper(arr, left, p - 1, depthLimit - 1);\n        IntrosortHelper(arr, p + 1, right, depthLimit - 1);\n    }\n\n    static void Introsort(int[] arr) {\n        int maxDepth = 2 * (int)Math.Log(arr.Length, 2);\n        IntrosortHelper(arr, 0, arr.Length - 1, maxDepth);\n    }\n\n    static void Main() {\n        int[] arr = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5};\n        Introsort(arr);\n        Console.WriteLine("Sorted: " + string.Join(", ", arr));\n    }\n}',
        swift:
          'let INSERTION_THRESHOLD = 16\n\nfunc insertionSort(_ arr: inout [Int], _ left: Int, _ right: Int) {\n    for i in (left + 1)...right {\n        let key = arr[i]; var j = i - 1\n        while j >= left && arr[j] > key { arr[j+1] = arr[j]; j -= 1 }\n        arr[j+1] = key\n    }\n}\n\nfunc siftDown(_ arr: inout [Int], _ n: Int, _ i: Int, _ offset: Int) {\n    var largest = i; let l = 2*i+1; let r = 2*i+2\n    if l < n && arr[offset+l] > arr[offset+largest] { largest = l }\n    if r < n && arr[offset+r] > arr[offset+largest] { largest = r }\n    if largest != i {\n        arr.swapAt(offset+i, offset+largest)\n        siftDown(&arr, n, largest, offset)\n    }\n}\n\nfunc heapSort(_ arr: inout [Int], _ left: Int, _ right: Int) {\n    let n = right - left + 1\n    for i in stride(from: n/2-1, through: 0, by: -1) { siftDown(&arr, n, i, left) }\n    for i in stride(from: n-1, through: 1, by: -1) {\n        arr.swapAt(left, left+i)\n        siftDown(&arr, i, 0, left)\n    }\n}\n\nfunc partition(_ arr: inout [Int], _ left: Int, _ right: Int) -> Int {\n    let pivot = arr[right]; var i = left - 1\n    for j in left..<right { if arr[j] < pivot { i += 1; arr.swapAt(i, j) } }\n    arr.swapAt(i+1, right); return i + 1\n}\n\nfunc introsortHelper(_ arr: inout [Int], _ left: Int, _ right: Int, _ depthLimit: Int) {\n    let size = right - left + 1\n    if size < INSERTION_THRESHOLD { insertionSort(&arr, left, right); return }\n    if depthLimit == 0 { heapSort(&arr, left, right); return }\n    let p = partition(&arr, left, right)\n    introsortHelper(&arr, left, p - 1, depthLimit - 1)\n    introsortHelper(&arr, p + 1, right, depthLimit - 1)\n}\n\nfunc introsort(_ arr: inout [Int]) {\n    let maxDepth = 2 * Int(log2(Double(arr.count)))\n    introsortHelper(&arr, 0, arr.count - 1, maxDepth)\n}\n\nvar arr = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]\nintrosort(&arr)\nprint("Sorted: \\(arr)")',
        kotlin:
          'import kotlin.math.log2\n\nconst val INSERTION_THRESHOLD = 16\n\nfun insertionSort(arr: IntArray, left: Int, right: Int) {\n    for (i in left + 1..right) {\n        val key = arr[i]; var j = i - 1\n        while (j >= left && arr[j] > key) { arr[j+1] = arr[j]; j-- }\n        arr[j+1] = key\n    }\n}\n\nfun siftDown(arr: IntArray, n: Int, i: Int, offset: Int) {\n    var largest = i; val l = 2*i+1; val r = 2*i+2\n    if (l < n && arr[offset+l] > arr[offset+largest]) largest = l\n    if (r < n && arr[offset+r] > arr[offset+largest]) largest = r\n    if (largest != i) {\n        val tmp = arr[offset+i]; arr[offset+i] = arr[offset+largest]; arr[offset+largest] = tmp\n        siftDown(arr, n, largest, offset)\n    }\n}\n\nfun heapSort(arr: IntArray, left: Int, right: Int) {\n    val n = right - left + 1\n    for (i in n/2-1 downTo 0) siftDown(arr, n, i, left)\n    for (i in n-1 downTo 1) {\n        val tmp = arr[left]; arr[left] = arr[left+i]; arr[left+i] = tmp\n        siftDown(arr, i, 0, left)\n    }\n}\n\nfun partition(arr: IntArray, left: Int, right: Int): Int {\n    val pivot = arr[right]; var i = left - 1\n    for (j in left until right)\n        if (arr[j] < pivot) { i++; val t = arr[i]; arr[i] = arr[j]; arr[j] = t }\n    val t = arr[i+1]; arr[i+1] = arr[right]; arr[right] = t\n    return i + 1\n}\n\nfun introsortHelper(arr: IntArray, left: Int, right: Int, depthLimit: Int) {\n    val size = right - left + 1\n    if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return }\n    if (depthLimit == 0) { heapSort(arr, left, right); return }\n    val p = partition(arr, left, right)\n    introsortHelper(arr, left, p - 1, depthLimit - 1)\n    introsortHelper(arr, p + 1, right, depthLimit - 1)\n}\n\nfun introsort(arr: IntArray) {\n    val maxDepth = (2 * log2(arr.size.toDouble())).toInt()\n    introsortHelper(arr, 0, arr.size - 1, maxDepth)\n}\n\nfun main() {\n    val arr = intArrayOf(3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5)\n    introsort(arr)\n    println("Sorted: ${arr.joinToString(", ")}")\n}',
        scala:
          'import scala.math.log\n\nobject Main extends App {\n    val INSERTION_THRESHOLD = 16\n\n    def insertionSort(arr: Array[Int], left: Int, right: Int): Unit = {\n        for (i <- left + 1 to right) {\n            val key = arr(i); var j = i - 1\n            while (j >= left && arr(j) > key) { arr(j+1) = arr(j); j -= 1 }\n            arr(j+1) = key\n        }\n    }\n\n    def siftDown(arr: Array[Int], n: Int, i: Int, offset: Int): Unit = {\n        var largest = i; val l = 2*i+1; val r = 2*i+2\n        if (l < n && arr(offset+l) > arr(offset+largest)) largest = l\n        if (r < n && arr(offset+r) > arr(offset+largest)) largest = r\n        if (largest != i) {\n            val tmp = arr(offset+i); arr(offset+i) = arr(offset+largest); arr(offset+largest) = tmp\n            siftDown(arr, n, largest, offset)\n        }\n    }\n\n    def heapSort(arr: Array[Int], left: Int, right: Int): Unit = {\n        val n = right - left + 1\n        for (i <- n/2-1 to 0 by -1) siftDown(arr, n, i, left)\n        for (i <- n-1 to 1 by -1) {\n            val tmp = arr(left); arr(left) = arr(left+i); arr(left+i) = tmp\n            siftDown(arr, i, 0, left)\n        }\n    }\n\n    def partition(arr: Array[Int], left: Int, right: Int): Int = {\n        val pivot = arr(right); var i = left - 1\n        for (j <- left until right)\n            if (arr(j) < pivot) { i += 1; val t = arr(i); arr(i) = arr(j); arr(j) = t }\n        val t = arr(i+1); arr(i+1) = arr(right); arr(right) = t\n        i + 1\n    }\n\n    def introsortHelper(arr: Array[Int], left: Int, right: Int, depthLimit: Int): Unit = {\n        val size = right - left + 1\n        if (size < INSERTION_THRESHOLD) { insertionSort(arr, left, right); return }\n        if (depthLimit == 0) { heapSort(arr, left, right); return }\n        val p = partition(arr, left, right)\n        introsortHelper(arr, left, p - 1, depthLimit - 1)\n        introsortHelper(arr, p + 1, right, depthLimit - 1)\n    }\n\n    def introsort(arr: Array[Int]): Unit = {\n        val maxDepth = (2 * log(arr.length) / log(2)).toInt\n        introsortHelper(arr, 0, arr.length - 1, maxDepth)\n    }\n\n    val arr = Array(3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5)\n    introsort(arr)\n    println(s"Sorted: ${arr.mkString(", ")}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "math"\n)\n\nconst INSERTION_THRESHOLD = 16\n\nfunc insertionSort(arr []int, left, right int) {\n    for i := left + 1; i <= right; i++ {\n        key := arr[i]; j := i - 1\n        for j >= left && arr[j] > key { arr[j+1] = arr[j]; j-- }\n        arr[j+1] = key\n    }\n}\n\nfunc siftDown(arr []int, n, i, offset int) {\n    largest, l, r := i, 2*i+1, 2*i+2\n    if l < n && arr[offset+l] > arr[offset+largest] { largest = l }\n    if r < n && arr[offset+r] > arr[offset+largest] { largest = r }\n    if largest != i {\n        arr[offset+i], arr[offset+largest] = arr[offset+largest], arr[offset+i]\n        siftDown(arr, n, largest, offset)\n    }\n}\n\nfunc heapSort(arr []int, left, right int) {\n    n := right - left + 1\n    for i := n/2 - 1; i >= 0; i-- { siftDown(arr, n, i, left) }\n    for i := n - 1; i > 0; i-- {\n        arr[left], arr[left+i] = arr[left+i], arr[left]\n        siftDown(arr, i, 0, left)\n    }\n}\n\nfunc partition(arr []int, left, right int) int {\n    pivot := arr[right]; i := left - 1\n    for j := left; j < right; j++ {\n        if arr[j] < pivot { i++; arr[i], arr[j] = arr[j], arr[i] }\n    }\n    arr[i+1], arr[right] = arr[right], arr[i+1]\n    return i + 1\n}\n\nfunc introsortHelper(arr []int, left, right, depthLimit int) {\n    size := right - left + 1\n    if size < INSERTION_THRESHOLD { insertionSort(arr, left, right); return }\n    if depthLimit == 0 { heapSort(arr, left, right); return }\n    p := partition(arr, left, right)\n    introsortHelper(arr, left, p-1, depthLimit-1)\n    introsortHelper(arr, p+1, right, depthLimit-1)\n}\n\nfunc introsort(arr []int) {\n    maxDepth := 2 * int(math.Log2(float64(len(arr))))\n    introsortHelper(arr, 0, len(arr)-1, maxDepth)\n}\n\nfunc main() {\n    arr := []int{3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5}\n    introsort(arr)\n    fmt.Println("Sorted:", arr)\n}',
        rust: 'fn insertion_sort(arr: &mut Vec<i32>, left: usize, right: usize) {\n    for i in (left + 1)..=right {\n        let key = arr[i]; let mut j = i;\n        while j > left && arr[j - 1] > key { arr[j] = arr[j - 1]; j -= 1; }\n        arr[j] = key;\n    }\n}\n\nfn sift_down(arr: &mut Vec<i32>, n: usize, i: usize, offset: usize) {\n    let mut largest = i; let l = 2*i+1; let r = 2*i+2;\n    if l < n && arr[offset+l] > arr[offset+largest] { largest = l; }\n    if r < n && arr[offset+r] > arr[offset+largest] { largest = r; }\n    if largest != i {\n        arr.swap(offset+i, offset+largest);\n        sift_down(arr, n, largest, offset);\n    }\n}\n\nfn heap_sort(arr: &mut Vec<i32>, left: usize, right: usize) {\n    let n = right - left + 1;\n    for i in (0..n/2).rev() { sift_down(arr, n, i, left); }\n    for i in (1..n).rev() {\n        arr.swap(left, left+i);\n        sift_down(arr, i, 0, left);\n    }\n}\n\nfn partition(arr: &mut Vec<i32>, left: usize, right: usize) -> usize {\n    let pivot = arr[right]; let mut i = left;\n    for j in left..right { if arr[j] < pivot { arr.swap(i, j); i += 1; } }\n    arr.swap(i, right); i\n}\n\nfn introsort_helper(arr: &mut Vec<i32>, left: usize, right: usize, depth_limit: usize) {\n    let size = right - left + 1;\n    if size < 16 { insertion_sort(arr, left, right); return; }\n    if depth_limit == 0 { heap_sort(arr, left, right); return; }\n    let p = partition(arr, left, right);\n    if p > left { introsort_helper(arr, left, p - 1, depth_limit - 1); }\n    introsort_helper(arr, p + 1, right, depth_limit - 1);\n}\n\nfn introsort(arr: &mut Vec<i32>) {\n    let n = arr.len();\n    let max_depth = 2 * (n as f64).log2() as usize;\n    introsort_helper(arr, 0, n - 1, max_depth);\n}\n\nfn main() {\n    let mut arr = vec![3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];\n    introsort(&mut arr);\n    println!("Sorted: {:?}", arr);\n}',
      },
    },
  ],
  desc: "Bubble, merge, quick, heap, counting sort",
  complexity: "O(n log n)",
  featured: true,
};

export default SORTING_SECTION;

const HEAP_SECTION = {
  name: "Heap",
  href: "/algorithms/heap",
  iconId: "Heap",
  hoverIconId: "Heap",
  about: [
    {
      tag: "h1",
      text: "Heap (Priority Queue)",
    },
    {
      tag: "p",
      text: "Imagine a hospital emergency room: patients don't get treated strictly in arrival order (queue) or reverse order (stack)—the most urgent case always goes next. A Binary Heap is a complete binary tree stored compactly inside a plain array where every parent beats its children, giving you the minimum (or maximum) element in O(1) and inserting/removing in O(log n).",
    },
    {
      tag: "p",
      text: "Heaps shine whenever you only care about the top-K items, the running median of a live stream, or repeatedly pulling the smallest next candidate across K sorted sources—without paying the full O(n log n) cost of sorting everything over and over.",
    },
    {
      tag: "h2",
      text: "Heap roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Kth Largest Element](/algorithms/heap/kth-largest)",
          "Medium",
          "Maintain a size-k min-heap so the root always holds the kth largest element",
          "O(n log k)",
          "O(k)",
        ],
        [
          "[Top K Frequent Elements](/algorithms/heap/top-k-frequent)",
          "Medium",
          "Count frequencies with a hash map and extract the top k via a heap or buckets",
          "O(n log k)",
          "O(n)",
        ],
        [
          "[Merge K Sorted Lists](/algorithms/heap/merge-k)",
          "Hard",
          "Keep the current head of all k lists in a min-heap to pull the global minimum each step",
          "O(N log k)",
          "O(k)",
        ],
        [
          "[Find Median from Data Stream](/algorithms/heap/median-stream)",
          "Hard",
          "Balance a max-heap (lower half) and min-heap (upper half) for O(1) streaming median",
          "O(log n) insert / O(1) query",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Counter-intuitive classic: to find the K LARGEST elements in a stream, use a MIN-heap of size K—whenever the heap grows past K, evicting the smallest element leaves the K largest standing.",
    },
  ],
  items: [
    {
      name: "Kth Largest Element",
      href: "/algorithms/heap/kth-largest",
      type: "Medium",
      related: [
        {
          name: "Heap Sort",
          href: "/algorithms/sorting/heap-sort",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Top K Frequent Elements",
          href: "/algorithms/heap/top-k-frequent",
        },
        {
          name: "Find Median from Data Stream",
          href: "/algorithms/heap/median-stream",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Kth Largest Element",
        },
        {
          tag: "p",
          text: "Given an unsorted array, find the Kth largest element (the Kth largest VALUE, counting duplicates separately, not the Kth distinct value). Full sorting solves this in O(n log n), but a min-heap of size k achieves O(n log k) — a meaningful improvement whenever k is small relative to n, which is the common case (e.g. 'find the 5th highest score among a million submissions').",
        },
        {
          tag: "p",
          text: "The technique maintains a min-heap containing exactly the k largest elements seen so far. For every new element, if the heap has fewer than k elements, it's added unconditionally; once the heap has k elements, a new element is only added (after evicting the current minimum) if it's larger than the heap's current minimum — meaning it genuinely belongs among the top k. After processing the entire array, the heap's root (its minimum) is exactly the Kth largest element overall.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Finding the Kth largest (or smallest, with a max-heap instead) element when k is much smaller than n, avoiding the cost of fully sorting the entire dataset",
            "Streaming data scenarios where you need to maintain 'the current Kth largest seen so far' as new elements continuously arrive, without re-sorting from scratch on every new arrival",
            "As the direct foundation for Top K Frequent Elements (below), which applies the exact same size-k-min-heap technique, just keyed by frequency instead of raw value",
            "QuickSelect (a Quick-Sort-partition-based alternative) achieves O(n) average case for this same problem, but with O(n²) worst case and no support for STREAMING input — the heap approach trades some average-case speed for streaming capability and a reliable O(n log k) bound",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Don't use a max-heap of the full array for this problem — that would require O(n) heap construction plus k extractions at O(log n) each, giving O(n + k log n), which is WORSE than the size-k min-heap's O(n log k) whenever k is small relative to n.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log k)",
          },
          {
            tag: "p",
            text: "Every element must be at least compared against the heap's current minimum (an O(1) check) to determine whether it belongs in the top k — there's no shortcut even for the most favourable arrangement, since this comparison is required to maintain correctness.",
          },
          {
            tag: "ul",
            items: [
              "n elements, each requiring at minimum an O(1) comparison against the heap's root",
              "If most elements are smaller than the current minimum (best case for SKIPPING heap modification), most of those n comparisons are O(1) and only the first k insertions cost O(log k) each: O(k log k) + O(n) = O(n) for very favourable inputs, but classified O(n log k) as the general structural bound",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n log k)",
          },
          {
            tag: "p",
            text: "For typical input, a meaningful fraction of the n elements will be large enough to warrant a heap insertion (push + pop of the current min), each costing O(log k).",
          },
          {
            tag: "ul",
            items: [
              "n elements, each requiring an O(1) comparison plus, for elements that qualify, an O(log k) heap insertion-and-eviction: O(n log k) total",
              "Since k ≤ n always, this is never worse than O(n log n), and is strictly better whenever k is meaningfully smaller than n",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log k)",
          },
          {
            tag: "p",
            text: "If the array is sorted in strictly increasing order, every single element from some point onward triggers a heap insertion (since each new element is larger than everything seen before it), maximising the number of O(log k) operations.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: up to n elements each requiring an O(log k) heap operation: O(n log k)",
              "This remains the standard bound regardless of input arrangement — no input configuration pushes the cost beyond O(n log k)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(k)",
          },
          {
            tag: "p",
            text: "The heap is deliberately bounded to hold at most k elements at any time, regardless of how many total elements (n) have been processed — this is the entire structural point of the technique.",
          },
          {
            tag: "ul",
            items: ["Heap: at most k elements — O(k)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(k)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by k alone, since the algorithm actively evicts the minimum whenever the heap would exceed size k — it never grows proportionally to n.",
          },
          {
            tag: "ul",
            items: [
              "Heap: O(k), regardless of n or value distribution — a dramatic space saving over full-sort approaches when k ≪ n",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(k)",
          },
          {
            tag: "p",
            text: "No input configuration grows the heap beyond k elements — this is an enforced structural invariant, not just a typical-case behaviour.",
          },
          {
            tag: "ul",
            items: [
              "Heap: strictly bounded at O(k), identical across all cases — this is the key advantage over full-array sorting's O(n) space requirement",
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
          text: "function findKthLargest(nums, k):\n    queue_minHeap ← empty min-heap\n\n    for num in nums:\n        push(queue_minHeap, num)\n        if size(queue_minHeap) > k:\n            pop(queue_minHeap)            // evict the current smallest of the top-k candidates\n\n    return peek(queue_minHeap)            // the heap's minimum is the Kth largest overall",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a min-heap that is never allowed to exceed size k.",
            "For each new element, push it onto the heap unconditionally — this might temporarily grow the heap to size k+1.",
            "If the heap now exceeds size k, pop the minimum — this correctly evicts whichever element among the current top-(k+1) candidates is the smallest, since a min-heap's pop always removes the minimum.",
            "After processing all n elements, exactly k elements remain in the heap: the k largest elements from the entire array, and the heap's root (its minimum, accessible in O(1)) is, among those k, the smallest — which is exactly the Kth largest element of the original array.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: after processing any prefix of the input, the heap contains exactly the k largest elements seen SO FAR (or fewer than k, if fewer than k elements have been processed yet). This holds by induction: each new element is unconditionally added, and if this would exceed k elements, the single smallest among the current k+1 candidates is removed — correctly restoring the invariant, since removing the smallest of (top-k-so-far plus the new element) is exactly how to determine the new top-k set. By induction, after all n elements are processed, the heap holds exactly the true k largest elements of the entire array, and since it's a min-heap, its root is the smallest of those k — which, by definition, is the Kth largest element overall.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n\nusing namespace std;\n\nint findKthLargest(const vector<int>& nums, int k) {\n    priority_queue<int, vector<int>, greater<int>> queue_minHeap;\n\n    for (int num : nums) {\n        queue_minHeap.push(num);\n        if ((int)queue_minHeap.size() > k) {\n            queue_minHeap.pop();\n        }\n    }\n\n    return queue_minHeap.top();\n}\n\nint main() {\n    vector<int> nums = {3, 2, 1, 5, 6, 4};\n    int k = 2;\n\n    cout << "The " << k << "th largest element is: " << findKthLargest(nums, k) << endl;\n    return 0;\n}\n',
        python:
          'import heapq\n\ndef find_kth_largest(nums, k):\n    min_heap = []\n\n    for num in nums:\n        heapq.heappush(min_heap, num)\n        if len(min_heap) > k:\n            heapq.heappop(min_heap)\n\n    return min_heap[0]\n\nif __name__ == "__main__":\n    nums = [3, 2, 1, 5, 6, 4]\n    k = 2\n    print(f"The {k}th largest element is: {find_kth_largest(nums, k)}")\n',
        java: 'import java.util.PriorityQueue;\n\npublic class Main {\n    public static int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> queue_minHeap = new PriorityQueue<>();\n\n        for (int num : nums) {\n            queue_minHeap.offer(num);\n            if (queue_minHeap.size() > k) {\n                queue_minHeap.poll();\n            }\n        }\n\n        return queue_minHeap.peek();\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {3, 2, 1, 5, 6, 4};\n        int k = 2;\n        System.out.println("The " + k + "th largest element is: " + findKthLargest(nums, k));\n    }\n}\n',
        js: "function findKthLargest(nums, k) {\n    // Simple array-backed min-heap via sorted insertion is O(n) per op;\n    // for clarity we use a binary-heap-backed min-heap here.\n    const queue_minHeap = [];\n\n    const siftUp = (heap) => {\n        let i = heap.length - 1;\n        while (i > 0) {\n            const parent = (i - 1) >> 1;\n            if (heap[parent] <= heap[i]) break;\n            [heap[parent], heap[i]] = [heap[i], heap[parent]];\n            i = parent;\n        }\n    };\n\n    const siftDown = (heap) => {\n        let i = 0;\n        const n = heap.length;\n        while (true) {\n            let smallest = i;\n            const left = 2 * i + 1;\n            const right = 2 * i + 2;\n            if (left < n && heap[left] < heap[smallest]) smallest = left;\n            if (right < n && heap[right] < heap[smallest]) smallest = right;\n            if (smallest === i) break;\n            [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n            i = smallest;\n        }\n    };\n\n    const push = (heap, val) => {\n        heap.push(val);\n        siftUp(heap);\n    };\n\n    const pop = (heap) => {\n        const top = heap[0];\n        const last = heap.pop();\n        if (heap.length > 0) {\n            heap[0] = last;\n            siftDown(heap);\n        }\n        return top;\n    };\n\n    for (const num of nums) {\n        push(queue_minHeap, num);\n        if (queue_minHeap.length > k) {\n            pop(queue_minHeap);\n        }\n    }\n\n    return queue_minHeap[0];\n}\n\nconst nums = [3, 2, 1, 5, 6, 4];\nconst k = 2;\nconsole.log(`The ${k}th largest element is: ${findKthLargest(nums, k)}`);\n",
        c: '#include <stdio.h>\n\n// Simple min-heap of fixed capacity k, implemented as an array.\nvoid siftUp(int* heap, int i) {\n    while (i > 0) {\n        int parent = (i - 1) / 2;\n        if (heap[parent] <= heap[i]) break;\n        int temp = heap[parent]; heap[parent] = heap[i]; heap[i] = temp;\n        i = parent;\n    }\n}\n\nvoid siftDown(int* heap, int size) {\n    int i = 0;\n    while (1) {\n        int smallest = i;\n        int left = 2 * i + 1;\n        int right = 2 * i + 2;\n        if (left < size && heap[left] < heap[smallest]) smallest = left;\n        if (right < size && heap[right] < heap[smallest]) smallest = right;\n        if (smallest == i) break;\n        int temp = heap[i]; heap[i] = heap[smallest]; heap[smallest] = temp;\n        i = smallest;\n    }\n}\n\nint findKthLargest(int* nums, int numsSize, int k) {\n    int* heap = (int*)malloc(k * sizeof(int));\n    int heapSize = 0;\n\n    for (int i = 0; i < numsSize; i++) {\n        if (heapSize < k) {\n            heap[heapSize++] = nums[i];\n            siftUp(heap, heapSize - 1);\n        } else if (nums[i] > heap[0]) {\n            heap[0] = nums[i];\n            siftDown(heap, heapSize);\n        }\n    }\n\n    int result = heap[0];\n    free(heap);\n    return result;\n}\n\nint main() {\n    int nums[] = {3, 2, 1, 5, 6, 4};\n    int numsSize = 6;\n    int k = 2;\n    printf("The %dth largest element is: %d\\n", k, findKthLargest(nums, numsSize, k));\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int FindKthLargest(int[] nums, int k) {\n        var queue_minHeap = new SortedSet<(int val, int id)>();\n        int id = 0;\n\n        foreach (int num in nums) {\n            queue_minHeap.Add((num, id++));\n            if (queue_minHeap.Count > k) {\n                var smallest = queue_minHeap.Min;\n                queue_minHeap.Remove(smallest);\n            }\n        }\n\n        return queue_minHeap.Min.val;\n    }\n\n    static void Main() {\n        int[] nums = {3, 2, 1, 5, 6, 4};\n        int k = 2;\n        Console.WriteLine($"The {k}th largest element is: {FindKthLargest(nums, k)}");\n    }\n}\n',
        swift:
          'func findKthLargest(_ nums: [Int], _ k: Int) -> Int {\n    var queue_minHeap: [Int] = []\n\n    func siftUp() {\n        var i = queue_minHeap.count - 1\n        while i > 0 {\n            let parent = (i - 1) / 2\n            if queue_minHeap[parent] <= queue_minHeap[i] { break }\n            queue_minHeap.swapAt(parent, i)\n            i = parent\n        }\n    }\n\n    func siftDown() {\n        var i = 0\n        let n = queue_minHeap.count\n        while true {\n            var smallest = i\n            let left = 2 * i + 1\n            let right = 2 * i + 2\n            if left < n && queue_minHeap[left] < queue_minHeap[smallest] { smallest = left }\n            if right < n && queue_minHeap[right] < queue_minHeap[smallest] { smallest = right }\n            if smallest == i { break }\n            queue_minHeap.swapAt(i, smallest)\n            i = smallest\n        }\n    }\n\n    for num in nums {\n        queue_minHeap.append(num)\n        siftUp()\n        if queue_minHeap.count > k {\n            queue_minHeap[0] = queue_minHeap.removeLast()\n            siftDown()\n        }\n    }\n\n    return queue_minHeap[0]\n}\n\nlet nums = [3, 2, 1, 5, 6, 4]\nlet k = 2\nprint("The \\(k)th largest element is: \\(findKthLargest(nums, k))")\n',
        kotlin:
          'import java.util.PriorityQueue\n\nfun findKthLargest(nums: IntArray, k: Int): Int {\n    val queue_minHeap = PriorityQueue<Int>()\n\n    for (num in nums) {\n        queue_minHeap.offer(num)\n        if (queue_minHeap.size > k) {\n            queue_minHeap.poll()\n        }\n    }\n\n    return queue_minHeap.peek()\n}\n\nfun main() {\n    val nums = intArrayOf(3, 2, 1, 5, 6, 4)\n    val k = 2\n    println("The ${k}th largest element is: ${findKthLargest(nums, k)}")\n}\n',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def findKthLargest(nums: Array[Int], k: Int): Int = {\n        val queue_minHeap = mutable.PriorityQueue[Int]()(Ordering.Int.reverse)\n\n        for (num <- nums) {\n            queue_minHeap.enqueue(num)\n            if (queue_minHeap.size > k) {\n                queue_minHeap.dequeue()\n            }\n        }\n\n        queue_minHeap.head\n    }\n\n    val nums = Array(3, 2, 1, 5, 6, 4)\n    val k = 2\n    println(s"The ${k}th largest element is: ${findKthLargest(nums, k)}")\n}\n',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n)\n\ntype IntMinHeap []int\n\nfunc (h IntMinHeap) Len() int            { return len(h) }\nfunc (h IntMinHeap) Less(i, j int) bool  { return h[i] < h[j] }\nfunc (h IntMinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }\nfunc (h *IntMinHeap) Push(x interface{}) { *h = append(*h, x.(int)) }\nfunc (h *IntMinHeap) Pop() interface{} {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[:n-1]\n    return x\n}\n\nfunc findKthLargest(nums []int, k int) int {\n    queue_minHeap := &IntMinHeap{}\n    heap.Init(queue_minHeap)\n\n    for _, num := range nums {\n        heap.Push(queue_minHeap, num)\n        if queue_minHeap.Len() > k {\n            heap.Pop(queue_minHeap)\n        }\n    }\n\n    return (*queue_minHeap)[0]\n}\n\nfunc main() {\n    nums := []int{3, 2, 1, 5, 6, 4}\n    k := 2\n    fmt.Printf("The %dth largest element is: %d\\n", k, findKthLargest(nums, k))\n}\n',
        rust: 'use std::collections::BinaryHeap;\nuse std::cmp::Reverse;\n\nfn find_kth_largest(nums: &[i32], k: usize) -> i32 {\n    let mut min_heap: BinaryHeap<Reverse<i32>> = BinaryHeap::new();\n\n    for &num in nums {\n        min_heap.push(Reverse(num));\n        if min_heap.len() > k {\n            min_heap.pop();\n        }\n    }\n\n    min_heap.peek().unwrap().0\n}\n\nfn main() {\n    let nums = vec![3, 2, 1, 5, 6, 4];\n    let k = 2;\n    println!("The {}th largest element is: {}", k, find_kth_largest(&nums, k));\n}\n',
      },
    },
    {
      name: "Top K Frequent Elements",
      href: "/algorithms/heap/top-k-frequent",
      type: "Medium",
      related: [
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
        {
          name: "Bucket Sort",
          href: "/algorithms/sorting/bucket-sort",
        },
        {
          name: "Group Anagrams",
          href: "/algorithms/hash_maps/group-anagrams",
        },
        {
          name: "LFU Cache Design",
          href: "/algorithms/hash_maps/lfu-cache",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Top K Frequent Elements",
        },
        {
          tag: "p",
          text: "Given an array, find the k elements that occur most frequently. This problem combines two earlier techniques from this reference directly: a hash map to count each element's frequency in one O(n) pass (exactly like the Hash Maps section's frequency-counting pattern), followed by a size-k min-heap (exactly like Kth Largest Element above, but keyed by FREQUENCY instead of raw value) to extract the top k frequencies in O(n log k).",
        },
        {
          tag: "p",
          text: "This is a clean demonstration of algorithmic COMPOSITION: rather than being a fundamentally new technique, it's the direct combination of two patterns already covered elsewhere in this reference, applied in sequence — count first, then heap-select. Recognising when a problem decomposes into 'apply technique A, then feed the result into technique B' is itself a core algorithmic skill.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Finding the most common k items in a dataset — trending topics, most-frequent search queries, most-played songs, word-frequency analysis (top k words in a document)",
            "Any 'top-k by some derived/computed metric' problem, where the metric itself (here, frequency) must first be computed via a preliminary pass before the heap-selection step can begin",
            "As a direct illustration of composing the Hash Map frequency-counting pattern with the size-k min-heap pattern — recognising this composition is more valuable long-term than memorising the specific problem",
            "An alternative O(n) average-case approach exists using Bucket Sort (bucket index = frequency, since frequency is bounded by n) when k is close to n or when the O(n log k) heap approach's log factor genuinely matters at scale",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "If k equals the total number of distinct elements (i.e. you need ALL elements ordered by frequency, not just the top k), a full sort by frequency is simpler and asymptotically no worse — the heap-based size-k approach earns its keep specifically when k is meaningfully smaller than the number of distinct elements.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n log k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n log k)",
          },
          {
            tag: "p",
            text: "Both phases — frequency counting and heap selection — always process their full input regardless of value distribution: counting always requires one full pass over n elements, and heap selection always requires examining every distinct element found.",
          },
          {
            tag: "ul",
            items: [
              "Phase 1 (frequency counting): O(n) — one hash map update per element, unconditionally",
              "Phase 2 (heap selection): O(d log k), where d is the number of distinct elements (d ≤ n) — each distinct element triggers an O(1) comparison and possibly an O(log k) heap operation",
              "Combined: O(n) + O(d log k) = O(n log k) in the standard classification, since d ≤ n",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n log k)",
          },
          {
            tag: "p",
            text: "Both phases perform the same fixed structural work regardless of how frequencies happen to be distributed across distinct elements — counting cost depends only on total element count, and heap-selection cost depends only on distinct-element count and k.",
          },
          {
            tag: "ul",
            items: [
              "Phase 1: O(n), always a single full pass",
              "Phase 2: O(d log k), where most distinct elements require an O(1) comparison and a fraction require the full O(log k) heap insertion-and-eviction",
              "Total: O(n + d log k), simplified to O(n log k) in the standard worst-case-d classification",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log k)",
          },
          {
            tag: "p",
            text: "If every element in the input is distinct (d = n, the maximum possible number of distinct elements), Phase 2's cost reaches its maximum, dominating the combined bound.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: d = n distinct elements, each requiring up to O(log k) heap work in Phase 2: O(n log k)",
              "Combined with Phase 1's O(n): O(n) + O(n log k) = O(n log k)",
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
            text: "The frequency-counting hash map must store an entry for every distinct element encountered, which in the best case (few distinct elements) is much smaller than n, though the heap itself stays bounded at O(k) regardless.",
          },
          {
            tag: "ul",
            items: [
              "Frequency hash map: O(d), where d ≤ n is the number of distinct elements",
              "Heap: O(k)",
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
            text: "The frequency hash map's size scales with the number of distinct elements, which in the average case for typical data is some fraction of n, while the heap remains bounded by k throughout.",
          },
          {
            tag: "ul",
            items: ["Frequency hash map: O(d) ≤ O(n)", "Heap: O(k), where k ≤ d ≤ n always"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "If every element in the input is distinct, the frequency hash map must store n separate entries, reaching its maximum possible size.",
          },
          {
            tag: "ul",
            items: [
              "Frequency hash map: O(n) when all elements are distinct (d = n)",
              "Heap: O(k), still bounded separately and much smaller than n in typical use",
              "Combined: O(n), dominated by the hash map in the worst case",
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
          text: "function topKFrequent(nums, k):\n    freqMap ← empty hash map           // value → count\n\n    for num in nums:\n        freqMap[num] ← freqMap.get(num, 0) + 1\n\n    queue_minHeap ← empty min-heap           // ordered by frequency\n\n    for (value, freq) in freqMap:\n        push(queue_minHeap, (freq, value))\n        if size(queue_minHeap) > k:\n            pop(queue_minHeap)                // evict the currently-least-frequent of the top-k candidates\n\n    return [value for (freq, value) in queue_minHeap]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Phase 1: scan the input array once, building a hash map from each distinct value to its total occurrence count — exactly the standard frequency-counting pattern.",
            "Phase 2: iterate over the distinct (value, frequency) pairs from the hash map, maintaining a min-heap ordered by frequency, capped at size k — exactly the same size-k-min-heap technique as Kth Largest Element, but the comparison key is now frequency rather than raw value.",
            "For each (value, frequency) pair, push it onto the heap; if this exceeds size k, pop the entry with the smallest frequency, correctly evicting whichever of the current top-(k+1) candidates is least frequent.",
            "After processing all distinct elements, the heap contains exactly the k elements with the highest frequencies — extract their values as the final answer.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Phase 1's correctness is immediate: a hash map correctly and exactly counts the occurrences of every distinct value with a single pass. Phase 2's correctness follows from the exact same invariant argument as Kth Largest Element, applied to frequency instead of raw value: after processing any prefix of the distinct (value, frequency) pairs, the heap contains exactly the k highest-frequency elements seen so far, since each new candidate is added and, if it would exceed size k, the lowest-frequency entry among the current top-(k+1) is correctly evicted. By induction, after processing all distinct elements, the heap holds exactly the true k most frequent elements of the original input.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <unordered_map>\n#include <queue>\n\nusing namespace std;\n\nvector<int> topKFrequent(const vector<int>& nums, int k) {\n    unordered_map<int, int> freqMap;\n    for (int num : nums) {\n        freqMap[num]++;\n    }\n\n    // Min-heap of (frequency, value) pairs, ordered by frequency.\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> queue_minHeap;\n\n    for (const auto& [value, freq] : freqMap) {\n        queue_minHeap.push({freq, value});\n        if ((int)queue_minHeap.size() > k) {\n            queue_minHeap.pop();\n        }\n    }\n\n    vector<int> result;\n    while (!queue_minHeap.empty()) {\n        result.push_back(queue_minHeap.top().second);\n        queue_minHeap.pop();\n    }\n\n    return result;\n}\n\nint main() {\n    vector<int> nums = {1, 1, 1, 2, 2, 3};\n    int k = 2;\n\n    vector<int> res = topKFrequent(nums, k);\n\n    cout << "Top " << k << " frequent elements: ";\n    for (int num : res) {\n        cout << num << " ";\n    }\n    cout << endl;\n\n    return 0;\n}\n',
        python:
          'import heapq\nfrom collections import Counter\n\ndef top_k_frequent(nums, k):\n    freq_map = Counter(nums)\n    min_heap = []\n\n    for value, freq in freq_map.items():\n        heapq.heappush(min_heap, (freq, value))\n        if len(min_heap) > k:\n            heapq.heappop(min_heap)\n\n    return [value for freq, value in min_heap]\n\nif __name__ == "__main__":\n    nums = [1, 1, 1, 2, 2, 3]\n    k = 2\n    res = top_k_frequent(nums, k)\n    print(f"Top {k} frequent elements: {res}")\n',
        java: 'import java.util.*;\n\npublic class Main {\n    public static List<Integer> topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freqMap = new HashMap<>();\n        for (int num : nums) {\n            freqMap.merge(num, 1, Integer::sum);\n        }\n\n        PriorityQueue<int[]> queue_minHeap = new PriorityQueue<>((a, b) -> a[1] - b[1]);\n\n        for (Map.Entry<Integer, Integer> entry : freqMap.entrySet()) {\n            queue_minHeap.offer(new int[]{entry.getKey(), entry.getValue()});\n            if (queue_minHeap.size() > k) {\n                queue_minHeap.poll();\n            }\n        }\n\n        List<Integer> result = new ArrayList<>();\n        while (!queue_minHeap.isEmpty()) {\n            result.add(queue_minHeap.poll()[0]);\n        }\n\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {1, 1, 1, 2, 2, 3};\n        int k = 2;\n        List<Integer> res = topKFrequent(nums, k);\n        System.out.println("Top " + k + " frequent elements: " + res);\n    }\n}\n',
        js: "function topKFrequent(nums, k) {\n    const freqMap = new Map();\n    for (const num of nums) {\n        freqMap.set(num, (freqMap.get(num) || 0) + 1);\n    }\n\n    // Binary min-heap of [freq, value] pairs, ordered by freq.\n    const heap = [];\n\n    const siftUp = () => {\n        let i = heap.length - 1;\n        while (i > 0) {\n            const parent = (i - 1) >> 1;\n            if (heap[parent][0] <= heap[i][0]) break;\n            [heap[parent], heap[i]] = [heap[i], heap[parent]];\n            i = parent;\n        }\n    };\n\n    const siftDown = () => {\n        let i = 0;\n        const n = heap.length;\n        while (true) {\n            let smallest = i;\n            const left = 2 * i + 1;\n            const right = 2 * i + 2;\n            if (left < n && heap[left][0] < heap[smallest][0]) smallest = left;\n            if (right < n && heap[right][0] < heap[smallest][0]) smallest = right;\n            if (smallest === i) break;\n            [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n            i = smallest;\n        }\n    };\n\n    const push = (entry) => {\n        heap.push(entry);\n        siftUp();\n    };\n\n    const pop = () => {\n        const top = heap[0];\n        const last = heap.pop();\n        if (heap.length > 0) {\n            heap[0] = last;\n            siftDown();\n        }\n        return top;\n    };\n\n    for (const [value, freq] of freqMap.entries()) {\n        push([freq, value]);\n        if (heap.length > k) {\n            pop();\n        }\n    }\n\n    return heap.map(([freq, value]) => value);\n}\n\nconst nums = [1, 1, 1, 2, 2, 3];\nconst k = 2;\nconst res = topKFrequent(nums, k);\nconsole.log(`Top ${k} frequent elements: ${res}`);\n",
        c: '#include <stdio.h>\n#include <stdlib.h>\n\n// Simple linear-scan frequency map (bounded input range) + array min-heap of size k.\ntypedef struct { int value; int freq; } Entry;\n\nvoid siftUp(Entry* heap, int i) {\n    while (i > 0) {\n        int parent = (i - 1) / 2;\n        if (heap[parent].freq <= heap[i].freq) break;\n        Entry temp = heap[parent]; heap[parent] = heap[i]; heap[i] = temp;\n        i = parent;\n    }\n}\n\nvoid siftDown(Entry* heap, int size) {\n    int i = 0;\n    while (1) {\n        int smallest = i;\n        int left = 2 * i + 1;\n        int right = 2 * i + 2;\n        if (left < size && heap[left].freq < heap[smallest].freq) smallest = left;\n        if (right < size && heap[right].freq < heap[smallest].freq) smallest = right;\n        if (smallest == i) break;\n        Entry temp = heap[i]; heap[i] = heap[smallest]; heap[smallest] = temp;\n        i = smallest;\n    }\n}\n\nint main() {\n    int nums[] = {1, 1, 1, 2, 2, 3};\n    int n = 6;\n    int k = 2;\n\n    // Frequency count via a small hash-free lookup (values assumed small/non-negative here).\n    int maxVal = 0;\n    for (int i = 0; i < n; i++) if (nums[i] > maxVal) maxVal = nums[i];\n    int* freq = (int*)calloc(maxVal + 1, sizeof(int));\n    for (int i = 0; i < n; i++) freq[nums[i]]++;\n\n    Entry* heap = (Entry*)malloc(k * sizeof(Entry));\n    int heapSize = 0;\n\n    for (int v = 0; v <= maxVal; v++) {\n        if (freq[v] == 0) continue;\n        Entry e = {v, freq[v]};\n        if (heapSize < k) {\n            heap[heapSize++] = e;\n            siftUp(heap, heapSize - 1);\n        } else if (e.freq > heap[0].freq) {\n            heap[0] = e;\n            siftDown(heap, heapSize);\n        }\n    }\n\n    printf("Top %d frequent elements: ", k);\n    for (int i = 0; i < heapSize; i++) {\n        printf("%d ", heap[i].value);\n    }\n    printf("\\n");\n\n    free(freq);\n    free(heap);\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program {\n    static List<int> TopKFrequent(int[] nums, int k) {\n        var freqMap = new Dictionary<int, int>();\n        foreach (int num in nums) {\n            freqMap[num] = freqMap.GetValueOrDefault(num, 0) + 1;\n        }\n\n        var queue_minHeap = new SortedSet<(int freq, int value)>();\n\n        foreach (var kvp in freqMap) {\n            queue_minHeap.Add((kvp.Value, kvp.Key));\n            if (queue_minHeap.Count > k) {\n                queue_minHeap.Remove(queue_minHeap.Min);\n            }\n        }\n\n        return queue_minHeap.Select(entry => entry.value).ToList();\n    }\n\n    static void Main() {\n        int[] nums = {1, 1, 1, 2, 2, 3};\n        int k = 2;\n        var res = TopKFrequent(nums, k);\n        Console.WriteLine($"Top {k} frequent elements: [{string.Join(", ", res)}]");\n    }\n}\n',
        swift:
          'func topKFrequent(_ nums: [Int], _ k: Int) -> [Int] {\n    var freqMap: [Int: Int] = [:]\n    for num in nums {\n        freqMap[num, default: 0] += 1\n    }\n\n    var heap: [(freq: Int, value: Int)] = []\n\n    func siftUp() {\n        var i = heap.count - 1\n        while i > 0 {\n            let parent = (i - 1) / 2\n            if heap[parent].freq <= heap[i].freq { break }\n            heap.swapAt(parent, i)\n            i = parent\n        }\n    }\n\n    func siftDown() {\n        var i = 0\n        let n = heap.count\n        while true {\n            var smallest = i\n            let left = 2 * i + 1\n            let right = 2 * i + 2\n            if left < n && heap[left].freq < heap[smallest].freq { smallest = left }\n            if right < n && heap[right].freq < heap[smallest].freq { smallest = right }\n            if smallest == i { break }\n            heap.swapAt(i, smallest)\n            i = smallest\n        }\n    }\n\n    for (value, freq) in freqMap {\n        heap.append((freq, value))\n        siftUp()\n        if heap.count > k {\n            heap[0] = heap.removeLast()\n            siftDown()\n        }\n    }\n\n    return heap.map { $0.value }\n}\n\nlet nums = [1, 1, 1, 2, 2, 3]\nlet k = 2\nlet res = topKFrequent(nums, k)\nprint("Top \\(k) frequent elements: \\(res)")\n',
        kotlin:
          'import java.util.PriorityQueue\n\nfun topKFrequent(nums: IntArray, k: Int): List<Int> {\n    val freqMap = HashMap<Int, Int>()\n    for (num in nums) {\n        freqMap[num] = (freqMap[num] ?: 0) + 1\n    }\n\n    val queue_minHeap = PriorityQueue<Pair<Int, Int>>(compareBy { it.second }) // (value, freq)\n\n    for ((value, freq) in freqMap) {\n        queue_minHeap.offer(value to freq)\n        if (queue_minHeap.size > k) {\n            queue_minHeap.poll()\n        }\n    }\n\n    return queue_minHeap.map { it.first }\n}\n\nfun main() {\n    val nums = intArrayOf(1, 1, 1, 2, 2, 3)\n    val k = 2\n    val res = topKFrequent(nums, k)\n    println("Top $k frequent elements: $res")\n}\n',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def topKFrequent(nums: Array[Int], k: Int): List[Int] = {\n        val freqMap = mutable.Map[Int, Int]()\n        for (num <- nums) {\n            freqMap(num) = freqMap.getOrElse(num, 0) + 1\n        }\n\n        val ord = Ordering.by[(Int, Int), Int](_._2).reverse // order by freq, min on top\n        val queue_minHeap = mutable.PriorityQueue[(Int, Int)]()(ord)\n\n        for ((value, freq) <- freqMap) {\n            queue_minHeap.enqueue((value, freq))\n            if (queue_minHeap.size > k) {\n                queue_minHeap.dequeue()\n            }\n        }\n\n        queue_minHeap.map(_._1).toList\n    }\n\n    val nums = Array(1, 1, 1, 2, 2, 3)\n    val k = 2\n    val res = topKFrequent(nums, k)\n    println(s"Top $k frequent elements: $res")\n}\n',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n)\n\ntype Entry struct {\n    value int\n    freq  int\n}\n\ntype EntryHeap []Entry\n\nfunc (h EntryHeap) Len() int            { return len(h) }\nfunc (h EntryHeap) Less(i, j int) bool  { return h[i].freq < h[j].freq }\nfunc (h EntryHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }\nfunc (h *EntryHeap) Push(x interface{}) { *h = append(*h, x.(Entry)) }\nfunc (h *EntryHeap) Pop() interface{} {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[:n-1]\n    return x\n}\n\nfunc topKFrequent(nums []int, k int) []int {\n    freqMap := make(map[int]int)\n    for _, num := range nums {\n        freqMap[num]++\n    }\n\n    queue_minHeap := &EntryHeap{}\n    heap.Init(queue_minHeap)\n\n    for value, freq := range freqMap {\n        heap.Push(queue_minHeap, Entry{value, freq})\n        if queue_minHeap.Len() > k {\n            heap.Pop(queue_minHeap)\n        }\n    }\n\n    result := make([]int, queue_minHeap.Len())\n    for i := len(result) - 1; i >= 0; i-- {\n        result[i] = heap.Pop(queue_minHeap).(Entry).value\n    }\n\n    return result\n}\n\nfunc main() {\n    nums := []int{1, 1, 1, 2, 2, 3}\n    k := 2\n    res := topKFrequent(nums, k)\n    fmt.Printf("Top %d frequent elements: %v\\n", k, res)\n}\n',
        rust: 'use std::cmp::Ordering;\nuse std::collections::{BinaryHeap, HashMap};\n\n#[derive(Eq, PartialEq)]\nstruct Entry {\n    freq: i32,\n    value: i32,\n}\n\n// Reverse ordering so BinaryHeap behaves as a min-heap on frequency.\nimpl Ord for Entry {\n    fn cmp(&self, other: &Self) -> Ordering {\n        other.freq.cmp(&self.freq)\n    }\n}\nimpl PartialOrd for Entry {\n    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {\n        Some(self.cmp(other))\n    }\n}\n\nfn top_k_frequent(nums: &[i32], k: usize) -> Vec<i32> {\n    let mut freq_map: HashMap<i32, i32> = HashMap::new();\n    for &num in nums {\n        *freq_map.entry(num).or_insert(0) += 1;\n    }\n\n    let mut min_heap: BinaryHeap<Entry> = BinaryHeap::new();\n\n    for (&value, &freq) in freq_map.iter() {\n        min_heap.push(Entry { freq, value });\n        if min_heap.len() > k {\n            min_heap.pop();\n        }\n    }\n\n    min_heap.into_iter().map(|e| e.value).collect()\n}\n\nfn main() {\n    let nums = vec![1, 1, 1, 2, 2, 3];\n    let k = 2;\n    let res = top_k_frequent(&nums, k);\n    println!("Top {} frequent elements: {:?}", k, res);\n}\n',
      },
    },
    {
      name: "Merge K Sorted Lists",
      href: "/algorithms/heap/merge-k",
      type: "Hard",
      related: [
        {
          name: "Merge Sorted Lists",
          href: "/algorithms/linked_lists/merge",
        },
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
        {
          name: "Find Median from Data Stream",
          href: "/algorithms/heap/median-stream",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Merge K Sorted Lists",
        },
        {
          tag: "p",
          text: "Given k already-sorted linked lists, this problem asks for a single sorted list containing all their elements combined. Merging them pairwise (merge list 1 with list 2, then merge that result with list 3, and so on) costs O(N·k) in the worst case, where N is the total number of elements across all lists — a min-heap-based approach achieves the better O(N log k).",
        },
        {
          tag: "p",
          text: "The technique generalises the standard two-list merge (from Merge Sort) by replacing the 'compare two front elements' step with 'find the minimum among up to k front elements', using a min-heap to make that minimum-finding step O(log k) instead of O(k). The heap holds at most one node from each of the k lists at any time — specifically, the current 'front' (unprocessed) node of each list that still has remaining elements.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Merging more than 2 sorted sequences simultaneously, where a sequence of pairwise merges would be asymptotically slower",
            "External sorting (merging many sorted runs/chunks too large to fit in memory simultaneously) — database systems and large-scale sort-merge operations use exactly this k-way merge technique",
            "Distributed systems combining sorted result streams from multiple shards/nodes into one globally sorted output",
            "As a direct generalisation of the two-pointer merge technique (see Linked Lists: Merge Sorted Lists) to k inputs instead of 2, using a heap to handle the 'which of k candidates is smallest' decision efficiently",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Pairwise merging (merge lists one at a time into a running result) is also O(N log k) if done via DIVIDE AND CONQUER (merge pairs of lists, then merge pairs of results, halving the list count each round) — the heap-based approach achieves the same asymptotic bound with a different, often simpler-to-implement, mechanism.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(N log k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(N log k)",
          },
          {
            tag: "p",
            text: "Every one of the N total nodes across all k lists must be extracted from the heap and appended to the result exactly once — there's no shortcut even for the most favourably arranged input values.",
          },
          {
            tag: "ul",
            items: [
              "Initial heap construction: insert the first node of each of the k lists — O(k log k)",
              "N total extract-min operations (one per node across all lists), each O(log k) since the heap never holds more than k elements at once: O(N log k)",
              "Combined: O(k log k) + O(N log k) = O(N log k), since N ≥ k always",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(N log k)",
          },
          {
            tag: "p",
            text: "Every node extraction and the corresponding insertion of that list's next node both cost O(log k), regardless of how the N total elements happen to be distributed across the k lists or what their actual values are.",
          },
          {
            tag: "ul",
            items: [
              "N extract-min + N insert operations (one pair per node processed), each O(log k): O(N log k) total",
              "No input distribution changes this fixed per-node cost",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(N log k)",
          },
          {
            tag: "p",
            text: "No arrangement of values across the k lists increases the cost beyond the fixed per-node O(log k) heap operations — this is simultaneously the best, average, and worst case, since the heap always maintains exactly the same structural size bound (at most k elements) throughout.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(N log k)",
              "This is a genuine improvement over naive pairwise merging's O(N·k) worst case, achieved entirely by using the heap to find the minimum-of-k-candidates in O(log k) instead of O(k)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(k)",
          },
          {
            tag: "p",
            text: "The heap never holds more than one node per input list at any given time, so its size is structurally bounded by k regardless of how many total elements (N) exist across all lists.",
          },
          {
            tag: "ul",
            items: [
              "Heap: at most k entries (one current-front node per non-exhausted list) — O(k)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(k)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by k alone, since the heap's size invariant (at most one entry per list) doesn't depend on N, the total element count, or how elements are distributed across the lists.",
          },
          {
            tag: "ul",
            items: [
              "Heap: O(k), regardless of N — the merged output itself is typically built by relinking existing nodes (as in Merge Sorted Lists), not allocating new ones, so it doesn't add to auxiliary space",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(k)",
          },
          {
            tag: "p",
            text: "No distribution of values or list lengths grows the heap beyond k elements — this is an enforced structural invariant of the algorithm, just like the Kth Largest Element technique above.",
          },
          {
            tag: "ul",
            items: ["Heap: strictly bounded at O(k), identical across all cases"],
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
          text: "function mergeKLists(lists):\n    queue_minHeap ← empty min-heap          // ordered by node value\n\n    for list in lists:\n        if list is not null:\n            push(queue_minHeap, list)        // push the head node of each non-empty list\n\n    dummy ← new Node(0)\n    tail ← dummy\n\n    while queue_minHeap is not empty:\n        smallestNode ← pop(queue_minHeap)    // node with the globally smallest current value\n        tail.next ← smallestNode\n        tail ← tail.next\n\n        if smallestNode.next is not null:\n            push(queue_minHeap, smallestNode.next)   // advance that list, push its new front\n\n    return dummy.next",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise the heap with the head node of every non-empty input list — at most k entries, one per list.",
            "Repeatedly extract the minimum-value node from the heap (this is, among all k lists' current fronts, the globally smallest available value) and append it to the merged result.",
            "If the just-extracted node has a next node in its original list, push THAT node onto the heap — this correctly 'advances' that particular list's contribution by one step.",
            "Repeat until the heap is empty, meaning every node from every list has been extracted and appended to the result exactly once.",
            "Using a dummy sentinel head (exactly as in the two-list merge technique) avoids any special-casing for the very first node of the merged result.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at every point, the heap contains exactly the current 'front' node of every list that still has unprocessed elements, and everything already appended to the result is correctly sorted and represents exactly the globally smallest (length-so-far) elements available across all k lists' remaining portions. Each iteration correctly extends this invariant: the heap's minimum is, by construction, the smallest among all k lists' current fronts — and since every individual list is itself sorted, no list's LATER elements could possibly be smaller than its own current front, so the heap's global minimum really is the smallest element available from the combination of everything not yet merged. By induction over the N total extraction steps, the final result is fully and correctly sorted.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n\nusing namespace std;\n\nstruct ListNode {\n    int val;\n    ListNode* next;\n    ListNode(int x) : val(x), next(nullptr) {}\n};\n\nstruct Compare {\n    bool operator()(ListNode* a, ListNode* b) {\n        return a->val > b->val;\n    }\n};\n\nListNode* mergeKLists(vector<ListNode*>& lists) {\n    priority_queue<ListNode*, vector<ListNode*>, Compare> queue_minHeap;\n\n    for (ListNode* node : lists) {\n        if (node != nullptr) queue_minHeap.push(node);\n    }\n\n    ListNode dummy(0);\n    ListNode* tail = &dummy;\n\n    while (!queue_minHeap.empty()) {\n        ListNode* smallest = queue_minHeap.top();\n        queue_minHeap.pop();\n\n        tail->next = smallest;\n        tail = tail->next;\n\n        if (smallest->next != nullptr) queue_minHeap.push(smallest->next);\n    }\n\n    return dummy.next;\n}\n\nListNode* createList(const vector<int>& vals) {\n    ListNode dummy(0);\n    ListNode* curr = &dummy;\n    for (int v : vals) {\n        curr->next = new ListNode(v);\n        curr = curr->next;\n    }\n    return dummy.next;\n}\n\nvoid printList(ListNode* head) {\n    while (head != nullptr) {\n        cout << head->val << " -> ";\n        head = head->next;\n    }\n    cout << "NULL" << endl;\n}\n\nint main() {\n    vector<ListNode*> lists;\n    lists.push_back(createList({1, 4, 5}));\n    lists.push_back(createList({1, 3, 4}));\n    lists.push_back(createList({2, 6}));\n\n    ListNode* mergedHead = mergeKLists(lists);\n\n    cout << "Merged List: ";\n    printList(mergedHead);\n\n    return 0;\n}\n',
        python:
          'import heapq\n\nclass ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_k_lists(lists):\n    min_heap = []\n    for i, node in enumerate(lists):\n        if node is not None:\n            heapq.heappush(min_heap, (node.val, i, node))\n\n    dummy = ListNode(0)\n    tail = dummy\n\n    while min_heap:\n        val, i, smallest = heapq.heappop(min_heap)\n        tail.next = smallest\n        tail = tail.next\n\n        if smallest.next is not None:\n            heapq.heappush(min_heap, (smallest.next.val, i, smallest.next))\n\n    return dummy.next\n\ndef create_list(vals):\n    dummy = ListNode(0)\n    curr = dummy\n    for v in vals:\n        curr.next = ListNode(v)\n        curr = curr.next\n    return dummy.next\n\ndef print_list(head):\n    result = []\n    while head:\n        result.append(str(head.val))\n        head = head.next\n    print(" -> ".join(result) + " -> NULL")\n\nif __name__ == "__main__":\n    lists = [create_list([1, 4, 5]), create_list([1, 3, 4]), create_list([2, 6])]\n    merged_head = merge_k_lists(lists)\n    print("Merged List: ", end="")\n    print_list(merged_head)\n',
        java: 'import java.util.PriorityQueue;\n\npublic class Main {\n    static class ListNode {\n        int val;\n        ListNode next;\n        ListNode(int x) { val = x; }\n    }\n\n    static ListNode mergeKLists(ListNode[] lists) {\n        PriorityQueue<ListNode> queue_minHeap = new PriorityQueue<>((a, b) -> a.val - b.val);\n\n        for (ListNode node : lists) {\n            if (node != null) queue_minHeap.offer(node);\n        }\n\n        ListNode dummy = new ListNode(0);\n        ListNode tail = dummy;\n\n        while (!queue_minHeap.isEmpty()) {\n            ListNode smallest = queue_minHeap.poll();\n            tail.next = smallest;\n            tail = tail.next;\n\n            if (smallest.next != null) queue_minHeap.offer(smallest.next);\n        }\n\n        return dummy.next;\n    }\n\n    static ListNode createList(int[] vals) {\n        ListNode dummy = new ListNode(0);\n        ListNode curr = dummy;\n        for (int v : vals) {\n            curr.next = new ListNode(v);\n            curr = curr.next;\n        }\n        return dummy.next;\n    }\n\n    static void printList(ListNode head) {\n        StringBuilder sb = new StringBuilder();\n        while (head != null) {\n            sb.append(head.val).append(" -> ");\n            head = head.next;\n        }\n        sb.append("NULL");\n        System.out.println(sb);\n    }\n\n    public static void main(String[] args) {\n        ListNode[] lists = {\n            createList(new int[]{1, 4, 5}),\n            createList(new int[]{1, 3, 4}),\n            createList(new int[]{2, 6})\n        };\n\n        ListNode mergedHead = mergeKLists(lists);\n        System.out.print("Merged List: ");\n        printList(mergedHead);\n    }\n}\n',
        js: 'class ListNode {\n    constructor(val, next = null) {\n        this.val = val;\n        this.next = next;\n    }\n}\n\nfunction mergeKLists(lists) {\n    // Simple binary min-heap keyed by node.val\n    const heap = [];\n\n    const siftUp = () => {\n        let i = heap.length - 1;\n        while (i > 0) {\n            const parent = (i - 1) >> 1;\n            if (heap[parent].val <= heap[i].val) break;\n            [heap[parent], heap[i]] = [heap[i], heap[parent]];\n            i = parent;\n        }\n    };\n\n    const siftDown = () => {\n        let i = 0;\n        const n = heap.length;\n        while (true) {\n            let smallest = i;\n            const left = 2 * i + 1;\n            const right = 2 * i + 2;\n            if (left < n && heap[left].val < heap[smallest].val) smallest = left;\n            if (right < n && heap[right].val < heap[smallest].val) smallest = right;\n            if (smallest === i) break;\n            [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n            i = smallest;\n        }\n    };\n\n    const push = (node) => {\n        heap.push(node);\n        siftUp();\n    };\n\n    const pop = () => {\n        const top = heap[0];\n        const last = heap.pop();\n        if (heap.length > 0) {\n            heap[0] = last;\n            siftDown();\n        }\n        return top;\n    };\n\n    for (const node of lists) {\n        if (node !== null) push(node);\n    }\n\n    const dummy = new ListNode(0);\n    let tail = dummy;\n\n    while (heap.length > 0) {\n        const smallest = pop();\n        tail.next = smallest;\n        tail = tail.next;\n\n        if (smallest.next !== null) push(smallest.next);\n    }\n\n    return dummy.next;\n}\n\nfunction createList(vals) {\n    const dummy = new ListNode(0);\n    let curr = dummy;\n    for (const v of vals) {\n        curr.next = new ListNode(v);\n        curr = curr.next;\n    }\n    return dummy.next;\n}\n\nfunction printList(head) {\n    const parts = [];\n    while (head !== null) {\n        parts.push(head.val);\n        head = head.next;\n    }\n    console.log(parts.join(" -> ") + " -> NULL");\n}\n\nconst lists = [createList([1, 4, 5]), createList([1, 3, 4]), createList([2, 6])];\nconst mergedHead = mergeKLists(lists);\nprocess.stdout.write("Merged List: ");\nprintList(mergedHead);\n',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct ListNode {\n    int val;\n    struct ListNode* next;\n} ListNode;\n\nListNode* createNode(int val) {\n    ListNode* node = (ListNode*)malloc(sizeof(ListNode));\n    node->val = val;\n    node->next = NULL;\n    return node;\n}\n\n// Simple array-backed min-heap of ListNode pointers.\nvoid siftUp(ListNode** heap, int i) {\n    while (i > 0) {\n        int parent = (i - 1) / 2;\n        if (heap[parent]->val <= heap[i]->val) break;\n        ListNode* temp = heap[parent]; heap[parent] = heap[i]; heap[i] = temp;\n        i = parent;\n    }\n}\n\nvoid siftDown(ListNode** heap, int size) {\n    int i = 0;\n    while (1) {\n        int smallest = i;\n        int left = 2 * i + 1;\n        int right = 2 * i + 2;\n        if (left < size && heap[left]->val < heap[smallest]->val) smallest = left;\n        if (right < size && heap[right]->val < heap[smallest]->val) smallest = right;\n        if (smallest == i) break;\n        ListNode* temp = heap[i]; heap[i] = heap[smallest]; heap[smallest] = temp;\n        i = smallest;\n    }\n}\n\nListNode* mergeKLists(ListNode** lists, int k) {\n    ListNode** heap = (ListNode**)malloc(k * sizeof(ListNode*));\n    int heapSize = 0;\n\n    for (int i = 0; i < k; i++) {\n        if (lists[i] != NULL) {\n            heap[heapSize++] = lists[i];\n            siftUp(heap, heapSize - 1);\n        }\n    }\n\n    ListNode dummy; dummy.next = NULL;\n    ListNode* tail = &dummy;\n\n    while (heapSize > 0) {\n        ListNode* smallest = heap[0];\n        heap[0] = heap[heapSize - 1];\n        heapSize--;\n        siftDown(heap, heapSize);\n\n        tail->next = smallest;\n        tail = tail->next;\n\n        if (smallest->next != NULL) {\n            heap[heapSize++] = smallest->next;\n            siftUp(heap, heapSize - 1);\n        }\n    }\n\n    free(heap);\n    return dummy.next;\n}\n\nListNode* createList(int* vals, int n) {\n    ListNode dummy; dummy.next = NULL;\n    ListNode* curr = &dummy;\n    for (int i = 0; i < n; i++) {\n        curr->next = createNode(vals[i]);\n        curr = curr->next;\n    }\n    return dummy.next;\n}\n\nvoid printList(ListNode* head) {\n    while (head != NULL) {\n        printf("%d -> ", head->val);\n        head = head->next;\n    }\n    printf("NULL\\n");\n}\n\nint main() {\n    int a[] = {1, 4, 5};\n    int b[] = {1, 3, 4};\n    int c[] = {2, 6};\n\n    ListNode* lists[3];\n    lists[0] = createList(a, 3);\n    lists[1] = createList(b, 3);\n    lists[2] = createList(c, 2);\n\n    ListNode* mergedHead = mergeKLists(lists, 3);\n    printf("Merged List: ");\n    printList(mergedHead);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass ListNode {\n    public int Val;\n    public ListNode Next;\n    public ListNode(int val) { Val = val; }\n}\n\nclass Program {\n    static ListNode MergeKLists(List<ListNode> lists) {\n        var queue_minHeap = new SortedSet<(int val, int id, ListNode node)>();\n        int id = 0;\n\n        foreach (var node in lists) {\n            if (node != null) queue_minHeap.Add((node.Val, id++, node));\n        }\n\n        var dummy = new ListNode(0);\n        var tail = dummy;\n\n        while (queue_minHeap.Count > 0) {\n            var smallestEntry = queue_minHeap.Min;\n            queue_minHeap.Remove(smallestEntry);\n            var smallest = smallestEntry.node;\n\n            tail.Next = smallest;\n            tail = tail.Next;\n\n            if (smallest.Next != null) queue_minHeap.Add((smallest.Next.Val, id++, smallest.Next));\n        }\n\n        return dummy.Next;\n    }\n\n    static ListNode CreateList(int[] vals) {\n        var dummy = new ListNode(0);\n        var curr = dummy;\n        foreach (int v in vals) {\n            curr.Next = new ListNode(v);\n            curr = curr.Next;\n        }\n        return dummy.Next;\n    }\n\n    static void PrintList(ListNode head) {\n        var parts = new List<string>();\n        while (head != null) {\n            parts.Add(head.Val.ToString());\n            head = head.Next;\n        }\n        Console.WriteLine(string.Join(" -> ", parts) + " -> NULL");\n    }\n\n    static void Main() {\n        var lists = new List<ListNode> {\n            CreateList(new[] {1, 4, 5}),\n            CreateList(new[] {1, 3, 4}),\n            CreateList(new[] {2, 6})\n        };\n\n        var mergedHead = MergeKLists(lists);\n        Console.Write("Merged List: ");\n        PrintList(mergedHead);\n    }\n}\n',
        swift:
          'class ListNode {\n    var val: Int\n    var next: ListNode?\n    init(_ val: Int) { self.val = val }\n}\n\nfunc mergeKLists(_ lists: [ListNode?]) -> ListNode? {\n    var heap: [ListNode] = []\n\n    func siftUp() {\n        var i = heap.count - 1\n        while i > 0 {\n            let parent = (i - 1) / 2\n            if heap[parent].val <= heap[i].val { break }\n            heap.swapAt(parent, i)\n            i = parent\n        }\n    }\n\n    func siftDown() {\n        var i = 0\n        let n = heap.count\n        while true {\n            var smallest = i\n            let left = 2 * i + 1\n            let right = 2 * i + 2\n            if left < n && heap[left].val < heap[smallest].val { smallest = left }\n            if right < n && heap[right].val < heap[smallest].val { smallest = right }\n            if smallest == i { break }\n            heap.swapAt(i, smallest)\n            i = smallest\n        }\n    }\n\n    func push(_ node: ListNode) {\n        heap.append(node)\n        siftUp()\n    }\n\n    func pop() -> ListNode {\n        let top = heap[0]\n        let last = heap.removeLast()\n        if !heap.isEmpty {\n            heap[0] = last\n            siftDown()\n        }\n        return top\n    }\n\n    for node in lists {\n        if let node = node { push(node) }\n    }\n\n    let dummy = ListNode(0)\n    var tail = dummy\n\n    while !heap.isEmpty {\n        let smallest = pop()\n        tail.next = smallest\n        tail = smallest\n\n        if let next = smallest.next { push(next) }\n    }\n\n    return dummy.next\n}\n\nfunc createList(_ vals: [Int]) -> ListNode? {\n    let dummy = ListNode(0)\n    var curr = dummy\n    for v in vals {\n        curr.next = ListNode(v)\n        curr = curr.next!\n    }\n    return dummy.next\n}\n\nfunc printList(_ head: ListNode?) {\n    var parts: [String] = []\n    var node = head\n    while let n = node {\n        parts.append(String(n.val))\n        node = n.next\n    }\n    print(parts.joined(separator: " -> ") + " -> NULL")\n}\n\nlet lists = [createList([1, 4, 5]), createList([1, 3, 4]), createList([2, 6])]\nlet mergedHead = mergeKLists(lists)\nprint("Merged List: ", terminator: "")\nprintList(mergedHead)\n',
        kotlin:
          'import java.util.PriorityQueue\n\nclass ListNode(var value: Int) {\n    var next: ListNode? = null\n}\n\nfun mergeKLists(lists: List<ListNode?>): ListNode? {\n    val queue_minHeap = PriorityQueue<ListNode>(compareBy { it.value })\n\n    for (node in lists) {\n        if (node != null) queue_minHeap.offer(node)\n    }\n\n    val dummy = ListNode(0)\n    var tail = dummy\n\n    while (queue_minHeap.isNotEmpty()) {\n        val smallest = queue_minHeap.poll()\n        tail.next = smallest\n        tail = smallest\n\n        smallest.next?.let { queue_minHeap.offer(it) }\n    }\n\n    return dummy.next\n}\n\nfun createList(vals: List<Int>): ListNode? {\n    val dummy = ListNode(0)\n    var curr = dummy\n    for (v in vals) {\n        curr.next = ListNode(v)\n        curr = curr.next!!\n    }\n    return dummy.next\n}\n\nfun printList(head: ListNode?) {\n    val parts = mutableListOf<String>()\n    var node = head\n    while (node != null) {\n        parts.add(node.value.toString())\n        node = node.next\n    }\n    println(parts.joinToString(" -> ") + " -> NULL")\n}\n\nfun main() {\n    val lists = listOf(createList(listOf(1, 4, 5)), createList(listOf(1, 3, 4)), createList(listOf(2, 6)))\n    val mergedHead = mergeKLists(lists)\n    print("Merged List: ")\n    printList(mergedHead)\n}\n',
        scala:
          'import scala.collection.mutable\n\nclass ListNode(var value: Int, var next: ListNode = null)\n\nobject Main extends App {\n    def mergeKLists(lists: List[ListNode]): ListNode = {\n        val ord = Ordering.by[ListNode, Int](_.value).reverse\n        val queue_minHeap = mutable.PriorityQueue[ListNode]()(ord)\n\n        for (node <- lists if node != null) queue_minHeap.enqueue(node)\n\n        val dummy = new ListNode(0)\n        var tail = dummy\n\n        while (queue_minHeap.nonEmpty) {\n            val smallest = queue_minHeap.dequeue()\n            tail.next = smallest\n            tail = smallest\n\n            if (smallest.next != null) queue_minHeap.enqueue(smallest.next)\n        }\n\n        dummy.next\n    }\n\n    def createList(vals: List[Int]): ListNode = {\n        val dummy = new ListNode(0)\n        var curr = dummy\n        for (v <- vals) {\n            curr.next = new ListNode(v)\n            curr = curr.next\n        }\n        dummy.next\n    }\n\n    def printList(head: ListNode): Unit = {\n        val parts = mutable.ListBuffer[String]()\n        var node = head\n        while (node != null) {\n            parts += node.value.toString\n            node = node.next\n        }\n        println(parts.mkString(" -> ") + " -> NULL")\n    }\n\n    val lists = List(createList(List(1, 4, 5)), createList(List(1, 3, 4)), createList(List(2, 6)))\n    val mergedHead = mergeKLists(lists)\n    print("Merged List: ")\n    printList(mergedHead)\n}\n',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n)\n\ntype ListNode struct {\n    Val  int\n    Next *ListNode\n}\n\ntype NodeHeap []*ListNode\n\nfunc (h NodeHeap) Len() int            { return len(h) }\nfunc (h NodeHeap) Less(i, j int) bool  { return h[i].Val < h[j].Val }\nfunc (h NodeHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }\nfunc (h *NodeHeap) Push(x interface{}) { *h = append(*h, x.(*ListNode)) }\nfunc (h *NodeHeap) Pop() interface{} {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[:n-1]\n    return x\n}\n\nfunc mergeKLists(lists []*ListNode) *ListNode {\n    queue_minHeap := &NodeHeap{}\n    heap.Init(queue_minHeap)\n\n    for _, node := range lists {\n        if node != nil {\n            heap.Push(queue_minHeap, node)\n        }\n    }\n\n    dummy := &ListNode{}\n    tail := dummy\n\n    for queue_minHeap.Len() > 0 {\n        smallest := heap.Pop(queue_minHeap).(*ListNode)\n        tail.Next = smallest\n        tail = tail.Next\n\n        if smallest.Next != nil {\n            heap.Push(queue_minHeap, smallest.Next)\n        }\n    }\n\n    return dummy.Next\n}\n\nfunc createList(vals []int) *ListNode {\n    dummy := &ListNode{}\n    curr := dummy\n    for _, v := range vals {\n        curr.Next = &ListNode{Val: v}\n        curr = curr.Next\n    }\n    return dummy.Next\n}\n\nfunc printList(head *ListNode) {\n    for head != nil {\n        fmt.Printf("%d -> ", head.Val)\n        head = head.Next\n    }\n    fmt.Println("NULL")\n}\n\nfunc main() {\n    lists := []*ListNode{\n        createList([]int{1, 4, 5}),\n        createList([]int{1, 3, 4}),\n        createList([]int{2, 6}),\n    }\n\n    mergedHead := mergeKLists(lists)\n    fmt.Print("Merged List: ")\n    printList(mergedHead)\n}\n',
        rust: 'use std::cmp::Ordering;\nuse std::collections::BinaryHeap;\n\n#[derive(Eq, PartialEq)]\nstruct ListNode {\n    val: i32,\n    next: Option<Box<ListNode>>,\n}\n\nimpl ListNode {\n    fn new(val: i32) -> Self {\n        ListNode { val, next: None }\n    }\n}\n\n// Reverse ordering so BinaryHeap (a max-heap) behaves as a min-heap.\nstruct HeapEntry(i32, Box<ListNode>);\n\nimpl Eq for HeapEntry {}\nimpl PartialEq for HeapEntry {\n    fn eq(&self, other: &Self) -> bool { self.0 == other.0 }\n}\nimpl Ord for HeapEntry {\n    fn cmp(&self, other: &Self) -> Ordering { other.0.cmp(&self.0) }\n}\nimpl PartialOrd for HeapEntry {\n    fn partial_cmp(&self, other: &Self) -> Option<Ordering> { Some(self.cmp(other)) }\n}\n\nfn merge_k_lists(lists: Vec<Option<Box<ListNode>>>) -> Option<Box<ListNode>> {\n    let mut heap: BinaryHeap<HeapEntry> = BinaryHeap::new();\n\n    for node in lists.into_iter().flatten() {\n        let val = node.val;\n        heap.push(HeapEntry(val, node));\n    }\n\n    let mut dummy = Box::new(ListNode::new(0));\n    let mut tail: &mut Box<ListNode> = &mut dummy;\n\n    while let Some(HeapEntry(_, mut smallest)) = heap.pop() {\n        if let Some(next) = smallest.next.take() {\n            heap.push(HeapEntry(next.val, next));\n        }\n        tail.next = Some(smallest);\n        tail = tail.next.as_mut().unwrap();\n    }\n\n    dummy.next\n}\n\nfn create_list(vals: &[i32]) -> Option<Box<ListNode>> {\n    let mut dummy = Box::new(ListNode::new(0));\n    let mut tail = &mut dummy;\n    for &v in vals {\n        tail.next = Some(Box::new(ListNode::new(v)));\n        tail = tail.next.as_mut().unwrap();\n    }\n    dummy.next\n}\n\nfn print_list(mut head: Option<&Box<ListNode>>) {\n    let mut parts = vec![];\n    while let Some(node) = head {\n        parts.push(node.val.to_string());\n        head = node.next.as_ref();\n    }\n    println!("{} -> NULL", parts.join(" -> "));\n}\n\nfn main() {\n    let lists = vec![\n        create_list(&[1, 4, 5]),\n        create_list(&[1, 3, 4]),\n        create_list(&[2, 6]),\n    ];\n\n    let merged_head = merge_k_lists(lists);\n    print!("Merged List: ");\n    print_list(merged_head.as_ref());\n}\n',
      },
    },
    {
      name: "Find Median from Data Stream",
      href: "/algorithms/heap/median-stream",
      type: "Hard",
      related: [
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
        {
          name: "Merge K Sorted Lists",
          href: "/algorithms/heap/merge-k",
        },
        {
          name: "AVL Trees",
          href: "/algorithms/trees/avl",
        },
        {
          name: "Heap Sort",
          href: "/algorithms/sorting/heap-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Find Median from Data Stream",
        },
        {
          tag: "p",
          text: "Given a continuous stream of numbers arriving one at a time, this problem asks for the ability to report the MEDIAN of all numbers seen so far, at any point, efficiently — without re-sorting the entire dataset on every new arrival. The elegant solution uses TWO heaps simultaneously: a max-heap holding the smaller half of the numbers seen so far, and a min-heap holding the larger half, kept balanced in size at every step.",
        },
        {
          tag: "p",
          text: "The key insight: the max-heap's root is always the largest of the 'lower half', and the min-heap's root is always the smallest of the 'upper half' — so if the two heaps are kept equal in size (or differing by at most one), the median is either the average of both roots (even total count) or simply the root of whichever heap has one extra element (odd total count), both retrievable in O(1).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Any 'maintain a running median (or running percentile) as data continuously arrives' requirement — real-time analytics dashboards, monitoring systems tracking median latency/response time",
            "Streaming statistics in general: this two-heap balancing technique generalises to tracking other order-statistics of a stream beyond just the median",
            "As the canonical example of using TWO heaps of opposite type together to implicitly maintain a sorted partition of a dataset, without ever fully sorting it",
            "Financial/trading systems tracking a running median price or volume across a continuous feed of transactions",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The size-balancing rule (never let the two heaps differ by more than 1 in size) is what makes O(1) median retrieval possible — without that explicit balancing step on every insertion, the median couldn't be read directly from the two roots alone.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(log n) insert / O(1) query",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(log n) insert",
          },
          {
            tag: "p",
            text: "Every insertion requires at least one heap-push operation (into one of the two heaps), and that push always costs O(log n) regardless of the specific value being inserted or the stream's current size — there's no shortcut even for the most favourable value.",
          },
          {
            tag: "ul",
            items: [
              "Insert: O(log n) for the heap push into whichever heap the new value belongs to, plus possibly a single O(log n) rebalancing move (popping from one heap and pushing to the other) if sizes become unequal",
              "Query (getMedian): O(1) — simply peek the root(s) of one or both heaps",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(log n) insert / O(1) query",
          },
          {
            tag: "p",
            text: "Every insertion performs the same fixed sequence of heap operations regardless of where in the stream's distribution the new value falls — one push, and at most one rebalancing pop-and-push pair, both O(log n).",
          },
          {
            tag: "ul",
            items: [
              "Insert: O(log n), where n is the total count of elements inserted so far (the combined size of both heaps)",
              "Query: O(1), always — just read the root(s)",
              "This holds regardless of the actual sequence of values streamed in",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(log n) insert / O(1) query",
          },
          {
            tag: "p",
            text: "No value or insertion order increases the cost beyond the standard heap-push bound — every insertion requires exactly one O(log n) push and at most one additional O(log n) rebalancing step, regardless of stream content.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average for both operations: O(log n) insert, O(1) query",
              "This is the standard, unavoidable trade-off: maintaining the ability to query a running statistic in O(1) requires paying a logarithmic cost on every insertion to keep the underlying structures correctly balanced",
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
            text: "Every single value from the stream must be stored in one of the two heaps to be available for future median queries — there's no way to discard any value, since any of them could still be needed to compute a future median as the stream continues.",
          },
          {
            tag: "ul",
            items: [
              "Max-heap (lower half) + min-heap (upper half), combined: O(n), where n is the total number of values streamed in so far",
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
            text: "Space usage is fixed by the total number of values received so far, split roughly evenly between the two heaps by the balancing invariant, regardless of the specific value distribution.",
          },
          {
            tag: "ul",
            items: [
              "Combined heap sizes: O(n), split as close to n/2 and n/2 as the balancing rule allows (differing by at most 1)",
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
            text: "No value distribution increases space beyond storing every streamed value exactly once across the two heaps — this is an unavoidable cost of the problem itself, not a flaw of this specific algorithm.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — every algorithm solving this problem must retain all n values in some form, since any value could affect a future median calculation",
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
          text: "class MedianFinder:\n    lowerHalf ← empty max-heap     // holds the smaller half of all values\n    upperHalf ← empty min-heap     // holds the larger half of all values\n\n    function addNum(num):\n        if lowerHalf is empty or num <= peek(lowerHalf):\n            push(lowerHalf, num)\n        else:\n            push(upperHalf, num)\n\n        // Rebalance: keep sizes equal, or lowerHalf at most 1 larger\n        if size(lowerHalf) > size(upperHalf) + 1:\n            push(upperHalf, pop(lowerHalf))\n        else if size(upperHalf) > size(lowerHalf):\n            push(lowerHalf, pop(upperHalf))\n\n    function findMedian():\n        if size(lowerHalf) > size(upperHalf):\n            return peek(lowerHalf)\n        else:\n            return (peek(lowerHalf) + peek(upperHalf)) / 2",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain two heaps: a max-heap (lowerHalf) for the smaller half of all values seen, and a min-heap (upperHalf) for the larger half.",
            "On each new value, decide which half it belongs to by comparing it against the current maximum of lowerHalf (or default to lowerHalf if it's currently empty) — this keeps every value in lowerHalf ≤ every value in upperHalf.",
            "After insertion, rebalance if needed: if lowerHalf has grown more than one element larger than upperHalf, move its maximum over to upperHalf; if upperHalf has become larger than lowerHalf at all, move its minimum over to lowerHalf. This keeps the two heaps' sizes equal, or lowerHalf exactly one larger.",
            "To find the median: if lowerHalf has one extra element (odd total count), its maximum (the root) IS the median. If the two heaps are equal in size (even total count), the median is the average of both roots.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The core invariant — every value in lowerHalf is ≤ every value in upperHalf, and the two heaps' sizes differ by at most 1 — is maintained on every insertion by the explicit rebalancing step, and this invariant is exactly what's needed to guarantee correctness: it means lowerHalf contains precisely the smaller half (or smaller-half-plus-one, if odd) of ALL values seen, and upperHalf contains precisely the larger half. Given this partition, the median is, by definition, either the boundary element (lowerHalf's maximum, when there's an odd total count and lowerHalf holds the extra element) or the average of the two boundary elements (when the count is even and the true median lies between them) — exactly what findMedian computes, using only the O(1)-accessible roots of both heaps.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <queue>\n\nusing namespace std;\n\nclass MedianFinder {\npublic:\n    priority_queue<int> lowerHalf;                                  // max-heap\n    priority_queue<int, vector<int>, greater<int>> upperHalf;        // min-heap\n\n    void addNum(int num) {\n        if (lowerHalf.empty() || num <= lowerHalf.top()) {\n            lowerHalf.push(num);\n        } else {\n            upperHalf.push(num);\n        }\n\n        if (lowerHalf.size() > upperHalf.size() + 1) {\n            upperHalf.push(lowerHalf.top());\n            lowerHalf.pop();\n        } else if (upperHalf.size() > lowerHalf.size()) {\n            lowerHalf.push(upperHalf.top());\n            upperHalf.pop();\n        }\n    }\n\n    double findMedian() {\n        if (lowerHalf.size() > upperHalf.size()) {\n            return lowerHalf.top();\n        }\n        return (lowerHalf.top() + upperHalf.top()) / 2.0;\n    }\n};\n\nint main() {\n    MedianFinder mf;\n\n    mf.addNum(1);\n    mf.addNum(2);\n    cout << "Median after adding 1, 2: " << mf.findMedian() << endl;\n\n    mf.addNum(3);\n    cout << "Median after adding 3: " << mf.findMedian() << endl;\n\n    mf.addNum(10);\n    mf.addNum(20);\n    cout << "Median after adding 10, 20: " << mf.findMedian() << endl;\n\n    return 0;\n}\n',
        python:
          'import heapq\n\nclass MedianFinder:\n    def __init__(self):\n        self.lower_half = []  # max-heap (store negated values)\n        self.upper_half = []  # min-heap\n\n    def add_num(self, num):\n        if not self.lower_half or num <= -self.lower_half[0]:\n            heapq.heappush(self.lower_half, -num)\n        else:\n            heapq.heappush(self.upper_half, num)\n\n        if len(self.lower_half) > len(self.upper_half) + 1:\n            heapq.heappush(self.upper_half, -heapq.heappop(self.lower_half))\n        elif len(self.upper_half) > len(self.lower_half):\n            heapq.heappush(self.lower_half, -heapq.heappop(self.upper_half))\n\n    def find_median(self):\n        if len(self.lower_half) > len(self.upper_half):\n            return -self.lower_half[0]\n        return (-self.lower_half[0] + self.upper_half[0]) / 2.0\n\nif __name__ == "__main__":\n    mf = MedianFinder()\n\n    mf.add_num(1)\n    mf.add_num(2)\n    print(f"Median after adding 1, 2: {mf.find_median()}")\n\n    mf.add_num(3)\n    print(f"Median after adding 3: {mf.find_median()}")\n\n    mf.add_num(10)\n    mf.add_num(20)\n    print(f"Median after adding 10, 20: {mf.find_median()}")\n',
        java: 'import java.util.PriorityQueue;\nimport java.util.Collections;\n\npublic class Main {\n    static class MedianFinder {\n        PriorityQueue<Integer> lowerHalf = new PriorityQueue<>(Collections.reverseOrder()); // max-heap\n        PriorityQueue<Integer> upperHalf = new PriorityQueue<>();                            // min-heap\n\n        void addNum(int num) {\n            if (lowerHalf.isEmpty() || num <= lowerHalf.peek()) {\n                lowerHalf.offer(num);\n            } else {\n                upperHalf.offer(num);\n            }\n\n            if (lowerHalf.size() > upperHalf.size() + 1) {\n                upperHalf.offer(lowerHalf.poll());\n            } else if (upperHalf.size() > lowerHalf.size()) {\n                lowerHalf.offer(upperHalf.poll());\n            }\n        }\n\n        double findMedian() {\n            if (lowerHalf.size() > upperHalf.size()) {\n                return lowerHalf.peek();\n            }\n            return (lowerHalf.peek() + upperHalf.peek()) / 2.0;\n        }\n    }\n\n    public static void main(String[] args) {\n        MedianFinder mf = new MedianFinder();\n\n        mf.addNum(1);\n        mf.addNum(2);\n        System.out.println("Median after adding 1, 2: " + mf.findMedian());\n\n        mf.addNum(3);\n        System.out.println("Median after adding 3: " + mf.findMedian());\n\n        mf.addNum(10);\n        mf.addNum(20);\n        System.out.println("Median after adding 10, 20: " + mf.findMedian());\n    }\n}\n',
        js: "class MedianFinder {\n    constructor() {\n        this.lowerHalf = []; // max-heap (store negated values)\n        this.upperHalf = []; // min-heap\n    }\n\n    static siftUp(heap) {\n        let i = heap.length - 1;\n        while (i > 0) {\n            const parent = (i - 1) >> 1;\n            if (heap[parent] <= heap[i]) break;\n            [heap[parent], heap[i]] = [heap[i], heap[parent]];\n            i = parent;\n        }\n    }\n\n    static siftDown(heap) {\n        let i = 0;\n        const n = heap.length;\n        while (true) {\n            let smallest = i;\n            const left = 2 * i + 1;\n            const right = 2 * i + 2;\n            if (left < n && heap[left] < heap[smallest]) smallest = left;\n            if (right < n && heap[right] < heap[smallest]) smallest = right;\n            if (smallest === i) break;\n            [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n            i = smallest;\n        }\n    }\n\n    static push(heap, val) {\n        heap.push(val);\n        MedianFinder.siftUp(heap);\n    }\n\n    static pop(heap) {\n        const top = heap[0];\n        const last = heap.pop();\n        if (heap.length > 0) {\n            heap[0] = last;\n            MedianFinder.siftDown(heap);\n        }\n        return top;\n    }\n\n    addNum(num) {\n        if (this.lowerHalf.length === 0 || num <= -this.lowerHalf[0]) {\n            MedianFinder.push(this.lowerHalf, -num);\n        } else {\n            MedianFinder.push(this.upperHalf, num);\n        }\n\n        if (this.lowerHalf.length > this.upperHalf.length + 1) {\n            MedianFinder.push(this.upperHalf, -MedianFinder.pop(this.lowerHalf));\n        } else if (this.upperHalf.length > this.lowerHalf.length) {\n            MedianFinder.push(this.lowerHalf, -MedianFinder.pop(this.upperHalf));\n        }\n    }\n\n    findMedian() {\n        if (this.lowerHalf.length > this.upperHalf.length) {\n            return -this.lowerHalf[0];\n        }\n        return (-this.lowerHalf[0] + this.upperHalf[0]) / 2;\n    }\n}\n\nconst mf = new MedianFinder();\n\nmf.addNum(1);\nmf.addNum(2);\nconsole.log(`Median after adding 1, 2: ${mf.findMedian()}`);\n\nmf.addNum(3);\nconsole.log(`Median after adding 3: ${mf.findMedian()}`);\n\nmf.addNum(10);\nmf.addNum(20);\nconsole.log(`Median after adding 10, 20: ${mf.findMedian()}`);\n",
        c: '#include <stdio.h>\n\n// Fixed-capacity array-backed heaps for demonstration purposes.\n#define MAX_N 1000\n\nint lowerHalf[MAX_N]; // max-heap\nint lowerSize = 0;\nint upperHalf[MAX_N]; // min-heap\nint upperSize = 0;\n\nvoid siftUpMax(int* heap, int i) {\n    while (i > 0) {\n        int parent = (i - 1) / 2;\n        if (heap[parent] >= heap[i]) break;\n        int t = heap[parent]; heap[parent] = heap[i]; heap[i] = t;\n        i = parent;\n    }\n}\n\nvoid siftDownMax(int* heap, int size) {\n    int i = 0;\n    while (1) {\n        int largest = i, left = 2 * i + 1, right = 2 * i + 2;\n        if (left < size && heap[left] > heap[largest]) largest = left;\n        if (right < size && heap[right] > heap[largest]) largest = right;\n        if (largest == i) break;\n        int t = heap[i]; heap[i] = heap[largest]; heap[largest] = t;\n        i = largest;\n    }\n}\n\nvoid siftUpMin(int* heap, int i) {\n    while (i > 0) {\n        int parent = (i - 1) / 2;\n        if (heap[parent] <= heap[i]) break;\n        int t = heap[parent]; heap[parent] = heap[i]; heap[i] = t;\n        i = parent;\n    }\n}\n\nvoid siftDownMin(int* heap, int size) {\n    int i = 0;\n    while (1) {\n        int smallest = i, left = 2 * i + 1, right = 2 * i + 2;\n        if (left < size && heap[left] < heap[smallest]) smallest = left;\n        if (right < size && heap[right] < heap[smallest]) smallest = right;\n        if (smallest == i) break;\n        int t = heap[i]; heap[i] = heap[smallest]; heap[smallest] = t;\n        i = smallest;\n    }\n}\n\nvoid addNum(int num) {\n    if (lowerSize == 0 || num <= lowerHalf[0]) {\n        lowerHalf[lowerSize++] = num;\n        siftUpMax(lowerHalf, lowerSize - 1);\n    } else {\n        upperHalf[upperSize++] = num;\n        siftUpMin(upperHalf, upperSize - 1);\n    }\n\n    if (lowerSize > upperSize + 1) {\n        int moved = lowerHalf[0];\n        lowerHalf[0] = lowerHalf[--lowerSize];\n        siftDownMax(lowerHalf, lowerSize);\n        upperHalf[upperSize++] = moved;\n        siftUpMin(upperHalf, upperSize - 1);\n    } else if (upperSize > lowerSize) {\n        int moved = upperHalf[0];\n        upperHalf[0] = upperHalf[--upperSize];\n        siftDownMin(upperHalf, upperSize);\n        lowerHalf[lowerSize++] = moved;\n        siftUpMax(lowerHalf, lowerSize - 1);\n    }\n}\n\ndouble findMedian() {\n    if (lowerSize > upperSize) {\n        return lowerHalf[0];\n    }\n    return (lowerHalf[0] + upperHalf[0]) / 2.0;\n}\n\nint main() {\n    addNum(1);\n    addNum(2);\n    printf("Median after adding 1, 2: %.1f\\n", findMedian());\n\n    addNum(3);\n    printf("Median after adding 3: %.1f\\n", findMedian());\n\n    addNum(10);\n    addNum(20);\n    printf("Median after adding 10, 20: %.1f\\n", findMedian());\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass MedianFinder {\n    List<int> lowerHalf = new List<int>(); // max-heap semantics via sorted list\n    List<int> upperHalf = new List<int>(); // min-heap semantics via sorted list\n\n    void InsertSorted(List<int> list, int val, bool descending) {\n        int idx = list.BinarySearch(val, descending\n            ? Comparer<int>.Create((a, b) => b.CompareTo(a))\n            : Comparer<int>.Default);\n        if (idx < 0) idx = ~idx;\n        list.Insert(idx, val);\n    }\n\n    public void AddNum(int num) {\n        if (lowerHalf.Count == 0 || num <= lowerHalf[0]) {\n            InsertSorted(lowerHalf, num, true);\n        } else {\n            InsertSorted(upperHalf, num, false);\n        }\n\n        if (lowerHalf.Count > upperHalf.Count + 1) {\n            int moved = lowerHalf[0];\n            lowerHalf.RemoveAt(0);\n            InsertSorted(upperHalf, moved, false);\n        } else if (upperHalf.Count > lowerHalf.Count) {\n            int moved = upperHalf[0];\n            upperHalf.RemoveAt(0);\n            InsertSorted(lowerHalf, moved, true);\n        }\n    }\n\n    public double FindMedian() {\n        if (lowerHalf.Count > upperHalf.Count) {\n            return lowerHalf[0];\n        }\n        return (lowerHalf[0] + upperHalf[0]) / 2.0;\n    }\n}\n\nclass Program {\n    static void Main() {\n        var mf = new MedianFinder();\n\n        mf.AddNum(1);\n        mf.AddNum(2);\n        Console.WriteLine($"Median after adding 1, 2: {mf.FindMedian()}");\n\n        mf.AddNum(3);\n        Console.WriteLine($"Median after adding 3: {mf.FindMedian()}");\n\n        mf.AddNum(10);\n        mf.AddNum(20);\n        Console.WriteLine($"Median after adding 10, 20: {mf.FindMedian()}");\n    }\n}\n',
        swift:
          'final class MedianFinder {\n    private var lowerHalf: [Int] = [] // max-heap (store negated values)\n    private var upperHalf: [Int] = [] // min-heap\n\n    private func siftUp(_ heap: inout [Int]) {\n        var i = heap.count - 1\n        while i > 0 {\n            let parent = (i - 1) / 2\n            if heap[parent] <= heap[i] { break }\n            heap.swapAt(parent, i)\n            i = parent\n        }\n    }\n\n    private func siftDown(_ heap: inout [Int]) {\n        var i = 0\n        let n = heap.count\n        while true {\n            var smallest = i\n            let left = 2 * i + 1\n            let right = 2 * i + 2\n            if left < n && heap[left] < heap[smallest] { smallest = left }\n            if right < n && heap[right] < heap[smallest] { smallest = right }\n            if smallest == i { break }\n            heap.swapAt(i, smallest)\n            i = smallest\n        }\n    }\n\n    private func push(_ heap: inout [Int], _ val: Int) {\n        heap.append(val)\n        siftUp(&heap)\n    }\n\n    private func pop(_ heap: inout [Int]) -> Int {\n        let top = heap[0]\n        let last = heap.removeLast()\n        if !heap.isEmpty {\n            heap[0] = last\n            siftDown(&heap)\n        }\n        return top\n    }\n\n    func addNum(_ num: Int) {\n        if lowerHalf.isEmpty || num <= -lowerHalf[0] {\n            push(&lowerHalf, -num)\n        } else {\n            push(&upperHalf, num)\n        }\n\n        if lowerHalf.count > upperHalf.count + 1 {\n            push(&upperHalf, -pop(&lowerHalf))\n        } else if upperHalf.count > lowerHalf.count {\n            push(&lowerHalf, -pop(&upperHalf))\n        }\n    }\n\n    func findMedian() -> Double {\n        if lowerHalf.count > upperHalf.count {\n            return Double(-lowerHalf[0])\n        }\n        return Double(-lowerHalf[0] + upperHalf[0]) / 2.0\n    }\n}\n\nlet mf = MedianFinder()\n\nmf.addNum(1)\nmf.addNum(2)\nprint("Median after adding 1, 2: \\(mf.findMedian())")\n\nmf.addNum(3)\nprint("Median after adding 3: \\(mf.findMedian())")\n\nmf.addNum(10)\nmf.addNum(20)\nprint("Median after adding 10, 20: \\(mf.findMedian())")\n',
        kotlin:
          'import java.util.PriorityQueue\nimport java.util.Collections\n\nclass MedianFinder {\n    private val lowerHalf = PriorityQueue<Int>(Collections.reverseOrder()) // max-heap\n    private val upperHalf = PriorityQueue<Int>()                          // min-heap\n\n    fun addNum(num: Int) {\n        if (lowerHalf.isEmpty() || num <= lowerHalf.peek()) {\n            lowerHalf.offer(num)\n        } else {\n            upperHalf.offer(num)\n        }\n\n        if (lowerHalf.size > upperHalf.size + 1) {\n            upperHalf.offer(lowerHalf.poll())\n        } else if (upperHalf.size > lowerHalf.size) {\n            lowerHalf.offer(upperHalf.poll())\n        }\n    }\n\n    fun findMedian(): Double {\n        return if (lowerHalf.size > upperHalf.size) {\n            lowerHalf.peek().toDouble()\n        } else {\n            (lowerHalf.peek() + upperHalf.peek()) / 2.0\n        }\n    }\n}\n\nfun main() {\n    val mf = MedianFinder()\n\n    mf.addNum(1)\n    mf.addNum(2)\n    println("Median after adding 1, 2: ${mf.findMedian()}")\n\n    mf.addNum(3)\n    println("Median after adding 3: ${mf.findMedian()}")\n\n    mf.addNum(10)\n    mf.addNum(20)\n    println("Median after adding 10, 20: ${mf.findMedian()}")\n}\n',
        scala:
          'import scala.collection.mutable\n\nclass MedianFinder {\n    private val lowerHalf = mutable.PriorityQueue[Int]() // max-heap by default\n    private val upperHalf = mutable.PriorityQueue[Int]()(Ordering.Int.reverse) // min-heap\n\n    def addNum(num: Int): Unit = {\n        if (lowerHalf.isEmpty || num <= lowerHalf.head) {\n            lowerHalf.enqueue(num)\n        } else {\n            upperHalf.enqueue(num)\n        }\n\n        if (lowerHalf.size > upperHalf.size + 1) {\n            upperHalf.enqueue(lowerHalf.dequeue())\n        } else if (upperHalf.size > lowerHalf.size) {\n            lowerHalf.enqueue(upperHalf.dequeue())\n        }\n    }\n\n    def findMedian(): Double = {\n        if (lowerHalf.size > upperHalf.size) {\n            lowerHalf.head.toDouble\n        } else {\n            (lowerHalf.head + upperHalf.head) / 2.0\n        }\n    }\n}\n\nobject Main extends App {\n    val mf = new MedianFinder()\n\n    mf.addNum(1)\n    mf.addNum(2)\n    println(s"Median after adding 1, 2: ${mf.findMedian()}")\n\n    mf.addNum(3)\n    println(s"Median after adding 3: ${mf.findMedian()}")\n\n    mf.addNum(10)\n    mf.addNum(20)\n    println(s"Median after adding 10, 20: ${mf.findMedian()}")\n}\n',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n)\n\n// MaxHeap for the lower half.\ntype MaxHeap []int\n\nfunc (h MaxHeap) Len() int            { return len(h) }\nfunc (h MaxHeap) Less(i, j int) bool  { return h[i] > h[j] }\nfunc (h MaxHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }\nfunc (h *MaxHeap) Push(x interface{}) { *h = append(*h, x.(int)) }\nfunc (h *MaxHeap) Pop() interface{} {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[:n-1]\n    return x\n}\n\n// MinHeap for the upper half.\ntype MinHeap []int\n\nfunc (h MinHeap) Len() int            { return len(h) }\nfunc (h MinHeap) Less(i, j int) bool  { return h[i] < h[j] }\nfunc (h MinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }\nfunc (h *MinHeap) Push(x interface{}) { *h = append(*h, x.(int)) }\nfunc (h *MinHeap) Pop() interface{} {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[:n-1]\n    return x\n}\n\ntype MedianFinder struct {\n    lowerHalf *MaxHeap\n    upperHalf *MinHeap\n}\n\nfunc NewMedianFinder() *MedianFinder {\n    lower := &MaxHeap{}\n    upper := &MinHeap{}\n    heap.Init(lower)\n    heap.Init(upper)\n    return &MedianFinder{lowerHalf: lower, upperHalf: upper}\n}\n\nfunc (mf *MedianFinder) AddNum(num int) {\n    if mf.lowerHalf.Len() == 0 || num <= (*mf.lowerHalf)[0] {\n        heap.Push(mf.lowerHalf, num)\n    } else {\n        heap.Push(mf.upperHalf, num)\n    }\n\n    if mf.lowerHalf.Len() > mf.upperHalf.Len()+1 {\n        moved := heap.Pop(mf.lowerHalf).(int)\n        heap.Push(mf.upperHalf, moved)\n    } else if mf.upperHalf.Len() > mf.lowerHalf.Len() {\n        moved := heap.Pop(mf.upperHalf).(int)\n        heap.Push(mf.lowerHalf, moved)\n    }\n}\n\nfunc (mf *MedianFinder) FindMedian() float64 {\n    if mf.lowerHalf.Len() > mf.upperHalf.Len() {\n        return float64((*mf.lowerHalf)[0])\n    }\n    return float64((*mf.lowerHalf)[0]+(*mf.upperHalf)[0]) / 2.0\n}\n\nfunc main() {\n    mf := NewMedianFinder()\n\n    mf.AddNum(1)\n    mf.AddNum(2)\n    fmt.Printf("Median after adding 1, 2: %.1f\\n", mf.FindMedian())\n\n    mf.AddNum(3)\n    fmt.Printf("Median after adding 3: %.1f\\n", mf.FindMedian())\n\n    mf.AddNum(10)\n    mf.AddNum(20)\n    fmt.Printf("Median after adding 10, 20: %.1f\\n", mf.FindMedian())\n}\n',
        rust: 'use std::cmp::Reverse;\nuse std::collections::BinaryHeap;\n\nstruct MedianFinder {\n    lower_half: BinaryHeap<i32>,         // max-heap\n    upper_half: BinaryHeap<Reverse<i32>>, // min-heap\n}\n\nimpl MedianFinder {\n    fn new() -> Self {\n        MedianFinder {\n            lower_half: BinaryHeap::new(),\n            upper_half: BinaryHeap::new(),\n        }\n    }\n\n    fn add_num(&mut self, num: i32) {\n        let goes_in_lower = match self.lower_half.peek() {\n            None => true,\n            Some(&top) => num <= top,\n        };\n\n        if goes_in_lower {\n            self.lower_half.push(num);\n        } else {\n            self.upper_half.push(Reverse(num));\n        }\n\n        if self.lower_half.len() > self.upper_half.len() + 1 {\n            if let Some(moved) = self.lower_half.pop() {\n                self.upper_half.push(Reverse(moved));\n            }\n        } else if self.upper_half.len() > self.lower_half.len() {\n            if let Some(Reverse(moved)) = self.upper_half.pop() {\n                self.lower_half.push(moved);\n            }\n        }\n    }\n\n    fn find_median(&self) -> f64 {\n        if self.lower_half.len() > self.upper_half.len() {\n            *self.lower_half.peek().unwrap() as f64\n        } else {\n            let lower_top = *self.lower_half.peek().unwrap();\n            let upper_top = self.upper_half.peek().unwrap().0;\n            (lower_top + upper_top) as f64 / 2.0\n        }\n    }\n}\n\nfn main() {\n    let mut mf = MedianFinder::new();\n\n    mf.add_num(1);\n    mf.add_num(2);\n    println!("Median after adding 1, 2: {}", mf.find_median());\n\n    mf.add_num(3);\n    println!("Median after adding 3: {}", mf.find_median());\n\n    mf.add_num(10);\n    mf.add_num(20);\n    println!("Median after adding 10, 20: {}", mf.find_median());\n}\n',
      },
    },
  ],
  desc: "Min-heap, max-heap, k-way merge, top-k",
  complexity: "O(log n)",
  featured: true,
};

export default HEAP_SECTION;

const HASH_MAPS_SECTION = {
  name: "Hash Maps",
  href: "/algorithms/hash_maps",
  iconId: "Hashmap",
  hoverIconId: "Hashmap",
  about: [
    {
      tag: "h1",
      text: "Hash Maps",
    },
    {
      tag: "p",
      text: "Imagine checking your coat at a theater: instead of walking down a rack of 1,000 coats looking for yours, you hand over ticket #47 and the attendant walks straight to hook #47. A Hash Map does the same thing for arbitrary keys—a hash function converts any string, number, or object into an array bucket index so lookups, inserts, and deletes average O(1).",
    },
    {
      tag: "p",
      text: "In algorithmic problem solving, hash maps are the #1 weapon for trading a little extra O(n) memory to eliminate an inner O(n) search loop (turning O(n²) brute force into O(n), as in Two Sum or Longest Consecutive Sequence). Understanding collisions, load factors, and how to pair a hash map with linked lists (as in LFU/LRU caches) separates surface-level users from strong systems engineers.",
    },
    {
      tag: "h2",
      text: "Hash Maps roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Two Sum](/algorithms/hash_maps/two-sum)",
          "Easy",
          "Store seen values in a hash map so each element checks its complement in O(1)",
          "O(n)",
          "O(n)",
        ],
        [
          "[Group Anagrams](/algorithms/hash_maps/group-anagrams)",
          "Medium",
          "Bucket words by a canonical signature (sorted string or 26-letter count)",
          "O(nk log k)",
          "O(nk)",
        ],
        [
          "[Longest Consecutive Sequence](/algorithms/hash_maps/longest-consecutive)",
          "Medium",
          "Only start counting streaks from numbers whose predecessor (x - 1) is absent",
          "O(n)",
          "O(n)",
        ],
        [
          "[Design Hashmap](/algorithms/hash_maps/design)",
          "Medium",
          "Build hash buckets with separate chaining and dynamic rehashing from scratch",
          "O(1) avg",
          "O(n)",
        ],
        [
          "[LFU Cache Design](/algorithms/hash_maps/lfu-cache)",
          "Hard",
          "Combine key map + frequency-bucket doubly linked lists for O(1) least-frequent eviction",
          "O(1)",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Whenever you find yourself repeatedly asking 'have I seen X before?' or 'how many times did X appear?', a Hash Map or Hash Set turns that O(n) check into O(1).",
    },
  ],
  items: [
    {
      name: "Two Sum",
      href: "/algorithms/hash_maps/two-sum",
      type: "Easy",
      related: [
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Group Anagrams",
          href: "/algorithms/hash_maps/group-anagrams",
        },
        {
          name: "Longest Consecutive Sequence",
          href: "/algorithms/hash_maps/longest-consecutive",
        },
        {
          name: "Prefix Sum",
          href: "/algorithms/arrays/prefix-sum",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Two Sum",
        },
        {
          tag: "p",
          text: "Given an array of integers and a target value, Two Sum asks for the indices of the two numbers that add up to the target. It's one of the most famous interview questions precisely because of the gap between the obvious O(n²) brute-force solution (check every pair) and the elegant O(n) hash-map solution — a single-pass technique that should be immediately recognisable as the 'textbook' use case for a hash map's O(1) average lookup.",
        },
        {
          tag: "p",
          text: "The key insight: instead of searching for BOTH numbers of a pair, process the array once, and for each number, check whether its COMPLEMENT (target − current number) has ALREADY been seen. If it has, the pair is found immediately; if not, record the current number (and its index) for future lookups by later elements.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal Two Sum problem — finding a pair summing to a target in unsorted data, without the O(n log n) sort-then-two-pointer alternative (which works but doesn't preserve original indices without extra bookkeeping)",
            "As the foundational template for an entire family of 'k-sum' problems (3Sum, 4Sum often reduce to repeated Two Sum sub-calls after fixing one or more values)",
            "Any 'does there exist a pair (or complement) satisfying X' question over an unsorted, unindexed collection — the hash-map-while-scanning pattern generalises directly",
            "A canonical illustration of trading O(n) space for an O(n²) → O(n) time improvement, the most common trade-off pattern in all of hash-map-based algorithm design",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "If the array is ALREADY sorted (or sorting it doesn't lose needed information, like original indices), the Two Pointers technique solves this in O(n) time and O(1) space instead — strictly better space, but it requires sorted input or destroys index information, which is exactly why the hash-map approach is preferred when original indices must be returned from unsorted input.",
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
            text: "If the very first two elements happen to sum to the target, the algorithm can terminate after just two iterations — though this is a property of the specific input, not a structural guarantee.",
          },
          {
            tag: "ul",
            items: [
              "If arr[0] and arr[1] sum to target: found after processing 2 elements — O(1)",
              "This is a favourable-input case, not the general bound",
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
            text: "A single pass through the array is performed, with each element triggering one O(1) average-case hash map lookup (checking for its complement) and one O(1) average-case hash map insertion (recording itself for future lookups).",
          },
          {
            tag: "ul",
            items: [
              "n elements, each with O(1) average hash map lookup + O(1) average insertion: O(n) total",
              "No input distribution changes this fixed per-element work, beyond possibly terminating early if a match is found sooner",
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
            text: "If no pair sums to the target until the very last element (or no valid pair exists at all), the algorithm must process every element before concluding.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: full scan of all n elements, each with O(1) average hash operations: O(n)",
              "This is a decisive improvement over the O(n²) brute-force nested-loop approach",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "If the answer is found immediately (e.g. the first two elements form the pair), the hash map holds only one entry at the moment of success.",
          },
          {
            tag: "ul",
            items: [
              "Hash map: as few as 1 entry if the match is found almost immediately — O(1) in this specific scenario",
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
            text: "The hash map can grow to hold up to n entries (every element processed so far, in the case where the matching pair isn't found until late in the scan).",
          },
          {
            tag: "ul",
            items: ["Hash map: up to O(n) entries in the typical case"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "If no valid pair exists at all, every single element gets inserted into the hash map before the scan concludes with no match found.",
          },
          {
            tag: "ul",
            items: ["Hash map: O(n), holding every element when no match is ever found"],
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
          text: "function twoSum(nums, target):\n    seenValueToIndex ← empty hash map        // value → index\n\n    for i from 0 to length(nums) − 1:\n        complement ← target − nums[i]\n        if complement in seenValueToIndex:\n            return [seenValueToIndex[complement], i]\n        seenValueToIndex[nums[i]] ← i\n\n    return NO_SOLUTION",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a hash map from VALUE to its index, built up incrementally as the array is scanned.",
            "For each new element, compute its complement — the value that, added to the current element, would equal the target.",
            "Check if that complement has already been seen (i.e. it's already a key in the hash map, meaning it appeared at some EARLIER index). If so, the pair is found: return the earlier index (from the map) and the current index.",
            "If the complement hasn't been seen yet, record the current element's value and index in the hash map, so that a LATER element can find it as ITS complement.",
            "If the scan completes with no match found, no valid pair exists in the array.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "If a valid pair (i, j) with i < j exists such that nums[i] + nums[j] == target, then by the time the scan reaches index j, nums[i] has ALREADY been inserted into the hash map (since i < j and insertion happens immediately after each element is processed). At index j, the complement check (target − nums[j] == nums[i]) will correctly succeed, finding the pair. Because the algorithm checks for the complement BEFORE inserting the current element, a single element is never paired with itself (e.g. nums[i] == target/2 wouldn't incorrectly match against its own just-inserted entry), correctly handling that edge case as a natural consequence of the check-then-insert ordering.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\n\n// Returns the indices of the two numbers in nums that add up to target.\n// Uses a single pass: for each number, check whether its complement was\n// already seen, storing seen numbers -> their index as we go.\nvector<int> findTwoSumIndices(const vector<int>& nums, int target) {\n    unordered_map<int, int> valueToIndex; // value seen so far -> its index\n\n    for (int currentIndex = 0; currentIndex < (int)nums.size(); currentIndex++) {\n        int currentValue = nums[currentIndex];\n        int complement = target - currentValue;\n\n        auto foundIt = valueToIndex.find(complement);\n        if (foundIt != valueToIndex.end()) {\n            // The complement was already seen earlier in the array.\n            return {foundIt->second, currentIndex};\n        }\n\n        // Record this value so a later element can find it as its complement.\n        valueToIndex[currentValue] = currentIndex;\n    }\n\n    // No valid pair exists.\n    return {-1, -1};\n}\n\nint main() {\n    vector<int> nums = {2, 7, 11, 15};\n    int target = 9;\n\n    vector<int> result = findTwoSumIndices(nums, target);\n    cout << "Indices: " << result[0] << ", " << result[1] << endl;\n\n    return 0;\n}\n',
        python:
          'def find_two_sum_indices(nums, target):\n    """Return the indices of the two numbers in nums that add up to target.\n\n    Scans the array once, using a dictionary to remember every value seen\n    so far mapped to its index. For each new number, its complement\n    (target - number) is checked against that dictionary.\n    """\n    value_to_index = {}  # value seen so far -> its index\n\n    for current_index, current_value in enumerate(nums):\n        complement = target - current_value\n\n        if complement in value_to_index:\n            # The complement was already seen earlier in the array.\n            return [value_to_index[complement], current_index]\n\n        # Record this value so a later element can find it as its complement.\n        value_to_index[current_value] = current_index\n\n    # No valid pair exists.\n    return [-1, -1]\n\n\nif __name__ == "__main__":\n    nums = [2, 7, 11, 15]\n    target = 9\n\n    result = find_two_sum_indices(nums, target)\n    print(f"Indices: {result[0]}, {result[1]}")\n',
        java: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n\n    // Returns the indices of the two numbers in nums that add up to target.\n    // Scans the array once, remembering every value seen so far and its index.\n    static int[] findTwoSumIndices(int[] nums, int target) {\n        Map<Integer, Integer> valueToIndex = new HashMap<>(); // value -> index\n\n        for (int currentIndex = 0; currentIndex < nums.length; currentIndex++) {\n            int currentValue = nums[currentIndex];\n            int complement = target - currentValue;\n\n            if (valueToIndex.containsKey(complement)) {\n                // The complement was already seen earlier in the array.\n                return new int[] { valueToIndex.get(complement), currentIndex };\n            }\n\n            // Record this value so a later element can find it as its complement.\n            valueToIndex.put(currentValue, currentIndex);\n        }\n\n        // No valid pair exists.\n        return new int[] { -1, -1 };\n    }\n\n    public static void main(String[] args) {\n        int[] nums = { 2, 7, 11, 15 };\n        int target = 9;\n\n        int[] result = findTwoSumIndices(nums, target);\n        System.out.println("Indices: " + result[0] + ", " + result[1]);\n    }\n}\n',
        js: "// Returns the indices of the two numbers in nums that add up to target.\n// Scans the array once, remembering every value seen so far and its index.\nfunction findTwoSumIndices(nums, target) {\n    const valueToIndex = new Map(); // value seen so far -> its index\n\n    for (let currentIndex = 0; currentIndex < nums.length; currentIndex++) {\n        const currentValue = nums[currentIndex];\n        const complement = target - currentValue;\n\n        if (valueToIndex.has(complement)) {\n            // The complement was already seen earlier in the array.\n            return [valueToIndex.get(complement), currentIndex];\n        }\n\n        // Record this value so a later element can find it as its complement.\n        valueToIndex.set(currentValue, currentIndex);\n    }\n\n    // No valid pair exists.\n    return [-1, -1];\n}\n\nconst nums = [2, 7, 11, 15];\nconst target = 9;\n\nconst result = findTwoSumIndices(nums, target);\nconsole.log(`Indices: ${result[0]}, ${result[1]}`);\n",
        c: "#include <stdio.h>\n#include <stdlib.h>\n\n#define TABLE_SIZE 1024\n\n// A tiny separate-chaining hash table mapping value -> index, built just\n// for this demonstration (C has no built-in hash map in the standard library).\ntypedef struct HashEntry {\n    int value;\n    int index;\n    struct HashEntry* next;\n} HashEntry;\n\nHashEntry* table[TABLE_SIZE];\n\nint hashValue(int value) {\n    int bucket = value % TABLE_SIZE;\n    if (bucket < 0) bucket += TABLE_SIZE; // handle negative values\n    return bucket;\n}\n\nvoid insertValue(int value, int index) {\n    int bucket = hashValue(value);\n    HashEntry* entry = (HashEntry*)malloc(sizeof(HashEntry));\n    entry->value = value;\n    entry->index = index;\n    entry->next = table[bucket];\n    table[bucket] = entry;\n}\n\n// Returns the index of 'value' if present, otherwise -1.\nint lookupValue(int value) {\n    int bucket = hashValue(value);\n    for (HashEntry* entry = table[bucket]; entry != NULL; entry = entry->next) {\n        if (entry->value == value) return entry->index;\n    }\n    return -1;\n}\n\nvoid findTwoSumIndices(int* nums, int numsSize, int target, int* firstIndex, int* secondIndex) {\n    for (int i = 0; i < TABLE_SIZE; i++) table[i] = NULL;\n\n    for (int currentIndex = 0; currentIndex < numsSize; currentIndex++) {\n        int currentValue = nums[currentIndex];\n        int complement = target - currentValue;\n\n        int complementIndex = lookupValue(complement);\n        if (complementIndex != -1) {\n            *firstIndex = complementIndex;\n            *secondIndex = currentIndex;\n            return;\n        }\n\n        insertValue(currentValue, currentIndex);\n    }\n\n    *firstIndex = -1;\n    *secondIndex = -1;\n}\n\nint main() {\n    int nums[] = {2, 7, 11, 15};\n    int numsSize = 4;\n    int target = 9;\n\n    int firstIndex, secondIndex;\n    findTwoSumIndices(nums, numsSize, target, &firstIndex, &secondIndex);\n\n    printf(\"Indices: %d, %d\\n\", firstIndex, secondIndex);\n    return 0;\n}\n",
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // Returns the indices of the two numbers in nums that add up to target.\n    // Scans the array once, remembering every value seen so far and its index.\n    static int[] FindTwoSumIndices(int[] nums, int target) {\n        var valueToIndex = new Dictionary<int, int>(); // value -> index\n\n        for (int currentIndex = 0; currentIndex < nums.Length; currentIndex++) {\n            int currentValue = nums[currentIndex];\n            int complement = target - currentValue;\n\n            if (valueToIndex.TryGetValue(complement, out int complementIndex)) {\n                // The complement was already seen earlier in the array.\n                return new int[] { complementIndex, currentIndex };\n            }\n\n            // Record this value so a later element can find it as its complement.\n            valueToIndex[currentValue] = currentIndex;\n        }\n\n        // No valid pair exists.\n        return new int[] { -1, -1 };\n    }\n\n    static void Main() {\n        int[] nums = { 2, 7, 11, 15 };\n        int target = 9;\n\n        int[] result = FindTwoSumIndices(nums, target);\n        Console.WriteLine($"Indices: {result[0]}, {result[1]}");\n    }\n}\n',
        swift:
          'import Foundation\n\n// Returns the indices of the two numbers in nums that add up to target.\n// Scans the array once, remembering every value seen so far and its index.\nfunc findTwoSumIndices(_ nums: [Int], _ target: Int) -> [Int] {\n    var valueToIndex: [Int: Int] = [:] // value seen so far -> its index\n\n    for (currentIndex, currentValue) in nums.enumerated() {\n        let complement = target - currentValue\n\n        if let complementIndex = valueToIndex[complement] {\n            // The complement was already seen earlier in the array.\n            return [complementIndex, currentIndex]\n        }\n\n        // Record this value so a later element can find it as its complement.\n        valueToIndex[currentValue] = currentIndex\n    }\n\n    // No valid pair exists.\n    return [-1, -1]\n}\n\nlet nums = [2, 7, 11, 15]\nlet target = 9\n\nlet result = findTwoSumIndices(nums, target)\nprint("Indices: \\(result[0]), \\(result[1])")\n',
        kotlin:
          'fun findTwoSumIndices(nums: IntArray, target: Int): IntArray {\n    // value seen so far -> its index\n    val valueToIndex = HashMap<Int, Int>()\n\n    for (currentIndex in nums.indices) {\n        val currentValue = nums[currentIndex]\n        val complement = target - currentValue\n\n        val complementIndex = valueToIndex[complement]\n        if (complementIndex != null) {\n            // The complement was already seen earlier in the array.\n            return intArrayOf(complementIndex, currentIndex)\n        }\n\n        // Record this value so a later element can find it as its complement.\n        valueToIndex[currentValue] = currentIndex\n    }\n\n    // No valid pair exists.\n    return intArrayOf(-1, -1)\n}\n\nfun main() {\n    val nums = intArrayOf(2, 7, 11, 15)\n    val target = 9\n\n    val result = findTwoSumIndices(nums, target)\n    println("Indices: ${result[0]}, ${result[1]}")\n}\n',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    // Returns the indices of the two numbers in nums that add up to target.\n    // Scans the array once, remembering every value seen so far and its index.\n    def findTwoSumIndices(nums: Array[Int], target: Int): Array[Int] = {\n        val valueToIndex = mutable.Map[Int, Int]() // value -> index\n\n        for (currentIndex <- nums.indices) {\n            val currentValue = nums(currentIndex)\n            val complement = target - currentValue\n\n            valueToIndex.get(complement) match {\n                case Some(complementIndex) =>\n                    // The complement was already seen earlier in the array.\n                    return Array(complementIndex, currentIndex)\n                case None =>\n                    // Record this value so a later element can find it as its complement.\n                    valueToIndex(currentValue) = currentIndex\n            }\n        }\n\n        // No valid pair exists.\n        Array(-1, -1)\n    }\n\n    val nums = Array(2, 7, 11, 15)\n    val target = 9\n\n    val result = findTwoSumIndices(nums, target)\n    println(s"Indices: ${result(0)}, ${result(1)}")\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// findTwoSumIndices returns the indices of the two numbers in nums that add\n// up to target. Scans the slice once, remembering every value seen so far\n// and its index.\nfunc findTwoSumIndices(nums []int, target int) (int, int) {\n    valueToIndex := make(map[int]int) // value seen so far -> its index\n\n    for currentIndex, currentValue := range nums {\n        complement := target - currentValue\n\n        if complementIndex, found := valueToIndex[complement]; found {\n            // The complement was already seen earlier in the slice.\n            return complementIndex, currentIndex\n        }\n\n        // Record this value so a later element can find it as its complement.\n        valueToIndex[currentValue] = currentIndex\n    }\n\n    // No valid pair exists.\n    return -1, -1\n}\n\nfunc main() {\n    nums := []int{2, 7, 11, 15}\n    target := 9\n\n    firstIndex, secondIndex := findTwoSumIndices(nums, target)\n    fmt.Printf("Indices: %d, %d\\n", firstIndex, secondIndex)\n}\n',
        rust: 'use std::collections::HashMap;\n\n// Returns the indices of the two numbers in nums that add up to target.\n// Scans the slice once, remembering every value seen so far and its index.\nfn find_two_sum_indices(nums: &[i32], target: i32) -> (i32, i32) {\n    let mut value_to_index: HashMap<i32, usize> = HashMap::new();\n\n    for (current_index, &current_value) in nums.iter().enumerate() {\n        let complement = target - current_value;\n\n        if let Some(&complement_index) = value_to_index.get(&complement) {\n            // The complement was already seen earlier in the slice.\n            return (complement_index as i32, current_index as i32);\n        }\n\n        // Record this value so a later element can find it as its complement.\n        value_to_index.insert(current_value, current_index);\n    }\n\n    // No valid pair exists.\n    (-1, -1)\n}\n\nfn main() {\n    let nums = vec![2, 7, 11, 15];\n    let target = 9;\n\n    let (first_index, second_index) = find_two_sum_indices(&nums, target);\n    println!("Indices: {}, {}", first_index, second_index);\n}\n',
      },
    },
    {
      name: "Group Anagrams",
      href: "/algorithms/hash_maps/group-anagrams",
      type: "Medium",
      related: [
        {
          name: "Two Sum",
          href: "/algorithms/hash_maps/two-sum",
        },
        {
          name: "Design Hashmap",
          href: "/algorithms/hash_maps/design",
        },
        {
          name: "Rabin-Karp Algorithm",
          href: "/algorithms/strings/rabin-karp",
        },
        {
          name: "Counting Sort",
          href: "/algorithms/sorting/counting-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Group Anagrams",
        },
        {
          tag: "p",
          text: "Given an array of strings, Group Anagrams groups together every string that is an anagram of every other string in its group (i.e. they contain exactly the same characters, just rearranged — 'eat', 'tea', and 'ate' are all anagrams of each other). The key technique is finding a CANONICAL FORM for each string such that two strings are anagrams of each other if and only if they share the same canonical form — then a hash map from canonical form to a list of original strings groups everything in a single pass.",
        },
        {
          tag: "p",
          text: "The most common canonical form is the SORTED version of the string (since anagrams, by definition, contain the same multiset of characters, sorting them always produces an identical result). An alternative, often faster canonical form for strings limited to a small fixed alphabet (like lowercase English letters) is a character-frequency count — a 26-element tuple of counts — which avoids the O(k log k) cost of sorting each string entirely, since counting characters is only O(k).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Grouping strings (or any collection) by some equivalence relation where a fast-to-compute CANONICAL FORM exists — anagram-grouping is the classic example, but the technique generalises",
            "Detecting duplicate or rearranged content: file deduplication by content signature, detecting permuted password attempts, bioinformatics sequence comparison after accounting for rearrangement",
            "As a clean illustration of the 'canonical key' hash-map pattern: instead of hashing the raw data directly, hash a TRANSFORMED version of it that's identical for all members of the same equivalence class",
            "Frequency-count canonical forms (rather than sorting) generalise this same technique to an O(nk) solution when the alphabet is small and fixed, avoiding the O(k log k) per-string sorting cost entirely",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The sorted-string canonical form is simple but costs O(k log k) per string; for problems specifically restricted to lowercase English letters, a 26-length frequency-count tuple as the key instead reduces this to O(k) per string, improving the overall bound from O(nk log k) to O(nk).",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(nk log k)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(nk log k)",
          },
          {
            tag: "p",
            text: "Every string must be canonicalised (sorted) and inserted into the hash map regardless of how many actual anagram groups exist — there's no shortcut even if every string happens to be in its own unique group.",
          },
          {
            tag: "ul",
            items: [
              "n strings, each requiring O(k log k) to sort (where k is the maximum string length) and O(k) average to hash and insert into the map",
              "Total: O(nk log k), even for the most favourable grouping outcome",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(nk log k)",
          },
          {
            tag: "p",
            text: "Every string undergoes the same fixed sorting and hash-map-insertion process regardless of the actual character content or how strings group together — sorting cost depends only on string length, not on content distribution.",
          },
          {
            tag: "ul",
            items: [
              "n strings × O(k log k) sorting each = O(nk log k)",
              "Hash map insertion using the sorted string as key: O(k) average per insertion (for hashing/comparing the key itself), dominated by the sorting cost",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(nk log k)",
          },
          {
            tag: "p",
            text: "No input configuration increases the cost beyond sorting every string and inserting it into the hash map — this is simultaneously the best, average, and worst case, since sorting cost is determined entirely by string length, not content.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(nk log k)",
              "The character-frequency-count alternative (for restricted alphabets, shown as a secondary implementation below) achieves O(nk) instead, avoiding the log k factor entirely by replacing sorting with a linear counting pass",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(nk)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(nk)",
          },
          {
            tag: "p",
            text: "The hash map must ultimately store every original string (across all groups) plus their canonical-form keys, requiring space proportional to the total character count across all input strings.",
          },
          {
            tag: "ul",
            items: [
              "Total stored characters across all original strings and their canonical keys: O(nk)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(nk)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the total input size (n strings of average length k) alone, regardless of how many distinct anagram groups actually form.",
          },
          {
            tag: "ul",
            items: [
              "Same O(nk) bound regardless of grouping distribution — whether all n strings form one giant group or n separate singleton groups",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(nk)",
          },
          {
            tag: "p",
            text: "No grouping configuration increases space beyond storing all original strings and their canonical-form keys exactly once each.",
          },
          {
            tag: "ul",
            items: [
              "O(nk) total, identical across all cases — both the original strings and their sorted-key representations contribute O(nk) combined",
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
          text: "function groupAnagrams(strings):\n    canonicalFormToGroup ← empty hash map     // canonical form → list of original strings\n\n    for str_s in strings:\n        canonicalKey ← sortCharacters(str_s)    // canonical form: sorted character sequence\n        if canonicalKey not in canonicalFormToGroup:\n            canonicalFormToGroup[canonicalKey] ← empty list\n        canonicalFormToGroup[canonicalKey].append(str_s)\n\n    return values of canonicalFormToGroup        // list of grouped lists",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "For each string in the input, compute its canonical form — here, the characters sorted into a fixed order (e.g. 'tea' and 'eat' both sort to 'aet').",
            "Use this canonical form as a hash map key. If it's a new key, initialise an empty list for it.",
            "Append the ORIGINAL (unsorted) string to the list associated with its canonical key — this preserves the actual input strings in the output, while using the sorted version purely as the grouping mechanism.",
            "After processing every string, the hash map's values (each a list of original strings) are exactly the anagram groups, since every string in the same list shares the same canonical form by construction.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Two strings are anagrams of each other if and only if they contain the exact same multiset of characters — and sorting a string produces a canonical, order-independent representation of that multiset (any two strings with the same multiset of characters produce identical sorted output, and any two strings with different multisets produce different sorted output). This means the canonical-form hash map key correctly captures the 'is an anagram of' equivalence relation exactly: strings map to the same key if and only if they're anagrams of each other, so grouping by key correctly and completely partitions the input into anagram groups.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <string>\n#include <unordered_map>\n#include <algorithm>\nusing namespace std;\n\n// Groups every string that is an anagram of another into the same list.\n// Uses each string\'s sorted characters as a canonical grouping key.\nvector<vector<string>> groupAnagrams(const vector<string>& words) {\n    unordered_map<string, vector<string>> canonicalFormToGroup;\n\n    for (const string& word : words) {\n        string canonicalKey = word;\n        sort(canonicalKey.begin(), canonicalKey.end());\n\n        canonicalFormToGroup[canonicalKey].push_back(word);\n    }\n\n    vector<vector<string>> groupedAnagrams;\n    for (const auto& entry : canonicalFormToGroup) {\n        groupedAnagrams.push_back(entry.second);\n    }\n\n    return groupedAnagrams;\n}\n\nint main() {\n    vector<string> words = {"eat", "tea", "tan", "ate", "nat", "bat"};\n\n    vector<vector<string>> groups = groupAnagrams(words);\n\n    for (const auto& group : groups) {\n        cout << "[ ";\n        for (const string& word : group) cout << word << " ";\n        cout << "]" << endl;\n    }\n\n    return 0;\n}\n',
        python:
          'def group_anagrams(words):\n    """Group every string that is an anagram of another into the same list.\n\n    Uses each string\'s sorted characters as a canonical grouping key.\n    """\n    canonical_form_to_group = {}\n\n    for word in words:\n        canonical_key = "".join(sorted(word))\n        canonical_form_to_group.setdefault(canonical_key, []).append(word)\n\n    return list(canonical_form_to_group.values())\n\n\nif __name__ == "__main__":\n    words = ["eat", "tea", "tan", "ate", "nat", "bat"]\n\n    groups = group_anagrams(words)\n    for group in groups:\n        print(group)\n',
        java: 'import java.util.ArrayList;\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic class Main {\n\n    // Groups every string that is an anagram of another into the same list.\n    // Uses each string\'s sorted characters as a canonical grouping key.\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> canonicalFormToGroup = new HashMap<>();\n\n        for (String word : words) {\n            char[] characters = word.toCharArray();\n            java.util.Arrays.sort(characters);\n            String canonicalKey = new String(characters);\n\n            canonicalFormToGroup\n                .computeIfAbsent(canonicalKey, key -> new ArrayList<>())\n                .add(word);\n        }\n\n        return new ArrayList<>(canonicalFormToGroup.values());\n    }\n\n    public static void main(String[] args) {\n        String[] words = { "eat", "tea", "tan", "ate", "nat", "bat" };\n\n        List<List<String>> groups = groupAnagrams(words);\n        for (List<String> group : groups) {\n            System.out.println(group);\n        }\n    }\n}\n',
        js: '// Groups every string that is an anagram of another into the same list.\n// Uses each string\'s sorted characters as a canonical grouping key.\nfunction groupAnagrams(words) {\n    const canonicalFormToGroup = new Map();\n\n    for (const word of words) {\n        const canonicalKey = word.split("").sort().join("");\n\n        if (!canonicalFormToGroup.has(canonicalKey)) {\n            canonicalFormToGroup.set(canonicalKey, []);\n        }\n        canonicalFormToGroup.get(canonicalKey).push(word);\n    }\n\n    return Array.from(canonicalFormToGroup.values());\n}\n\nconst words = ["eat", "tea", "tan", "ate", "nat", "bat"];\n\nconst groups = groupAnagrams(words);\nfor (const group of groups) {\n    console.log(group);\n}\n',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n#define MAX_WORDS 100\n#define MAX_WORD_LEN 32\n#define TABLE_SIZE 256\n\n// A tiny separate-chaining hash table mapping a sorted-character canonical\n// key to a list of original words, built for this demonstration (C has no\n// built-in hash map in the standard library).\ntypedef struct GroupEntry {\n    char canonicalKey[MAX_WORD_LEN];\n    char words[MAX_WORDS][MAX_WORD_LEN];\n    int wordCount;\n    struct GroupEntry* next;\n} GroupEntry;\n\nGroupEntry* table[TABLE_SIZE];\n\nint hashKey(const char* key) {\n    unsigned int hash = 0;\n    for (int i = 0; key[i] != \'\\0\'; i++) hash = hash * 31 + key[i];\n    return hash % TABLE_SIZE;\n}\n\nint compareChars(const void* a, const void* b) {\n    return (*(char*)a) - (*(char*)b);\n}\n\nvoid sortCharacters(const char* word, char* sortedOut) {\n    strcpy(sortedOut, word);\n    qsort(sortedOut, strlen(sortedOut), sizeof(char), compareChars);\n}\n\nvoid addToGroup(const char* canonicalKey, const char* originalWord) {\n    int bucket = hashKey(canonicalKey);\n\n    for (GroupEntry* entry = table[bucket]; entry != NULL; entry = entry->next) {\n        if (strcmp(entry->canonicalKey, canonicalKey) == 0) {\n            strcpy(entry->words[entry->wordCount], originalWord);\n            entry->wordCount++;\n            return;\n        }\n    }\n\n    GroupEntry* newEntry = (GroupEntry*)malloc(sizeof(GroupEntry));\n    strcpy(newEntry->canonicalKey, canonicalKey);\n    strcpy(newEntry->words[0], originalWord);\n    newEntry->wordCount = 1;\n    newEntry->next = table[bucket];\n    table[bucket] = newEntry;\n}\n\nvoid groupAnagrams(char words[][MAX_WORD_LEN], int wordCount) {\n    for (int i = 0; i < TABLE_SIZE; i++) table[i] = NULL;\n\n    for (int i = 0; i < wordCount; i++) {\n        char canonicalKey[MAX_WORD_LEN];\n        sortCharacters(words[i], canonicalKey);\n        addToGroup(canonicalKey, words[i]);\n    }\n\n    for (int i = 0; i < TABLE_SIZE; i++) {\n        for (GroupEntry* entry = table[i]; entry != NULL; entry = entry->next) {\n            printf("[ ");\n            for (int j = 0; j < entry->wordCount; j++) {\n                printf("%s ", entry->words[j]);\n            }\n            printf("]\\n");\n        }\n    }\n}\n\nint main() {\n    char words[][MAX_WORD_LEN] = {"eat", "tea", "tan", "ate", "nat", "bat"};\n    int wordCount = 6;\n\n    groupAnagrams(words, wordCount);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program {\n    // Groups every string that is an anagram of another into the same list.\n    // Uses each string\'s sorted characters as a canonical grouping key.\n    static List<List<string>> GroupAnagrams(string[] words) {\n        var canonicalFormToGroup = new Dictionary<string, List<string>>();\n\n        foreach (string word in words) {\n            char[] characters = word.ToCharArray();\n            Array.Sort(characters);\n            string canonicalKey = new string(characters);\n\n            if (!canonicalFormToGroup.ContainsKey(canonicalKey)) {\n                canonicalFormToGroup[canonicalKey] = new List<string>();\n            }\n            canonicalFormToGroup[canonicalKey].Add(word);\n        }\n\n        return canonicalFormToGroup.Values.ToList();\n    }\n\n    static void Main() {\n        string[] words = { "eat", "tea", "tan", "ate", "nat", "bat" };\n\n        var groups = GroupAnagrams(words);\n        foreach (var group in groups) {\n            Console.WriteLine("[ " + string.Join(" ", group) + " ]");\n        }\n    }\n}\n',
        swift:
          'import Foundation\n\n// Groups every string that is an anagram of another into the same list.\n// Uses each string\'s sorted characters as a canonical grouping key.\nfunc groupAnagrams(_ words: [String]) -> [[String]] {\n    var canonicalFormToGroup: [String: [String]] = [:]\n\n    for word in words {\n        let canonicalKey = String(word.sorted())\n        canonicalFormToGroup[canonicalKey, default: []].append(word)\n    }\n\n    return Array(canonicalFormToGroup.values)\n}\n\nlet words = ["eat", "tea", "tan", "ate", "nat", "bat"]\n\nlet groups = groupAnagrams(words)\nfor group in groups {\n    print(group)\n}\n',
        kotlin:
          'fun groupAnagrams(words: Array<String>): List<List<String>> {\n    val canonicalFormToGroup = HashMap<String, MutableList<String>>()\n\n    for (word in words) {\n        val canonicalKey = word.toCharArray().sorted().joinToString("")\n        canonicalFormToGroup.getOrPut(canonicalKey) { mutableListOf() }.add(word)\n    }\n\n    return canonicalFormToGroup.values.toList()\n}\n\nfun main() {\n    val words = arrayOf("eat", "tea", "tan", "ate", "nat", "bat")\n\n    val groups = groupAnagrams(words)\n    for (group in groups) {\n        println(group)\n    }\n}\n',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    // Groups every string that is an anagram of another into the same list.\n    // Uses each string\'s sorted characters as a canonical grouping key.\n    def groupAnagrams(words: Array[String]): List[List[String]] = {\n        val canonicalFormToGroup = mutable.Map[String, mutable.ListBuffer[String]]()\n\n        for (word <- words) {\n            val canonicalKey = word.sorted\n            canonicalFormToGroup.getOrElseUpdate(canonicalKey, mutable.ListBuffer()) += word\n        }\n\n        canonicalFormToGroup.values.map(_.toList).toList\n    }\n\n    val words = Array("eat", "tea", "tan", "ate", "nat", "bat")\n\n    val groups = groupAnagrams(words)\n    groups.foreach(println)\n}\n',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\n// groupAnagrams groups every string that is an anagram of another into the\n// same slice. Uses each string\'s sorted characters as a canonical grouping key.\nfunc groupAnagrams(words []string) [][]string {\n    canonicalFormToGroup := make(map[string][]string)\n\n    for _, word := range words {\n        runes := []rune(word)\n        sort.Slice(runes, func(i, j int) bool { return runes[i] < runes[j] })\n        canonicalKey := string(runes)\n\n        canonicalFormToGroup[canonicalKey] = append(canonicalFormToGroup[canonicalKey], word)\n    }\n\n    groupedAnagrams := make([][]string, 0, len(canonicalFormToGroup))\n    for _, group := range canonicalFormToGroup {\n        groupedAnagrams = append(groupedAnagrams, group)\n    }\n\n    return groupedAnagrams\n}\n\nfunc main() {\n    words := []string{"eat", "tea", "tan", "ate", "nat", "bat"}\n\n    groups := groupAnagrams(words)\n    for _, group := range groups {\n        fmt.Println(group)\n    }\n}\n',
        rust: 'use std::collections::HashMap;\n\n// Groups every string that is an anagram of another into the same vector.\n// Uses each string\'s sorted characters as a canonical grouping key.\nfn group_anagrams(words: &[&str]) -> Vec<Vec<String>> {\n    let mut canonical_form_to_group: HashMap<String, Vec<String>> = HashMap::new();\n\n    for &word in words {\n        let mut characters: Vec<char> = word.chars().collect();\n        characters.sort();\n        let canonical_key: String = characters.into_iter().collect();\n\n        canonical_form_to_group\n            .entry(canonical_key)\n            .or_insert_with(Vec::new)\n            .push(word.to_string());\n    }\n\n    canonical_form_to_group.into_values().collect()\n}\n\nfn main() {\n    let words = vec!["eat", "tea", "tan", "ate", "nat", "bat"];\n\n    let groups = group_anagrams(&words);\n    for group in &groups {\n        println!("{:?}", group);\n    }\n}\n',
      },
    },
    {
      name: "Longest Consecutive Sequence",
      href: "/algorithms/hash_maps/longest-consecutive",
      type: "Medium",
      related: [
        {
          name: "Two Sum",
          href: "/algorithms/hash_maps/two-sum",
        },
        {
          name: "Union-Find (Disjoint Set Union)",
          href: "/algorithms/graphs/union-find",
        },
        {
          name: "Longest Increasing Subsequence",
          href: "/algorithms/dynamic_programming/lis",
        },
        {
          name: "Design Hashmap",
          href: "/algorithms/hash_maps/design",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Longest Consecutive Sequence",
        },
        {
          tag: "p",
          text: "Given an unsorted array of integers, this problem asks for the length of the longest run of consecutive integers present in the array (not necessarily contiguous in the array itself — just consecutive as INTEGER VALUES, e.g. [100, 4, 200, 1, 3, 2] contains the consecutive run 1,2,3,4, of length 4). The obvious approach — sort first, then scan for runs — costs O(n log n); a hash-set-based approach achieves O(n).",
        },
        {
          tag: "p",
          text: "The key trick avoiding O(n log n) sorting: put every number into a hash set for O(1) existence checks, then for each number, only START counting a run from it if num−1 is NOT in the set — meaning this number is genuinely the start of its run. This guarantees each run is counted exactly once, from its true beginning, rather than being recounted from every one of its members.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Finding the longest run of consecutive integer VALUES in an unsorted collection, without needing the O(n log n) cost of actually sorting first",
            "Any problem reducible to 'does a chain of consecutive keys exist, and how long is it' — generalises beyond integers to any totally-ordered, hashable key type with a well-defined 'successor' notion",
            "A clean illustration of how a hash set's O(1) membership check can replace sorting entirely when the only thing that matters is consecutive-value runs, not full ordering",
            "As a building block for interval-merging-style problems where checking 'is the next value already accounted for' needs to be fast",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The 'only start counting from num−1 not in set' check is what keeps this O(n) instead of O(n²) — without it, every single number would redundantly re-walk its entire run from scratch, even ones in the middle.",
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
            text: "Building the hash set from the input array always requires visiting every element once, regardless of how favourably the values happen to be arranged — there's no shortcut even for the most consecutive-heavy input.",
          },
          {
            tag: "ul",
            items: [
              "Inserting n elements into the hash set: O(n) average",
              "Even if the entire array forms one giant consecutive run, every element still needs to be inserted and checked once: O(n)",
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
            text: "Although the inner while-loop (walking forward through a run once a start is found) looks like it could create nested-loop behaviour, the 'only start from true run-starts' check ensures every number is visited by the inner loop AT MOST ONCE across the entire algorithm — an amortised argument identical in spirit to the monotonic stack pattern.",
          },
          {
            tag: "ul",
            items: [
              "Outer loop: n iterations, one per array element, each doing an O(1) average hash-set lookup to check if it's a run-start",
              "Inner while-loop (only entered for true run-starts): across the WHOLE algorithm, the total number of inner-loop steps equals exactly n, since every number belongs to exactly one run and is visited by the inner loop exactly once when that run is processed",
              "Combined: O(n) + O(n) = O(n)",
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
            text: "No value arrangement breaks the amortised bound — even an input forming one single run of length n (forcing the inner while-loop to walk all n elements in one shot) still totals exactly n inner-loop steps across the whole algorithm, matching the amortised argument exactly.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average: O(n)",
              "This is a genuine improvement over the O(n log n) sort-based approach, achievable only because hash set membership checks replace the need for sorted adjacency",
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
            text: "The hash set must store every distinct value from the input array, requiring space proportional to the number of distinct elements regardless of how they're arranged.",
          },
          {
            tag: "ul",
            items: ["Hash set: up to n entries — O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the number of distinct input values alone, since every value must be inserted into the set regardless of how many consecutive runs they form.",
          },
          {
            tag: "ul",
            items: ["Same O(n) bound regardless of how the values cluster into runs"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "No input configuration increases space beyond storing all distinct values in the hash set — this is both the floor and ceiling for the algorithm's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — this is the unavoidable cost of trading O(n log n) sort time for O(n) hash-set-based time",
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
          text: "function longestConsecutiveSequence(nums):\n    numberSet ← hash set built from nums\n    longestRunLength ← 0\n\n    for num in numberSet:\n        if (num − 1) not in numberSet:        // true start of a run\n            currentRunLength ← 1\n            currentNumber ← num\n            while (currentNumber + 1) in numberSet:\n                currentNumber ← currentNumber + 1\n                currentRunLength ← currentRunLength + 1\n            longestRunLength ← max(longestRunLength, currentRunLength)\n\n    return longestRunLength",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Insert every number from the input into a hash set, giving O(1) average-case membership checks for any value.",
            "Iterate over the DISTINCT values in the set (not the raw array, so duplicates are never redundantly re-examined). For each number, check whether num − 1 is also in the set. If it IS, this number is somewhere in the MIDDLE or end of a run, not the start — skip it, since it will be correctly counted when processing its run's true starting number.",
            "If num − 1 is NOT in the set, this number is genuinely the start of a consecutive run — begin counting forward: check if num + 1 is in the set, then num + 2, and so on, incrementing the length counter each time.",
            "Once the run breaks (the next consecutive value isn't in the set), record the run's length if it's the longest seen so far.",
            "After checking every number in the set this way, the longest recorded run length is the answer.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The 'num − 1 not in set' check guarantees that the inner while-loop is entered exactly once per distinct consecutive run in the input, always starting from that run's true minimum value — this is what prevents the same run from being redundantly re-walked from every one of its members. Since every number belongs to exactly one maximal consecutive run, and that run is counted in full exactly once (when its start is processed), the algorithm correctly computes every run's true length and the maximum among them is correctly the longest consecutive sequence present in the input.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <unordered_set>\n#include <algorithm>\nusing namespace std;\n\n// Returns the length of the longest run of consecutive integer values\n// present in nums (values need not be adjacent within the array itself).\nint longestConsecutiveSequence(const vector<int>& nums) {\n    unordered_set<int> numberSet(nums.begin(), nums.end());\n    int longestRunLength = 0;\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for (int num : numberSet) {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if (numberSet.count(num - 1) == 0) {\n            int currentNumber = num;\n            int currentRunLength = 1;\n\n            while (numberSet.count(currentNumber + 1) > 0) {\n                currentNumber += 1;\n                currentRunLength += 1;\n            }\n\n            longestRunLength = max(longestRunLength, currentRunLength);\n        }\n    }\n\n    return longestRunLength;\n}\n\nint main() {\n    vector<int> nums = {100, 4, 200, 1, 3, 2};\n\n    int answer = longestConsecutiveSequence(nums);\n    cout << "Longest Consecutive Sequence Length: " << answer << endl;\n\n    return 0;\n}\n',
        python:
          'def longest_consecutive_sequence(nums):\n    """Return the length of the longest run of consecutive integer values\n    present in nums (values need not be adjacent within the list itself).\n    """\n    number_set = set(nums)\n    longest_run_length = 0\n\n    # Iterate the distinct values only, so duplicates are never re-examined.\n    for num in number_set:\n        # Only start counting from a number that is the true beginning\n        # of its run -- i.e. one less than it is NOT present.\n        if (num - 1) not in number_set:\n            current_number = num\n            current_run_length = 1\n\n            while (current_number + 1) in number_set:\n                current_number += 1\n                current_run_length += 1\n\n            longest_run_length = max(longest_run_length, current_run_length)\n\n    return longest_run_length\n\n\nif __name__ == "__main__":\n    nums = [100, 4, 200, 1, 3, 2]\n\n    answer = longest_consecutive_sequence(nums)\n    print(f"Longest Consecutive Sequence Length: {answer}")\n',
        java: 'import java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n\n    // Returns the length of the longest run of consecutive integer values\n    // present in nums (values need not be adjacent within the array itself).\n    static int longestConsecutiveSequence(int[] nums) {\n        Set<Integer> numberSet = new HashSet<>();\n        for (int num : nums) numberSet.add(num);\n\n        int longestRunLength = 0;\n\n        // Iterate the distinct values only, so duplicates are never re-examined.\n        for (int num : numberSet) {\n            // Only start counting from a number that is the true beginning\n            // of its run -- i.e. one less than it is NOT present.\n            if (!numberSet.contains(num - 1)) {\n                int currentNumber = num;\n                int currentRunLength = 1;\n\n                while (numberSet.contains(currentNumber + 1)) {\n                    currentNumber += 1;\n                    currentRunLength += 1;\n                }\n\n                longestRunLength = Math.max(longestRunLength, currentRunLength);\n            }\n        }\n\n        return longestRunLength;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = { 100, 4, 200, 1, 3, 2 };\n\n        int answer = longestConsecutiveSequence(nums);\n        System.out.println("Longest Consecutive Sequence Length: " + answer);\n    }\n}\n',
        js: "// Returns the length of the longest run of consecutive integer values\n// present in nums (values need not be adjacent within the array itself).\nfunction longestConsecutiveSequence(nums) {\n    const numberSet = new Set(nums);\n    let longestRunLength = 0;\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for (const num of numberSet) {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if (!numberSet.has(num - 1)) {\n            let currentNumber = num;\n            let currentRunLength = 1;\n\n            while (numberSet.has(currentNumber + 1)) {\n                currentNumber += 1;\n                currentRunLength += 1;\n            }\n\n            longestRunLength = Math.max(longestRunLength, currentRunLength);\n        }\n    }\n\n    return longestRunLength;\n}\n\nconst nums = [100, 4, 200, 1, 3, 2];\n\nconst answer = longestConsecutiveSequence(nums);\nconsole.log(`Longest Consecutive Sequence Length: ${answer}`);\n",
        c: '#include <stdio.h>\n#include <stdlib.h>\n\n#define TABLE_SIZE 2048\n\n// A tiny separate-chaining hash set, built just for this demonstration\n// (C has no built-in hash set in the standard library).\ntypedef struct SetEntry {\n    int value;\n    struct SetEntry* next;\n} SetEntry;\n\nSetEntry* table[TABLE_SIZE];\n\nint hashValue(int value) {\n    int bucket = value % TABLE_SIZE;\n    if (bucket < 0) bucket += TABLE_SIZE; // handle negative values\n    return bucket;\n}\n\nvoid insertValue(int value) {\n    int bucket = hashValue(value);\n    for (SetEntry* entry = table[bucket]; entry != NULL; entry = entry->next) {\n        if (entry->value == value) return; // already present\n    }\n    SetEntry* newEntry = (SetEntry*)malloc(sizeof(SetEntry));\n    newEntry->value = value;\n    newEntry->next = table[bucket];\n    table[bucket] = newEntry;\n}\n\nint containsValue(int value) {\n    int bucket = hashValue(value);\n    for (SetEntry* entry = table[bucket]; entry != NULL; entry = entry->next) {\n        if (entry->value == value) return 1;\n    }\n    return 0;\n}\n\nint longestConsecutiveSequence(int* nums, int numsSize) {\n    for (int i = 0; i < TABLE_SIZE; i++) table[i] = NULL;\n    for (int i = 0; i < numsSize; i++) insertValue(nums[i]);\n\n    int longestRunLength = 0;\n\n    for (int i = 0; i < numsSize; i++) {\n        int num = nums[i];\n\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if (!containsValue(num - 1)) {\n            int currentNumber = num;\n            int currentRunLength = 1;\n\n            while (containsValue(currentNumber + 1)) {\n                currentNumber += 1;\n                currentRunLength += 1;\n            }\n\n            if (currentRunLength > longestRunLength) {\n                longestRunLength = currentRunLength;\n            }\n        }\n    }\n\n    return longestRunLength;\n}\n\nint main() {\n    int nums[] = {100, 4, 200, 1, 3, 2};\n    int numsSize = 6;\n\n    int answer = longestConsecutiveSequence(nums, numsSize);\n    printf("Longest Consecutive Sequence Length: %d\\n", answer);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // Returns the length of the longest run of consecutive integer values\n    // present in nums (values need not be adjacent within the array itself).\n    static int LongestConsecutiveSequence(int[] nums) {\n        var numberSet = new HashSet<int>(nums);\n        int longestRunLength = 0;\n\n        // Iterate the distinct values only, so duplicates are never re-examined.\n        foreach (int num in numberSet) {\n            // Only start counting from a number that is the true beginning\n            // of its run -- i.e. one less than it is NOT present.\n            if (!numberSet.Contains(num - 1)) {\n                int currentNumber = num;\n                int currentRunLength = 1;\n\n                while (numberSet.Contains(currentNumber + 1)) {\n                    currentNumber += 1;\n                    currentRunLength += 1;\n                }\n\n                longestRunLength = Math.Max(longestRunLength, currentRunLength);\n            }\n        }\n\n        return longestRunLength;\n    }\n\n    static void Main() {\n        int[] nums = { 100, 4, 200, 1, 3, 2 };\n\n        int answer = LongestConsecutiveSequence(nums);\n        Console.WriteLine($"Longest Consecutive Sequence Length: {answer}");\n    }\n}\n',
        swift:
          'import Foundation\n\n// Returns the length of the longest run of consecutive integer values\n// present in nums (values need not be adjacent within the array itself).\nfunc longestConsecutiveSequence(_ nums: [Int]) -> Int {\n    let numberSet = Set(nums)\n    var longestRunLength = 0\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for num in numberSet {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if !numberSet.contains(num - 1) {\n            var currentNumber = num\n            var currentRunLength = 1\n\n            while numberSet.contains(currentNumber + 1) {\n                currentNumber += 1\n                currentRunLength += 1\n            }\n\n            longestRunLength = max(longestRunLength, currentRunLength)\n        }\n    }\n\n    return longestRunLength\n}\n\nlet nums = [100, 4, 200, 1, 3, 2]\n\nlet answer = longestConsecutiveSequence(nums)\nprint("Longest Consecutive Sequence Length: \\(answer)")\n',
        kotlin:
          'fun longestConsecutiveSequence(nums: IntArray): Int {\n    val numberSet = nums.toHashSet()\n    var longestRunLength = 0\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for (num in numberSet) {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if ((num - 1) !in numberSet) {\n            var currentNumber = num\n            var currentRunLength = 1\n\n            while ((currentNumber + 1) in numberSet) {\n                currentNumber += 1\n                currentRunLength += 1\n            }\n\n            longestRunLength = maxOf(longestRunLength, currentRunLength)\n        }\n    }\n\n    return longestRunLength\n}\n\nfun main() {\n    val nums = intArrayOf(100, 4, 200, 1, 3, 2)\n\n    val answer = longestConsecutiveSequence(nums)\n    println("Longest Consecutive Sequence Length: $answer")\n}\n',
        scala:
          'object Main extends App {\n    // Returns the length of the longest run of consecutive integer values\n    // present in nums (values need not be adjacent within the array itself).\n    def longestConsecutiveSequence(nums: Array[Int]): Int = {\n        val numberSet = nums.toSet\n        var longestRunLength = 0\n\n        // Iterate the distinct values only, so duplicates are never re-examined.\n        for (num <- numberSet) {\n            // Only start counting from a number that is the true beginning\n            // of its run -- i.e. one less than it is NOT present.\n            if (!numberSet.contains(num - 1)) {\n                var currentNumber = num\n                var currentRunLength = 1\n\n                while (numberSet.contains(currentNumber + 1)) {\n                    currentNumber += 1\n                    currentRunLength += 1\n                }\n\n                longestRunLength = math.max(longestRunLength, currentRunLength)\n            }\n        }\n\n        longestRunLength\n    }\n\n    val nums = Array(100, 4, 200, 1, 3, 2)\n\n    val answer = longestConsecutiveSequence(nums)\n    println(s"Longest Consecutive Sequence Length: $answer")\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// longestConsecutiveSequence returns the length of the longest run of\n// consecutive integer values present in nums (values need not be adjacent\n// within the slice itself).\nfunc longestConsecutiveSequence(nums []int) int {\n    numberSet := make(map[int]bool)\n    for _, num := range nums {\n        numberSet[num] = true\n    }\n\n    longestRunLength := 0\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for num := range numberSet {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if !numberSet[num-1] {\n            currentNumber := num\n            currentRunLength := 1\n\n            for numberSet[currentNumber+1] {\n                currentNumber++\n                currentRunLength++\n            }\n\n            if currentRunLength > longestRunLength {\n                longestRunLength = currentRunLength\n            }\n        }\n    }\n\n    return longestRunLength\n}\n\nfunc main() {\n    nums := []int{100, 4, 200, 1, 3, 2}\n\n    answer := longestConsecutiveSequence(nums)\n    fmt.Printf("Longest Consecutive Sequence Length: %d\\n", answer)\n}\n',
        rust: 'use std::collections::HashSet;\n\n// Returns the length of the longest run of consecutive integer values\n// present in nums (values need not be adjacent within the slice itself).\nfn longest_consecutive_sequence(nums: &[i32]) -> i32 {\n    let number_set: HashSet<i32> = nums.iter().cloned().collect();\n    let mut longest_run_length = 0;\n\n    // Iterate the distinct values only, so duplicates are never re-examined.\n    for &num in &number_set {\n        // Only start counting from a number that is the true beginning\n        // of its run -- i.e. one less than it is NOT present.\n        if !number_set.contains(&(num - 1)) {\n            let mut current_number = num;\n            let mut current_run_length = 1;\n\n            while number_set.contains(&(current_number + 1)) {\n                current_number += 1;\n                current_run_length += 1;\n            }\n\n            longest_run_length = longest_run_length.max(current_run_length);\n        }\n    }\n\n    longest_run_length\n}\n\nfn main() {\n    let nums = vec![100, 4, 200, 1, 3, 2];\n\n    let answer = longest_consecutive_sequence(&nums);\n    println!("Longest Consecutive Sequence Length: {}", answer);\n}\n',
      },
    },
    {
      name: "Design Hashmap",
      href: "/algorithms/hash_maps/design",
      type: "Medium",
      related: [
        {
          name: "LRU Cache Design",
          href: "/algorithms/linked_lists/lru-cache",
        },
        {
          name: "LFU Cache Design",
          href: "/algorithms/hash_maps/lfu-cache",
        },
        {
          name: "Rabin-Karp Algorithm",
          href: "/algorithms/strings/rabin-karp",
        },
        {
          name: "Red-Black Trees",
          href: "/algorithms/trees/red-black",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Design Hashmap",
        },
        {
          tag: "p",
          text: "Designing a hash map from scratch means implementing put, get, and remove without relying on a language's built-in hash map — forcing an explicit decision about the hash function, the underlying bucket array, and the collision-resolution strategy. The standard approach is SEPARATE CHAINING: an array of buckets, where each bucket holds a list of (key, value) pairs that all happen to hash to that same index.",
        },
        {
          tag: "p",
          text: "The hash function's job is converting an arbitrary key into a bucket index, typically via key.hashCode() mod numBuckets (or some bit-mixing variant to better distribute the bits of poor-quality hash codes). Resizing — growing the bucket array and re-distributing all existing entries once the load factor crosses a threshold — is what keeps the average chain length bounded as the map grows, which is the entire mechanism behind the structure's O(1) average-case guarantee. Without resizing, a fixed-size bucket array would degrade toward O(n) average lookup as more entries accumulate, no matter how good the hash function is.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Implementing the hash map ADT from primitives, typically as an interview question testing understanding of hashing, collision resolution, and amortised resizing",
            "Understanding exactly how/why a hash map achieves O(1) average case — essential background before reasoning about hash map performance in any other algorithm in this whole reference",
            "Building a custom hash map variant with non-standard requirements a language's built-in map doesn't support (e.g. a specific eviction policy, as in LRU/LFU Cache Design)",
            "Embedded or resource-constrained environments where a language's standard hash map has more overhead than a minimal custom implementation needs",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The resizing trigger (commonly: resize when load factor exceeds ~0.75) is what bounds expected chain length to O(1) as the map grows — the implementation below rebuilds the bucket array at double its previous size and re-hashes every existing entry into it whenever this threshold is crossed, exactly matching the mechanism described above.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(1) avg",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "If a key's bucket has zero collisions (it's the only entry hashed to that index), get/put/remove all complete in a single O(1) bucket-array access plus a trivial 0-or-1-element chain scan.",
          },
          {
            tag: "ul",
            items: [
              "Hash computation: O(1) (assuming O(1) key hashing, typical for fixed-size keys like integers or short strings)",
              "Bucket array access: O(1)",
              "Empty or single-element chain scan: O(1)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(1)",
          },
          {
            tag: "p",
            text: "With a well-distributed hash function and load factor kept bounded via resizing, the EXPECTED chain length per bucket is O(1) regardless of how many total entries are stored, since the bucket count grows proportionally with entry count.",
          },
          {
            tag: "ul",
            items: [
              "Hash computation + bucket access: O(1)",
              "Expected chain length: O(1), assuming uniform hash distribution and load factor maintained below a fixed threshold via periodic resizing",
              "Resizing itself costs O(n) when triggered (rehashing every entry into the new, larger array), but happens only O(log n) times total across n insertions (since capacity doubles each time), giving amortised O(1) per insertion overall — directly analogous to dynamic array doubling",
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
            text: "If every key happens to hash to the SAME bucket (either due to a poor hash function or an adversarially constructed key set designed to defeat a known hash function), that single bucket's chain degrades to a plain linked list of length n, and every operation touching it becomes O(n).",
          },
          {
            tag: "ul",
            items: [
              "Pathological all-collision case: O(n) per operation, since the entire chain must be scanned linearly",
              "Some production hash maps (e.g. Java's HashMap since Java 8) mitigate this by converting sufficiently long chains into a balanced tree, capping the worst case at O(log n) instead of O(n) — a deliberate engineering response to exactly this adversarial scenario",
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
            text: "Storing n key-value pairs always requires O(n) space for the entries themselves, plus the bucket array, which is kept sized proportionally to n by the resizing logic in order to maintain a bounded load factor.",
          },
          {
            tag: "ul",
            items: [
              "n entries: O(n)",
              "Bucket array: O(n) (kept proportional to n by resizing whenever the load factor threshold is crossed)",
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
            text: "Total space is fixed by the number of stored entries and the bucket array size, both of which scale linearly with n regardless of how entries distribute across buckets.",
          },
          {
            tag: "ul",
            items: ["Same O(n) bound regardless of hash distribution quality"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Even in the pathological all-same-bucket collision case, total space usage doesn't change — it's still exactly n entries stored somewhere, just all within a single chain instead of distributed across many.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical regardless of collision pattern — the worst case affects TIME complexity dramatically, but not space complexity",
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
          text: "Separate chaining with array-of-lists buckets, plus load-factor-triggered resizing:",
        },
        {
          tag: "code",
          language: "text",
          text: "class HashMap:\n    buckets ← array of empty lists, size = INITIAL_CAPACITY\n    entryCount ← 0\n\n    function hashKeyToIndex(key, bucketCount):\n        return key.hashCode() mod bucketCount\n\n    function put(key, value):\n        bucketIndex ← hashKeyToIndex(key, length(buckets))\n        for pair in buckets[bucketIndex]:\n            if pair.key == key:\n                pair.value ← value          // update existing\n                return\n        buckets[bucketIndex].append((key, value))   // insert new\n        entryCount ← entryCount + 1\n        if entryCount / length(buckets) > LOAD_FACTOR_THRESHOLD:\n            resize()\n\n    function get(key):\n        bucketIndex ← hashKeyToIndex(key, length(buckets))\n        for pair in buckets[bucketIndex]:\n            if pair.key == key:\n                return pair.value\n        return NOT_FOUND\n\n    function remove(key):\n        bucketIndex ← hashKeyToIndex(key, length(buckets))\n        for i, pair in enumerate(buckets[bucketIndex]):\n            if pair.key == key:\n                remove buckets[bucketIndex][i]\n                entryCount ← entryCount − 1\n                return\n\n    function resize():\n        oldBuckets ← buckets\n        buckets ← array of empty lists, size = length(oldBuckets) * 2\n        for bucket in oldBuckets:\n            for (key, value) in bucket:\n                bucketIndex ← hashKeyToIndex(key, length(buckets))\n                buckets[bucketIndex].append((key, value))   // re-hash into the new, larger array",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "The hash function converts a key into a bucket index by computing its hash code and taking it modulo the current bucket array size.",
            "put: compute the target bucket, then scan that bucket's chain for an existing entry with the same key (to update in place) — if none is found, append a new entry. If this insertion pushes the load factor (entryCount ÷ bucket count) above a threshold, trigger a resize.",
            "get: compute the target bucket and linearly scan its chain for a matching key, returning its value if found.",
            "remove: compute the target bucket, scan for the matching key, and remove that entry from the chain if found.",
            "resize: allocate a new, larger bucket array (double the size) and re-insert every existing entry by re-computing its hash against the new array size — necessary because the modulo result depends on the bucket count, so every entry's correct bucket changes when that count changes. This directly implements the load-factor-bounding mechanism described in the introduction.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Correctness of lookup follows directly from the hash function being deterministic: any key always maps to the same bucket index given the same bucket array size, so a key inserted into bucketIndex will always be found by computing that same bucketIndex during a later get or remove call (as long as no resize has happened in between, after which a re-hash correctly relocates it to its new appropriate bucket, since resize re-inserts every entry using the new array size before any further operation can query it). The chain-scanning within each bucket correctly handles collisions by checking key equality explicitly, not just hash equality, since multiple distinct keys can legitimately hash to the same bucket index. The O(1) average-case guarantee follows from the load-factor-triggered resizing keeping the ratio of entries to buckets bounded by a constant, which keeps the expected chain length — and therefore the expected scan cost — bounded by a constant as well.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <list>\n#include <utility>\nusing namespace std;\n\n// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nstruct SimpleHashMap {\n    vector<list<pair<int, int>>> buckets;\n    int entryCount;\n\n    static const int INITIAL_CAPACITY = 4;\n    static constexpr double LOAD_FACTOR_THRESHOLD = 0.75;\n\n    SimpleHashMap() : buckets(INITIAL_CAPACITY), entryCount(0) {}\n\n    int hashKeyToIndex(int key, int bucketCount) const {\n        int index = key % bucketCount;\n        if (index < 0) index += bucketCount; // support negative keys\n        return index;\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    void resize() {\n        int newBucketCount = (int)buckets.size() * 2;\n        vector<list<pair<int, int>>> newBuckets(newBucketCount);\n\n        for (const auto& bucket : buckets) {\n            for (const auto& entry : bucket) {\n                int newIndex = hashKeyToIndex(entry.first, newBucketCount);\n                newBuckets[newIndex].push_back(entry);\n            }\n        }\n\n        buckets = newBuckets;\n    }\n\n    void put(int key, int value) {\n        int bucketIndex = hashKeyToIndex(key, (int)buckets.size());\n\n        for (auto& entry : buckets[bucketIndex]) {\n            if (entry.first == key) {\n                entry.second = value; // key already present: update value\n                return;\n            }\n        }\n\n        buckets[bucketIndex].push_back({key, value});\n        entryCount++;\n\n        double loadFactor = (double)entryCount / (double)buckets.size();\n        if (loadFactor > LOAD_FACTOR_THRESHOLD) {\n            resize();\n        }\n    }\n\n    int get(int key) const {\n        int bucketIndex = hashKeyToIndex(key, (int)buckets.size());\n\n        for (const auto& entry : buckets[bucketIndex]) {\n            if (entry.first == key) return entry.second;\n        }\n\n        return -1; // sentinel meaning "not found"\n    }\n\n    void remove(int key) {\n        int bucketIndex = hashKeyToIndex(key, (int)buckets.size());\n        auto& bucket = buckets[bucketIndex];\n\n        for (auto it = bucket.begin(); it != bucket.end(); ++it) {\n            if (it->first == key) {\n                bucket.erase(it);\n                entryCount--;\n                return;\n            }\n        }\n    }\n};\n\nint main() {\n    SimpleHashMap map;\n\n    map.put(1, 1);\n    map.put(2, 2);\n    cout << "get(1): " << map.get(1) << endl;\n    cout << "get(3): " << map.get(3) << endl;\n\n    map.put(2, 10);\n    cout << "get(2): " << map.get(2) << endl;\n\n    map.remove(2);\n    cout << "get(2) after remove: " << map.get(2) << endl;\n\n    // Insert enough entries to trigger at least one resize.\n    for (int i = 10; i < 20; i++) map.put(i, i * 100);\n    cout << "bucket count after growth: " << map.buckets.size() << endl;\n    cout << "get(15): " << map.get(15) << endl;\n\n    return 0;\n}\n',
        python:
          'class SimpleHashMap:\n    """A separate-chaining hash map that automatically resizes (doubling its\n    bucket array) whenever the load factor crosses a fixed threshold.\n    """\n\n    INITIAL_CAPACITY = 4\n    LOAD_FACTOR_THRESHOLD = 0.75\n\n    def __init__(self):\n        self.buckets = [[] for _ in range(self.INITIAL_CAPACITY)]\n        self.entry_count = 0\n\n    def _hash_key_to_index(self, key, bucket_count):\n        return hash(key) % bucket_count\n\n    def _resize(self):\n        """Doubles the bucket array and re-inserts every existing entry into it."""\n        old_buckets = self.buckets\n        new_bucket_count = len(old_buckets) * 2\n        new_buckets = [[] for _ in range(new_bucket_count)]\n\n        for bucket in old_buckets:\n            for key, value in bucket:\n                new_index = self._hash_key_to_index(key, new_bucket_count)\n                new_buckets[new_index].append((key, value))\n\n        self.buckets = new_buckets\n\n    def put(self, key, value):\n        bucket_index = self._hash_key_to_index(key, len(self.buckets))\n        bucket = self.buckets[bucket_index]\n\n        for i, (existing_key, _) in enumerate(bucket):\n            if existing_key == key:\n                bucket[i] = (key, value)  # key already present: update value\n                return\n\n        bucket.append((key, value))\n        self.entry_count += 1\n\n        load_factor = self.entry_count / len(self.buckets)\n        if load_factor > self.LOAD_FACTOR_THRESHOLD:\n            self._resize()\n\n    def get(self, key):\n        bucket_index = self._hash_key_to_index(key, len(self.buckets))\n\n        for existing_key, value in self.buckets[bucket_index]:\n            if existing_key == key:\n                return value\n\n        return -1  # sentinel meaning "not found"\n\n    def remove(self, key):\n        bucket_index = self._hash_key_to_index(key, len(self.buckets))\n        bucket = self.buckets[bucket_index]\n\n        for i, (existing_key, _) in enumerate(bucket):\n            if existing_key == key:\n                del bucket[i]\n                self.entry_count -= 1\n                return\n\n\nif __name__ == "__main__":\n    hash_map = SimpleHashMap()\n\n    hash_map.put(1, 1)\n    hash_map.put(2, 2)\n    print(f"get(1): {hash_map.get(1)}")\n    print(f"get(3): {hash_map.get(3)}")\n\n    hash_map.put(2, 10)\n    print(f"get(2): {hash_map.get(2)}")\n\n    hash_map.remove(2)\n    print(f"get(2) after remove: {hash_map.get(2)}")\n\n    # Insert enough entries to trigger at least one resize.\n    for i in range(10, 20):\n        hash_map.put(i, i * 100)\n    print(f"bucket count after growth: {len(hash_map.buckets)}")\n    print(f"get(15): {hash_map.get(15)}")\n',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    // A separate-chaining hash map that automatically resizes (doubling its\n    // bucket array) whenever the load factor crosses a fixed threshold.\n    static class SimpleHashMap {\n        private List<List<int[]>> buckets;\n        private int entryCount;\n\n        private static final int INITIAL_CAPACITY = 4;\n        private static final double LOAD_FACTOR_THRESHOLD = 0.75;\n\n        SimpleHashMap() {\n            buckets = new ArrayList<>();\n            for (int i = 0; i < INITIAL_CAPACITY; i++) buckets.add(new ArrayList<>());\n            entryCount = 0;\n        }\n\n        private int hashKeyToIndex(int key, int bucketCount) {\n            int index = key % bucketCount;\n            if (index < 0) index += bucketCount; // support negative keys\n            return index;\n        }\n\n        // Doubles the bucket array and re-inserts every existing entry into it.\n        private void resize() {\n            List<List<int[]>> oldBuckets = buckets;\n            int newBucketCount = oldBuckets.size() * 2;\n\n            List<List<int[]>> newBuckets = new ArrayList<>();\n            for (int i = 0; i < newBucketCount; i++) newBuckets.add(new ArrayList<>());\n\n            for (List<int[]> bucket : oldBuckets) {\n                for (int[] entry : bucket) {\n                    int newIndex = hashKeyToIndex(entry[0], newBucketCount);\n                    newBuckets.get(newIndex).add(entry);\n                }\n            }\n\n            buckets = newBuckets;\n        }\n\n        void put(int key, int value) {\n            int bucketIndex = hashKeyToIndex(key, buckets.size());\n            List<int[]> bucket = buckets.get(bucketIndex);\n\n            for (int[] entry : bucket) {\n                if (entry[0] == key) {\n                    entry[1] = value; // key already present: update value\n                    return;\n                }\n            }\n\n            bucket.add(new int[] { key, value });\n            entryCount++;\n\n            double loadFactor = (double) entryCount / buckets.size();\n            if (loadFactor > LOAD_FACTOR_THRESHOLD) {\n                resize();\n            }\n        }\n\n        int get(int key) {\n            int bucketIndex = hashKeyToIndex(key, buckets.size());\n\n            for (int[] entry : buckets.get(bucketIndex)) {\n                if (entry[0] == key) return entry[1];\n            }\n\n            return -1; // sentinel meaning "not found"\n        }\n\n        void remove(int key) {\n            int bucketIndex = hashKeyToIndex(key, buckets.size());\n            List<int[]> bucket = buckets.get(bucketIndex);\n\n            for (int i = 0; i < bucket.size(); i++) {\n                if (bucket.get(i)[0] == key) {\n                    bucket.remove(i);\n                    entryCount--;\n                    return;\n                }\n            }\n        }\n\n        int bucketCount() {\n            return buckets.size();\n        }\n    }\n\n    public static void main(String[] args) {\n        SimpleHashMap map = new SimpleHashMap();\n\n        map.put(1, 1);\n        map.put(2, 2);\n        System.out.println("get(1): " + map.get(1));\n        System.out.println("get(3): " + map.get(3));\n\n        map.put(2, 10);\n        System.out.println("get(2): " + map.get(2));\n\n        map.remove(2);\n        System.out.println("get(2) after remove: " + map.get(2));\n\n        // Insert enough entries to trigger at least one resize.\n        for (int i = 10; i < 20; i++) map.put(i, i * 100);\n        System.out.println("bucket count after growth: " + map.bucketCount());\n        System.out.println("get(15): " + map.get(15));\n    }\n}\n',
        js: '// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nclass SimpleHashMap {\n    static INITIAL_CAPACITY = 4;\n    static LOAD_FACTOR_THRESHOLD = 0.75;\n\n    constructor() {\n        this.buckets = Array.from({ length: SimpleHashMap.INITIAL_CAPACITY }, () => []);\n        this.entryCount = 0;\n    }\n\n    hashKeyToIndex(key, bucketCount) {\n        let index = key % bucketCount;\n        if (index < 0) index += bucketCount; // support negative keys\n        return index;\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    resize() {\n        const oldBuckets = this.buckets;\n        const newBucketCount = oldBuckets.length * 2;\n        const newBuckets = Array.from({ length: newBucketCount }, () => []);\n\n        for (const bucket of oldBuckets) {\n            for (const [key, value] of bucket) {\n                const newIndex = this.hashKeyToIndex(key, newBucketCount);\n                newBuckets[newIndex].push([key, value]);\n            }\n        }\n\n        this.buckets = newBuckets;\n    }\n\n    put(key, value) {\n        const bucketIndex = this.hashKeyToIndex(key, this.buckets.length);\n        const bucket = this.buckets[bucketIndex];\n\n        for (const entry of bucket) {\n            if (entry[0] === key) {\n                entry[1] = value; // key already present: update value\n                return;\n            }\n        }\n\n        bucket.push([key, value]);\n        this.entryCount++;\n\n        const loadFactor = this.entryCount / this.buckets.length;\n        if (loadFactor > SimpleHashMap.LOAD_FACTOR_THRESHOLD) {\n            this.resize();\n        }\n    }\n\n    get(key) {\n        const bucketIndex = this.hashKeyToIndex(key, this.buckets.length);\n\n        for (const [existingKey, value] of this.buckets[bucketIndex]) {\n            if (existingKey === key) return value;\n        }\n\n        return -1; // sentinel meaning "not found"\n    }\n\n    remove(key) {\n        const bucketIndex = this.hashKeyToIndex(key, this.buckets.length);\n        const bucket = this.buckets[bucketIndex];\n\n        for (let i = 0; i < bucket.length; i++) {\n            if (bucket[i][0] === key) {\n                bucket.splice(i, 1);\n                this.entryCount--;\n                return;\n            }\n        }\n    }\n}\n\nconst map = new SimpleHashMap();\n\nmap.put(1, 1);\nmap.put(2, 2);\nconsole.log(`get(1): ${map.get(1)}`);\nconsole.log(`get(3): ${map.get(3)}`);\n\nmap.put(2, 10);\nconsole.log(`get(2): ${map.get(2)}`);\n\nmap.remove(2);\nconsole.log(`get(2) after remove: ${map.get(2)}`);\n\n// Insert enough entries to trigger at least one resize.\nfor (let i = 10; i < 20; i++) map.put(i, i * 100);\nconsole.log(`bucket count after growth: ${map.buckets.length}`);\nconsole.log(`get(15): ${map.get(15)}`);\n',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\n#define INITIAL_CAPACITY 4\n#define LOAD_FACTOR_THRESHOLD 0.75\n\n// A single key-value entry in a bucket\'s singly linked chain.\ntypedef struct MapEntry {\n    int key;\n    int value;\n    struct MapEntry* next;\n} MapEntry;\n\n// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\ntypedef struct {\n    MapEntry** buckets;\n    int bucketCount;\n    int entryCount;\n} SimpleHashMap;\n\nint hashKeyToIndex(int key, int bucketCount) {\n    int index = key % bucketCount;\n    if (index < 0) index += bucketCount; // support negative keys\n    return index;\n}\n\nSimpleHashMap* createHashMap() {\n    SimpleHashMap* map = (SimpleHashMap*)malloc(sizeof(SimpleHashMap));\n    map->bucketCount = INITIAL_CAPACITY;\n    map->entryCount = 0;\n    map->buckets = (MapEntry**)calloc(map->bucketCount, sizeof(MapEntry*));\n    return map;\n}\n\n// Doubles the bucket array and re-inserts every existing entry into it.\nvoid resizeHashMap(SimpleHashMap* map) {\n    int newBucketCount = map->bucketCount * 2;\n    MapEntry** newBuckets = (MapEntry**)calloc(newBucketCount, sizeof(MapEntry*));\n\n    for (int i = 0; i < map->bucketCount; i++) {\n        MapEntry* entry = map->buckets[i];\n        while (entry != NULL) {\n            MapEntry* nextEntry = entry->next; // save before relinking\n\n            int newIndex = hashKeyToIndex(entry->key, newBucketCount);\n            entry->next = newBuckets[newIndex];\n            newBuckets[newIndex] = entry;\n\n            entry = nextEntry;\n        }\n    }\n\n    free(map->buckets);\n    map->buckets = newBuckets;\n    map->bucketCount = newBucketCount;\n}\n\nvoid hashMapPut(SimpleHashMap* map, int key, int value) {\n    int bucketIndex = hashKeyToIndex(key, map->bucketCount);\n\n    for (MapEntry* entry = map->buckets[bucketIndex]; entry != NULL; entry = entry->next) {\n        if (entry->key == key) {\n            entry->value = value; // key already present: update value\n            return;\n        }\n    }\n\n    MapEntry* newEntry = (MapEntry*)malloc(sizeof(MapEntry));\n    newEntry->key = key;\n    newEntry->value = value;\n    newEntry->next = map->buckets[bucketIndex];\n    map->buckets[bucketIndex] = newEntry;\n    map->entryCount++;\n\n    double loadFactor = (double)map->entryCount / map->bucketCount;\n    if (loadFactor > LOAD_FACTOR_THRESHOLD) {\n        resizeHashMap(map);\n    }\n}\n\nint hashMapGet(SimpleHashMap* map, int key) {\n    int bucketIndex = hashKeyToIndex(key, map->bucketCount);\n\n    for (MapEntry* entry = map->buckets[bucketIndex]; entry != NULL; entry = entry->next) {\n        if (entry->key == key) return entry->value;\n    }\n\n    return -1; // sentinel meaning "not found"\n}\n\nvoid hashMapRemove(SimpleHashMap* map, int key) {\n    int bucketIndex = hashKeyToIndex(key, map->bucketCount);\n    MapEntry* entry = map->buckets[bucketIndex];\n    MapEntry* previousEntry = NULL;\n\n    while (entry != NULL) {\n        if (entry->key == key) {\n            if (previousEntry == NULL) {\n                map->buckets[bucketIndex] = entry->next;\n            } else {\n                previousEntry->next = entry->next;\n            }\n            free(entry);\n            map->entryCount--;\n            return;\n        }\n        previousEntry = entry;\n        entry = entry->next;\n    }\n}\n\nint main() {\n    SimpleHashMap* map = createHashMap();\n\n    hashMapPut(map, 1, 1);\n    hashMapPut(map, 2, 2);\n    printf("get(1): %d\\n", hashMapGet(map, 1));\n    printf("get(3): %d\\n", hashMapGet(map, 3));\n\n    hashMapPut(map, 2, 10);\n    printf("get(2): %d\\n", hashMapGet(map, 2));\n\n    hashMapRemove(map, 2);\n    printf("get(2) after remove: %d\\n", hashMapGet(map, 2));\n\n    // Insert enough entries to trigger at least one resize.\n    for (int i = 10; i < 20; i++) hashMapPut(map, i, i * 100);\n    printf("bucket count after growth: %d\\n", map->bucketCount);\n    printf("get(15): %d\\n", hashMapGet(map, 15));\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\n// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nclass SimpleHashMap {\n    private List<List<(int Key, int Value)>> buckets;\n    private int entryCount;\n\n    private const int InitialCapacity = 4;\n    private const double LoadFactorThreshold = 0.75;\n\n    public SimpleHashMap() {\n        buckets = new List<List<(int, int)>>();\n        for (int i = 0; i < InitialCapacity; i++) buckets.Add(new List<(int, int)>());\n        entryCount = 0;\n    }\n\n    private int HashKeyToIndex(int key, int bucketCount) {\n        int index = key % bucketCount;\n        if (index < 0) index += bucketCount; // support negative keys\n        return index;\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    private void Resize() {\n        var oldBuckets = buckets;\n        int newBucketCount = oldBuckets.Count * 2;\n\n        var newBuckets = new List<List<(int, int)>>();\n        for (int i = 0; i < newBucketCount; i++) newBuckets.Add(new List<(int, int)>());\n\n        foreach (var bucket in oldBuckets) {\n            foreach (var entry in bucket) {\n                int newIndex = HashKeyToIndex(entry.Key, newBucketCount);\n                newBuckets[newIndex].Add(entry);\n            }\n        }\n\n        buckets = newBuckets;\n    }\n\n    public void Put(int key, int value) {\n        int bucketIndex = HashKeyToIndex(key, buckets.Count);\n        var bucket = buckets[bucketIndex];\n\n        for (int i = 0; i < bucket.Count; i++) {\n            if (bucket[i].Key == key) {\n                bucket[i] = (key, value); // key already present: update value\n                return;\n            }\n        }\n\n        bucket.Add((key, value));\n        entryCount++;\n\n        double loadFactor = (double)entryCount / buckets.Count;\n        if (loadFactor > LoadFactorThreshold) {\n            Resize();\n        }\n    }\n\n    public int Get(int key) {\n        int bucketIndex = HashKeyToIndex(key, buckets.Count);\n\n        foreach (var entry in buckets[bucketIndex]) {\n            if (entry.Key == key) return entry.Value;\n        }\n\n        return -1; // sentinel meaning "not found"\n    }\n\n    public void Remove(int key) {\n        int bucketIndex = HashKeyToIndex(key, buckets.Count);\n        var bucket = buckets[bucketIndex];\n\n        for (int i = 0; i < bucket.Count; i++) {\n            if (bucket[i].Key == key) {\n                bucket.RemoveAt(i);\n                entryCount--;\n                return;\n            }\n        }\n    }\n\n    public int BucketCount => buckets.Count;\n}\n\nclass Program {\n    static void Main() {\n        var map = new SimpleHashMap();\n\n        map.Put(1, 1);\n        map.Put(2, 2);\n        Console.WriteLine($"get(1): {map.Get(1)}");\n        Console.WriteLine($"get(3): {map.Get(3)}");\n\n        map.Put(2, 10);\n        Console.WriteLine($"get(2): {map.Get(2)}");\n\n        map.Remove(2);\n        Console.WriteLine($"get(2) after remove: {map.Get(2)}");\n\n        // Insert enough entries to trigger at least one resize.\n        for (int i = 10; i < 20; i++) map.Put(i, i * 100);\n        Console.WriteLine($"bucket count after growth: {map.BucketCount}");\n        Console.WriteLine($"get(15): {map.Get(15)}");\n    }\n}\n',
        swift:
          'import Foundation\n\n// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nfinal class SimpleHashMap {\n    private var buckets: [[(key: Int, value: Int)]]\n    private var entryCount: Int\n\n    private static let initialCapacity = 4\n    private static let loadFactorThreshold = 0.75\n\n    init() {\n        buckets = Array(repeating: [], count: SimpleHashMap.initialCapacity)\n        entryCount = 0\n    }\n\n    private func hashKeyToIndex(_ key: Int, _ bucketCount: Int) -> Int {\n        let index = key % bucketCount\n        return index < 0 ? index + bucketCount : index // support negative keys\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    private func resize() {\n        let oldBuckets = buckets\n        let newBucketCount = oldBuckets.count * 2\n        var newBuckets: [[(key: Int, value: Int)]] = Array(repeating: [], count: newBucketCount)\n\n        for bucket in oldBuckets {\n            for entry in bucket {\n                let newIndex = hashKeyToIndex(entry.key, newBucketCount)\n                newBuckets[newIndex].append(entry)\n            }\n        }\n\n        buckets = newBuckets\n    }\n\n    func put(_ key: Int, _ value: Int) {\n        let bucketIndex = hashKeyToIndex(key, buckets.count)\n\n        for i in 0..<buckets[bucketIndex].count {\n            if buckets[bucketIndex][i].key == key {\n                buckets[bucketIndex][i].value = value // key already present: update value\n                return\n            }\n        }\n\n        buckets[bucketIndex].append((key, value))\n        entryCount += 1\n\n        let loadFactor = Double(entryCount) / Double(buckets.count)\n        if loadFactor > SimpleHashMap.loadFactorThreshold {\n            resize()\n        }\n    }\n\n    func get(_ key: Int) -> Int {\n        let bucketIndex = hashKeyToIndex(key, buckets.count)\n\n        for entry in buckets[bucketIndex] {\n            if entry.key == key { return entry.value }\n        }\n\n        return -1 // sentinel meaning "not found"\n    }\n\n    func remove(_ key: Int) {\n        let bucketIndex = hashKeyToIndex(key, buckets.count)\n\n        for i in 0..<buckets[bucketIndex].count {\n            if buckets[bucketIndex][i].key == key {\n                buckets[bucketIndex].remove(at: i)\n                entryCount -= 1\n                return\n            }\n        }\n    }\n\n    var bucketCount: Int { buckets.count }\n}\n\nlet map = SimpleHashMap()\n\nmap.put(1, 1)\nmap.put(2, 2)\nprint("get(1): \\(map.get(1))")\nprint("get(3): \\(map.get(3))")\n\nmap.put(2, 10)\nprint("get(2): \\(map.get(2))")\n\nmap.remove(2)\nprint("get(2) after remove: \\(map.get(2))")\n\n// Insert enough entries to trigger at least one resize.\nfor i in 10..<20 { map.put(i, i * 100) }\nprint("bucket count after growth: \\(map.bucketCount)")\nprint("get(15): \\(map.get(15))")\n',
        kotlin:
          '// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nclass SimpleHashMap {\n    private var buckets: MutableList<MutableList<Pair<Int, Int>>> =\n        MutableList(INITIAL_CAPACITY) { mutableListOf() }\n    private var entryCount = 0\n\n    companion object {\n        const val INITIAL_CAPACITY = 4\n        const val LOAD_FACTOR_THRESHOLD = 0.75\n    }\n\n    private fun hashKeyToIndex(key: Int, bucketCount: Int): Int {\n        val index = key % bucketCount\n        return if (index < 0) index + bucketCount else index // support negative keys\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    private fun resize() {\n        val oldBuckets = buckets\n        val newBucketCount = oldBuckets.size * 2\n        val newBuckets = MutableList<MutableList<Pair<Int, Int>>>(newBucketCount) { mutableListOf() }\n\n        for (bucket in oldBuckets) {\n            for (entry in bucket) {\n                val newIndex = hashKeyToIndex(entry.first, newBucketCount)\n                newBuckets[newIndex].add(entry)\n            }\n        }\n\n        buckets = newBuckets\n    }\n\n    fun put(key: Int, value: Int) {\n        val bucketIndex = hashKeyToIndex(key, buckets.size)\n        val bucket = buckets[bucketIndex]\n\n        for (i in bucket.indices) {\n            if (bucket[i].first == key) {\n                bucket[i] = key to value // key already present: update value\n                return\n            }\n        }\n\n        bucket.add(key to value)\n        entryCount++\n\n        val loadFactor = entryCount.toDouble() / buckets.size\n        if (loadFactor > LOAD_FACTOR_THRESHOLD) {\n            resize()\n        }\n    }\n\n    fun get(key: Int): Int {\n        val bucketIndex = hashKeyToIndex(key, buckets.size)\n\n        for (entry in buckets[bucketIndex]) {\n            if (entry.first == key) return entry.second\n        }\n\n        return -1 // sentinel meaning "not found"\n    }\n\n    fun remove(key: Int) {\n        val bucketIndex = hashKeyToIndex(key, buckets.size)\n        val bucket = buckets[bucketIndex]\n\n        for (i in bucket.indices) {\n            if (bucket[i].first == key) {\n                bucket.removeAt(i)\n                entryCount--\n                return\n            }\n        }\n    }\n\n    fun bucketCount(): Int = buckets.size\n}\n\nfun main() {\n    val map = SimpleHashMap()\n\n    map.put(1, 1)\n    map.put(2, 2)\n    println("get(1): ${map.get(1)}")\n    println("get(3): ${map.get(3)}")\n\n    map.put(2, 10)\n    println("get(2): ${map.get(2)}")\n\n    map.remove(2)\n    println("get(2) after remove: ${map.get(2)}")\n\n    // Insert enough entries to trigger at least one resize.\n    for (i in 10 until 20) map.put(i, i * 100)\n    println("bucket count after growth: ${map.bucketCount()}")\n    println("get(15): ${map.get(15)}")\n}\n',
        scala:
          'import scala.collection.mutable.ListBuffer\n\n// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nclass SimpleHashMap {\n    private var buckets: Array[ListBuffer[(Int, Int)]] =\n        Array.fill(SimpleHashMap.InitialCapacity)(ListBuffer())\n    private var entryCount: Int = 0\n\n    private def hashKeyToIndex(key: Int, bucketCount: Int): Int = {\n        val index = key % bucketCount\n        if (index < 0) index + bucketCount else index // support negative keys\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    private def resize(): Unit = {\n        val oldBuckets = buckets\n        val newBucketCount = oldBuckets.length * 2\n        val newBuckets = Array.fill(newBucketCount)(ListBuffer[(Int, Int)]())\n\n        for (bucket <- oldBuckets; entry <- bucket) {\n            val newIndex = hashKeyToIndex(entry._1, newBucketCount)\n            newBuckets(newIndex) += entry\n        }\n\n        buckets = newBuckets\n    }\n\n    def put(key: Int, value: Int): Unit = {\n        val bucketIndex = hashKeyToIndex(key, buckets.length)\n        val bucket = buckets(bucketIndex)\n\n        val existingIndex = bucket.indexWhere(_._1 == key)\n        if (existingIndex != -1) {\n            bucket(existingIndex) = (key, value) // key already present: update value\n            return\n        }\n\n        bucket += ((key, value))\n        entryCount += 1\n\n        val loadFactor = entryCount.toDouble / buckets.length\n        if (loadFactor > SimpleHashMap.LoadFactorThreshold) {\n            resize()\n        }\n    }\n\n    def get(key: Int): Int = {\n        val bucketIndex = hashKeyToIndex(key, buckets.length)\n        buckets(bucketIndex).find(_._1 == key).map(_._2).getOrElse(-1) // -1: "not found"\n    }\n\n    def remove(key: Int): Unit = {\n        val bucketIndex = hashKeyToIndex(key, buckets.length)\n        val bucket = buckets(bucketIndex)\n        val existingIndex = bucket.indexWhere(_._1 == key)\n        if (existingIndex != -1) {\n            bucket.remove(existingIndex)\n            entryCount -= 1\n        }\n    }\n\n    def bucketCount: Int = buckets.length\n}\n\nobject SimpleHashMap {\n    val InitialCapacity = 4\n    val LoadFactorThreshold = 0.75\n}\n\nobject Main extends App {\n    val map = new SimpleHashMap()\n\n    map.put(1, 1)\n    map.put(2, 2)\n    println(s"get(1): ${map.get(1)}")\n    println(s"get(3): ${map.get(3)}")\n\n    map.put(2, 10)\n    println(s"get(2): ${map.get(2)}")\n\n    map.remove(2)\n    println(s"get(2) after remove: ${map.get(2)}")\n\n    // Insert enough entries to trigger at least one resize.\n    for (i <- 10 until 20) map.put(i, i * 100)\n    println(s"bucket count after growth: ${map.bucketCount}")\n    println(s"get(15): ${map.get(15)}")\n}\n',
        go: 'package main\n\nimport "fmt"\n\nconst initialCapacity = 4\nconst loadFactorThreshold = 0.75\n\n// mapEntry is a single key-value pair stored in a bucket\'s chain.\ntype mapEntry struct {\n    key   int\n    value int\n}\n\n// SimpleHashMap is a separate-chaining hash map that automatically resizes\n// (doubling its bucket array) whenever the load factor crosses a fixed threshold.\ntype SimpleHashMap struct {\n    buckets    [][]mapEntry\n    entryCount int\n}\n\nfunc newSimpleHashMap() *SimpleHashMap {\n    buckets := make([][]mapEntry, initialCapacity)\n    return &SimpleHashMap{buckets: buckets, entryCount: 0}\n}\n\nfunc hashKeyToIndex(key int, bucketCount int) int {\n    index := key % bucketCount\n    if index < 0 {\n        index += bucketCount // support negative keys\n    }\n    return index\n}\n\n// resize doubles the bucket array and re-inserts every existing entry into it.\nfunc (m *SimpleHashMap) resize() {\n    oldBuckets := m.buckets\n    newBucketCount := len(oldBuckets) * 2\n    newBuckets := make([][]mapEntry, newBucketCount)\n\n    for _, bucket := range oldBuckets {\n        for _, entry := range bucket {\n            newIndex := hashKeyToIndex(entry.key, newBucketCount)\n            newBuckets[newIndex] = append(newBuckets[newIndex], entry)\n        }\n    }\n\n    m.buckets = newBuckets\n}\n\nfunc (m *SimpleHashMap) Put(key int, value int) {\n    bucketIndex := hashKeyToIndex(key, len(m.buckets))\n    bucket := m.buckets[bucketIndex]\n\n    for i := range bucket {\n        if bucket[i].key == key {\n            bucket[i].value = value // key already present: update value\n            return\n        }\n    }\n\n    m.buckets[bucketIndex] = append(bucket, mapEntry{key, value})\n    m.entryCount++\n\n    loadFactor := float64(m.entryCount) / float64(len(m.buckets))\n    if loadFactor > loadFactorThreshold {\n        m.resize()\n    }\n}\n\nfunc (m *SimpleHashMap) Get(key int) int {\n    bucketIndex := hashKeyToIndex(key, len(m.buckets))\n\n    for _, entry := range m.buckets[bucketIndex] {\n        if entry.key == key {\n            return entry.value\n        }\n    }\n\n    return -1 // sentinel meaning "not found"\n}\n\nfunc (m *SimpleHashMap) Remove(key int) {\n    bucketIndex := hashKeyToIndex(key, len(m.buckets))\n    bucket := m.buckets[bucketIndex]\n\n    for i, entry := range bucket {\n        if entry.key == key {\n            m.buckets[bucketIndex] = append(bucket[:i], bucket[i+1:]...)\n            m.entryCount--\n            return\n        }\n    }\n}\n\nfunc main() {\n    hashMap := newSimpleHashMap()\n\n    hashMap.Put(1, 1)\n    hashMap.Put(2, 2)\n    fmt.Printf("get(1): %d\\n", hashMap.Get(1))\n    fmt.Printf("get(3): %d\\n", hashMap.Get(3))\n\n    hashMap.Put(2, 10)\n    fmt.Printf("get(2): %d\\n", hashMap.Get(2))\n\n    hashMap.Remove(2)\n    fmt.Printf("get(2) after remove: %d\\n", hashMap.Get(2))\n\n    // Insert enough entries to trigger at least one resize.\n    for i := 10; i < 20; i++ {\n        hashMap.Put(i, i*100)\n    }\n    fmt.Printf("bucket count after growth: %d\\n", len(hashMap.buckets))\n    fmt.Printf("get(15): %d\\n", hashMap.Get(15))\n}\n',
        rust: '// A separate-chaining hash map that automatically resizes (doubling its\n// bucket array) whenever the load factor crosses a fixed threshold.\nstruct SimpleHashMap {\n    buckets: Vec<Vec<(i32, i32)>>,\n    entry_count: usize,\n}\n\nconst INITIAL_CAPACITY: usize = 4;\nconst LOAD_FACTOR_THRESHOLD: f64 = 0.75;\n\nimpl SimpleHashMap {\n    fn new() -> Self {\n        SimpleHashMap {\n            buckets: vec![Vec::new(); INITIAL_CAPACITY],\n            entry_count: 0,\n        }\n    }\n\n    fn hash_key_to_index(key: i32, bucket_count: usize) -> usize {\n        let index = key.rem_euclid(bucket_count as i32); // support negative keys\n        index as usize\n    }\n\n    // Doubles the bucket array and re-inserts every existing entry into it.\n    fn resize(&mut self) {\n        let old_buckets = std::mem::take(&mut self.buckets);\n        let new_bucket_count = old_buckets.len() * 2;\n        let mut new_buckets: Vec<Vec<(i32, i32)>> = vec![Vec::new(); new_bucket_count];\n\n        for bucket in old_buckets {\n            for entry in bucket {\n                let new_index = Self::hash_key_to_index(entry.0, new_bucket_count);\n                new_buckets[new_index].push(entry);\n            }\n        }\n\n        self.buckets = new_buckets;\n    }\n\n    fn put(&mut self, key: i32, value: i32) {\n        let bucket_index = Self::hash_key_to_index(key, self.buckets.len());\n        let bucket = &mut self.buckets[bucket_index];\n\n        for entry in bucket.iter_mut() {\n            if entry.0 == key {\n                entry.1 = value; // key already present: update value\n                return;\n            }\n        }\n\n        bucket.push((key, value));\n        self.entry_count += 1;\n\n        let load_factor = self.entry_count as f64 / self.buckets.len() as f64;\n        if load_factor > LOAD_FACTOR_THRESHOLD {\n            self.resize();\n        }\n    }\n\n    fn get(&self, key: i32) -> i32 {\n        let bucket_index = Self::hash_key_to_index(key, self.buckets.len());\n\n        for &(existing_key, value) in &self.buckets[bucket_index] {\n            if existing_key == key {\n                return value;\n            }\n        }\n\n        -1 // sentinel meaning "not found"\n    }\n\n    fn remove(&mut self, key: i32) {\n        let bucket_index = Self::hash_key_to_index(key, self.buckets.len());\n        let bucket = &mut self.buckets[bucket_index];\n\n        if let Some(position) = bucket.iter().position(|&(existing_key, _)| existing_key == key) {\n            bucket.remove(position);\n            self.entry_count -= 1;\n        }\n    }\n\n    fn bucket_count(&self) -> usize {\n        self.buckets.len()\n    }\n}\n\nfn main() {\n    let mut map = SimpleHashMap::new();\n\n    map.put(1, 1);\n    map.put(2, 2);\n    println!("get(1): {}", map.get(1));\n    println!("get(3): {}", map.get(3));\n\n    map.put(2, 10);\n    println!("get(2): {}", map.get(2));\n\n    map.remove(2);\n    println!("get(2) after remove: {}", map.get(2));\n\n    // Insert enough entries to trigger at least one resize.\n    for i in 10..20 {\n        map.put(i, i * 100);\n    }\n    println!("bucket count after growth: {}", map.bucket_count());\n    println!("get(15): {}", map.get(15));\n}\n',
      },
    },
    {
      name: "LFU Cache Design",
      href: "/algorithms/hash_maps/lfu-cache",
      type: "Hard",
      related: [
        {
          name: "LRU Cache Design",
          href: "/algorithms/linked_lists/lru-cache",
        },
        {
          name: "Doubly Linked Lists",
          href: "/algorithms/linked_lists/doubly",
        },
        {
          name: "Design Hashmap",
          href: "/algorithms/hash_maps/design",
        },
        {
          name: "Top K Frequent Elements",
          href: "/algorithms/heap/top-k-frequent",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "LFU Cache Design",
        },
        {
          tag: "p",
          text: "A Least Frequently Used (LFU) Cache is a fixed-capacity key-value store that, when full, evicts the entry with the SMALLEST access count (not the oldest, as in LRU) to make room for a new one — ties between equally-infrequent entries are broken by evicting the least-recently-used among them. It's a strictly harder design problem than LRU Cache (covered in the Linked Lists section), since it requires tracking TWO dimensions simultaneously: frequency count AND recency-within-that-frequency.",
        },
        {
          tag: "p",
          text: "The O(1)-per-operation solution requires THREE coordinated structures: a hash map from key to (value, frequency) for O(1) lookup, a hash map from frequency count to a DOUBLY LINKED LIST of keys with that exact frequency (ordered by recency within the frequency group, exactly like an LRU list), and a tracked 'minimum frequency currently in the cache' value to know instantly which frequency-bucket to evict from. The doubly linked list is what makes removing a specific key from the middle of its frequency bucket genuinely O(1) — with only a singly linked list or a plain array, removing an arbitrary element requires an O(k) scan to find it first.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Designing a cache eviction policy where ACCESS FREQUENCY (not just recency) should determine what gets evicted — content that's accessed very often but happened to be touched a while ago shouldn't be evicted just because something less popular was touched more recently (the failure mode LRU is vulnerable to)",
            "CDN and database buffer pool caching strategies where genuinely 'hot' (frequently accessed) data should be strongly preferred for retention over merely 'recently touched once' data",
            "The natural escalation problem after mastering LRU Cache Design — demonstrates combining MULTIPLE hash maps and linked lists together to track two independent dimensions (frequency and recency) simultaneously, each in O(1)",
            "Adaptive caching systems that blend frequency and recency (e.g. ARC — Adaptive Replacement Cache) build on the same multi-structure foundation established here",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "The trickiest part of LFU isn't tracking frequency — it's correctly maintaining the 'minimum frequency currently present' value across both increments (when an existing key is accessed) and evictions (when the minimum-frequency bucket becomes empty and the new minimum must be determined), since getting this wrong silently breaks the eviction-order guarantee. A second, equally common implementation mistake is storing each frequency bucket as a plain array or vector and removing a key from it with a linear scan — that silently downgrades every operation from the promised O(1) to O(bucket size), even though the rest of the design looks correct.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(1)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "Both get and put always perform a small, fixed number of hash map lookups and doubly-linked-list pointer operations, regardless of the cache's current contents or access history.",
          },
          {
            tag: "ul",
            items: [
              "get: O(1) — look up the key's entry, increment its frequency, splice it out of its old frequency bucket's list using a stored iterator/pointer (no scan needed), and splice it into the new frequency bucket's list",
              "put: O(1) — similar lookup/update, plus possibly an O(1) eviction from the minimum-frequency bucket's tail if the cache is full",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(1)",
          },
          {
            tag: "p",
            text: "Every operation performs the same fixed sequence of hash map and doubly-linked-list operations regardless of how access frequencies happen to be distributed across the cache's current entries.",
          },
          {
            tag: "ul",
            items: [
              "key → (value, frequency) hash map: O(1) average lookup/update",
              "frequency → doubly-linked-list-of-keys hash map: O(1) average lookup of the correct frequency bucket, plus O(1) unlink/relink within that bucket's list — this O(1) unlink specifically requires storing, for every key, an iterator/pointer directly into its current position in its frequency bucket's list, so no linear scan is ever needed to locate it",
              "Tracking and updating the minimum-frequency value: O(1) amortised, since it only ever needs to be checked or incremented by exactly 1 per operation",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(1)",
          },
          {
            tag: "p",
            text: "Because every structural operation (hash map access, doubly-linked-list splice using a stored iterator) is individually O(1) by construction, no sequence of get/put operations can push any single operation beyond constant time — this mirrors LRU Cache's same guarantee, just with one additional coordinated hash map for frequency tracking.",
          },
          {
            tag: "ul",
            items: [
              "All operations remain O(1) regardless of access pattern, assuming well-behaved (non-adversarial) hash functions for both hash maps involved",
              "As with any hash-map-based structure, a pathological hash collision attack could theoretically degrade this, though this isn't characteristic of normal operation",
              "This O(1) guarantee depends critically on using a genuine doubly linked list (with a stored per-key iterator) for each frequency bucket — an implementation that instead scans a plain array or vector to find and erase a key degrades to O(bucket size) per operation, which is no longer O(1)",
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
            text: "The cache stores at most 'capacity' entries by design, requiring space proportional to capacity across both the key-data hash map and the frequency-bucket structure.",
          },
          {
            tag: "ul",
            items: [
              "key → (value, frequency) map: up to capacity entries — O(n)",
              "frequency → linked-list map: total entries across all frequency buckets also bounded by capacity — O(n)",
              "key → list-iterator map: one entry per cached key — O(n)",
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
            text: "Space usage is bounded by the fixed cache capacity, which is a configuration parameter, identical in spirit to LRU Cache Design's space bound.",
          },
          {
            tag: "ul",
            items: [
              "All three coordinated structures combined stay capped at O(n), where n is the configured capacity, regardless of how access frequencies happen to distribute",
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
            text: "No access pattern increases space beyond the fixed capacity — eviction guarantees the cache never grows past its configured size limit, and the frequency-bucket structure's total entry count across all buckets always equals the number of cached keys, never more.",
          },
          {
            tag: "ul",
            items: [
              "Combined structures: O(n), where n is the capacity — a hard upper bound enforced by the eviction policy, identical in spirit to LRU Cache Design's guarantee",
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
          text: "class LFUCache:\n    capacity ← given\n    minFrequency ← 0\n    keyToValueAndFrequency ← empty hash map        // key → (value, frequency)\n    frequencyToKeyList ← empty hash map             // frequency → doubly linked list of keys (most-recent first)\n    keyToListIterator ← empty hash map              // key → iterator into its current frequency bucket's list\n\n    function get(key):\n        if key not in keyToValueAndFrequency: return −1\n        (value, frequency) ← keyToValueAndFrequency[key]\n        bumpFrequency(key, frequency)\n        return value\n\n    function put(key, value):\n        if capacity == 0: return\n        if key in keyToValueAndFrequency:\n            (_, frequency) ← keyToValueAndFrequency[key]\n            keyToValueAndFrequency[key] ← (value, frequency)\n            bumpFrequency(key, frequency)\n            return\n\n        if size(keyToValueAndFrequency) == capacity:\n            evictKey ← frequencyToKeyList[minFrequency].removeLeastRecent()   // O(1): remove from list tail\n            delete keyToValueAndFrequency[evictKey]\n            delete keyToListIterator[evictKey]\n\n        keyToValueAndFrequency[key] ← (value, 1)\n        frequencyToKeyList[1].insertMostRecent(key)                          // O(1): insert at list head\n        keyToListIterator[key] ← frequencyToKeyList[1].iteratorToHead()\n        minFrequency ← 1\n\n    function bumpFrequency(key, oldFrequency):\n        frequencyToKeyList[oldFrequency].removeUsingIterator(keyToListIterator[key])   // O(1): no scan needed\n        if frequencyToKeyList[oldFrequency] is empty and minFrequency == oldFrequency:\n            minFrequency ← minFrequency + 1\n\n        newFrequency ← oldFrequency + 1\n        keyToValueAndFrequency[key].frequency ← newFrequency\n        frequencyToKeyList[newFrequency].insertMostRecent(key)\n        keyToListIterator[key] ← frequencyToKeyList[newFrequency].iteratorToHead()",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain three coordinated structures: a hash map from key to its (value, current frequency); a hash map from a frequency value to a DOUBLY linked list of all keys CURRENTLY at exactly that frequency, ordered by recency (most-recent at the front, exactly like an LRU list within each frequency bucket); and a hash map from each key directly to its ITERATOR (pointer) into wherever it currently sits in its frequency bucket's list.",
            "On get(key) (and on put for an existing key): look up the key's current frequency, use its STORED ITERATOR to remove it from that frequency's list in O(1) (no scanning needed to find it), increment its frequency by one, and insert it at the front of the NEW frequency's list — this correctly 'promotes' the key. Store the new iterator for this key immediately.",
            "If removing the key emptied its OLD frequency bucket, and that old frequency was the tracked minimum, the minimum must now increase by exactly 1 (since the key being bumped was, by definition, originally at the minimum frequency if minFreq == oldFreq).",
            "On put(key, value) for a NEW key: if the cache is at capacity, evict the least-recently-used key from the bucket at minFreq (the globally least-frequently-used group, with ties broken by recency, removed in O(1) from the list's tail) — then insert the new key at frequency 1, and reset minFreq to 1, since a freshly inserted key is always the new minimum.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The frequency-bucket structure correctly groups every cached key by its exact access count, and within each bucket, the doubly linked list correctly orders keys by recency, mirroring LRU Cache Design's own correctness argument but applied independently to each frequency level. Eviction always pulls from frequencyToKeyList[minFrequency], which by the maintained minFrequency invariant is guaranteed to be the genuinely lowest frequency currently present among ANY cached key — and within that bucket, removing from the least-recent end correctly breaks frequency ties using recency, satisfying the full LFU-with-recency-tiebreak specification. The minFrequency invariant itself is correctly maintained because it's only ever decreased to 1 on a fresh insertion (provably correct, since a frequency-1 key is always tied for the minimum) and only ever incremented when its OWN bucket becomes empty due to a bump (provably correct, since an empty bucket can no longer contain the minimum, and the bumped key's new frequency, oldFrequency+1, is the next viable candidate). The per-key stored iterator is what makes every list removal genuinely O(1): rather than searching a bucket's list for the key being moved, the algorithm jumps directly to its exact position using the iterator saved the last time that key was inserted or moved.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <unordered_map>\n#include <list>\nusing namespace std;\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a doubly linked list per frequency bucket AND a stored\n// iterator per key -- so removing a key from its bucket never requires\n// scanning the bucket to find it.\nstruct LFUCache {\n    int capacity;\n    int minFrequency;\n\n    // key -> (value, frequency)\n    unordered_map<int, pair<int, int>> keyToValueAndFrequency;\n\n    // frequency -> list of keys, most-recently-used at the front\n    unordered_map<int, list<int>> frequencyToKeyList;\n\n    // key -> iterator into its current frequency bucket\'s list, enabling O(1) removal\n    unordered_map<int, list<int>::iterator> keyToListIterator;\n\n    LFUCache(int cacheCapacity) : capacity(cacheCapacity), minFrequency(0) {}\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1),\n    // updating the recency position and the tracked minimum frequency.\n    void bumpFrequency(int key) {\n        int value = keyToValueAndFrequency[key].first;\n        int oldFrequency = keyToValueAndFrequency[key].second;\n\n        // O(1) removal: jump straight to the key\'s position using its stored iterator.\n        frequencyToKeyList[oldFrequency].erase(keyToListIterator[key]);\n\n        if (frequencyToKeyList[oldFrequency].empty() && minFrequency == oldFrequency) {\n            minFrequency++;\n        }\n\n        int newFrequency = oldFrequency + 1;\n        keyToValueAndFrequency[key] = {value, newFrequency};\n        frequencyToKeyList[newFrequency].push_front(key);\n        keyToListIterator[key] = frequencyToKeyList[newFrequency].begin();\n    }\n\n    int get(int key) {\n        if (keyToValueAndFrequency.find(key) == keyToValueAndFrequency.end()) {\n            return -1; // sentinel meaning "not found"\n        }\n\n        int value = keyToValueAndFrequency[key].first;\n        bumpFrequency(key);\n        return value;\n    }\n\n    void put(int key, int value) {\n        if (capacity == 0) return;\n\n        if (keyToValueAndFrequency.find(key) != keyToValueAndFrequency.end()) {\n            keyToValueAndFrequency[key].first = value;\n            bumpFrequency(key);\n            return;\n        }\n\n        if ((int)keyToValueAndFrequency.size() == capacity) {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            int evictKey = frequencyToKeyList[minFrequency].back();\n            frequencyToKeyList[minFrequency].pop_back();\n            keyToValueAndFrequency.erase(evictKey);\n            keyToListIterator.erase(evictKey);\n        }\n\n        keyToValueAndFrequency[key] = {value, 1};\n        frequencyToKeyList[1].push_front(key);\n        keyToListIterator[key] = frequencyToKeyList[1].begin();\n        minFrequency = 1; // a freshly inserted key is always at the new minimum frequency\n    }\n};\n\nint main() {\n    LFUCache cache(2);\n\n    cache.put(1, 1);\n    cache.put(2, 2);\n    cout << "get(1): " << cache.get(1) << endl; // 1, frequency of key 1 becomes 2\n\n    cache.put(3, 3); // capacity reached: evicts key 2 (frequency 1, least recent)\n    cout << "get(2): " << cache.get(2) << endl; // -1, evicted\n    cout << "get(3): " << cache.get(3) << endl; // 3\n\n    cache.put(4, 4); // capacity reached: evicts key 1 (frequency 2) since key 3 has frequency 2 also but was inserted more recently... actually key 1 freq=2, key3 freq=2, key1 is older -> evicts key 1\n    cout << "get(1): " << cache.get(1) << endl; // -1, evicted\n    cout << "get(3): " << cache.get(3) << endl; // 3\n    cout << "get(4): " << cache.get(4) << endl; // 4\n\n    return 0;\n}\n',
        python:
          'class LFUCache:\n    """A Least Frequently Used cache with true O(1) get/put.\n\n    Achieved by pairing every key with a position inside a doubly linked\n    list per frequency bucket, plus a direct pointer from each key to its\n    node -- so removing a key from its bucket never requires scanning.\n    """\n\n    class _Node:\n        __slots__ = ("key", "prev", "next")\n\n        def __init__(self, key=None):\n            self.key = key\n            self.prev = None\n            self.next = None\n\n    class _DoublyLinkedList:\n        """A doubly linked list with sentinel head/tail nodes, supporting\n        O(1) push-to-front and O(1) removal given a direct node reference.\n        """\n\n        def __init__(self):\n            self.head = LFUCache._Node()\n            self.tail = LFUCache._Node()\n            self.head.next = self.tail\n            self.tail.prev = self.head\n            self.size = 0\n\n        def push_front(self, node):\n            node.next = self.head.next\n            node.prev = self.head\n            self.head.next.prev = node\n            self.head.next = node\n            self.size += 1\n\n        def remove(self, node):\n            node.prev.next = node.next\n            node.next.prev = node.prev\n            self.size -= 1\n\n        def pop_back(self):\n            if self.size == 0:\n                return None\n            node = self.tail.prev\n            self.remove(node)\n            return node\n\n        def is_empty(self):\n            return self.size == 0\n\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.min_frequency = 0\n        self.key_to_value = {}                 # key -> value\n        self.key_to_frequency = {}              # key -> current frequency\n        self.key_to_node = {}                   # key -> its node in its frequency bucket\'s list\n        self.frequency_to_list = {}             # frequency -> doubly linked list of nodes\n\n    def _bump_frequency(self, key):\n        """Moves a key from its old frequency bucket to (old_frequency + 1)."""\n        old_frequency = self.key_to_frequency[key]\n        node = self.key_to_node[key]\n\n        # O(1) removal: the node already knows its own neighbors.\n        self.frequency_to_list[old_frequency].remove(node)\n        if self.frequency_to_list[old_frequency].is_empty() and self.min_frequency == old_frequency:\n            self.min_frequency += 1\n\n        new_frequency = old_frequency + 1\n        self.key_to_frequency[key] = new_frequency\n\n        if new_frequency not in self.frequency_to_list:\n            self.frequency_to_list[new_frequency] = LFUCache._DoublyLinkedList()\n\n        new_node = LFUCache._Node(key)\n        self.frequency_to_list[new_frequency].push_front(new_node)\n        self.key_to_node[key] = new_node\n\n    def get(self, key):\n        if key not in self.key_to_value:\n            return -1  # sentinel meaning "not found"\n\n        value = self.key_to_value[key]\n        self._bump_frequency(key)\n        return value\n\n    def put(self, key, value):\n        if self.capacity == 0:\n            return\n\n        if key in self.key_to_value:\n            self.key_to_value[key] = value\n            self._bump_frequency(key)\n            return\n\n        if len(self.key_to_value) == self.capacity:\n            # Evict the least-recently-used key from the least-frequent bucket.\n            evict_node = self.frequency_to_list[self.min_frequency].pop_back()\n            evict_key = evict_node.key\n            del self.key_to_value[evict_key]\n            del self.key_to_frequency[evict_key]\n            del self.key_to_node[evict_key]\n\n        self.key_to_value[key] = value\n        self.key_to_frequency[key] = 1\n\n        if 1 not in self.frequency_to_list:\n            self.frequency_to_list[1] = LFUCache._DoublyLinkedList()\n\n        node = LFUCache._Node(key)\n        self.frequency_to_list[1].push_front(node)\n        self.key_to_node[key] = node\n        self.min_frequency = 1  # a freshly inserted key is always at the new minimum frequency\n\n\nif __name__ == "__main__":\n    cache = LFUCache(2)\n\n    cache.put(1, 1)\n    cache.put(2, 2)\n    print(f"get(1): {cache.get(1)}")  # 1, frequency of key 1 becomes 2\n\n    cache.put(3, 3)  # capacity reached: evicts key 2 (frequency 1, least recent)\n    print(f"get(2): {cache.get(2)}")  # -1, evicted\n    print(f"get(3): {cache.get(3)}")  # 3\n\n    cache.put(4, 4)  # capacity reached: evicts key 1 (older among freq-2 keys)\n    print(f"get(1): {cache.get(1)}")  # -1, evicted\n    print(f"get(3): {cache.get(3)}")  # 3\n    print(f"get(4): {cache.get(4)}")  # 4\n',
        java: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n\n    // A Least Frequently Used cache with true O(1) get/put, achieved by\n    // pairing every key with a node inside a doubly linked list per\n    // frequency bucket -- so removing a key from its bucket never requires\n    // scanning the bucket to find it.\n    static class LFUCache {\n        private final int capacity;\n        private int minFrequency;\n\n        private final Map<Integer, Integer> keyToValue = new HashMap<>();\n        private final Map<Integer, Integer> keyToFrequency = new HashMap<>();\n        private final Map<Integer, Node> keyToNode = new HashMap<>();\n        private final Map<Integer, DoublyLinkedList> frequencyToList = new HashMap<>();\n\n        // A node in a frequency bucket\'s doubly linked list.\n        static class Node {\n            int key;\n            Node prev, next;\n            Node(int key) { this.key = key; }\n        }\n\n        // A doubly linked list with sentinel head/tail, supporting O(1)\n        // push-to-front and O(1) removal given a direct node reference.\n        static class DoublyLinkedList {\n            Node head = new Node(-1);\n            Node tail = new Node(-1);\n            int size = 0;\n\n            DoublyLinkedList() {\n                head.next = tail;\n                tail.prev = head;\n            }\n\n            void pushFront(Node node) {\n                node.next = head.next;\n                node.prev = head;\n                head.next.prev = node;\n                head.next = node;\n                size++;\n            }\n\n            void remove(Node node) {\n                node.prev.next = node.next;\n                node.next.prev = node.prev;\n                size--;\n            }\n\n            Node popBack() {\n                if (size == 0) return null;\n                Node node = tail.prev;\n                remove(node);\n                return node;\n            }\n\n            boolean isEmpty() {\n                return size == 0;\n            }\n        }\n\n        LFUCache(int cacheCapacity) {\n            this.capacity = cacheCapacity;\n            this.minFrequency = 0;\n        }\n\n        // Moves a key from its old frequency bucket to (oldFrequency + 1).\n        private void bumpFrequency(int key) {\n            int oldFrequency = keyToFrequency.get(key);\n            Node node = keyToNode.get(key);\n\n            // O(1) removal: the node already knows its own neighbors.\n            frequencyToList.get(oldFrequency).remove(node);\n            if (frequencyToList.get(oldFrequency).isEmpty() && minFrequency == oldFrequency) {\n                minFrequency++;\n            }\n\n            int newFrequency = oldFrequency + 1;\n            keyToFrequency.put(key, newFrequency);\n\n            frequencyToList.computeIfAbsent(newFrequency, f -> new DoublyLinkedList());\n            Node newNode = new Node(key);\n            frequencyToList.get(newFrequency).pushFront(newNode);\n            keyToNode.put(key, newNode);\n        }\n\n        int get(int key) {\n            if (!keyToValue.containsKey(key)) return -1; // sentinel meaning "not found"\n\n            int value = keyToValue.get(key);\n            bumpFrequency(key);\n            return value;\n        }\n\n        void put(int key, int value) {\n            if (capacity == 0) return;\n\n            if (keyToValue.containsKey(key)) {\n                keyToValue.put(key, value);\n                bumpFrequency(key);\n                return;\n            }\n\n            if (keyToValue.size() == capacity) {\n                // Evict the least-recently-used key from the least-frequent bucket.\n                Node evictNode = frequencyToList.get(minFrequency).popBack();\n                int evictKey = evictNode.key;\n                keyToValue.remove(evictKey);\n                keyToFrequency.remove(evictKey);\n                keyToNode.remove(evictKey);\n            }\n\n            keyToValue.put(key, value);\n            keyToFrequency.put(key, 1);\n\n            frequencyToList.computeIfAbsent(1, f -> new DoublyLinkedList());\n            Node node = new Node(key);\n            frequencyToList.get(1).pushFront(node);\n            keyToNode.put(key, node);\n            minFrequency = 1; // a freshly inserted key is always at the new minimum frequency\n        }\n    }\n\n    public static void main(String[] args) {\n        LFUCache cache = new LFUCache(2);\n\n        cache.put(1, 1);\n        cache.put(2, 2);\n        System.out.println("get(1): " + cache.get(1)); // 1\n\n        cache.put(3, 3); // evicts key 2\n        System.out.println("get(2): " + cache.get(2)); // -1\n        System.out.println("get(3): " + cache.get(3)); // 3\n\n        cache.put(4, 4); // evicts key 1\n        System.out.println("get(1): " + cache.get(1)); // -1\n        System.out.println("get(3): " + cache.get(3)); // 3\n        System.out.println("get(4): " + cache.get(4)); // 4\n    }\n}\n',
        js: '// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\n\n// A node in a frequency bucket\'s doubly linked list.\nclass Node {\n    constructor(key) {\n        this.key = key;\n        this.prev = null;\n        this.next = null;\n    }\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nclass DoublyLinkedList {\n    constructor() {\n        this.head = new Node(-1);\n        this.tail = new Node(-1);\n        this.head.next = this.tail;\n        this.tail.prev = this.head;\n        this.size = 0;\n    }\n\n    pushFront(node) {\n        node.next = this.head.next;\n        node.prev = this.head;\n        this.head.next.prev = node;\n        this.head.next = node;\n        this.size++;\n    }\n\n    remove(node) {\n        node.prev.next = node.next;\n        node.next.prev = node.prev;\n        this.size--;\n    }\n\n    popBack() {\n        if (this.size === 0) return null;\n        const node = this.tail.prev;\n        this.remove(node);\n        return node;\n    }\n\n    isEmpty() {\n        return this.size === 0;\n    }\n}\n\nclass LFUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.minFrequency = 0;\n        this.keyToValue = new Map();\n        this.keyToFrequency = new Map();\n        this.keyToNode = new Map();\n        this.frequencyToList = new Map();\n    }\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1).\n    bumpFrequency(key) {\n        const oldFrequency = this.keyToFrequency.get(key);\n        const node = this.keyToNode.get(key);\n\n        // O(1) removal: the node already knows its own neighbors.\n        this.frequencyToList.get(oldFrequency).remove(node);\n        if (this.frequencyToList.get(oldFrequency).isEmpty() && this.minFrequency === oldFrequency) {\n            this.minFrequency++;\n        }\n\n        const newFrequency = oldFrequency + 1;\n        this.keyToFrequency.set(key, newFrequency);\n\n        if (!this.frequencyToList.has(newFrequency)) {\n            this.frequencyToList.set(newFrequency, new DoublyLinkedList());\n        }\n\n        const newNode = new Node(key);\n        this.frequencyToList.get(newFrequency).pushFront(newNode);\n        this.keyToNode.set(key, newNode);\n    }\n\n    get(key) {\n        if (!this.keyToValue.has(key)) return -1; // sentinel meaning "not found"\n\n        const value = this.keyToValue.get(key);\n        this.bumpFrequency(key);\n        return value;\n    }\n\n    put(key, value) {\n        if (this.capacity === 0) return;\n\n        if (this.keyToValue.has(key)) {\n            this.keyToValue.set(key, value);\n            this.bumpFrequency(key);\n            return;\n        }\n\n        if (this.keyToValue.size === this.capacity) {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            const evictNode = this.frequencyToList.get(this.minFrequency).popBack();\n            const evictKey = evictNode.key;\n            this.keyToValue.delete(evictKey);\n            this.keyToFrequency.delete(evictKey);\n            this.keyToNode.delete(evictKey);\n        }\n\n        this.keyToValue.set(key, value);\n        this.keyToFrequency.set(key, 1);\n\n        if (!this.frequencyToList.has(1)) {\n            this.frequencyToList.set(1, new DoublyLinkedList());\n        }\n\n        const node = new Node(key);\n        this.frequencyToList.get(1).pushFront(node);\n        this.keyToNode.set(key, node);\n        this.minFrequency = 1; // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nconst cache = new LFUCache(2);\n\ncache.put(1, 1);\ncache.put(2, 2);\nconsole.log(`get(1): ${cache.get(1)}`); // 1\n\ncache.put(3, 3); // evicts key 2\nconsole.log(`get(2): ${cache.get(2)}`); // -1\nconsole.log(`get(3): ${cache.get(3)}`); // 3\n\ncache.put(4, 4); // evicts key 1\nconsole.log(`get(1): ${cache.get(1)}`); // -1\nconsole.log(`get(3): ${cache.get(3)}`); // 3\nconsole.log(`get(4): ${cache.get(4)}`); // 4\n',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\n#define MAX_CAPACITY 16\n#define MAX_FREQUENCY 64\n\n// A node in a frequency bucket\'s doubly linked list.\ntypedef struct Node {\n    int key;\n    struct Node* prev;\n    struct Node* next;\n} Node;\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\ntypedef struct {\n    Node head;\n    Node tail;\n    int size;\n} DoublyLinkedList;\n\nvoid initList(DoublyLinkedList* list) {\n    list->head.next = &list->tail;\n    list->tail.prev = &list->head;\n    list->size = 0;\n}\n\nvoid pushFront(DoublyLinkedList* list, Node* node) {\n    node->next = list->head.next;\n    node->prev = &list->head;\n    list->head.next->prev = node;\n    list->head.next = node;\n    list->size++;\n}\n\nvoid removeNode(DoublyLinkedList* list, Node* node) {\n    node->prev->next = node->next;\n    node->next->prev = node->prev;\n    list->size--;\n}\n\nNode* popBack(DoublyLinkedList* list) {\n    if (list->size == 0) return NULL;\n    Node* node = list->tail.prev;\n    removeNode(list, node);\n    return node;\n}\n\n// The LFU cache itself. Uses simple fixed-size arrays as "hash maps" keyed\n// directly by the integer key, sized generously for this demonstration.\ntypedef struct {\n    int capacity;\n    int minFrequency;\n\n    int valueOf[MAX_CAPACITY * 4];\n    int frequencyOf[MAX_CAPACITY * 4];\n    Node* nodeOf[MAX_CAPACITY * 4];\n    int present[MAX_CAPACITY * 4];\n\n    DoublyLinkedList bucketAtFrequency[MAX_FREQUENCY];\n} LFUCache;\n\nvoid initLFUCache(LFUCache* cache, int capacity) {\n    cache->capacity = capacity;\n    cache->minFrequency = 0;\n    for (int i = 0; i < MAX_CAPACITY * 4; i++) {\n        cache->present[i] = 0;\n        cache->nodeOf[i] = NULL;\n    }\n    for (int f = 0; f < MAX_FREQUENCY; f++) {\n        initList(&cache->bucketAtFrequency[f]);\n    }\n}\n\n// Moves a key from its old frequency bucket to (oldFrequency + 1).\nvoid bumpFrequency(LFUCache* cache, int key) {\n    int oldFrequency = cache->frequencyOf[key];\n    Node* node = cache->nodeOf[key];\n\n    // O(1) removal: the node already knows its own neighbors.\n    removeNode(&cache->bucketAtFrequency[oldFrequency], node);\n    if (cache->bucketAtFrequency[oldFrequency].size == 0 && cache->minFrequency == oldFrequency) {\n        cache->minFrequency++;\n    }\n\n    int newFrequency = oldFrequency + 1;\n    cache->frequencyOf[key] = newFrequency;\n\n    Node* newNode = (Node*)malloc(sizeof(Node));\n    newNode->key = key;\n    pushFront(&cache->bucketAtFrequency[newFrequency], newNode);\n    cache->nodeOf[key] = newNode;\n\n    free(node);\n}\n\nint lfuGet(LFUCache* cache, int key) {\n    if (!cache->present[key]) return -1; // sentinel meaning "not found"\n\n    int value = cache->valueOf[key];\n    bumpFrequency(cache, key);\n    return value;\n}\n\nint countPresent(LFUCache* cache) {\n    int count = 0;\n    for (int i = 0; i < MAX_CAPACITY * 4; i++) if (cache->present[i]) count++;\n    return count;\n}\n\nvoid lfuPut(LFUCache* cache, int key, int value) {\n    if (cache->capacity == 0) return;\n\n    if (cache->present[key]) {\n        cache->valueOf[key] = value;\n        bumpFrequency(cache, key);\n        return;\n    }\n\n    if (countPresent(cache) == cache->capacity) {\n        // Evict the least-recently-used key from the least-frequent bucket.\n        Node* evictNode = popBack(&cache->bucketAtFrequency[cache->minFrequency]);\n        int evictKey = evictNode->key;\n        cache->present[evictKey] = 0;\n        free(evictNode);\n    }\n\n    cache->present[key] = 1;\n    cache->valueOf[key] = value;\n    cache->frequencyOf[key] = 1;\n\n    Node* node = (Node*)malloc(sizeof(Node));\n    node->key = key;\n    pushFront(&cache->bucketAtFrequency[1], node);\n    cache->nodeOf[key] = node;\n\n    cache->minFrequency = 1; // a freshly inserted key is always at the new minimum frequency\n}\n\nint main() {\n    LFUCache cache;\n    initLFUCache(&cache, 2);\n\n    lfuPut(&cache, 1, 1);\n    lfuPut(&cache, 2, 2);\n    printf("get(1): %d\\n", lfuGet(&cache, 1)); // 1\n\n    lfuPut(&cache, 3, 3); // evicts key 2\n    printf("get(2): %d\\n", lfuGet(&cache, 2)); // -1\n    printf("get(3): %d\\n", lfuGet(&cache, 3)); // 3\n\n    lfuPut(&cache, 4, 4); // evicts key 1\n    printf("get(1): %d\\n", lfuGet(&cache, 1)); // -1\n    printf("get(3): %d\\n", lfuGet(&cache, 3)); // 3\n    printf("get(4): %d\\n", lfuGet(&cache, 4)); // 4\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\n// A node in a frequency bucket\'s doubly linked list.\nclass Node {\n    public int Key;\n    public Node Prev;\n    public Node Next;\n    public Node(int key) { Key = key; }\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nclass DoublyLinkedList {\n    public Node Head = new Node(-1);\n    public Node Tail = new Node(-1);\n    public int Size = 0;\n\n    public DoublyLinkedList() {\n        Head.Next = Tail;\n        Tail.Prev = Head;\n    }\n\n    public void PushFront(Node node) {\n        node.Next = Head.Next;\n        node.Prev = Head;\n        Head.Next.Prev = node;\n        Head.Next = node;\n        Size++;\n    }\n\n    public void Remove(Node node) {\n        node.Prev.Next = node.Next;\n        node.Next.Prev = node.Prev;\n        Size--;\n    }\n\n    public Node PopBack() {\n        if (Size == 0) return null;\n        Node node = Tail.Prev;\n        Remove(node);\n        return node;\n    }\n\n    public bool IsEmpty() => Size == 0;\n}\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\nclass LFUCache {\n    private readonly int capacity;\n    private int minFrequency;\n\n    private readonly Dictionary<int, int> keyToValue = new();\n    private readonly Dictionary<int, int> keyToFrequency = new();\n    private readonly Dictionary<int, Node> keyToNode = new();\n    private readonly Dictionary<int, DoublyLinkedList> frequencyToList = new();\n\n    public LFUCache(int cacheCapacity) {\n        capacity = cacheCapacity;\n        minFrequency = 0;\n    }\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1).\n    private void BumpFrequency(int key) {\n        int oldFrequency = keyToFrequency[key];\n        Node node = keyToNode[key];\n\n        // O(1) removal: the node already knows its own neighbors.\n        frequencyToList[oldFrequency].Remove(node);\n        if (frequencyToList[oldFrequency].IsEmpty() && minFrequency == oldFrequency) {\n            minFrequency++;\n        }\n\n        int newFrequency = oldFrequency + 1;\n        keyToFrequency[key] = newFrequency;\n\n        if (!frequencyToList.ContainsKey(newFrequency)) {\n            frequencyToList[newFrequency] = new DoublyLinkedList();\n        }\n\n        Node newNode = new Node(key);\n        frequencyToList[newFrequency].PushFront(newNode);\n        keyToNode[key] = newNode;\n    }\n\n    public int Get(int key) {\n        if (!keyToValue.ContainsKey(key)) return -1; // sentinel meaning "not found"\n\n        int value = keyToValue[key];\n        BumpFrequency(key);\n        return value;\n    }\n\n    public void Put(int key, int value) {\n        if (capacity == 0) return;\n\n        if (keyToValue.ContainsKey(key)) {\n            keyToValue[key] = value;\n            BumpFrequency(key);\n            return;\n        }\n\n        if (keyToValue.Count == capacity) {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            Node evictNode = frequencyToList[minFrequency].PopBack();\n            int evictKey = evictNode.Key;\n            keyToValue.Remove(evictKey);\n            keyToFrequency.Remove(evictKey);\n            keyToNode.Remove(evictKey);\n        }\n\n        keyToValue[key] = value;\n        keyToFrequency[key] = 1;\n\n        if (!frequencyToList.ContainsKey(1)) {\n            frequencyToList[1] = new DoublyLinkedList();\n        }\n\n        Node insertedNode = new Node(key);\n        frequencyToList[1].PushFront(insertedNode);\n        keyToNode[key] = insertedNode;\n        minFrequency = 1; // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nclass Program {\n    static void Main() {\n        var cache = new LFUCache(2);\n\n        cache.Put(1, 1);\n        cache.Put(2, 2);\n        Console.WriteLine($"get(1): {cache.Get(1)}"); // 1\n\n        cache.Put(3, 3); // evicts key 2\n        Console.WriteLine($"get(2): {cache.Get(2)}"); // -1\n        Console.WriteLine($"get(3): {cache.Get(3)}"); // 3\n\n        cache.Put(4, 4); // evicts key 1\n        Console.WriteLine($"get(1): {cache.Get(1)}"); // -1\n        Console.WriteLine($"get(3): {cache.Get(3)}"); // 3\n        Console.WriteLine($"get(4): {cache.Get(4)}"); // 4\n    }\n}\n',
        swift:
          'import Foundation\n\n// A node in a frequency bucket\'s doubly linked list.\nfinal class Node {\n    let key: Int\n    var prev: Node?\n    var next: Node?\n    init(_ key: Int) { self.key = key }\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nfinal class DoublyLinkedList {\n    let head = Node(-1)\n    let tail = Node(-1)\n    var size = 0\n\n    init() {\n        head.next = tail\n        tail.prev = head\n    }\n\n    func pushFront(_ node: Node) {\n        node.next = head.next\n        node.prev = head\n        head.next?.prev = node\n        head.next = node\n        size += 1\n    }\n\n    func remove(_ node: Node) {\n        node.prev?.next = node.next\n        node.next?.prev = node.prev\n        size -= 1\n    }\n\n    func popBack() -> Node? {\n        if size == 0 { return nil }\n        let node = tail.prev!\n        remove(node)\n        return node\n    }\n\n    func isEmpty() -> Bool { size == 0 }\n}\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\nfinal class LFUCache {\n    private let capacity: Int\n    private var minFrequency = 0\n\n    private var keyToValue: [Int: Int] = [:]\n    private var keyToFrequency: [Int: Int] = [:]\n    private var keyToNode: [Int: Node] = [:]\n    private var frequencyToList: [Int: DoublyLinkedList] = [:]\n\n    init(_ cacheCapacity: Int) {\n        capacity = cacheCapacity\n    }\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1).\n    private func bumpFrequency(_ key: Int) {\n        let oldFrequency = keyToFrequency[key]!\n        let node = keyToNode[key]!\n\n        // O(1) removal: the node already knows its own neighbors.\n        frequencyToList[oldFrequency]!.remove(node)\n        if frequencyToList[oldFrequency]!.isEmpty() && minFrequency == oldFrequency {\n            minFrequency += 1\n        }\n\n        let newFrequency = oldFrequency + 1\n        keyToFrequency[key] = newFrequency\n\n        if frequencyToList[newFrequency] == nil {\n            frequencyToList[newFrequency] = DoublyLinkedList()\n        }\n\n        let newNode = Node(key)\n        frequencyToList[newFrequency]!.pushFront(newNode)\n        keyToNode[key] = newNode\n    }\n\n    func get(_ key: Int) -> Int {\n        guard let value = keyToValue[key] else { return -1 } // "not found"\n\n        bumpFrequency(key)\n        return value\n    }\n\n    func put(_ key: Int, _ value: Int) {\n        if capacity == 0 { return }\n\n        if keyToValue[key] != nil {\n            keyToValue[key] = value\n            bumpFrequency(key)\n            return\n        }\n\n        if keyToValue.count == capacity {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            if let evictNode = frequencyToList[minFrequency]?.popBack() {\n                let evictKey = evictNode.key\n                keyToValue.removeValue(forKey: evictKey)\n                keyToFrequency.removeValue(forKey: evictKey)\n                keyToNode.removeValue(forKey: evictKey)\n            }\n        }\n\n        keyToValue[key] = value\n        keyToFrequency[key] = 1\n\n        if frequencyToList[1] == nil {\n            frequencyToList[1] = DoublyLinkedList()\n        }\n\n        let node = Node(key)\n        frequencyToList[1]!.pushFront(node)\n        keyToNode[key] = node\n        minFrequency = 1 // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nlet cache = LFUCache(2)\n\ncache.put(1, 1)\ncache.put(2, 2)\nprint("get(1): \\(cache.get(1))") // 1\n\ncache.put(3, 3) // evicts key 2\nprint("get(2): \\(cache.get(2))") // -1\nprint("get(3): \\(cache.get(3))") // 3\n\ncache.put(4, 4) // evicts key 1\nprint("get(1): \\(cache.get(1))") // -1\nprint("get(3): \\(cache.get(3))") // 3\nprint("get(4): \\(cache.get(4))") // 4\n',
        kotlin:
          '// A node in a frequency bucket\'s doubly linked list.\nclass Node(val key: Int) {\n    var prev: Node? = null\n    var next: Node? = null\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nclass DoublyLinkedList {\n    val head = Node(-1)\n    val tail = Node(-1)\n    var size = 0\n\n    init {\n        head.next = tail\n        tail.prev = head\n    }\n\n    fun pushFront(node: Node) {\n        node.next = head.next\n        node.prev = head\n        head.next?.prev = node\n        head.next = node\n        size++\n    }\n\n    fun remove(node: Node) {\n        node.prev?.next = node.next\n        node.next?.prev = node.prev\n        size--\n    }\n\n    fun popBack(): Node? {\n        if (size == 0) return null\n        val node = tail.prev!!\n        remove(node)\n        return node\n    }\n\n    fun isEmpty(): Boolean = size == 0\n}\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\nclass LFUCache(private val capacity: Int) {\n    private var minFrequency = 0\n\n    private val keyToValue = HashMap<Int, Int>()\n    private val keyToFrequency = HashMap<Int, Int>()\n    private val keyToNode = HashMap<Int, Node>()\n    private val frequencyToList = HashMap<Int, DoublyLinkedList>()\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1).\n    private fun bumpFrequency(key: Int) {\n        val oldFrequency = keyToFrequency[key]!!\n        val node = keyToNode[key]!!\n\n        // O(1) removal: the node already knows its own neighbors.\n        frequencyToList[oldFrequency]!!.remove(node)\n        if (frequencyToList[oldFrequency]!!.isEmpty() && minFrequency == oldFrequency) {\n            minFrequency++\n        }\n\n        val newFrequency = oldFrequency + 1\n        keyToFrequency[key] = newFrequency\n\n        frequencyToList.getOrPut(newFrequency) { DoublyLinkedList() }\n        val newNode = Node(key)\n        frequencyToList[newFrequency]!!.pushFront(newNode)\n        keyToNode[key] = newNode\n    }\n\n    fun get(key: Int): Int {\n        val value = keyToValue[key] ?: return -1 // sentinel meaning "not found"\n        bumpFrequency(key)\n        return value\n    }\n\n    fun put(key: Int, value: Int) {\n        if (capacity == 0) return\n\n        if (keyToValue.containsKey(key)) {\n            keyToValue[key] = value\n            bumpFrequency(key)\n            return\n        }\n\n        if (keyToValue.size == capacity) {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            val evictNode = frequencyToList[minFrequency]!!.popBack()\n            if (evictNode != null) {\n                keyToValue.remove(evictNode.key)\n                keyToFrequency.remove(evictNode.key)\n                keyToNode.remove(evictNode.key)\n            }\n        }\n\n        keyToValue[key] = value\n        keyToFrequency[key] = 1\n\n        frequencyToList.getOrPut(1) { DoublyLinkedList() }\n        val node = Node(key)\n        frequencyToList[1]!!.pushFront(node)\n        keyToNode[key] = node\n        minFrequency = 1 // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nfun main() {\n    val cache = LFUCache(2)\n\n    cache.put(1, 1)\n    cache.put(2, 2)\n    println("get(1): ${cache.get(1)}") // 1\n\n    cache.put(3, 3) // evicts key 2\n    println("get(2): ${cache.get(2)}") // -1\n    println("get(3): ${cache.get(3)}") // 3\n\n    cache.put(4, 4) // evicts key 1\n    println("get(1): ${cache.get(1)}") // -1\n    println("get(3): ${cache.get(3)}") // 3\n    println("get(4): ${cache.get(4)}") // 4\n}\n',
        scala:
          'import scala.collection.mutable\n\n// A node in a frequency bucket\'s doubly linked list.\nclass Node(val key: Int) {\n    var prev: Node = null\n    var next: Node = null\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nclass DoublyLinkedList {\n    val head = new Node(-1)\n    val tail = new Node(-1)\n    var size = 0\n\n    head.next = tail\n    tail.prev = head\n\n    def pushFront(node: Node): Unit = {\n        node.next = head.next\n        node.prev = head\n        head.next.prev = node\n        head.next = node\n        size += 1\n    }\n\n    def remove(node: Node): Unit = {\n        node.prev.next = node.next\n        node.next.prev = node.prev\n        size -= 1\n    }\n\n    def popBack(): Option[Node] = {\n        if (size == 0) return None\n        val node = tail.prev\n        remove(node)\n        Some(node)\n    }\n\n    def isEmpty: Boolean = size == 0\n}\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\nclass LFUCache(capacity: Int) {\n    private var minFrequency = 0\n\n    private val keyToValue = mutable.Map[Int, Int]()\n    private val keyToFrequency = mutable.Map[Int, Int]()\n    private val keyToNode = mutable.Map[Int, Node]()\n    private val frequencyToList = mutable.Map[Int, DoublyLinkedList]()\n\n    // Moves a key from its old frequency bucket to (oldFrequency + 1).\n    private def bumpFrequency(key: Int): Unit = {\n        val oldFrequency = keyToFrequency(key)\n        val node = keyToNode(key)\n\n        // O(1) removal: the node already knows its own neighbors.\n        frequencyToList(oldFrequency).remove(node)\n        if (frequencyToList(oldFrequency).isEmpty && minFrequency == oldFrequency) {\n            minFrequency += 1\n        }\n\n        val newFrequency = oldFrequency + 1\n        keyToFrequency(key) = newFrequency\n\n        frequencyToList.getOrElseUpdate(newFrequency, new DoublyLinkedList())\n        val newNode = new Node(key)\n        frequencyToList(newFrequency).pushFront(newNode)\n        keyToNode(key) = newNode\n    }\n\n    def get(key: Int): Int = {\n        keyToValue.get(key) match {\n            case None => -1 // sentinel meaning "not found"\n            case Some(value) =>\n                bumpFrequency(key)\n                value\n        }\n    }\n\n    def put(key: Int, value: Int): Unit = {\n        if (capacity == 0) return\n\n        if (keyToValue.contains(key)) {\n            keyToValue(key) = value\n            bumpFrequency(key)\n            return\n        }\n\n        if (keyToValue.size == capacity) {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            frequencyToList(minFrequency).popBack().foreach { evictNode =>\n                keyToValue.remove(evictNode.key)\n                keyToFrequency.remove(evictNode.key)\n                keyToNode.remove(evictNode.key)\n            }\n        }\n\n        keyToValue(key) = value\n        keyToFrequency(key) = 1\n\n        frequencyToList.getOrElseUpdate(1, new DoublyLinkedList())\n        val node = new Node(key)\n        frequencyToList(1).pushFront(node)\n        keyToNode(key) = node\n        minFrequency = 1 // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nobject Main extends App {\n    val cache = new LFUCache(2)\n\n    cache.put(1, 1)\n    cache.put(2, 2)\n    println(s"get(1): ${cache.get(1)}") // 1\n\n    cache.put(3, 3) // evicts key 2\n    println(s"get(2): ${cache.get(2)}") // -1\n    println(s"get(3): ${cache.get(3)}") // 3\n\n    cache.put(4, 4) // evicts key 1\n    println(s"get(1): ${cache.get(1)}") // -1\n    println(s"get(3): ${cache.get(3)}") // 3\n    println(s"get(4): ${cache.get(4)}") // 4\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// node is a single entry in a frequency bucket\'s doubly linked list.\ntype node struct {\n    key  int\n    prev *node\n    next *node\n}\n\n// doublyLinkedList is a list with sentinel head/tail nodes, supporting\n// O(1) push-to-front and O(1) removal given a direct node reference.\ntype doublyLinkedList struct {\n    head *node\n    tail *node\n    size int\n}\n\nfunc newDoublyLinkedList() *doublyLinkedList {\n    head := &node{key: -1}\n    tail := &node{key: -1}\n    head.next = tail\n    tail.prev = head\n    return &doublyLinkedList{head: head, tail: tail, size: 0}\n}\n\nfunc (list *doublyLinkedList) pushFront(n *node) {\n    n.next = list.head.next\n    n.prev = list.head\n    list.head.next.prev = n\n    list.head.next = n\n    list.size++\n}\n\nfunc (list *doublyLinkedList) remove(n *node) {\n    n.prev.next = n.next\n    n.next.prev = n.prev\n    list.size--\n}\n\nfunc (list *doublyLinkedList) popBack() *node {\n    if list.size == 0 {\n        return nil\n    }\n    n := list.tail.prev\n    list.remove(n)\n    return n\n}\n\nfunc (list *doublyLinkedList) isEmpty() bool {\n    return list.size == 0\n}\n\n// LFUCache is a Least Frequently Used cache with true O(1) get/put,\n// achieved by pairing every key with a node inside a doubly linked list\n// per frequency bucket -- so removing a key from its bucket never\n// requires scanning the bucket to find it.\ntype LFUCache struct {\n    capacity      int\n    minFrequency  int\n    keyToValue    map[int]int\n    keyToFrequency map[int]int\n    keyToNode     map[int]*node\n    frequencyToList map[int]*doublyLinkedList\n}\n\nfunc newLFUCache(capacity int) *LFUCache {\n    return &LFUCache{\n        capacity:        capacity,\n        minFrequency:    0,\n        keyToValue:      make(map[int]int),\n        keyToFrequency:  make(map[int]int),\n        keyToNode:       make(map[int]*node),\n        frequencyToList: make(map[int]*doublyLinkedList),\n    }\n}\n\n// bumpFrequency moves a key from its old frequency bucket to (oldFrequency + 1).\nfunc (cache *LFUCache) bumpFrequency(key int) {\n    oldFrequency := cache.keyToFrequency[key]\n    n := cache.keyToNode[key]\n\n    // O(1) removal: the node already knows its own neighbors.\n    cache.frequencyToList[oldFrequency].remove(n)\n    if cache.frequencyToList[oldFrequency].isEmpty() && cache.minFrequency == oldFrequency {\n        cache.minFrequency++\n    }\n\n    newFrequency := oldFrequency + 1\n    cache.keyToFrequency[key] = newFrequency\n\n    if _, exists := cache.frequencyToList[newFrequency]; !exists {\n        cache.frequencyToList[newFrequency] = newDoublyLinkedList()\n    }\n\n    newNode := &node{key: key}\n    cache.frequencyToList[newFrequency].pushFront(newNode)\n    cache.keyToNode[key] = newNode\n}\n\nfunc (cache *LFUCache) Get(key int) int {\n    value, found := cache.keyToValue[key]\n    if !found {\n        return -1 // sentinel meaning "not found"\n    }\n\n    cache.bumpFrequency(key)\n    return value\n}\n\nfunc (cache *LFUCache) Put(key int, value int) {\n    if cache.capacity == 0 {\n        return\n    }\n\n    if _, found := cache.keyToValue[key]; found {\n        cache.keyToValue[key] = value\n        cache.bumpFrequency(key)\n        return\n    }\n\n    if len(cache.keyToValue) == cache.capacity {\n        // Evict the least-recently-used key from the least-frequent bucket.\n        evictNode := cache.frequencyToList[cache.minFrequency].popBack()\n        if evictNode != nil {\n            delete(cache.keyToValue, evictNode.key)\n            delete(cache.keyToFrequency, evictNode.key)\n            delete(cache.keyToNode, evictNode.key)\n        }\n    }\n\n    cache.keyToValue[key] = value\n    cache.keyToFrequency[key] = 1\n\n    if _, exists := cache.frequencyToList[1]; !exists {\n        cache.frequencyToList[1] = newDoublyLinkedList()\n    }\n\n    insertedNode := &node{key: key}\n    cache.frequencyToList[1].pushFront(insertedNode)\n    cache.keyToNode[key] = insertedNode\n    cache.minFrequency = 1 // a freshly inserted key is always at the new minimum frequency\n}\n\nfunc main() {\n    cache := newLFUCache(2)\n\n    cache.Put(1, 1)\n    cache.Put(2, 2)\n    fmt.Printf("get(1): %d\\n", cache.Get(1)) // 1\n\n    cache.Put(3, 3) // evicts key 2\n    fmt.Printf("get(2): %d\\n", cache.Get(2)) // -1\n    fmt.Printf("get(3): %d\\n", cache.Get(3)) // 3\n\n    cache.Put(4, 4) // evicts key 1\n    fmt.Printf("get(1): %d\\n", cache.Get(1)) // -1\n    fmt.Printf("get(3): %d\\n", cache.Get(3)) // 3\n    fmt.Printf("get(4): %d\\n", cache.Get(4)) // 4\n}\n',
        rust: 'use std::cell::RefCell;\nuse std::collections::HashMap;\nuse std::rc::Rc;\n\n// A node in a frequency bucket\'s doubly linked list.\nstruct Node {\n    key: i32,\n    prev: Option<Rc<RefCell<Node>>>,\n    next: Option<Rc<RefCell<Node>>>,\n}\n\nimpl Node {\n    fn new(key: i32) -> Rc<RefCell<Node>> {\n        Rc::new(RefCell::new(Node { key, prev: None, next: None }))\n    }\n}\n\n// A doubly linked list with sentinel head/tail, supporting O(1)\n// push-to-front and O(1) removal given a direct node reference.\nstruct DoublyLinkedList {\n    head: Rc<RefCell<Node>>,\n    tail: Rc<RefCell<Node>>,\n    size: usize,\n}\n\nimpl DoublyLinkedList {\n    fn new() -> Self {\n        let head = Node::new(-1);\n        let tail = Node::new(-1);\n        head.borrow_mut().next = Some(Rc::clone(&tail));\n        tail.borrow_mut().prev = Some(Rc::clone(&head));\n        DoublyLinkedList { head, tail, size: 0 }\n    }\n\n    fn push_front(&mut self, node: Rc<RefCell<Node>>) {\n        let old_first = self.head.borrow().next.clone().unwrap();\n        node.borrow_mut().next = Some(Rc::clone(&old_first));\n        node.borrow_mut().prev = Some(Rc::clone(&self.head));\n        old_first.borrow_mut().prev = Some(Rc::clone(&node));\n        self.head.borrow_mut().next = Some(node);\n        self.size += 1;\n    }\n\n    fn remove(&mut self, node: &Rc<RefCell<Node>>) {\n        let prev = node.borrow().prev.clone().unwrap();\n        let next = node.borrow().next.clone().unwrap();\n        prev.borrow_mut().next = Some(Rc::clone(&next));\n        next.borrow_mut().prev = Some(prev);\n        self.size -= 1;\n    }\n\n    fn pop_back(&mut self) -> Option<Rc<RefCell<Node>>> {\n        if self.size == 0 {\n            return None;\n        }\n        let node = self.tail.borrow().prev.clone().unwrap();\n        self.remove(&node);\n        Some(node)\n    }\n\n    fn is_empty(&self) -> bool {\n        self.size == 0\n    }\n}\n\n// A Least Frequently Used cache with true O(1) get/put, achieved by pairing\n// every key with a node inside a doubly linked list per frequency bucket --\n// so removing a key from its bucket never requires scanning the bucket.\nstruct LFUCache {\n    capacity: usize,\n    min_frequency: i32,\n    key_to_value: HashMap<i32, i32>,\n    key_to_frequency: HashMap<i32, i32>,\n    key_to_node: HashMap<i32, Rc<RefCell<Node>>>,\n    frequency_to_list: HashMap<i32, DoublyLinkedList>,\n}\n\nimpl LFUCache {\n    fn new(capacity: usize) -> Self {\n        LFUCache {\n            capacity,\n            min_frequency: 0,\n            key_to_value: HashMap::new(),\n            key_to_frequency: HashMap::new(),\n            key_to_node: HashMap::new(),\n            frequency_to_list: HashMap::new(),\n        }\n    }\n\n    // Moves a key from its old frequency bucket to (old_frequency + 1).\n    fn bump_frequency(&mut self, key: i32) {\n        let old_frequency = *self.key_to_frequency.get(&key).unwrap();\n        let node = self.key_to_node.get(&key).unwrap().clone();\n\n        // O(1) removal: the node already knows its own neighbors.\n        let old_bucket = self.frequency_to_list.get_mut(&old_frequency).unwrap();\n        old_bucket.remove(&node);\n        let old_bucket_empty = old_bucket.is_empty();\n\n        if old_bucket_empty && self.min_frequency == old_frequency {\n            self.min_frequency += 1;\n        }\n\n        let new_frequency = old_frequency + 1;\n        self.key_to_frequency.insert(key, new_frequency);\n\n        let new_bucket = self\n            .frequency_to_list\n            .entry(new_frequency)\n            .or_insert_with(DoublyLinkedList::new);\n\n        let new_node = Node::new(key);\n        new_bucket.push_front(Rc::clone(&new_node));\n        self.key_to_node.insert(key, new_node);\n    }\n\n    fn get(&mut self, key: i32) -> i32 {\n        match self.key_to_value.get(&key) {\n            None => -1, // sentinel meaning "not found"\n            Some(&value) => {\n                self.bump_frequency(key);\n                value\n            }\n        }\n    }\n\n    fn put(&mut self, key: i32, value: i32) {\n        if self.capacity == 0 {\n            return;\n        }\n\n        if self.key_to_value.contains_key(&key) {\n            self.key_to_value.insert(key, value);\n            self.bump_frequency(key);\n            return;\n        }\n\n        if self.key_to_value.len() == self.capacity {\n            // Evict the least-recently-used key from the least-frequent bucket.\n            if let Some(bucket) = self.frequency_to_list.get_mut(&self.min_frequency) {\n                if let Some(evict_node) = bucket.pop_back() {\n                    let evict_key = evict_node.borrow().key;\n                    self.key_to_value.remove(&evict_key);\n                    self.key_to_frequency.remove(&evict_key);\n                    self.key_to_node.remove(&evict_key);\n                }\n            }\n        }\n\n        self.key_to_value.insert(key, value);\n        self.key_to_frequency.insert(key, 1);\n\n        let bucket = self.frequency_to_list.entry(1).or_insert_with(DoublyLinkedList::new);\n        let node = Node::new(key);\n        bucket.push_front(Rc::clone(&node));\n        self.key_to_node.insert(key, node);\n        self.min_frequency = 1; // a freshly inserted key is always at the new minimum frequency\n    }\n}\n\nfn main() {\n    let mut cache = LFUCache::new(2);\n\n    cache.put(1, 1);\n    cache.put(2, 2);\n    println!("get(1): {}", cache.get(1)); // 1\n\n    cache.put(3, 3); // evicts key 2\n    println!("get(2): {}", cache.get(2)); // -1\n    println!("get(3): {}", cache.get(3)); // 3\n\n    cache.put(4, 4); // evicts key 1\n    println!("get(1): {}", cache.get(1)); // -1\n    println!("get(3): {}", cache.get(3)); // 3\n    println!("get(4): {}", cache.get(4)); // 4\n}\n',
      },
    },
  ],
  desc: "Frequency count, anagram, LRU cache",
  complexity: "O(1) avg",
  featured: true,
};

export default HASH_MAPS_SECTION;

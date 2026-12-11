const GREEDY_SECTION = {
  name: "Greedy",
  href: "/algorithms/greedy",
  iconId: "Greedy",
  hoverIconId: "Greedy",
  about: [
    {
      tag: "h1",
      text: "Greedy Algorithms",
    },
    {
      tag: "p",
      text: "Suppose a cashier needs to make 67 cents in US coins using as few coins as possible: grab the largest coin that fits (quarter, quarter, dime, nickel, penny, penny) and never look back. A Greedy algorithm builds a solution step by step, always making the locally best choice right now without exploring every future combination like Dynamic Programming does.",
    },
    {
      tag: "p",
      text: "The magic—and the trap—of greedy algorithms is that they only work when the problem has the 'greedy choice property' (a locally optimal move never blocks the globally optimal answer). Sorting is often the key that reveals the right greedy order: sort by finish time for Activity Selection, by start time for Merge Intervals, or by value-to-weight ratio for Fractional Knapsack. (And for graph MSTs, see Kruskal's and Prim's under Graphs!)",
    },
    {
      tag: "h2",
      text: "Greedy roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Activity Selection](/algorithms/greedy/activity-selection)",
          "Easy",
          "Sort by earliest finish time and always pick the next non-overlapping activity",
          "O(n log n)",
          "O(1)",
        ],
        [
          "[Fractional Knapsack](/algorithms/greedy/fractional-knapsack)",
          "Medium",
          "Sort items by value-per-weight ratio and take fractions of the best remaining item",
          "O(n log n)",
          "O(1)",
        ],
        [
          "[Merge Intervals](/algorithms/greedy/merge-intervals)",
          "Medium",
          "Sort intervals by start time and sweep once to merge overlapping ranges",
          "O(n log n)",
          "O(n)",
        ],
        [
          "[Jump Game](/algorithms/greedy/jump-game)",
          "Medium",
          "Track the farthest reachable index in one pass to test reachability in O(n)",
          "O(n)",
          "O(1)",
        ],
        [
          "[Gas Station](/algorithms/greedy/gas-station)",
          "Medium",
          "Reset candidate start whenever tank drops below zero; feasible iff total gas >= cost",
          "O(n)",
          "O(1)",
        ],
        [
          "[Huffman Coding](/algorithms/greedy/huffman)",
          "Medium",
          "Repeatedly merge the two lowest-frequency symbols via a min-heap for optimal prefix codes",
          "O(n log n)",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Before trusting a greedy rule, try to break it with a tiny 3-element counterexample—if a counterexample exists (like 0/1 Knapsack or arbitrary-denomination Coin Change), switch to Dynamic Programming.",
    },
  ],
  items: [
    {
      name: "Activity Selection",
      href: "/algorithms/greedy/activity-selection",
      type: "Easy",
      related: [
        {
          name: "Merge Intervals",
          href: "/algorithms/greedy/merge-intervals",
        },
        {
          name: "Fractional Knapsack",
          href: "/algorithms/greedy/fractional-knapsack",
        },
        {
          name: "Jump Game",
          href: "/algorithms/greedy/jump-game",
        },
        {
          name: "Kruskal's Algorithm",
          href: "/algorithms/graphs/kruskal",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Activity Selection",
        },
        {
          tag: "p",
          text: "Given a set of activities, each with a start and end time, Activity Selection finds the MAXIMUM number of non-overlapping activities that can be scheduled using a single resource (e.g. one meeting room, one machine). The greedy strategy: sort activities by their FINISH time (not start time, and not duration — finish time specifically), then repeatedly select the next activity whose start time is ≥ the previously selected activity's finish time.",
        },
        {
          tag: "p",
          text: "Why finish time, specifically, is the correct sorting key: selecting the activity that finishes EARLIEST among all remaining compatible options always leaves the maximum possible remaining time available for scheduling further activities — it's the single choice that 'wastes' the least amount of the resource's available time going forward, which is exactly the greedy choice property this problem needs.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Single-resource scheduling: meeting room booking, single-machine task scheduling, maximising the number of non-conflicting events that fit a single timeline",
            "Interval scheduling problems in general — this is the canonical, simplest member of a broader family that includes weighted interval scheduling (which requires Dynamic Programming instead, since weights break the greedy choice property) and multi-resource scheduling",
            "As the clearest possible illustration of the EXCHANGE ARGUMENT proof technique that justifies greedy correctness: 'earliest finish time first' can be proven optimal by showing any optimal solution can be modified to match the greedy choice without losing any activities",
            "A foundational building block before tackling Fractional Knapsack (below), which uses a structurally similar 'sort by a ratio, then greedily take' approach",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "A common mistake is sorting by activity DURATION (shortest first) instead of finish time — this is a different greedy rule that does NOT have the same optimality guarantee and can produce a suboptimal (fewer than maximum) selection on many inputs. Finish time, specifically, is the proven-correct sort key.",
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
            text: "Sorting the activities by finish time always dominates the cost and is required regardless of input arrangement — there's no shortcut even if the activities happen to already be in a favourable order, since a comparison-based sort is always at least Θ(n log n).",
          },
          {
            tag: "ul",
            items: [
              "Sorting n activities by finish time: O(n log n)",
              "The single greedy selection pass afterward: O(n), since each activity is examined exactly once",
              "Total dominated by sorting: O(n log n)",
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
            text: "Both the sorting step and the selection pass perform the same structural work regardless of the specific start/finish time values — comparison-based sorting is Θ(n log n) for any input, and the selection pass is always a single O(n) scan.",
          },
          {
            tag: "ul",
            items: ["O(n log n) for sorting (dominates) + O(n) for selection = O(n log n)"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log n)",
          },
          {
            tag: "p",
            text: "No arrangement of start/finish times increases the cost beyond the sorting step's bound — this is simultaneously the best, average, and worst case.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n log n)",
              "If the activities are GIVEN already pre-sorted by finish time, the sort can be skipped entirely, reducing the bound to O(n) — but this is a precondition on the input, not something the general algorithm can assume",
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
            text: "Beyond the space needed for sorting (which can often be done in-place, or O(log n) for typical sort implementations' recursion stack), only a single variable tracking the most recently selected activity's finish time is needed.",
          },
          {
            tag: "ul",
            items: [
              "lastFinishTime — O(1) auxiliary tracking, beyond whatever the sorting step itself requires",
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
            text: "The selection pass itself uses no auxiliary space proportional to n — it's a single forward scan with one tracked variable, regardless of how many activities are ultimately selected.",
          },
          {
            tag: "ul",
            items: [
              "O(1) for the selection logic itself; total space is dominated by whatever the sorting algorithm requires (commonly O(log n) for an in-place comparison sort's recursion stack, or O(n) for a non-in-place sort)",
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
            text: "No input configuration increases the selection pass's auxiliary space beyond the single tracked finish-time variable — this holds regardless of how many activities end up being selected.",
          },
          {
            tag: "ul",
            items: [
              "O(1) for the core selection algorithm, identical across all cases (excluding whatever overhead the chosen sorting algorithm itself contributes)",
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
          text: "function activitySelection(activities):           // each activity: (start, finish)\n    sortedActivities ← sort activities by finish time, ascending\n    selected ← [sortedActivities[0]]\n    lastFinish ← sortedActivities[0].finish\n\n    for i from 1 to length(sortedActivities) − 1:\n        if sortedActivities[i].start >= lastFinish:\n            selected.append(sortedActivities[i])\n            lastFinish ← sortedActivities[i].finish\n\n    return selected",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Sort all activities by their finish time, ascending — this ordering is what makes the greedy choice at each step immediately obvious and provably correct.",
            "Always select the very first activity in this sorted order — it has the earliest finish time among ALL activities, so selecting it can never be a mistake (there's no other activity that finishes earlier and could conflict with this choice).",
            "For each subsequent activity in finish-time order, check if its start time is at or after the most recently selected activity's finish time — if so, it doesn't conflict, so select it too and update the tracked finish time.",
            "If an activity's start time conflicts with the last selected activity's finish time, skip it — including it would require giving up the previously selected activity, and the greedy proof guarantees this is never beneficial.",
            "After processing every activity in order, the selected list contains the maximum possible number of non-overlapping activities.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Exchange argument proof: let A be the greedy solution (always picking the earliest available finish time) and let O be ANY optimal solution. Sort both by finish time. The greedy algorithm's FIRST selected activity has a finish time ≤ the finish time of O's first selected activity (since greedy always picks the earliest finish time available among ALL activities, while O's first pick is merely SOME compatible activity). Replacing O's first activity with greedy's first activity therefore cannot reduce O's total count (since the new finish time is earlier or equal, leaving at least as much room for subsequent activities) — so O can always be modified to match greedy's first choice without losing optimality. Applying this argument repeatedly (by induction) to the remaining activities after each selection shows greedy's choice at EVERY step can always be substituted into an optimal solution without reducing its size — proving the greedy algorithm's total count is provably equal to, never less than, the true optimum.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nint activitySelection(vector<vector<int>> tableActivities) {\n    // tableActivities[i] = {end_time, start_time}\n    // We store end_time FIRST so that native sort automatically sorts by end_time!\n    sort(tableActivities.begin(), tableActivities.end());\n\n    int count = 0;\n    int lastEndTime = -1;\n\n    for (int i = 0; i < tableActivities.size(); i++) {\n        int end = tableActivities[i][0];\n        int start = tableActivities[i][1];\n\n        // If the start time is strictly after or equal to the last end time\n        if (start >= lastEndTime) {\n            count++;\n            lastEndTime = end;\n        }\n    }\n\n    return count;\n}\n\nint main() {\n    // {end_time, start_time}\n    vector<vector<int>> tableActivities = {\n        {2, 1}, {4, 3}, {6, 0}, {7, 5}, {9, 8}, {9, 5}\n    };\n\n    cout << "Maximum tableActivities performed: " << activitySelection(tableActivities) << endl;\n    return 0;\n}',
        python:
          'def activity_selection(activities):\n    # activities[i] = [end_time, start_time]\n    activities.sort(key=lambda x: x[0])\n    count = 0\n    last_end_time = -1\n\n    for end, start in activities:\n        if start >= last_end_time:\n            count += 1\n            last_end_time = end\n\n    return count\n\nif __name__ == "__main__":\n    activities = [[2, 1], [4, 3], [6, 0], [7, 5], [9, 8], [9, 5]]\n    print(f"Maximum activities performed: {activity_selection(activities)}")',
        java: 'import java.util.Arrays;\nimport java.util.Comparator;\n\npublic class Main {\n    public static int activitySelection(int[][] activities) {\n        // activities[i] = {end_time, start_time}\n        Arrays.sort(activities, Comparator.comparingInt(a -> a[0]));\n        int count = 0;\n        int lastEndTime = -1;\n\n        for (int[] activity : activities) {\n            int end = activity[0], start = activity[1];\n            if (start >= lastEndTime) {\n                count++;\n                lastEndTime = end;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        int[][] activities = {{2, 1}, {4, 3}, {6, 0}, {7, 5}, {9, 8}, {9, 5}};\n        System.out.println("Maximum activities performed: " + activitySelection(activities));\n    }\n}',
        js: 'function activitySelection(activities) {\n    // activities[i] = [end_time, start_time]\n    activities.sort((a, b) => a[0] - b[0]);\n    let count = 0;\n    let lastEndTime = -1;\n\n    for (const [end, start] of activities) {\n        if (start >= lastEndTime) {\n            count++;\n            lastEndTime = end;\n        }\n    }\n    return count;\n}\n\nconst activities = [[2, 1], [4, 3], [6, 0], [7, 5], [9, 8], [9, 5]];\nconsole.log("Maximum activities performed:", activitySelection(activities));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp(const void* a, const void* b) {\n    int* actA = *(int**)a;\n    int* actB = *(int**)b;\n    return actA[0] - actB[0];\n}\n\nint activitySelection(int** activities, int numActivities) {\n    qsort(activities, numActivities, sizeof(int*), cmp);\n    int count = 0, lastEndTime = -1;\n\n    for (int i = 0; i < numActivities; i++) {\n        int end = activities[i][0], start = activities[i][1];\n        if (start >= lastEndTime) {\n            count++;\n            lastEndTime = end;\n        }\n    }\n    return count;\n}\n\nint main() {\n    int raw[][2] = {{2, 1}, {4, 3}, {6, 0}, {7, 5}, {9, 8}, {9, 5}};\n    int* activities[6];\n    for(int i=0; i<6; i++) activities[i] = raw[i];\n    printf("Maximum activities performed: %d\\n", activitySelection(activities, 6));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int ActivitySelection(int[][] activities) {\n        Array.Sort(activities, (a, b) => a[0].CompareTo(b[0]));\n        int count = 0;\n        int lastEndTime = -1;\n\n        foreach (var act in activities) {\n            if (act[1] >= lastEndTime) {\n                count++;\n                lastEndTime = act[0];\n            }\n        }\n        return count;\n    }\n\n    static void Main() {\n        int[][] activities = new int[][] {\n            new int[] {2, 1}, new int[] {4, 3}, new int[] {6, 0},\n            new int[] {7, 5}, new int[] {9, 8}, new int[] {9, 5}\n        };\n        Console.WriteLine($"Maximum activities performed: {ActivitySelection(activities)}");\n    }\n}',
        swift:
          'func activitySelection(_ activities: inout [[Int]]) -> Int {\n    activities.sort { $0[0] < $1[0] }\n    var count = 0\n    var lastEndTime = -1\n\n    for act in activities {\n        if act[1] >= lastEndTime {\n            count += 1\n            lastEndTime = act[0]\n        }\n    }\n    return count\n}\n\nvar activities = [[2, 1], [4, 3], [6, 0], [7, 5], [9, 8], [9, 5]]\nprint("Maximum activities performed: \\(activitySelection(&activities))")',
        kotlin:
          'fun activitySelection(activities: Array<IntArray>): Int {\n    activities.sortBy { it[0] }\n    var count = 0\n    var lastEndTime = -1\n\n    for (act in activities) {\n        if (act[1] >= lastEndTime) {\n            count++\n            lastEndTime = act[0]\n        }\n    }\n    return count\n}\n\nfun main() {\n    val activities = arrayOf(\n        intArrayOf(2, 1), intArrayOf(4, 3), intArrayOf(6, 0),\n        intArrayOf(7, 5), intArrayOf(9, 8), intArrayOf(9, 5)\n    )\n    println("Maximum activities performed: ${activitySelection(activities)}")\n}',
        scala:
          'object Main extends App {\n    def activitySelection(activities: Array[Array[Int]]): Int = {\n        val sorted = activities.sortBy(_(0))\n        var count = 0\n        var lastEndTime = -1\n\n        for (act <- sorted) {\n            if (act(1) >= lastEndTime) {\n                count += 1\n                lastEndTime = act(0)\n            }\n        }\n        count\n    }\n\n    val activities = Array(Array(2, 1), Array(4, 3), Array(6, 0), Array(7, 5), Array(9, 8), Array(9, 5))\n    println(s"Maximum activities performed: ${activitySelection(activities)}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\nfunc activitySelection(activities [][]int) int {\n    sort.Slice(activities, func(i, j int) bool {\n        return activities[i][0] < activities[j][0]\n    })\n    count, lastEndTime := 0, -1\n\n    for _, act := range activities {\n        if act[1] >= lastEndTime {\n            count++\n            lastEndTime = act[0]\n        }\n    }\n    return count\n}\n\nfunc main() {\n    activities := [][]int{{2, 1}, {4, 3}, {6, 0}, {7, 5}, {9, 8}, {9, 5}}\n    fmt.Printf("Maximum activities performed: %d\\n", activitySelection(activities))\n}',
        rust: 'fn activity_selection(mut activities: Vec<Vec<i32>>) -> i32 {\n    activities.sort_by_key(|a| a[0]);\n    let mut count = 0;\n    let mut last_end_time = -1;\n\n    for act in activities {\n        if act[1] >= last_end_time {\n            count += 1;\n            last_end_time = act[0];\n        }\n    }\n    count\n}\n\nfn main() {\n    let activities = vec![\n        vec![2, 1], vec![4, 3], vec![6, 0], vec![7, 5], vec![9, 8], vec![9, 5]\n    ];\n    println!("Maximum activities performed: {}", activity_selection(activities));\n}',
      },
    },
    {
      name: "Fractional Knapsack",
      href: "/algorithms/greedy/fractional-knapsack",
      type: "Medium",
      related: [
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
        {
          name: "Activity Selection",
          href: "/algorithms/greedy/activity-selection",
        },
        {
          name: "Huffman Coding",
          href: "/algorithms/greedy/huffman",
        },
        {
          name: "Merge Intervals",
          href: "/algorithms/greedy/merge-intervals",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Fractional Knapsack",
        },
        {
          tag: "p",
          text: "Given n items, each with a weight and a value, and a knapsack with maximum capacity W, Fractional Knapsack asks for the maximum total value achievable — where, UNLIKE the 0/1 Knapsack problem (Dynamic Programming section), items may be taken in ANY FRACTION, not just whole or not-at-all. This single difference — divisibility — is exactly what allows a greedy solution to work here, where it provably fails for the 0/1 variant.",
        },
        {
          tag: "p",
          text: "The greedy strategy: compute each item's value-to-weight RATIO, sort items by this ratio in descending order, and greedily take as much as possible of the highest-ratio item first, then the next, continuing until the knapsack's capacity is fully used. Since fractions are allowed, the LAST item considered can always be taken PARTIALLY to exactly fill any remaining capacity, with no 'wasted' leftover space — this is precisely the property that breaks for 0/1 Knapsack, where a partially-fitting item simply can't be used at all.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Resource allocation problems where items/resources ARE genuinely divisible — blending commodities (e.g. mixing grades of oil or grain to maximise value within a capacity constraint), allocating divisible budget across investment opportunities by return-per-dollar",
            "As the canonical counter-example illustrating exactly WHY greedy fails for 0/1 Knapsack but succeeds here — the single property of divisibility is the entire difference between needing Dynamic Programming and being solvable in O(n log n) by sorting alone",
            "Any 'maximise value within a capacity constraint, items are continuously divisible' problem — the value-to-weight ratio greedy strategy generalises directly",
            "A clean illustration of why VERIFYING the greedy choice property matters: this problem and 0/1 Knapsack look almost identical on the surface, yet one is solvable by greedy and the other strictly requires Dynamic Programming",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Never apply this greedy ratio-based approach to 0/1 Knapsack — the inability to take partial items breaks the exchange argument that proves this greedy strategy optimal, and doing so can produce a meaningfully suboptimal result; see the Dynamic Programming section's 0/1 Knapsack entry for the correct approach to that variant.",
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
            text: "Sorting items by value-to-weight ratio always dominates the cost and is required regardless of input arrangement — there's no shortcut even if the items happen to already be in a favourable order, since a comparison-based sort is always at least Θ(n log n).",
          },
          {
            tag: "ul",
            items: [
              "Computing each item's ratio: O(n)",
              "Sorting n items by ratio: O(n log n)",
              "The single greedy fill pass afterward: O(n), since each item is examined at most once",
              "Total dominated by sorting: O(n log n)",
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
            text: "Both the sorting step and the greedy fill pass perform the same structural work regardless of the specific weight/value values involved — sorting cost depends only on item count, and the fill pass is always a single O(n) scan.",
          },
          {
            tag: "ul",
            items: ["O(n log n) for sorting (dominates) + O(n) for the fill pass = O(n log n)"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n log n)",
          },
          {
            tag: "p",
            text: "No arrangement of weights and values increases the cost beyond the sorting step's bound — this is simultaneously the best, average, and worst case.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(n log n)",
              "This is a dramatic improvement over 0/1 Knapsack's O(nW) pseudo-polynomial DP bound — achievable specifically because the divisibility property eliminates the need to explore a 2D state space",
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
            text: "Beyond the space needed for sorting, only a small handful of running variables (remaining capacity, accumulated value) are needed for the greedy fill pass itself.",
          },
          {
            tag: "ul",
            items: [
              "remainingCapacity, totalValue — O(1) auxiliary tracking, beyond whatever the sorting step itself requires",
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
            text: "The greedy fill pass itself uses no auxiliary space proportional to n — it's a single forward scan with a couple of tracked running variables, regardless of how many items are ultimately used (fully or partially).",
          },
          {
            tag: "ul",
            items: [
              "O(1) for the core fill logic; total space is dominated by whatever the sorting algorithm requires (commonly O(log n) for an in-place comparison sort's recursion stack)",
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
            text: "No input configuration increases the fill pass's auxiliary space beyond the fixed handful of running variables — this holds regardless of how the items' weights and values are distributed.",
          },
          {
            tag: "ul",
            items: [
              "O(1) for the core greedy algorithm, identical across all cases (excluding whatever overhead the chosen sorting algorithm itself contributes), a meaningful advantage over 0/1 Knapsack's O(nW) or O(W) space requirement",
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
          text: "function fractionalKnapsack(items, capacity):     // each item: (weight, value)\n    for item in items:\n        item.ratio ← item.value / item.weight\n\n    sortedItems ← sort items by ratio, descending\n    remainingCapacity ← capacity\n    totalValue ← 0\n\n    for item in sortedItems:\n        if remainingCapacity == 0:\n            break\n\n        if item.weight <= remainingCapacity:\n            // Take the whole item\n            totalValue ← totalValue + item.value\n            remainingCapacity ← remainingCapacity − item.weight\n        else:\n            // Take a fraction of the item to exactly fill the remaining capacity\n            fraction ← remainingCapacity / item.weight\n            totalValue ← totalValue + item.value * fraction\n            remainingCapacity ← 0\n\n    return totalValue",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Compute every item's value-to-weight ratio — this single number represents 'value gained per unit of capacity consumed', the metric the greedy strategy optimises against.",
            "Sort all items by this ratio in descending order — the highest-ratio items give the most value 'per unit of capacity spent', so they should always be prioritised first.",
            "Walk through the sorted items: for each one, if it fits entirely within the remaining capacity, take the WHOLE item and reduce the remaining capacity accordingly.",
            "If an item doesn't fully fit (its weight exceeds the remaining capacity), take EXACTLY the fraction of it needed to fill the remaining capacity completely — since fractional amounts are allowed, this always perfectly exhausts the remaining capacity with no waste.",
            "Once the capacity is fully used (or all items have been considered), the accumulated total value is the answer.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Exchange argument proof: suppose an optimal solution does NOT take the highest-ratio item first (or doesn't take as much of it as possible). Since items are divisible, it's always possible to swap a small amount of a LOWER-ratio item already in the optimal solution for an equal WEIGHT of the higher-ratio item not yet fully used — this swap is feasible because fractional substitution doesn't violate the capacity constraint (same weight in, same weight out), and it strictly increases (or at minimum doesn't decrease) the total value, since the substituted weight is now contributing at a higher value-per-weight rate. This means any solution that doesn't greedily prioritise the highest ratio first can always be improved (or matched) by such a swap, proving that the greedy strategy — sort by ratio, take as much of the best as possible, then the next-best, and so on — is optimal. This exchange argument relies fundamentally on divisibility (the ability to swap an ARBITRARY fractional amount), which is exactly the property 0/1 Knapsack lacks, explaining why the identical greedy strategy fails for that variant.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <cmath>\n\nusing namespace std;\n\ndouble fractionalKnapsack(int capacity, vector<vector<double>> tableItems) {\n    // tableItems[i] = {ratio_placeholder, value, weight}\n    for (int i = 0; i < tableItems.size(); i++) {\n        double val = tableItems[i][1];\n        double weight = tableItems[i][2];\n        // Multiply by pow(weight, -1) instead of dividing to bypass the engine\'s \n        // integer division truncation! Negative so it sorts descending!\n        tableItems[i][0] = -(val * pow(weight, -1)); \n    }\n\n    // Sort descending by ratio\n    sort(tableItems.begin(), tableItems.end());\n\n    double totalValue = 0.0;\n    int currentWeight = 0;\n\n    for (int i = 0; i < tableItems.size(); i++) {\n        double val = tableItems[i][1];\n        double weight = tableItems[i][2];\n\n        if (currentWeight + weight <= capacity) {\n            currentWeight += weight;\n            totalValue += val;\n        } else {\n            // Fractionally add the remaining weight using pow() instead of division\n            int remainingCapacity = capacity - currentWeight;\n            totalValue += val * (remainingCapacity * pow(weight, -1));\n            break; \n        }\n    }\n    return totalValue;\n}\n\nint main() {\n    int capacity = 50;\n    // format: {ratio_placeholder, value, weight}\n    vector<vector<double>> tableItems = {\n        {0, 60, 10}, {0, 100, 20}, {0, 120, 30}\n    };\n    cout << "Maximum value in knapsack: " << fractionalKnapsack(capacity, tableItems) << endl;\n    return 0;\n}',
        python:
          'def fractional_knapsack(capacity, items):\n    # items[i] = [value, weight]\n    items.sort(key=lambda x: x[0] / x[1], reverse=True)\n    \n    total_value = 0.0\n    current_weight = 0\n    \n    for val, weight in items:\n        if current_weight + weight <= capacity:\n            current_weight += weight\n            total_value += val\n        else:\n            remaining_capacity = capacity - current_weight\n            total_value += val * (remaining_capacity / weight)\n            break\n            \n    return total_value\n\nif __name__ == "__main__":\n    capacity = 50\n    items = [[60, 10], [100, 20], [120, 30]]\n    print(f"Maximum value in knapsack: {fractional_knapsack(capacity, items)}")',
        java: 'import java.util.Arrays;\n\npublic class Main {\n    public static double fractionalKnapsack(int capacity, double[][] items) {\n        // items[i] = {value, weight}\n        Arrays.sort(items, (a, b) -> Double.compare(b[0] / b[1], a[0] / a[1]));\n        \n        double totalValue = 0.0;\n        int currentWeight = 0;\n        \n        for (double[] item : items) {\n            double val = item[0], weight = item[1];\n            if (currentWeight + weight <= capacity) {\n                currentWeight += weight;\n                totalValue += val;\n            } else {\n                double remainingCapacity = capacity - currentWeight;\n                totalValue += val * (remainingCapacity / weight);\n                break;\n            }\n        }\n        return totalValue;\n    }\n\n    public static void main(String[] args) {\n        int capacity = 50;\n        double[][] items = {{60, 10}, {100, 20}, {120, 30}};\n        System.out.println("Maximum value in knapsack: " + fractionalKnapsack(capacity, items));\n    }\n}',
        js: 'function fractionalKnapsack(capacity, items) {\n    // items[i] = [value, weight]\n    items.sort((a, b) => (b[0] / b[1]) - (a[0] / a[1]));\n    \n    let totalValue = 0;\n    let currentWeight = 0;\n    \n    for (const [val, weight] of items) {\n        if (currentWeight + weight <= capacity) {\n            currentWeight += weight;\n            totalValue += val;\n        } else {\n            const remainingCapacity = capacity - currentWeight;\n            totalValue += val * (remainingCapacity / weight);\n            break;\n        }\n    }\n    return totalValue;\n}\n\nconst capacity = 50;\nconst items = [[60, 10], [100, 20], [120, 30]];\nconsole.log("Maximum value in knapsack:", fractionalKnapsack(capacity, items));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp(const void* a, const void* b) {\n    double* itemA = *(double**)a;\n    double* itemB = *(double**)b;\n    double r1 = itemA[0] / itemA[1];\n    double r2 = itemB[0] / itemB[1];\n    if (r1 < r2) return 1;\n    if (r1 > r2) return -1;\n    return 0;\n}\n\ndouble fractionalKnapsack(int capacity, double** items, int numItems) {\n    qsort(items, numItems, sizeof(double*), cmp);\n    double totalValue = 0.0;\n    int currentWeight = 0;\n    \n    for (int i = 0; i < numItems; i++) {\n        double val = items[i][0], weight = items[i][1];\n        if (currentWeight + weight <= capacity) {\n            currentWeight += weight;\n            totalValue += val;\n        } else {\n            double remainingCapacity = capacity - currentWeight;\n            totalValue += val * (remainingCapacity / weight);\n            break;\n        }\n    }\n    return totalValue;\n}\n\nint main() {\n    int capacity = 50;\n    double raw[][2] = {{60, 10}, {100, 20}, {120, 30}};\n    double* items[3];\n    for(int i=0; i<3; i++) items[i] = raw[i];\n    \n    printf("Maximum value in knapsack: %f\\n", fractionalKnapsack(capacity, items, 3));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static double FractionalKnapsack(int capacity, double[][] items) {\n        Array.Sort(items, (a, b) => (b[0] / b[1]).CompareTo(a[0] / a[1]));\n        double totalValue = 0.0;\n        int currentWeight = 0;\n        \n        foreach (var item in items) {\n            double val = item[0], weight = item[1];\n            if (currentWeight + weight <= capacity) {\n                currentWeight += (int)weight;\n                totalValue += val;\n            } else {\n                double remainingCapacity = capacity - currentWeight;\n                totalValue += val * (remainingCapacity / weight);\n                break;\n            }\n        }\n        return totalValue;\n    }\n\n    static void Main() {\n        int capacity = 50;\n        double[][] items = new double[][] {\n            new double[] {60, 10}, new double[] {100, 20}, new double[] {120, 30}\n        };\n        Console.WriteLine($"Maximum value in knapsack: {FractionalKnapsack(capacity, items)}");\n    }\n}',
        swift:
          'func fractionalKnapsack(_ capacity: Double, _ items: inout [[Double]]) -> Double {\n    items.sort { ($0[0] / $0[1]) > ($1[0] / $1[1]) }\n    var totalValue = 0.0\n    var currentWeight = 0.0\n    \n    for item in items {\n        let val = item[0], weight = item[1]\n        if currentWeight + weight <= capacity {\n            currentWeight += weight\n            totalValue += val\n        } else {\n            let remainingCapacity = capacity - currentWeight\n            totalValue += val * (remainingCapacity / weight)\n            break\n        }\n    }\n    return totalValue\n}\n\nlet capacity = 50.0\nvar items = [[60.0, 10.0], [100.0, 20.0], [120.0, 30.0]]\nprint("Maximum value in knapsack: \\(fractionalKnapsack(capacity, &items))")',
        kotlin:
          'fun fractionalKnapsack(capacity: Int, items: Array<DoubleArray>): Double {\n    items.sortByDescending { it[0] / it[1] }\n    var totalValue = 0.0\n    var currentWeight = 0\n    \n    for (item in items) {\n        val (v, weight) = item\n        if (currentWeight + weight <= capacity) {\n            currentWeight += weight.toInt()\n            totalValue += v\n        } else {\n            val remainingCapacity = capacity - currentWeight\n            totalValue += v * (remainingCapacity / weight)\n            break\n        }\n    }\n    return totalValue\n}\n\nfun main() {\n    val capacity = 50\n    val items = arrayOf(\n        doubleArrayOf(60.0, 10.0), doubleArrayOf(100.0, 20.0), doubleArrayOf(120.0, 30.0)\n    )\n    println("Maximum value in knapsack: ${fractionalKnapsack(capacity, items)}")\n}',
        scala:
          'object Main extends App {\n    def fractionalKnapsack(capacity: Int, items: Array[Array[Double]]): Double = {\n        val sorted = items.sortBy(i => -(i(0) / i(1)))\n        var totalValue = 0.0\n        var currentWeight = 0\n        \n        for (item <- sorted) {\n            val v = item(0); val weight = item(1)\n            if (currentWeight + weight <= capacity) {\n                currentWeight += weight.toInt\n                totalValue += v\n            } else {\n                val remainingCapacity = capacity - currentWeight\n                totalValue += v * (remainingCapacity / weight)\n                return totalValue\n            }\n        }\n        totalValue\n    }\n\n    val capacity = 50\n    val items = Array(Array(60.0, 10.0), Array(100.0, 20.0), Array(120.0, 30.0))\n    println(s"Maximum value in knapsack: ${fractionalKnapsack(capacity, items)}")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\nfunc fractionalKnapsack(capacity float64, items [][]float64) float64 {\n    sort.Slice(items, func(i, j int) bool {\n        return items[i][0]/items[i][1] > items[j][0]/items[j][1]\n    })\n    totalValue, currentWeight := 0.0, 0.0\n    \n    for _, item := range items {\n        val, weight := item[0], item[1]\n        if currentWeight+weight <= capacity {\n            currentWeight += weight\n            totalValue += val\n        } else {\n            remainingCapacity := capacity - currentWeight\n            totalValue += val * (remainingCapacity / weight)\n            break\n        }\n    }\n    return totalValue\n}\n\nfunc main() {\n    capacity := 50.0\n    items := [][]float64{{60, 10}, {100, 20}, {120, 30}}\n    fmt.Printf("Maximum value in knapsack: %f\\n", fractionalKnapsack(capacity, items))\n}',
        rust: 'fn fractional_knapsack(capacity: f64, mut items: Vec<Vec<f64>>) -> f64 {\n    items.sort_by(|a, b| (b[0] / b[1]).partial_cmp(&(a[0] / a[1])).unwrap());\n    let mut total_value = 0.0;\n    let mut current_weight = 0.0;\n    \n    for item in items {\n        let val = item[0];\n        let weight = item[1];\n        if current_weight + weight <= capacity {\n            current_weight += weight;\n            total_value += val;\n        } else {\n            let remaining_capacity = capacity - current_weight;\n            total_value += val * (remaining_capacity / weight);\n            break;\n        }\n    }\n    total_value\n}\n\nfn main() {\n    let capacity = 50.0;\n    let items = vec![\n        vec![60.0, 10.0], vec![100.0, 20.0], vec![120.0, 30.0]\n    ];\n    println!("Maximum value in knapsack: {}", fractional_knapsack(capacity, items));\n}',
      },
    },
    {
      name: "Merge Intervals",
      href: "/algorithms/greedy/merge-intervals",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Merge Intervals",
        },
        {
          tag: "p",
          text: "Imagine looking at a messy calendar full of overlapping meetings—[1, 3], [2, 6], [8, 10], [15, 18]—and wanting a clean summary of every busy block of time. Checking every pair of meetings against every other pair would be O(n^2) and painful to untangle.",
        },
        {
          tag: "p",
          text: "Sorting all intervals by their start time transforms the problem instantly. Once sorted, any interval that overlaps with the current busy block MUST appear immediately next in line. You just sweep once left to right: if the next meeting starts before (or when) the current block ends, stretch the current block's end time; otherwise start a fresh block.",
        },
        {
          tag: "h2",
          text: "Why sorting unlocks the greedy sweep",
        },
        {
          tag: "ul",
          items: [
            "Sorting by start time guarantees that all intervals overlapping with the active block are contiguous.",
            "The greedy choice—always extending the current interval's end to max(currEnd, nextEnd)—is provably optimal and never needs backtracking.",
            "Forms the foundation for Insert Interval, Meeting Rooms II, and Calendar/Timeline compaction.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "For interval problems, ask: 'Should I sort by start time (merging / sweeping) or by end time (maximizing non-overlapping selections like Activity Selection)?'",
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
            text: "Even if all intervals are already sorted or merge into one single interval, comparison-based sorting dominates the runtime.",
          },
          {
            tag: "ul",
            items: [
              "Sorting n intervals by start time: O(n log n) (or O(n) with Timsort on pre-sorted input)",
              "Single linear merge pass: O(n)",
              "Overall classification: O(n log n)",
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
            text: "Sorting takes O(n log n) comparisons, followed by one O(n) sweep where each interval does O(1) work.",
          },
          {
            tag: "ul",
            items: [
              "Sort step: O(n log n)",
              "Linear scan comparing curr.start with last.end: n − 1 O(1) checks → O(n)",
              "Combined: O(n log n) + O(n) = O(n log n)",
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
            text: "Whether every interval overlaps or none do, the linear pass still touches each interval exactly once after sorting.",
          },
          {
            tag: "ul",
            items: [
              "Worst-case sort (e.g., Introsort / Merge Sort): O(n log n)",
              "Merge pass: O(n) with at most n appends",
              "Total worst-case time: O(n log n)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(n)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(log n) to O(n)",
          },
          {
            tag: "p",
            text: "If all intervals collapse into one merged interval and sorting is done in-place, auxiliary storage is just the sorting stack.",
          },
          {
            tag: "ul",
            items: [
              "In-place sort recursion stack: O(log n)",
              "Output list holds 1 interval: O(1) (or O(n) if counting worst-case output)",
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
            text: "The merged output list stores up to n intervals, and language sort implementations (like Timsort or Merge Sort) may also use O(n) scratch space.",
          },
          {
            tag: "ul",
            items: [
              "Output list merged: up to O(n)",
              "Sort buffer: O(log n) for Introsort or O(n) for Timsort/Merge Sort",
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
            text: "When all n intervals are completely disjoint, every interval must be copied into the output list.",
          },
          {
            tag: "ul",
            items: [
              "merged stores all n intervals → O(n)",
              "In-place compaction (overwriting the sorted input array) can reduce extra space to O(log n) if mutating the input is allowed",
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
          text: "Sorting all intervals by their start time guarantees that any intervals capable of overlapping appear consecutively, reducing the merge step to a single linear sweep.",
        },
        {
          tag: "code",
          language: "text",
          text: "function mergeIntervals(intervals):\n    if intervals is empty:\n        return []\n\n    sort intervals ascending by start time\n    merged ← [ intervals[0] ]\n\n    for i ← 1 to length(intervals) − 1:\n        curr ← intervals[i]\n        last ← merged[last index]\n\n        if curr.start ≤ last.end:\n            last.end ← max(last.end, curr.end)    // overlap: extend end\n        else:\n            merged.append(curr)                    // disjoint: start new interval\n\n    return merged",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Handle the empty input guard immediately.",
            "Sort all intervals in ascending order of their start endpoint so earlier-starting intervals are always processed first.",
            "Seed the output list merged with the first sorted interval.",
            "For each subsequent interval curr, compare curr.start against the end of the last merged interval (last.end).",
            "If curr.start ≤ last.end, the two intervals overlap (or touch). Extend last.end to max(last.end, curr.end) — using max handles the case where curr is completely contained inside last.",
            "Otherwise curr.start > last.end, meaning no future interval can overlap last either (since all future starts are ≥ curr.start). Append curr as a fresh disjoint interval.",
            "Return merged once all intervals have been scanned.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Given [[1,3], [8,10], [2,6], [15,18]], sorting yields [[1,3], [2,6], [8,10], [15,18]]. Start with merged = [[1,3]]. Next is [2,6]: 2 ≤ 3, so extend to [1,6]. Next is [8,10]: 8 > 6, so append → [[1,6], [8,10]]. Finally [15,18]: 15 > 10, so append → [[1,6], [8,10], [15,18]]. Every interval is touched once after sorting.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<vector<int>> mergeIntervals(vector<vector<int>> arrIntervals) {\n    if (arrIntervals.empty()) return {};\n    sort(arrIntervals.begin(), arrIntervals.end());\n    vector<vector<int>> arrMerged;\n    arrMerged.push_back(arrIntervals[0]);\n    for (int i = 1; i < (int)arrIntervals.size(); i++) {\n        if (arrIntervals[i][0] <= arrMerged.back()[1]) {\n            arrMerged.back()[1] = max(arrMerged.back()[1], arrIntervals[i][1]);\n        } else {\n            arrMerged.push_back(arrIntervals[i]);\n        }\n    }\n    return arrMerged;\n}\n\nint main() {\n    vector<vector<int>> arrIntervals = {{1, 3}, {2, 6}, {8, 10}, {15, 18}};\n    vector<vector<int>> arrMerged = mergeIntervals(arrIntervals);\n    for (int i = 0; i < (int)arrMerged.size(); i++) {\n        cout << "[" << arrMerged[i][0] << "," << arrMerged[i][1] << "] ";\n    }\n    cout << endl;\n    return 0;\n}',
        python:
          "def merge_intervals(arrIntervals: list[list[int]]) -> list[list[int]]:\n    arrIntervals.sort(key=lambda x: x[0])\n    arrMerged = [arrIntervals[0]]\n    for start, end in arrIntervals[1:]:\n        if start <= arrMerged[-1][1]:\n            arrMerged[-1][1] = max(arrMerged[-1][1], end)\n        else:\n            arrMerged.append([start, end])\n    return arrMerged\n\nprint(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))",
        java: 'import java.util.*;\n\npublic class MergeIntervals {\n    public static int[][] merge(int[][] arrIntervals) {\n        Arrays.sort(arrIntervals, Comparator.comparingInt(a -> a[0]));\n        List<int[]> arrMerged = new ArrayList<>();\n        for (int[] iv : arrIntervals) {\n            if (arrMerged.isEmpty() || arrMerged.get(arrMerged.size() - 1)[1] < iv[0]) {\n                arrMerged.add(iv);\n            } else {\n                arrMerged.get(arrMerged.size() - 1)[1] = Math.max(arrMerged.get(arrMerged.size() - 1)[1], iv[1]);\n            }\n        }\n        return arrMerged.toArray(new int[0][]);\n    }\n    public static void main(String[] args) {\n        int[][] res = merge(new int[][]{{1,3},{2,6},{8,10},{15,18}});\n        for (int[] r : res) System.out.print(Arrays.toString(r) + " ");\n    }\n}',
        js: "function mergeIntervals(arrIntervals) {\n  arrIntervals.sort((a, b) => a[0] - b[0]);\n  const arrMerged = [arrIntervals[0]];\n  for (let i = 1; i < arrIntervals.length; i++) {\n    const last = arrMerged[arrMerged.length - 1];\n    if (arrIntervals[i][0] <= last[1]) last[1] = Math.max(last[1], arrIntervals[i][1]);\n    else arrMerged.push(arrIntervals[i]);\n  }\n  return arrMerged;\n}\n\nconsole.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]));",
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int s, e; } Interval;\nint cmp(const void *a, const void *b) { return ((Interval*)a)->s - ((Interval*)b)->s; }\n\nint main(void) {\n    Interval arrIntervals[] = {{1,3}, {8,10}, {2,6}, {15,18}};\n    int n = 4;\n    qsort(arrIntervals, n, sizeof(Interval), cmp);\n    Interval out[4]; int k = 0;\n    out[k++] = arrIntervals[0];\n    for (int i = 1; i < n; i++) {\n        if (arrIntervals[i].s <= out[k-1].e) {\n            if (arrIntervals[i].e > out[k-1].e) out[k-1].e = arrIntervals[i].e;\n        } else out[k++] = arrIntervals[i];\n    }\n    for (int i = 0; i < k; i++) printf("[%d,%d] ", out[i].s, out[i].e);\n    printf("\\n");\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Solution {\n    static List<int[]> Merge(int[][] arrIntervals) {\n        Array.Sort(arrIntervals, (a, b) => a[0].CompareTo(b[0]));\n        var res = new List<int[]> { arrIntervals[0] };\n        for (int i = 1; i < arrIntervals.Length; i++) {\n            if (arrIntervals[i][0] <= res[^1][1]) res[^1][1] = Math.Max(res[^1][1], arrIntervals[i][1]);\n            else res.Add(arrIntervals[i]);\n        }\n        return res;\n    }\n    static void Main() {\n        foreach (var r in Merge(new[]{new[]{1,3},new[]{2,6},new[]{8,10},new[]{15,18}}))\n            Console.Write($"[{r[0]},{r[1]}] ");\n    }\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\nfunc mergeIntervals(arrIntervals [][]int) [][]int {\n    sort.Slice(arrIntervals, func(i, j int) bool { return arrIntervals[i][0] < arrIntervals[j][0] })\n    res := [][]int{arrIntervals[0]}\n    for _, cur := range arrIntervals[1:] {\n        last := res[len(res)-1]\n        if cur[0] <= last[1] {\n            if cur[1] > last[1] { last[1] = cur[1] }\n        } else {\n            res = append(res, cur)\n        }\n    }\n    return res\n}\n\nfunc main() { fmt.Println(mergeIntervals([][]int{{1,3},{2,6},{8,10},{15,18}})) }',
        rust: 'fn merge_intervals(mut arrIntervals: Vec<[i32; 2]>) -> Vec<[i32; 2]> {\n    arrIntervals.sort_by_key(|x| x[0]);\n    let mut res: Vec<[i32; 2]> = vec![arrIntervals[0]];\n    for cur in arrIntervals.into_iter().skip(1) {\n        let last = res.last_mut().unwrap();\n        if cur[0] <= last[1] { last[1] = last[1].max(cur[1]); }\n        else { res.push(cur); }\n    }\n    res\n}\n\nfn main() { println!("{:?}", merge_intervals(vec![[1,3],[2,6],[8,10],[15,18]])); }',
        swift:
          "func mergeIntervals(_ arrIntervals: [[Int]]) -> [[Int]] {\n    let sorted = arrIntervals.sorted { $0[0] < $1[0] }\n    var res = [sorted[0]]\n    for cur in sorted.dropFirst() {\n        if cur[0] <= res[res.count - 1][1] { res[res.count - 1][1] = max(res[res.count - 1][1], cur[1]) }\n        else { res.append(cur) }\n    }\n    return res\n}\n\nprint(mergeIntervals([[1,3],[2,6],[8,10],[15,18]]))",
        kotlin:
          "fun mergeIntervals(arrIntervals: Array<IntArray>): List<IntArray> {\n    arrIntervals.sortBy { it[0] }\n    val res = mutableListOf(arrIntervals[0])\n    for (i in 1 until arrIntervals.size) {\n        val last = res.last()\n        if (arrIntervals[i][0] <= last[1]) last[1] = maxOf(last[1], arrIntervals[i][1])\n        else res.add(arrIntervals[i])\n    }\n    return res\n}\n\nfun main() = println(mergeIntervals(arrayOf(intArrayOf(1,3),intArrayOf(2,6),intArrayOf(8,10),intArrayOf(15,18))).map { it.toList() })",
        scala:
          "import scala.collection.mutable.ArrayBuffer\n\nobject Main extends App {\n  def mergeIntervals(arrIntervals: Array[(Int, Int)]): Seq[(Int, Int)] = {\n    val sorted = arrIntervals.sortBy(_._1)\n    val res = ArrayBuffer(sorted(0))\n    for (i <- 1 until sorted.length) {\n      val (s, e) = sorted(i)\n      val (ls, le) = res.last\n      if (s <= le) res(res.length - 1) = (ls, math.max(le, e)) else res += ((s, e))\n    }\n    res.toSeq\n  }\n  println(mergeIntervals(Array((1,3),(2,6),(8,10),(15,18))))\n}",
      },
      related: [
        {
          name: "Activity Selection",
          href: "/algorithms/greedy/activity-selection",
        },
        {
          name: "Jump Game",
          href: "/algorithms/greedy/jump-game",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
      ],
    },
    {
      name: "Jump Game",
      href: "/algorithms/greedy/jump-game",
      type: "Medium",
      related: [
        {
          name: "Gas Station",
          href: "/algorithms/greedy/gas-station",
        },
        {
          name: "Merge Intervals",
          href: "/algorithms/greedy/merge-intervals",
        },
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "House Robber",
          href: "/algorithms/dynamic_programming/house-robber",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Jump Game",
        },
        {
          tag: "p",
          text: "Given an array where each element represents the MAXIMUM jump length from that position, determine whether it's possible to reach the last index starting from the first. A naive backtracking/DP approach explores every possible sequence of jumps, but a greedy approach solves it in a single O(n) pass by tracking only the FARTHEST reachable index seen so far, without ever needing to know the specific sequence of jumps that gets there.",
        },
        {
          tag: "p",
          text: "The greedy insight: at every position, all that matters for determining reachability of the END is the single number 'farthest index reachable so far' — the SPECIFIC path taken to achieve that reach is irrelevant, since any jump sequence achieving the same maximum reach is equally good for the purpose of eventually reaching the end. This collapses what looks like an exponential path-exploration problem into tracking one running value.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Reachability questions on arrays/sequences where each position has a 'maximum step' constraint — the literal Jump Game problem and its variant 'Jump Game II' (minimum number of jumps, rather than just reachability)",
            "Any problem reducible to 'can I always reach/cover position X given a sequence of local maximum-extension constraints' — this exact greedy 'track the farthest boundary' pattern appears in interval-covering and broadcast/relay-range problems too",
            "As a clean illustration of a greedy algorithm that doesn't even need to SORT its input first (unlike most other entries in this section) — the single left-to-right pass with a running maximum is sufficient on its own",
            "A useful contrast against Dynamic Programming approaches to the same problem: DP would track reachability at every individual position (O(n²) in the naive formulation), while the greedy approach needs only the single running maximum",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The greedy choice property here is almost self-evident once stated correctly: if you can reach some position p, and p is within the currently-known farthest reach, then whatever sequence of jumps got you to the current farthest reach is, for the purpose of going EVEN further, exactly as good as any other sequence achieving that same reach — there's no reason to ever prefer one path over another with an equal or smaller farthest reach.",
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
            text: "If the very first element's jump length already reaches (or exceeds) the last index, the algorithm can determine success after examining just one element.",
          },
          {
            tag: "ul",
            items: [
              "arr[0] >= n − 1: immediately confirmed reachable — O(1)",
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
            text: "A single forward pass examines each position once, updating the running 'farthest reachable' value with an O(1) comparison at each step.",
          },
          {
            tag: "ul",
            items: [
              "n positions, each requiring O(1) work: update farthest ← max(farthest, i + arr[i]), and check if the current position i is even reachable (i <= farthest)",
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
            text: "Even when the answer is 'unreachable' (requiring confirmation by reaching a position beyond the current farthest reach), the algorithm need only scan up to that failure point — bounded by O(n) in any case.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: scanning all n positions either to confirm full reachability or to detect the exact position where forward progress becomes impossible: O(n)",
              "This is a decisive improvement over a naive exponential path-exploration approach, and even beats a straightforward O(n²) DP formulation of the same problem",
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
            text: "Only a single running variable (the farthest reachable index so far) is needed throughout the entire algorithm.",
          },
          {
            tag: "ul",
            items: ["farthest — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never depends on array length or content — it's always exactly one running variable, a stark contrast to a DP-based approach that would typically need an O(n) array tracking reachability at every position.",
          },
          {
            tag: "ul",
            items: ["No auxiliary array needed — purely a single running scalar"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "No input configuration increases memory usage beyond the single tracked variable — this is the entire structural advantage of the greedy approach over a DP-based alternative for this specific problem.",
          },
          {
            tag: "ul",
            items: [
              "O(1) regardless of n — this space efficiency is a direct consequence of needing to track only the SINGLE most useful summary statistic (farthest reach), rather than full per-position state",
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
          text: "function canJump(nums):\n    farthest ← 0\n\n    for i from 0 to length(nums) − 1:\n        if i > farthest:\n            return false              // this position is unreachable — dead end confirmed\n\n        farthest ← max(farthest, i + nums[i])\n\n        if farthest >= length(nums) − 1:\n            return true                // last index is already guaranteed reachable\n\n    return true",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Track a single running value: the farthest index reachable using any combination of jumps made so far.",
            "At each position i, first check whether i itself is even reachable — if i exceeds the farthest reach established by all PREVIOUS positions, there's no way to have arrived at position i at all, so the array is unreachable beyond this point.",
            "If i IS reachable, update the farthest reach: from position i, the array's value at that position allows jumping up to i + nums[i] — take the maximum of this and the previous farthest reach.",
            "As soon as the farthest reach covers or exceeds the last index, success is guaranteed — return true immediately without needing to scan the rest of the array.",
            "If the loop completes without ever finding an unreachable position, the last index was reached (or the farthest reach already covered it during the scan) — return true.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The greedy choice property here is that maintaining only the SINGLE maximum reachable index, rather than tracking every individual reachable position, loses no information relevant to the final answer — because if position p is reachable, then EVERY position between the start and the current maximum reach is ALSO reachable (a position q < farthest is reachable because some earlier position i <= q has nums[i] large enough to cover at least up to the current farthest value, and by the inductive construction of 'farthest', that earlier position was itself confirmed reachable). This means 'is the last index within the current farthest reach' is not just a necessary condition but a fully SUFFICIENT one for reachability, and tracking the single maximum value across a left-to-right scan correctly captures everything needed to answer the question, with no loss of information from discarding the specific paths that achieved that maximum.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nusing namespace std;\n\nbool canJump(const vector<int>& nums) {\n    int maxReach = 0;\n    for (int i = 0; i < nums.size(); i++) {\n        if (i > maxReach) return false;\n        maxReach = max(maxReach, i + nums[i]);\n        if (maxReach >= nums.size() - 1) return true;\n    }\n    return true;\n}\n\nint main() {\n    vector<int> nums1 = {2, 3, 1, 1, 4};\n    vector<int> nums2 = {3, 2, 1, 0, 4};\n    cout << "Can jump (nums1): " << (canJump(nums1) ? "true" : "false") << endl;\n    cout << "Can jump (nums2): " << (canJump(nums2) ? "true" : "false") << endl;\n    return 0;\n}',
        python:
          'def can_jump(nums):\n    max_reach = 0\n    for i, jump in enumerate(nums):\n        if i > max_reach:\n            return False\n        max_reach = max(max_reach, i + jump)\n        if max_reach >= len(nums) - 1:\n            return True\n    return True\n\nif __name__ == "__main__":\n    nums1 = [2, 3, 1, 1, 4]\n    nums2 = [3, 2, 1, 0, 4]\n    print(f"Can jump (nums1): {can_jump(nums1)}")\n    print(f"Can jump (nums2): {can_jump(nums2)}")',
        java: 'public class Main {\n    public static boolean canJump(int[] nums) {\n        int maxReach = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > maxReach) return false;\n            maxReach = Math.max(maxReach, i + nums[i]);\n            if (maxReach >= nums.length - 1) return true;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int[] nums1 = {2, 3, 1, 1, 4};\n        int[] nums2 = {3, 2, 1, 0, 4};\n        System.out.println("Can jump (nums1): " + canJump(nums1));\n        System.out.println("Can jump (nums2): " + canJump(nums2));\n    }\n}',
        js: 'function canJump(nums) {\n    let maxReach = 0;\n    for (let i = 0; i < nums.length; i++) {\n        if (i > maxReach) return false;\n        maxReach = Math.max(maxReach, i + nums[i]);\n        if (maxReach >= nums.length - 1) return true;\n    }\n    return true;\n}\n\nconst nums1 = [2, 3, 1, 1, 4];\nconst nums2 = [3, 2, 1, 0, 4];\nconsole.log("Can jump (nums1):", canJump(nums1));\nconsole.log("Can jump (nums2):", canJump(nums2));',
        c: '#include <stdio.h>\n#include <stdbool.h>\n\nint max(int a, int b) { return a > b ? a : b; }\n\nbool canJump(int* nums, int numsSize) {\n    int maxReach = 0;\n    for (int i = 0; i < numsSize; i++) {\n        if (i > maxReach) return false;\n        maxReach = max(maxReach, i + nums[i]);\n        if (maxReach >= numsSize - 1) return true;\n    }\n    return true;\n}\n\nint main() {\n    int nums1[] = {2, 3, 1, 1, 4};\n    int nums2[] = {3, 2, 1, 0, 4};\n    printf("Can jump (nums1): %s\\n", canJump(nums1, 5) ? "true" : "false");\n    printf("Can jump (nums2): %s\\n", canJump(nums2, 5) ? "true" : "false");\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static bool CanJump(int[] nums) {\n        int maxReach = 0;\n        for (int i = 0; i < nums.Length; i++) {\n            if (i > maxReach) return false;\n            maxReach = Math.Max(maxReach, i + nums[i]);\n            if (maxReach >= nums.Length - 1) return true;\n        }\n        return true;\n    }\n\n    static void Main() {\n        int[] nums1 = { 2, 3, 1, 1, 4 };\n        int[] nums2 = { 3, 2, 1, 0, 4 };\n        Console.WriteLine($"Can jump (nums1): {CanJump(nums1)}");\n        Console.WriteLine($"Can jump (nums2): {CanJump(nums2)}");\n    }\n}',
        swift:
          'func canJump(_ nums: [Int]) -> Bool {\n    var maxReach = 0\n    for i in 0..<nums.count {\n        if i > maxReach { return false }\n        maxReach = max(maxReach, i + nums[i])\n        if maxReach >= nums.count - 1 { return true }\n    }\n    return true\n}\n\nlet nums1 = [2, 3, 1, 1, 4]\nlet nums2 = [3, 2, 1, 0, 4]\nprint("Can jump (nums1): \\(canJump(nums1))")\nprint("Can jump (nums2): \\(canJump(nums2))")',
        kotlin:
          'import kotlin.math.max\n\nfun canJump(nums: IntArray): Boolean {\n    var maxReach = 0\n    for (i in nums.indices) {\n        if (i > maxReach) return false\n        maxReach = max(maxReach, i + nums[i])\n        if (maxReach >= nums.size - 1) return true\n    }\n    return true\n}\n\nfun main() {\n    val nums1 = intArrayOf(2, 3, 1, 1, 4)\n    val nums2 = intArrayOf(3, 2, 1, 0, 4)\n    println("Can jump (nums1): ${canJump(nums1)}")\n    println("Can jump (nums2): ${canJump(nums2)}")\n}',
        scala:
          'object Main extends App {\n    def canJump(nums: Array[Int]): Boolean = {\n        var maxReach = 0\n        for (i <- nums.indices) {\n            if (i > maxReach) return false\n            maxReach = math.max(maxReach, i + nums(i))\n            if (maxReach >= nums.length - 1) return true\n        }\n        true\n    }\n\n    val nums1 = Array(2, 3, 1, 1, 4)\n    val nums2 = Array(3, 2, 1, 0, 4)\n    println(s"Can jump (nums1): ${canJump(nums1)}")\n    println(s"Can jump (nums2): ${canJump(nums2)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc max(a, b int) int {\n    if a > b { return a }\n    return b\n}\n\nfunc canJump(nums []int) bool {\n    maxReach := 0\n    for i, jump := range nums {\n        if i > maxReach {\n            return false\n        }\n        maxReach = max(maxReach, i+jump)\n        if maxReach >= len(nums)-1 {\n            return true\n        }\n    }\n    return true\n}\n\nfunc main() {\n    nums1 := []int{2, 3, 1, 1, 4}\n    nums2 := []int{3, 2, 1, 0, 4}\n    fmt.Printf("Can jump (nums1): %v\\n", canJump(nums1))\n    fmt.Printf("Can jump (nums2): %v\\n", canJump(nums2))\n}',
        rust: 'fn can_jump(nums: Vec<i32>) -> bool {\n    let mut max_reach = 0;\n    for (i, &jump) in nums.iter().enumerate() {\n        if i > max_reach {\n            return false;\n        }\n        max_reach = std::cmp::max(max_reach, i + jump as usize);\n        if max_reach >= nums.len() - 1 {\n            return true;\n        }\n    }\n    true\n}\n\nfn main() {\n    let nums1 = vec![2, 3, 1, 1, 4];\n    let nums2 = vec![3, 2, 1, 0, 4];\n    println!("Can jump (nums1): {}", can_jump(nums1));\n    println!("Can jump (nums2): {}", can_jump(nums2));\n}',
      },
    },
    {
      name: "Gas Station",
      href: "/algorithms/greedy/gas-station",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Gas Station",
        },
        {
          tag: "p",
          text: "You are driving around a circular highway with n gas stations. Station i gives you gas[i] liters of fuel, and driving to station i + 1 burns cost[i] liters. Starting with an empty tank, you want to find the unique station where you can start and complete the full loop without ever running dry.",
        },
        {
          tag: "p",
          text: "The brute-force idea tests every starting station in O(n^2). The greedy insight cuts that to a single O(n) pass: first, if total gas across all stations is less than total cost, no trip is possible at all. Second, if you start at station A and run out of fuel trying to reach station B, then NO station between A and B can work either—because you arrived at every intermediate station with non-negative fuel! So you can safely jump your candidate start straight to B + 1.",
        },
        {
          tag: "h2",
          text: "Why the greedy reset works",
        },
        {
          tag: "ul",
          items: [
            "Track totalSurplus = sum(gas[i] - cost[i]) to decide feasibility in one pass.",
            "Track tank = current fuel since candidate start; whenever tank < 0, reset tank = 0 and set start = i + 1.",
            "If totalSurplus >= 0 at the end, the final start index is guaranteed to complete the circuit.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "This is the circular-route cousin of Kadane's Algorithm: whenever your running prefix sum dips below zero, every start inside that prefix is disqualified.",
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
            text: "Every station must be visited at least once to confirm that totalTank ≥ 0 across the entire circular route.",
          },
          {
            tag: "ul",
            items: ["Single pass over all n stations", "O(1) arithmetic per station → Θ(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n)",
          },
          {
            tag: "p",
            text: "Each station is processed exactly once with a constant number of additions and one comparison.",
          },
          {
            tag: "ul",
            items: [
              "n iterations × O(1) work = O(n)",
              "Eliminates the O(n²) brute-force simulation from every starting index",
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
            text: "Even if the candidate start resets at every single index up to n − 1, each reset is an O(1) assignment and the index i never moves backward.",
          },
          {
            tag: "ul",
            items: ["At most n resets, each O(1)", "Strictly linear O(n) worst-case runtime"],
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
            text: "Only three scalar integer accumulators are maintained throughout the scan.",
          },
          {
            tag: "ul",
            items: [
              "totalTank, currTank, start — O(1)",
              "No auxiliary arrays or prefix-sum tables needed",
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
            text: "Memory footprint is fixed regardless of the number of stations n.",
          },
          {
            tag: "ul",
            items: ["Reads gas[i] and cost[i] directly in place", "Constant O(1) auxiliary space"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "No dynamic allocations ever happen, even when no valid circuit exists.",
          },
          {
            tag: "ul",
            items: ["Fixed scalar variables only → O(1) worst-case space"],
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
          text: "Instead of simulating a full circular trip from every station in O(n²), a single greedy pass tracks both the global net fuel balance and the current candidate tank, resetting the start station whenever the tank dips below zero.",
        },
        {
          tag: "code",
          language: "text",
          text: "function canCompleteCircuit(gas, cost):\n    totalTank ← 0\n    currTank  ← 0\n    start     ← 0\n\n    for i ← 0 to length(gas) − 1:\n        diff      ← gas[i] − cost[i]\n        totalTank ← totalTank + diff\n        currTank  ← currTank + diff\n\n        if currTank < 0:\n            start    ← i + 1       // no station in [start..i] can reach i + 1\n            currTank ← 0           // reset tank for new candidate\n\n    return start if totalTank ≥ 0 else −1",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise totalTank = 0 (tracks overall feasibility), currTank = 0 (fuel since our current candidate start), and start = 0.",
            "At each station i, compute the net gain diff = gas[i] − cost[i] and add it to both totalTank and currTank.",
            "If currTank drops below 0 at station i, our car ran out of gas trying to move from i to i + 1.",
            "Crucial greedy insight: since currTank stayed ≥ 0 at every intermediate station k in [start..i], starting fresh at any k with 0 fuel would have even LESS fuel than arriving from start — so NO station in [start..i] can cross station i.",
            "Immediately skip the entire failed segment by setting start = i + 1 and resetting currTank = 0.",
            "After the loop finishes, if totalTank < 0, total fuel across the entire circuit is less than total cost, so no solution exists (−1). Otherwise, start is guaranteed to be the unique valid starting station.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "Trace gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]. Net diffs are [-2, -2, -2, +3, +3]. At i=0: currTank=-2 < 0 → start=1, currTank=0. At i=1: currTank=-2 < 0 → start=2, currTank=0. At i=2: currTank=-2 < 0 → start=3, currTank=0. At i=3: currTank=+3. At i=4: currTank=+6. Total tank is (-2-2-2+3+3) = 0 ≥ 0, so return start = 3.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint canCompleteCircuit(const vector<int>& gas, const vector<int>& cost) {\n    int total = 0, tank = 0, start = 0;\n    for (int i = 0; i < (int)gas.size(); i++) {\n        int diff = gas[i] - cost[i];\n        total += diff;\n        tank += diff;\n        if (tank < 0) {\n            start = i + 1;\n            tank = 0;\n        }\n    }\n    return total >= 0 ? start : -1;\n}\n\nint main() {\n    vector<int> gas = {1, 2, 3, 4, 5};\n    vector<int> cost = {3, 4, 5, 1, 2};\n    cout << "Start station: " << canCompleteCircuit(gas, cost) << endl;\n    return 0;\n}',
        python:
          'def can_complete_circuit(gas: list[int], cost: list[int]) -> int:\n    total = tank = start = 0\n    for i, (g, c) in enumerate(zip(gas, cost)):\n        diff = g - c\n        total += diff\n        tank += diff\n        if tank < 0:\n            start = i + 1\n            tank = 0\n    return start if total >= 0 else -1\n\nprint("Start station:", can_complete_circuit([1,2,3,4,5], [3,4,5,1,2]))',
        java: 'public class GasStation {\n    public static int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff;\n            tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total >= 0 ? start : -1;\n    }\n    public static void main(String[] args) {\n        System.out.println("Start station: " + canCompleteCircuit(new int[]{1,2,3,4,5}, new int[]{3,4,5,1,2}));\n    }\n}',
        js: 'function canCompleteCircuit(gas, cost) {\n  let total = 0, tank = 0, start = 0;\n  for (let i = 0; i < gas.length; i++) {\n    const diff = gas[i] - cost[i];\n    total += diff;\n    tank += diff;\n    if (tank < 0) { start = i + 1; tank = 0; }\n  }\n  return total >= 0 ? start : -1;\n}\n\nconsole.log("Start station:", canCompleteCircuit([1,2,3,4,5], [3,4,5,1,2]));',
        c: '#include <stdio.h>\n\nint canCompleteCircuit(const int *gas, const int *cost, int n) {\n    int total = 0, tank = 0, start = 0;\n    for (int i = 0; i < n; i++) {\n        int diff = gas[i] - cost[i];\n        total += diff; tank += diff;\n        if (tank < 0) { start = i + 1; tank = 0; }\n    }\n    return total >= 0 ? start : -1;\n}\n\nint main(void) {\n    int gas[] = {1,2,3,4,5}, cost[] = {3,4,5,1,2};\n    printf("Start station: %d\\n", canCompleteCircuit(gas, cost, 5));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Solution {\n    static int CanCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.Length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff; tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total >= 0 ? start : -1;\n    }\n    static void Main() => Console.WriteLine("Start station: " + CanCompleteCircuit(new[]{1,2,3,4,5}, new[]{3,4,5,1,2}));\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc canCompleteCircuit(gas, cost []int) int {\n    total, tank, start := 0, 0, 0\n    for i := range gas {\n        diff := gas[i] - cost[i]\n        total += diff; tank += diff\n        if tank < 0 { start = i + 1; tank = 0 }\n    }\n    if total >= 0 { return start }\n    return -1\n}\n\nfunc main() { fmt.Println("Start station:", canCompleteCircuit([]int{1,2,3,4,5}, []int{3,4,5,1,2})) }',
        rust: 'fn can_complete_circuit(gas: &[i32], cost: &[i32]) -> i32 {\n    let (mut total, mut tank, mut start) = (0, 0, 0);\n    for i in 0..gas.len() {\n        let diff = gas[i] - cost[i];\n        total += diff; tank += diff;\n        if tank < 0 { start = (i + 1) as i32; tank = 0; }\n    }\n    if total >= 0 { start } else { -1 }\n}\n\nfn main() { println!("Start station: {}", can_complete_circuit(&[1,2,3,4,5], &[3,4,5,1,2])); }',
        swift:
          'func canCompleteCircuit(_ gas: [Int], _ cost: [Int]) -> Int {\n    var total = 0, tank = 0, start = 0\n    for i in 0..<gas.count {\n        let diff = gas[i] - cost[i]\n        total += diff; tank += diff\n        if tank < 0 { start = i + 1; tank = 0 }\n    }\n    return total >= 0 ? start : -1\n}\n\nprint("Start station:", canCompleteCircuit([1,2,3,4,5], [3,4,5,1,2]))',
        kotlin:
          'fun canCompleteCircuit(gas: IntArray, cost: IntArray): Int {\n    var total = 0; var tank = 0; var start = 0\n    for (i in gas.indices) {\n        val diff = gas[i] - cost[i]\n        total += diff; tank += diff\n        if (tank < 0) { start = i + 1; tank = 0 }\n    }\n    return if (total >= 0) start else -1\n}\n\nfun main() = println("Start station: ${canCompleteCircuit(intArrayOf(1,2,3,4,5), intArrayOf(3,4,5,1,2))}")',
        scala:
          'object Main extends App {\n  def canCompleteCircuit(gas: Array[Int], cost: Array[Int]): Int = {\n    var total = 0; var tank = 0; var start = 0\n    for (i <- gas.indices) {\n      val diff = gas(i) - cost(i)\n      total += diff; tank += diff\n      if (tank < 0) { start = i + 1; tank = 0 }\n    }\n    if (total >= 0) start else -1\n  }\n  println("Start station: " + canCompleteCircuit(Array(1,2,3,4,5), Array(3,4,5,1,2)))\n}',
      },
      related: [
        {
          name: "Jump Game",
          href: "/algorithms/greedy/jump-game",
        },
        {
          name: "Kadane's Algorithm",
          href: "/algorithms/arrays/kadanes",
        },
        {
          name: "Activity Selection",
          href: "/algorithms/greedy/activity-selection",
        },
        {
          name: "Merge Intervals",
          href: "/algorithms/greedy/merge-intervals",
        },
      ],
    },
    {
      name: "Huffman Coding",
      href: "/algorithms/greedy/huffman",
      type: "Medium",
      related: [
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
        {
          name: "Fractional Knapsack",
          href: "/algorithms/greedy/fractional-knapsack",
        },
        {
          name: "Prim's Algorithm",
          href: "/algorithms/graphs/prim",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Huffman Coding",
        },
        {
          tag: "p",
          text: "Huffman Coding, developed by David Huffman in 1952, builds an optimal PREFIX-FREE binary encoding for a set of symbols based on their frequencies — assigning shorter bit-codes to more frequent symbols and longer codes to rarer ones, minimising the total encoded length. 'Prefix-free' means no symbol's code is a prefix of any other symbol's code, which is exactly what allows a stream of concatenated codes to be decoded unambiguously without any separator characters.",
        },
        {
          tag: "p",
          text: "The algorithm builds a binary tree BOTTOM-UP using a greedy strategy: repeatedly take the two LEAST frequent remaining nodes (using a min-heap for efficient extraction) and merge them into a new internal node whose frequency is their sum, continuing until only one node — the tree's root — remains. Each symbol's final code is the path of left/right edges from the root to its leaf, and the greedy 'always merge the two smallest' rule is provably what minimises the total weighted path length.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Lossless data compression: Huffman coding (or close variants) is a component of widely used formats including DEFLATE (used in ZIP, gzip, and PNG), JPEG, and MP3 — minimising encoded size based on symbol frequency",
            "Any 'build an optimal prefix-free code given symbol frequencies' problem — the two-smallest-merge greedy strategy generalises directly",
            "As a canonical example of a greedy algorithm constructing a TREE structure bottom-up, in contrast to most other greedy algorithms in this section which build a flat sequence or selection",
            "Network protocol design and any scenario where variable-length, uniquely-decodable encoding of a known symbol-frequency distribution is needed",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Huffman coding is provably OPTIMAL among all prefix-free codes for a GIVEN, known, fixed symbol-frequency distribution — but it's a static (non-adaptive) code; for data whose frequency distribution shifts over time or isn't known in advance, adaptive variants (like adaptive Huffman coding or arithmetic coding) can do better.",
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
            text: "Building the tree always requires exactly n − 1 merge operations (reducing n initial symbol-nodes down to a single root), each involving two O(log n) heap extractions and one O(log n) heap insertion — there's no shortcut even for the most favourable frequency distribution.",
          },
          {
            tag: "ul",
            items: [
              "Initial min-heap construction from n symbol frequencies: O(n)",
              "n − 1 merge operations, each requiring 2 extract-min (O(log n) each) and 1 insert (O(log n)): O(n log n) total",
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
            text: "Every merge operation performs the same fixed sequence of heap operations regardless of the specific frequency VALUES involved — the structural cost is determined entirely by the number of symbols n, not by how frequencies are distributed among them.",
          },
          {
            tag: "ul",
            items: [
              "n − 1 merges × O(log n) per merge (dominated by the heap operations) = O(n log n)",
              "No input distribution changes this fixed per-merge cost",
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
            text: "No frequency distribution increases the cost beyond the fixed n − 1 heap-based merges — this is simultaneously the best, average, and worst case, since the tree-building process always performs exactly the same number of structurally identical merge steps regardless of symbol frequencies.",
          },
          {
            tag: "ul",
            items: ["Worst case identical to best/average: O(n log n)"],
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
            text: "The min-heap initially holds n symbol-frequency pairs, and the final tree contains n leaf nodes (one per symbol) plus n − 1 internal merge nodes — both bounded by O(n).",
          },
          {
            tag: "ul",
            items: [
              "Min-heap: O(n)",
              "Final Huffman tree: 2n − 1 total nodes (n leaves + n−1 internal) — O(n)",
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
            text: "Space usage is fixed by the number of distinct symbols n alone, regardless of how their frequencies are distributed or how 'balanced' the resulting tree ends up being.",
          },
          {
            tag: "ul",
            items: ["Same O(n) bound regardless of frequency distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "No frequency distribution increases space beyond the fixed 2n − 1 total tree nodes — this holds even for the most skewed possible frequency distribution (e.g. Fibonacci-like frequencies, which produce a maximally unbalanced, linked-list-shaped tree, but still with exactly 2n − 1 total nodes).",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — tree SHAPE (balanced vs. skewed) varies with frequency distribution, but total node COUNT never does",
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
          text: 'function buildHuffmanTree(symbols, frequencies):\n    minHeap ← empty min-heap, ordered by frequency\n\n    for i from 0 to length(symbols) − 1:\n        push(minHeap, leafNode(symbols[i], frequencies[i]))\n\n    while size(minHeap) > 1:\n        left  ← pop(minHeap)              // smallest frequency\n        right ← pop(minHeap)              // second smallest frequency\n\n        merged ← new internalNode(\n            frequency: left.frequency + right.frequency,\n            left: left,\n            right: right\n        )\n        push(minHeap, merged)\n\n    return pop(minHeap)                   // the single remaining node is the tree\'s root\n\nfunction assignCodes(node, currentCode, codeTable):\n    if node is a leaf:\n        codeTable[node.symbol] ← currentCode\n        return\n    assignCodes(node.left, currentCode + "0", codeTable)\n    assignCodes(node.right, currentCode + "1", codeTable)',
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Create one leaf node per symbol, weighted by its frequency, and insert all of them into a min-heap ordered by frequency.",
            "Repeatedly extract the two nodes with the SMALLEST frequencies and merge them into a new internal node, whose frequency is the sum of the two children's frequencies — then push this merged node back into the heap.",
            "Continue merging until only one node remains in the heap — this is the root of the complete Huffman tree.",
            "To derive each symbol's actual binary code, traverse the tree from the root to each leaf, appending '0' for every left edge and '1' for every right edge taken along the way — the accumulated bit string at each leaf is that symbol's final Huffman code.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The greedy choice property — always merging the two CURRENTLY smallest-frequency nodes — can be proven optimal via an exchange argument: in ANY optimal Huffman tree, the two lowest-frequency symbols must be siblings at the maximum tree depth (if they weren't, swapping them with whichever symbols ARE at maximum depth could only decrease or maintain the total weighted path length, since lower-frequency symbols belong as deep as possible to minimise their contribution to the total). Since the two globally smallest frequencies are guaranteed to be siblings in SOME optimal tree, merging them first and treating the merged node as a single new 'symbol' with the combined frequency correctly reduces the problem to a smaller instance of itself (n−1 symbols), and by induction on n, repeating this process always converges to a globally optimal tree.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n\nusing namespace std;\n\n// Calculates the minimum cost to build the Huffman Tree \nint huffmanCost(const vector<int>& frequencies) {\n    // Because it\'s a local variable, the visualizer initializes it perfectly!\n    priority_queue<int> minHeap;\n    \n    // Push negative frequencies to simulate a Min-Heap natively\n    for (int freq : frequencies) {\n        minHeap.push(-freq);\n    }\n    \n    int totalCost = 0;\n    \n    while (minHeap.size() > 1) {\n        // Extract the two smallest frequencies\n        int first = -minHeap.top(); minHeap.pop();\n        int second = -minHeap.top(); minHeap.pop();\n        \n        int combined = first + second;\n        totalCost += combined;\n        \n        // Push the merged node back in\n        minHeap.push(-combined);\n    }\n    \n    return totalCost;\n}\n\nint main() {\n    vector<int> frequencies = {5, 9, 12, 13, 16, 45};\n    cout << "Total cost of Huffman Tree: " << huffmanCost(frequencies) << endl;\n    return 0;\n}',
        python:
          'import heapq\n\ndef huffman_cost(frequencies):\n    min_heap = frequencies[:]\n    heapq.heapify(min_heap)\n    \n    total_cost = 0\n    while len(min_heap) > 1:\n        first = heapq.heappop(min_heap)\n        second = heapq.heappop(min_heap)\n        combined = first + second\n        total_cost += combined\n        heapq.heappush(min_heap, combined)\n        \n    return total_cost\n\nif __name__ == "__main__":\n    frequencies = [5, 9, 12, 13, 16, 45]\n    print(f"Total cost of Huffman Tree: {huffman_cost(frequencies)}")',
        java: 'import java.util.PriorityQueue;\n\npublic class Main {\n    public static int huffmanCost(int[] frequencies) {\n        PriorityQueue<Integer> minHeap = new PriorityQueue<>();\n        for (int freq : frequencies) {\n            minHeap.add(freq);\n        }\n        \n        int totalCost = 0;\n        while (minHeap.size() > 1) {\n            int first = minHeap.poll();\n            int second = minHeap.poll();\n            int combined = first + second;\n            totalCost += combined;\n            minHeap.add(combined);\n        }\n        \n        return totalCost;\n    }\n\n    public static void main(String[] args) {\n        int[] frequencies = {5, 9, 12, 13, 16, 45};\n        System.out.println("Total cost of Huffman Tree: " + huffmanCost(frequencies));\n    }\n}',
        js: 'function huffmanCost(frequencies) {\n    let minHeap = [...frequencies];\n    let totalCost = 0;\n    \n    // Simulated Priority Queue using sort\n    while (minHeap.length > 1) {\n        minHeap.sort((a, b) => a - b);\n        let first = minHeap.shift();\n        let second = minHeap.shift();\n        \n        let combined = first + second;\n        totalCost += combined;\n        minHeap.push(combined);\n    }\n    \n    return totalCost;\n}\n\nconst frequencies = [5, 9, 12, 13, 16, 45];\nconsole.log("Total cost of Huffman Tree:", huffmanCost(frequencies));',
        c: '#include <stdio.h>\n\nint huffmanCost(int* frequencies, int size) {\n    int totalCost = 0;\n    int arr[100];\n    for(int i=0; i<size; i++) arr[i] = frequencies[i];\n    \n    while (size > 1) {\n        int min1 = -1, min2 = -1;\n        for (int i = 0; i < size; i++) {\n            if (min1 == -1 || arr[i] < arr[min1]) {\n                min2 = min1;\n                min1 = i;\n            } else if (min2 == -1 || arr[i] < arr[min2]) {\n                min2 = i;\n            }\n        }\n        \n        int combined = arr[min1] + arr[min2];\n        totalCost += combined;\n        \n        arr[min1] = combined;\n        arr[min2] = arr[size - 1];\n        size--;\n    }\n    \n    return totalCost;\n}\n\nint main() {\n    int frequencies[] = {5, 9, 12, 13, 16, 45};\n    printf("Total cost of Huffman Tree: %d\\n", huffmanCost(frequencies, 6));\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int HuffmanCost(int[] frequencies) {\n        var minHeap = new PriorityQueue<int, int>();\n        foreach (var freq in frequencies) {\n            minHeap.Enqueue(freq, freq);\n        }\n        \n        int totalCost = 0;\n        while (minHeap.Count > 1) {\n            int first = minHeap.Dequeue();\n            int second = minHeap.Dequeue();\n            int combined = first + second;\n            totalCost += combined;\n            minHeap.Enqueue(combined, combined);\n        }\n        \n        return totalCost;\n    }\n\n    static void Main() {\n        int[] frequencies = {5, 9, 12, 13, 16, 45};\n        Console.WriteLine($"Total cost of Huffman Tree: {HuffmanCost(frequencies)}");\n    }\n}',
        swift:
          'func huffmanCost(_ frequencies: [Int]) -> Int {\n    var minHeap = frequencies\n    var totalCost = 0\n    \n    while minHeap.count > 1 {\n        minHeap.sort(by: <)\n        let first = minHeap.removeFirst()\n        let second = minHeap.removeFirst()\n        let combined = first + second\n        totalCost += combined\n        minHeap.append(combined)\n    }\n    \n    return totalCost\n}\n\nlet frequencies = [5, 9, 12, 13, 16, 45]\nprint("Total cost of Huffman Tree: \\(huffmanCost(frequencies))")',
        kotlin:
          'import java.util.PriorityQueue\n\nfun huffmanCost(frequencies: IntArray): Int {\n    val minHeap = PriorityQueue<Int>()\n    for (freq in frequencies) {\n        minHeap.add(freq)\n    }\n    \n    var totalCost = 0\n    while (minHeap.size > 1) {\n        val first = minHeap.poll()\n        val second = minHeap.poll()\n        val combined = first + second\n        totalCost += combined\n        minHeap.add(combined)\n    }\n    \n    return totalCost\n}\n\nfun main() {\n    val frequencies = intArrayOf(5, 9, 12, 13, 16, 45)\n    println("Total cost of Huffman Tree: ${huffmanCost(frequencies)}")\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def huffmanCost(frequencies: Array[Int]): Int = {\n        val minHeap = mutable.PriorityQueue.empty[Int](Ordering[Int].reverse)\n        frequencies.foreach(minHeap.enqueue(_))\n        \n        var totalCost = 0\n        while (minHeap.size > 1) {\n            val first = minHeap.dequeue()\n            val second = minHeap.dequeue()\n            val combined = first + second\n            totalCost += combined\n            minHeap.enqueue(combined)\n        }\n        \n        totalCost\n    }\n\n    val frequencies = Array(5, 9, 12, 13, 16, 45)\n    println(s"Total cost of Huffman Tree: ${huffmanCost(frequencies)}")\n}',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n)\n\ntype IntHeap []int\nfunc (h IntHeap) Len() int           { return len(h) }\nfunc (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }\nfunc (h *IntHeap) Push(x any)        { *h = append(*h, x.(int)) }\nfunc (h *IntHeap) Pop() any {\n    old := *h\n    n := len(old)\n    x := old[n-1]\n    *h = old[0 : n-1]\n    return x\n}\n\nfunc huffmanCost(frequencies []int) int {\n    h := &IntHeap{}\n    heap.Init(h)\n    for _, freq := range frequencies {\n        heap.Push(h, freq)\n    }\n\n    totalCost := 0\n    for h.Len() > 1 {\n        first := heap.Pop(h).(int)\n        second := heap.Pop(h).(int)\n        combined := first + second\n        totalCost += combined\n        heap.Push(h, combined)\n    }\n    return totalCost\n}\n\nfunc main() {\n    frequencies := []int{5, 9, 12, 13, 16, 45}\n    fmt.Printf("Total cost of Huffman Tree: %d\\n", huffmanCost(frequencies))\n}',
        rust: 'use std::collections::BinaryHeap;\nuse std::cmp::Reverse;\n\nfn huffman_cost(frequencies: Vec<i32>) -> i32 {\n    let mut min_heap = BinaryHeap::new();\n    for freq in frequencies {\n        min_heap.push(Reverse(freq));\n    }\n\n    let mut total_cost = 0;\n    while min_heap.len() > 1 {\n        if let (Some(Reverse(first)), Some(Reverse(second))) = (min_heap.pop(), min_heap.pop()) {\n            let combined = first + second;\n            total_cost += combined;\n            min_heap.push(Reverse(combined));\n        }\n    }\n    total_cost\n}\n\nfn main() {\n    let frequencies = vec![5, 9, 12, 13, 16, 45];\n    println!("Total cost of Huffman Tree: {}", huffman_cost(frequencies));\n}',
      },
    },
  ],
  desc: "Interval scheduling, Huffman, activity selection",
  complexity: "O(n log n)",
  featured: true,
};

export default GREEDY_SECTION;

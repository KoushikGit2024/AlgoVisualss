const GRAPHS_SECTION = {
  name: "Graphs",
  href: "/algorithms/graphs",
  iconId: "Graph",
  hoverIconId: "Graph",
  about: [
    {
      tag: "h1",
      text: "Graphs",
    },
    {
      tag: "p",
      text: "Whenever a problem is really about connections—cities linked by roads, courses linked by prerequisites, web pages linked by hyperlinks, or people linked by friendships—you are looking at a Graph. Nodes (vertices) represent the things, and edges represent the relationships between them, which can be one-way (directed) or two-way (undirected), and plain or weighted with a cost.",
    },
    {
      tag: "p",
      text: "Almost every graph algorithm starts from two core ways to walk the map: BFS (spreading outward ring-by-ring like ripples in a pond—ideal for shortest hops) and DFS (following one hallway as far as it goes before backtracking—ideal for cycles, ordering, and connected regions). From those two roots grow specialized tools for weighted shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall), cheapest spanning networks (Kruskal, Prim), and dynamic groups (Union-Find).",
    },
    {
      tag: "h2",
      text: "Quick mental map for graph problems",
    },
    {
      tag: "ul",
      items: [
        "Unweighted shortest path? BFS. Weighted with non-negative edges? Dijkstra. Negative edges? Bellman-Ford.",
        "Dependencies / build order? Topological Sort. Dynamic grouping or cycle checks? Union-Find.",
        "Connect all nodes at minimum total edge cost? Kruskal's (sparse graphs) or Prim's (dense graphs).",
      ],
    },
    {
      tag: "h2",
      text: "Graphs roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Breadth-First Search (BFS)](/algorithms/graphs/bfs)",
          "Easy",
          "Explore wave-by-wave with a queue to find shortest paths in unweighted graphs",
          "O(V + E)",
          "O(V)",
        ],
        [
          "[Depth-First Search (DFS)](/algorithms/graphs/dfs)",
          "Easy",
          "Dive deep along each branch with recursion/stack for cycles, paths, and components",
          "O(V + E)",
          "O(V)",
        ],
        [
          "[Topological Sort](/algorithms/graphs/topological-sort)",
          "Medium",
          "Order a DAG so every prerequisite appears before its dependents",
          "O(V + E)",
          "O(V)",
        ],
        [
          "[Union-Find (Disjoint Set Union)](/algorithms/graphs/union-find)",
          "Medium",
          "Track dynamic connected components in near-O(1) with path compression & rank",
          "O(alpha(n))",
          "O(n)",
        ],
        [
          "[Dijkstra's Algorithm](/algorithms/graphs/dijkstra)",
          "Medium",
          "Greedily expand the closest unvisited node using a min-heap (non-negative weights)",
          "O((V + E) log V)",
          "O(V)",
        ],
        [
          "[Kruskal's Algorithm](/algorithms/graphs/kruskal)",
          "Medium",
          "Sort edges by weight and add the cheapest cycle-free edges via Union-Find",
          "O(E log E)",
          "O(V + E)",
        ],
        [
          "[Prim's Algorithm](/algorithms/graphs/prim)",
          "Medium",
          "Grow a Minimum Spanning Tree outward from one vertex using a min-heap",
          "O((V + E) log V)",
          "O(V)",
        ],
        [
          "[Bellman-Ford Algorithm](/algorithms/graphs/bellman-ford)",
          "Hard",
          "Relax all edges V-1 times to handle negative weights and detect negative cycles",
          "O(VE)",
          "O(V)",
        ],
        [
          "[Floyd-Warshall Algorithm](/algorithms/graphs/floyd-warshall)",
          "Hard",
          "Compute all-pairs shortest paths via 3D DP over intermediate vertices",
          "O(V³)",
          "O(V²)",
        ],
        [
          "[Tarjan's SCC](/algorithms/graphs/tarjans)",
          "Hard",
          "Find all Strongly Connected Components in one DFS pass using discovery & low-link times",
          "O(V + E)",
          "O(V)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Always clarify three things first: is the graph directed or undirected, can it have cycles, and can edge weights be negative?",
    },
  ],
  items: [
    {
      name: "Breadth-First Search (BFS)",
      href: "/algorithms/graphs/bfs",
      type: "Easy",
      related: [
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Queue Implementation",
          href: "/algorithms/queues/implementation",
        },
        {
          name: "Dijkstra's Algorithm",
          href: "/algorithms/graphs/dijkstra",
        },
        {
          name: "Tree Traversals",
          href: "/algorithms/trees/traversals",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Breadth-First Search (BFS)",
        },
        {
          tag: "p",
          text: "BFS explores a graph level by level: it visits all neighbors of the starting node first, then all neighbors of those neighbors, and so on — expanding outward in concentric 'rings' from the source. It uses a queue (FIFO) to ensure nodes are processed in the order they were discovered, which is exactly what produces the level-by-level expansion pattern.",
        },
        {
          tag: "p",
          text: "Its single most important property is that on an unweighted graph, the first time BFS reaches a node is guaranteed to be via a shortest path (fewest edges) from the source — this is why BFS is the standard algorithm for shortest-path-by-hop-count problems, not just generic traversal.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need the shortest path in terms of number of edges (unweighted graph)",
            "You need to find the minimum number of 'moves' or 'steps' in a state-space search (puzzle solving, word ladders, maze shortest path)",
            "You want to process a graph level-by-level (e.g. finding all nodes within k hops of a source)",
            "You need to check bipartiteness (BFS with 2-coloring) or find connected components",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "BFS and DFS share the same O(V + E) time complexity — the choice between them is about what property you need (shortest unweighted path vs. simpler stack-based exploration), not about speed.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(V + E)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(V + E)",
          },
          {
            tag: "p",
            text: "Even if the target node is the very first neighbor discovered, BFS as a full traversal still visits every vertex and edge to maintain the queue-based invariant and avoid revisiting nodes — there's no asymptotic shortcut, though early-exit search variants can stop sooner in practice.",
          },
          {
            tag: "ul",
            items: [
              "Every vertex is enqueued and dequeued at most once: O(V)",
              "Every edge is examined exactly once (or twice for undirected graphs, a constant factor): O(E)",
              "Total: O(V + E), even in the most favourable input",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(V + E)",
          },
          {
            tag: "p",
            text: "BFS performs the same fixed sequence of operations (enqueue, mark visited, examine neighbors) regardless of graph shape — the total work is structurally determined by V and E, not by the specific arrangement of edges.",
          },
          {
            tag: "ul",
            items: [
              "Each vertex transitions through queue states exactly once: enqueued, then dequeued and processed — O(V) total",
              "Each edge is inspected exactly once per direction it represents — O(E) total",
              "Combined: O(V + E), regardless of graph topology",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(V + E)",
          },
          {
            tag: "p",
            text: "There's no adversarial graph structure that increases BFS's cost beyond visiting every vertex and edge exactly once — a dense graph with E close to V² simply makes the E term dominate, but the bound itself doesn't change form.",
          },
          {
            tag: "ul",
            items: [
              "Worst case is identical to best/average in asymptotic form: O(V + E)",
              "For a dense graph (E ≈ V²), this becomes O(V²), but that's purely a consequence of the input's edge count, not algorithmic degeneration",
              "This matches the trivial lower bound: any correct traversal must examine every reachable vertex and edge at least once",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "BFS needs a visited-set and a queue, both of which can hold up to V vertices in the worst layer-width scenario, even in the most favourable graph shape.",
          },
          {
            tag: "ul",
            items: ["visited set/array: O(V)", "queue: up to O(V) entries at its widest point"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage scales with the number of vertices regardless of edge density, since the visited-tracking structure must accommodate every vertex.",
          },
          {
            tag: "ul",
            items: [
              "visited array: O(V)",
              "queue: bounded by O(V) since each vertex enters at most once",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V)",
          },
          {
            tag: "p",
            text: "In a 'star' or very wide graph, an entire layer of the BFS frontier can contain almost all V vertices simultaneously in the queue, but this still stays bounded by O(V) — it never exceeds the vertex count.",
          },
          {
            tag: "ul",
            items: [
              "Maximum queue size: O(V) (bounded by total vertex count, can't exceed it)",
              "visited set: O(V)",
              "Total: O(V), independent of E",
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
          text: "function bfs(graph, source):\n    visited ← set containing source\n    queue   ← empty queue\n    enqueue(queue, source)\n    distance[source] ← 0\n\n    while queue is not empty:\n        current ← dequeue(queue)\n\n        for neighbor in graph.adjacent(current):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                distance[neighbor] ← distance[current] + 1\n                parent[neighbor] ← current\n                enqueue(queue, neighbor)\n\n    return distance, parent",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Mark the source as visited and enqueue it with distance 0.",
            "Repeatedly dequeue the front of the queue (the 'oldest' discovered, not-yet-expanded node).",
            "For each of its neighbors, if not already visited, mark it visited immediately upon discovery (critical: mark visited at enqueue time, not dequeue time, to avoid duplicate enqueues), record its distance as one more than the current node's, and enqueue it.",
            "Repeat until the queue is empty — every reachable vertex has now been visited exactly once, with the shortest hop-distance recorded.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: the queue, at any point, contains vertices from at most two consecutive 'distance layers' (distance d and d+1), and the queue is ordered so all distance-d vertices are dequeued before any distance-(d+1) vertex. By induction on distance d, this guarantees the first time any vertex is discovered, it's discovered via a path of length equal to its true shortest distance from the source — a vertex at true distance d cannot be discovered before all distance-(d-1) vertices have been fully processed, since it can only be reached through one of them.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n#include <unordered_map>\nusing namespace std;\n\nvoid bfs(vector<vector<int>>& graph_adj, int source, int n) {\n    vector<int> distance(n, -1);\n    vector<int> parent(n, -1);\n    queue<int> q;\n\n    distance[source] = 0;\n    q.push(source);\n\n    while (!q.empty()) {\n        int current = q.front(); q.pop();\n        cout << "Visiting: " << current << " (dist=" << distance[current] << ")\\n";\n\n        for (int neighbor : graph_adj[current]) {\n            if (distance[neighbor] == -1) {\n                distance[neighbor] = distance[current] + 1;\n                parent[neighbor] = current;\n                q.push(neighbor);\n            }\n        }\n    }\n\n    cout << "\\nDistances from source " << source << ":\\n";\n    for (int i = 0; i < n; i++)\n        cout << "  Node " << i << ": " << distance[i] << "\\n";\n}\n\nint main() {\n    int n = 6;\n    vector<vector<int>> graph_adj(n);\n    // Add undirected edges\n    auto addEdge = [&](int u, int v) {\n        graph_adj[u].push_back(v);\n        graph_adj[v].push_back(u);\n    };\n    addEdge(0, 1); addEdge(0, 2);\n    addEdge(1, 3); addEdge(1, 4);\n    addEdge(2, 5);\n\n    bfs(graph_adj, 0, n);\n    return 0;\n}',
        python:
          'from collections import deque\n\ndef bfs(graph_adj, source, n):\n    distance = [-1] * n\n    parent = [-1] * n\n    distance[source] = 0\n    q = deque([source])\n\n    while q:\n        current = q.popleft()\n        print(f"Visiting: {current} (dist={distance[current]})")\n\n        for neighbor in graph_adj[current]:\n            if distance[neighbor] == -1:\n                distance[neighbor] = distance[current] + 1\n                parent[neighbor] = current\n                q.append(neighbor)\n\n    print(f"\\nDistances from source {source}:")\n    for i in range(n):\n        print(f"  Node {i}: {distance[i]}")\n\nif __name__ == "__main__":\n    n = 6\n    graph_adj = [[] for _ in range(n)]\n    def add_edge(u, v):\n        graph_adj[u].append(v)\n        graph_adj[v].append(u)\n    add_edge(0, 1); add_edge(0, 2)\n    add_edge(1, 3); add_edge(1, 4)\n    add_edge(2, 5)\n    bfs(graph_adj, 0, n)',
        java: 'import java.util.*;\n\npublic class Main {\n    static void bfs(List<List<Integer>> graphAdj, int source, int n) {\n        int[] distance = new int[n];\n        int[] parent = new int[n];\n        Arrays.fill(distance, -1);\n        Arrays.fill(parent, -1);\n\n        Queue<Integer> queue = new LinkedList<>();\n        distance[source] = 0;\n        queue.add(source);\n\n        while (!queue.isEmpty()) {\n            int current = queue.poll();\n            System.out.println("Visiting: " + current + " (dist=" + distance[current] + ")");\n\n            for (int neighbor : graphAdj.get(current)) {\n                if (distance[neighbor] == -1) {\n                    distance[neighbor] = distance[current] + 1;\n                    parent[neighbor] = current;\n                    queue.add(neighbor);\n                }\n            }\n        }\n\n        System.out.println("\\nDistances from source " + source + ":");\n        for (int i = 0; i < n; i++)\n            System.out.println("  Node " + i + ": " + distance[i]);\n    }\n\n    public static void main(String[] args) {\n        int n = 6;\n        List<List<Integer>> graphAdj = new ArrayList<>();\n        for (int i = 0; i < n; i++) graphAdj.add(new ArrayList<>());\n\n        int[][] edges = {{0,1},{0,2},{1,3},{1,4},{2,5}};\n        for (int[] e : edges) {\n            graphAdj.get(e[0]).add(e[1]);\n            graphAdj.get(e[1]).add(e[0]);\n        }\n        bfs(graphAdj, 0, n);\n    }\n}',
        js: "function bfs(graphAdj, source, n) {\n    const distance = new Array(n).fill(-1);\n    const parent = new Array(n).fill(-1);\n    const queue = [];\n\n    distance[source] = 0;\n    queue.push(source);\n\n    while (queue.length > 0) {\n        const current = queue.shift();\n        console.log(`Visiting: ${current} (dist=${distance[current]})`);\n\n        for (const neighbor of graphAdj[current]) {\n            if (distance[neighbor] === -1) {\n                distance[neighbor] = distance[current] + 1;\n                parent[neighbor] = current;\n                queue.push(neighbor);\n            }\n        }\n    }\n\n    console.log(`\\nDistances from source ${source}:`);\n    for (let i = 0; i < n; i++)\n        console.log(`  Node ${i}: ${distance[i]}`);\n}\n\nconst n = 6;\nconst graphAdj = Array.from({length: n}, () => []);\nconst addEdge = (u, v) => { graphAdj[u].push(v); graphAdj[v].push(u); };\naddEdge(0,1); addEdge(0,2); addEdge(1,3); addEdge(1,4); addEdge(2,5);\nbfs(graphAdj, 0, n);",
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#define MAXN 100\n\nint graph_adj[MAXN][MAXN], deg[MAXN];\nint distance[MAXN], parent[MAXN];\nint queue[MAXN];\n\nvoid addEdge(int u, int v) {\n    graph_adj[u][deg[u]++] = v;\n    graph_adj[v][deg[v]++] = u;\n}\n\nvoid bfs(int source, int n) {\n    memset(distance, -1, sizeof(distance));\n    memset(parent, -1, sizeof(parent));\n    int front = 0, back = 0;\n    distance[source] = 0;\n    queue[back++] = source;\n\n    while (front < back) {\n        int current = queue[front++];\n        printf("Visiting: %d (dist=%d)\\n", current, distance[current]);\n        for (int i = 0; i < deg[current]; i++) {\n            int neighbor = graph_adj[current][i];\n            if (distance[neighbor] == -1) {\n                distance[neighbor] = distance[current] + 1;\n                parent[neighbor] = current;\n                queue[back++] = neighbor;\n            }\n        }\n    }\n\n    printf("\\nDistances from source %d:\\n", source);\n    for (int i = 0; i < n; i++)\n        printf("  Node %d: %d\\n", i, distance[i]);\n}\n\nint main() {\n    int n = 6;\n    memset(deg, 0, sizeof(deg));\n    addEdge(0,1); addEdge(0,2); addEdge(1,3); addEdge(1,4); addEdge(2,5);\n    bfs(0, n);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static void Bfs(List<int>[] graphAdj, int source, int n) {\n        int[] distance = new int[n];\n        int[] parent = new int[n];\n        Array.Fill(distance, -1);\n        Array.Fill(parent, -1);\n\n        var queue = new Queue<int>();\n        distance[source] = 0;\n        queue.Enqueue(source);\n\n        while (queue.Count > 0) {\n            int current = queue.Dequeue();\n            Console.WriteLine($"Visiting: {current} (dist={distance[current]})");\n\n            foreach (int neighbor in graphAdj[current]) {\n                if (distance[neighbor] == -1) {\n                    distance[neighbor] = distance[current] + 1;\n                    parent[neighbor] = current;\n                    queue.Enqueue(neighbor);\n                }\n            }\n        }\n\n        Console.WriteLine($"\\nDistances from source {source}:");\n        for (int i = 0; i < n; i++)\n            Console.WriteLine($"  Node {i}: {distance[i]}");\n    }\n\n    static void Main() {\n        int n = 6;\n        var graphAdj = new List<int>[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new List<int>();\n        int[][] edges = {{0,1},{0,2},{1,3},{1,4},{2,5}};\n        foreach (var e in edges) {\n            graphAdj[e[0]].Add(e[1]);\n            graphAdj[e[1]].Add(e[0]);\n        }\n        Bfs(graphAdj, 0, n);\n    }\n}',
        swift:
          'import Foundation\n\nfunc bfs(graphAdj: [[Int]], source: Int, n: Int) {\n    var distance = Array(repeating: -1, count: n)\n    var parent = Array(repeating: -1, count: n)\n    var queue = [Int]()\n\n    distance[source] = 0\n    queue.append(source)\n    var front = 0\n\n    while front < queue.count {\n        let current = queue[front]; front += 1\n        print("Visiting: \\(current) (dist=\\(distance[current]))")\n\n        for neighbor in graphAdj[current] {\n            if distance[neighbor] == -1 {\n                distance[neighbor] = distance[current] + 1\n                parent[neighbor] = current\n                queue.append(neighbor)\n            }\n        }\n    }\n\n    print("\\nDistances from source \\(source):")\n    for i in 0..<n { print("  Node \\(i): \\(distance[i])") }\n}\n\nvar graphAdj = [[Int]](repeating: [], count: 6)\nlet edges = [(0,1),(0,2),(1,3),(1,4),(2,5)]\nfor (u, v) in edges {\n    graphAdj[u].append(v); graphAdj[v].append(u)\n}\nbfs(graphAdj: graphAdj, source: 0, n: 6)',
        kotlin:
          'import java.util.LinkedList\n\nfun bfs(graphAdj: Array<MutableList<Int>>, source: Int, n: Int) {\n    val distance = IntArray(n) { -1 }\n    val parent = IntArray(n) { -1 }\n    val queue = LinkedList<Int>()\n\n    distance[source] = 0\n    queue.add(source)\n\n    while (queue.isNotEmpty()) {\n        val current = queue.poll()\n        println("Visiting: $current (dist=${distance[current]})")\n\n        for (neighbor in graphAdj[current]) {\n            if (distance[neighbor] == -1) {\n                distance[neighbor] = distance[current] + 1\n                parent[neighbor] = current\n                queue.add(neighbor)\n            }\n        }\n    }\n\n    println("\\nDistances from source $source:")\n    for (i in 0 until n) println("  Node $i: ${distance[i]}")\n}\n\nfun main() {\n    val n = 6\n    val graphAdj = Array(n) { mutableListOf<Int>() }\n    val edges = listOf(0 to 1, 0 to 2, 1 to 3, 1 to 4, 2 to 5)\n    for ((u, v) in edges) { graphAdj[u].add(v); graphAdj[v].add(u) }\n    bfs(graphAdj, 0, n)\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def bfs(graphAdj: Array[mutable.ListBuffer[Int]], source: Int, n: Int): Unit = {\n        val distance = Array.fill(n)(-1)\n        val parent = Array.fill(n)(-1)\n        val queue = mutable.Queue[Int]()\n\n        distance(source) = 0\n        queue.enqueue(source)\n\n        while (queue.nonEmpty) {\n            val current = queue.dequeue()\n            println(s"Visiting: $current (dist=${distance(current)})")\n\n            for (neighbor <- graphAdj(current)) {\n                if (distance(neighbor) == -1) {\n                    distance(neighbor) = distance(current) + 1\n                    parent(neighbor) = current\n                    queue.enqueue(neighbor)\n                }\n            }\n        }\n\n        println(s"\\nDistances from source $source:")\n        for (i <- 0 until n) println(s"  Node $i: ${distance(i)}")\n    }\n\n    val n = 6\n    val graphAdj = Array.fill(n)(mutable.ListBuffer[Int]())\n    val edges = List((0,1),(0,2),(1,3),(1,4),(2,5))\n    for ((u, v) <- edges) { graphAdj(u) += v; graphAdj(v) += u }\n    bfs(graphAdj, 0, n)\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc bfs(graphAdj [][]int, source, n int) {\n    distance := make([]int, n)\n    parent := make([]int, n)\n    for i := range distance { distance[i] = -1; parent[i] = -1 }\n\n    queue := []int{source}\n    distance[source] = 0\n\n    for len(queue) > 0 {\n        current := queue[0]; queue = queue[1:]\n        fmt.Printf("Visiting: %d (dist=%d)\\n", current, distance[current])\n\n        for _, neighbor := range graphAdj[current] {\n            if distance[neighbor] == -1 {\n                distance[neighbor] = distance[current] + 1\n                parent[neighbor] = current\n                queue = append(queue, neighbor)\n            }\n        }\n    }\n\n    fmt.Printf("\\nDistances from source %d:\\n", source)\n    for i := 0; i < n; i++ {\n        fmt.Printf("  Node %d: %d\\n", i, distance[i])\n    }\n}\n\nfunc main() {\n    n := 6\n    graphAdj := make([][]int, n)\n    addEdge := func(u, v int) {\n        graphAdj[u] = append(graphAdj[u], v)\n        graphAdj[v] = append(graphAdj[v], u)\n    }\n    addEdge(0,1); addEdge(0,2); addEdge(1,3); addEdge(1,4); addEdge(2,5)\n    bfs(graphAdj, 0, n)\n}',
        rust: 'use std::collections::VecDeque;\n\nfn bfs(graph_adj: &Vec<Vec<usize>>, source: usize, n: usize) {\n    let mut distance = vec![-1i32; n];\n    let mut parent = vec![-1i32; n];\n    let mut queue = VecDeque::new();\n\n    distance[source] = 0;\n    queue.push_back(source);\n\n    while let Some(current) = queue.pop_front() {\n        println!("Visiting: {} (dist={})", current, distance[current]);\n\n        for &neighbor in &graph_adj[current] {\n            if distance[neighbor] == -1 {\n                distance[neighbor] = distance[current] + 1;\n                parent[neighbor] = current as i32;\n                queue.push_back(neighbor);\n            }\n        }\n    }\n\n    println!("\\nDistances from source {}:", source);\n    for i in 0..n {\n        println!("  Node {}: {}", i, distance[i]);\n    }\n}\n\nfn main() {\n    let n = 6;\n    let mut graph_adj = vec![vec![]; n];\n    let edges = vec![(0,1),(0,2),(1,3),(1,4),(2,5)];\n    for (u, v) in edges {\n        graph_adj[u].push(v);\n        graph_adj[v].push(u);\n    }\n    bfs(&graph_adj, 0, n);\n}',
      },
    },
    {
      name: "Depth-First Search (DFS)",
      href: "/algorithms/graphs/dfs",
      type: "Easy",
      related: [
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "Topological Sort",
          href: "/algorithms/graphs/topological-sort",
        },
        {
          name: "Tarjan's SCC",
          href: "/algorithms/graphs/tarjans",
        },
        {
          name: "Tree Traversals",
          href: "/algorithms/trees/traversals",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Depth-First Search (DFS)",
        },
        {
          tag: "p",
          text: "DFS explores a graph by going as deep as possible along each branch before backtracking — the opposite exploration order to BFS's level-by-level expansion. It can be implemented recursively (using the call stack implicitly) or iteratively (using an explicit stack), and both produce the same traversal order family.",
        },
        {
          tag: "p",
          text: "DFS is the foundation for a remarkably wide range of graph algorithms beyond simple traversal: cycle detection, topological sorting (via post-order), finding connected/strongly-connected components, solving mazes, and backtracking search (subsets, permutations, N-Queens) are all DFS variants or direct applications.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need to explore all paths or all reachable states (backtracking problems)",
            "Cycle detection in directed or undirected graphs",
            "Computing connected components, or as the building block for Tarjan's SCC algorithm",
            "Topological sorting via post-order traversal",
            "Maze-solving or any 'is there a path' connectivity question where the shortest path doesn't matter",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Recursive DFS can hit a stack overflow on very deep or very large graphs (e.g. a long chain of millions of vertices) — an iterative implementation with an explicit stack avoids this risk for production code.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(V + E)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(V + E)",
          },
          {
            tag: "p",
            text: "As a full traversal, DFS always visits every reachable vertex and examines every edge exactly once (or twice for undirected graphs) — there's no asymptotic shortcut even for the most favourable graph shape.",
          },
          {
            tag: "ul",
            items: [
              "Each vertex is visited and marked exactly once: O(V)",
              "Each edge is examined exactly once when exploring from its source vertex: O(E)",
              "Total: O(V + E), unconditionally",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(V + E)",
          },
          {
            tag: "p",
            text: "DFS performs the same fixed sequence of operations (visit, mark, recurse/push) regardless of graph shape — the total work is structurally determined by V and E alone.",
          },
          {
            tag: "ul",
            items: [
              "Each vertex's adjacency list is fully scanned exactly once across the whole traversal: O(E) total across all vertices",
              "Each vertex visit/mark operation: O(V) total",
              "Combined: O(V + E)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(V + E)",
          },
          {
            tag: "p",
            text: "No graph structure increases DFS's cost beyond visiting every vertex and edge exactly once — this matches BFS's bound exactly, since both are exhaustive traversals differing only in exploration order.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(V + E)",
              "For a dense graph, E dominates and the bound becomes O(V²), purely a consequence of edge count, not algorithmic degeneration",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "DFS needs a visited set sized to V, plus a recursion/explicit stack that in the best case (a wide, shallow graph) stays small.",
          },
          {
            tag: "ul",
            items: ["visited set: O(V)", "stack depth in a wide/shallow graph: much less than V"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "The visited set always requires O(V) space regardless of graph shape, and stack depth is bounded by the longest simple path in the graph, which is at most V.",
          },
          {
            tag: "ul",
            items: ["visited set: O(V)", "stack: bounded by O(V) in the worst nesting case"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V)",
          },
          {
            tag: "p",
            text: "A graph shaped like a single long chain forces the recursion/stack depth to reach V before any backtracking occurs, the maximum possible depth.",
          },
          {
            tag: "ul",
            items: [
              "visited set: O(V)",
              "Recursion stack (or explicit stack): up to O(V) in a maximally 'deep' graph (e.g. a straight-line chain of V vertices)",
              "Total: O(V), same asymptotic class as BFS despite the very different access pattern",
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
          text: "Recursive formulation:",
        },
        {
          tag: "code",
          language: "text",
          text: "function dfs(graph, source):\n    visited ← empty set\n    dfsVisit(graph, source, visited)\n\nfunction dfsVisit(graph, u, visited):\n    visited.add(u)\n    process(u)                          // e.g. record discovery order\n\n    for v in graph.adjacent(u):\n        if v not in visited:\n            dfsVisit(graph, v, visited)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Mark the starting vertex as visited and process it (e.g. add to traversal order).",
            "Examine its neighbors one at a time, in whatever order the adjacency list provides.",
            "For the first unvisited neighbor found, recurse into it immediately — going as deep as possible before considering any sibling neighbors.",
            "When a vertex has no unvisited neighbors left, the recursive call returns ('backtracks') to its caller, which then continues checking its own remaining neighbors.",
            "This naturally produces a depth-first exploration order, completing one entire branch before starting the next.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: a vertex is marked visited exactly once, the moment it is first discovered, which prevents infinite loops on cyclic graphs and guarantees each vertex is processed exactly once. By induction on the recursion: dfsVisit(u) correctly visits u and then recursively visits every vertex reachable from u that hasn't already been visited by an earlier call in the traversal — so starting from the source, every vertex reachable from it is eventually visited, since each unvisited neighbor triggers a recursive call that itself is guaranteed (by the inductive hypothesis) to visit everything reachable from that neighbor.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid dfsVisit(vector<vector<int>>& graph_adj, int u, vector<bool>& visited) {\n    visited[u] = true;\n    cout << "Visiting: " << u << "\\n";\n    for (int v : graph_adj[u])\n        if (!visited[v]) dfsVisit(graph_adj, v, visited);\n}\n\nvoid dfs(vector<vector<int>>& graph_adj, int source, int n) {\n    vector<bool> visited(n, false);\n    dfsVisit(graph_adj, source, visited);\n}\n\nint main() {\n    int n = 6;\n    vector<vector<int>> graph_adj(n);\n    auto addEdge = [&](int u, int v) {\n        graph_adj[u].push_back(v);\n        graph_adj[v].push_back(u);\n    };\n    addEdge(0,1); addEdge(0,2); addEdge(1,3);\n    addEdge(1,4); addEdge(2,5);\n    dfs(graph_adj, 0, n);\n    return 0;\n}',
        python:
          'def dfs_visit(graph_adj, u, visited):\n    visited[u] = True\n    print(f"Visiting: {u}")\n    for v in graph_adj[u]:\n        if not visited[v]:\n            dfs_visit(graph_adj, v, visited)\n\ndef dfs(graph_adj, source, n):\n    visited = [False] * n\n    dfs_visit(graph_adj, source, visited)\n\nif __name__ == "__main__":\n    n = 6\n    graph_adj = [[] for _ in range(n)]\n    def add_edge(u, v):\n        graph_adj[u].append(v); graph_adj[v].append(u)\n    add_edge(0,1); add_edge(0,2); add_edge(1,3)\n    add_edge(1,4); add_edge(2,5)\n    dfs(graph_adj, 0, n)',
        java: 'import java.util.*;\n\npublic class Main {\n    static void dfsVisit(List<List<Integer>> graphAdj, int u, boolean[] visited) {\n        visited[u] = true;\n        System.out.println("Visiting: " + u);\n        for (int v : graphAdj.get(u))\n            if (!visited[v]) dfsVisit(graphAdj, v, visited);\n    }\n\n    static void dfs(List<List<Integer>> graphAdj, int source, int n) {\n        boolean[] visited = new boolean[n];\n        dfsVisit(graphAdj, source, visited);\n    }\n\n    public static void main(String[] args) {\n        int n = 6;\n        List<List<Integer>> graphAdj = new ArrayList<>();\n        for (int i = 0; i < n; i++) graphAdj.add(new ArrayList<>());\n        int[][] edges = {{0,1},{0,2},{1,3},{1,4},{2,5}};\n        for (int[] e : edges) {\n            graphAdj.get(e[0]).add(e[1]);\n            graphAdj.get(e[1]).add(e[0]);\n        }\n        dfs(graphAdj, 0, n);\n    }\n}',
        js: "function dfsVisit(graphAdj, u, visited) {\n    visited[u] = true;\n    console.log(`Visiting: ${u}`);\n    for (const v of graphAdj[u])\n        if (!visited[v]) dfsVisit(graphAdj, v, visited);\n}\n\nfunction dfs(graphAdj, source, n) {\n    const visited = new Array(n).fill(false);\n    dfsVisit(graphAdj, source, visited);\n}\n\nconst n = 6;\nconst graphAdj = Array.from({length: n}, () => []);\nconst addEdge = (u, v) => { graphAdj[u].push(v); graphAdj[v].push(u); };\naddEdge(0,1); addEdge(0,2); addEdge(1,3); addEdge(1,4); addEdge(2,5);\ndfs(graphAdj, 0, n);",
        c: '#include <stdio.h>\n#define MAXN 100\n\nint graph_adj[MAXN][MAXN], deg[MAXN], visited[MAXN];\n\nvoid addEdge(int u, int v) {\n    graph_adj[u][deg[u]++] = v;\n    graph_adj[v][deg[v]++] = u;\n}\n\nvoid dfsVisit(int u) {\n    visited[u] = 1;\n    printf("Visiting: %d\\n", u);\n    for (int i = 0; i < deg[u]; i++)\n        if (!visited[graph_adj[u][i]])\n            dfsVisit(graph_adj[u][i]);\n}\n\nint main() {\n    int n = 6;\n    for (int i = 0; i < n; i++) { deg[i] = 0; visited[i] = 0; }\n    addEdge(0,1); addEdge(0,2); addEdge(1,3);\n    addEdge(1,4); addEdge(2,5);\n    dfsVisit(0);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static void DfsVisit(List<int>[] graphAdj, int u, bool[] visited) {\n        visited[u] = true;\n        Console.WriteLine($"Visiting: {u}");\n        foreach (int v in graphAdj[u])\n            if (!visited[v]) DfsVisit(graphAdj, v, visited);\n    }\n\n    static void Dfs(List<int>[] graphAdj, int source, int n) {\n        bool[] visited = new bool[n];\n        DfsVisit(graphAdj, source, visited);\n    }\n\n    static void Main() {\n        int n = 6;\n        var graphAdj = new List<int>[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new List<int>();\n        int[][] edges = {{0,1},{0,2},{1,3},{1,4},{2,5}};\n        foreach (var e in edges) { graphAdj[e[0]].Add(e[1]); graphAdj[e[1]].Add(e[0]); }\n        Dfs(graphAdj, 0, n);\n    }\n}',
        swift:
          'func dfsVisit(graphAdj: [[Int]], u: Int, visited: inout [Bool]) {\n    visited[u] = true\n    print("Visiting: \\(u)")\n    for v in graphAdj[u] {\n        if !visited[v] { dfsVisit(graphAdj: graphAdj, u: v, visited: &visited) }\n    }\n}\n\nfunc dfs(graphAdj: [[Int]], source: Int, n: Int) {\n    var visited = Array(repeating: false, count: n)\n    dfsVisit(graphAdj: graphAdj, u: source, visited: &visited)\n}\n\nvar graphAdj = [[Int]](repeating: [], count: 6)\nlet edges = [(0,1),(0,2),(1,3),(1,4),(2,5)]\nfor (u, v) in edges { graphAdj[u].append(v); graphAdj[v].append(u) }\ndfs(graphAdj: graphAdj, source: 0, n: 6)',
        kotlin:
          'fun dfsVisit(graphAdj: Array<MutableList<Int>>, u: Int, visited: BooleanArray) {\n    visited[u] = true\n    println("Visiting: $u")\n    for (v in graphAdj[u])\n        if (!visited[v]) dfsVisit(graphAdj, v, visited)\n}\n\nfun dfs(graphAdj: Array<MutableList<Int>>, source: Int, n: Int) {\n    val visited = BooleanArray(n)\n    dfsVisit(graphAdj, source, visited)\n}\n\nfun main() {\n    val n = 6\n    val graphAdj = Array(n) { mutableListOf<Int>() }\n    val edges = listOf(0 to 1, 0 to 2, 1 to 3, 1 to 4, 2 to 5)\n    for ((u, v) in edges) { graphAdj[u].add(v); graphAdj[v].add(u) }\n    dfs(graphAdj, 0, n)\n}',
        scala:
          'object Main extends App {\n    def dfsVisit(graphAdj: Array[scala.collection.mutable.ListBuffer[Int]],\n                 u: Int, visited: Array[Boolean]): Unit = {\n        visited(u) = true\n        println(s"Visiting: $u")\n        for (v <- graphAdj(u) if !visited(v)) dfsVisit(graphAdj, v, visited)\n    }\n\n    def dfs(graphAdj: Array[scala.collection.mutable.ListBuffer[Int]],\n            source: Int, n: Int): Unit = {\n        val visited = Array.fill(n)(false)\n        dfsVisit(graphAdj, source, visited)\n    }\n\n    val n = 6\n    val graphAdj = Array.fill(n)(scala.collection.mutable.ListBuffer[Int]())\n    val edges = List((0,1),(0,2),(1,3),(1,4),(2,5))\n    for ((u, v) <- edges) { graphAdj(u) += v; graphAdj(v) += u }\n    dfs(graphAdj, 0, n)\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc dfsVisit(graphAdj [][]int, u int, visited []bool) {\n    visited[u] = true\n    fmt.Printf("Visiting: %d\\n", u)\n    for _, v := range graphAdj[u] {\n        if !visited[v] { dfsVisit(graphAdj, v, visited) }\n    }\n}\n\nfunc dfs(graphAdj [][]int, source, n int) {\n    visited := make([]bool, n)\n    dfsVisit(graphAdj, source, visited)\n}\n\nfunc main() {\n    n := 6\n    graphAdj := make([][]int, n)\n    addEdge := func(u, v int) {\n        graphAdj[u] = append(graphAdj[u], v)\n        graphAdj[v] = append(graphAdj[v], u)\n    }\n    addEdge(0,1); addEdge(0,2); addEdge(1,3); addEdge(1,4); addEdge(2,5)\n    dfs(graphAdj, 0, n)\n}',
        rust: 'fn dfs_visit(graph_adj: &Vec<Vec<usize>>, u: usize, visited: &mut Vec<bool>) {\n    visited[u] = true;\n    println!("Visiting: {}", u);\n    for &v in &graph_adj[u] {\n        if !visited[v] { dfs_visit(graph_adj, v, visited); }\n    }\n}\n\nfn dfs(graph_adj: &Vec<Vec<usize>>, source: usize, n: usize) {\n    let mut visited = vec![false; n];\n    dfs_visit(graph_adj, source, &mut visited);\n}\n\nfn main() {\n    let n = 6;\n    let mut graph_adj = vec![vec![]; n];\n    let edges = vec![(0,1),(0,2),(1,3),(1,4),(2,5)];\n    for (u, v) in edges {\n        graph_adj[u].push(v);\n        graph_adj[v].push(u);\n    }\n    dfs(&graph_adj, 0, n);\n}',
      },
    },
    {
      name: "Topological Sort",
      href: "/algorithms/graphs/topological-sort",
      type: "Medium",
      related: [
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "Tarjan's SCC",
          href: "/algorithms/graphs/tarjans",
        },
        {
          name: "Queue Implementation",
          href: "/algorithms/queues/implementation",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Topological Sort",
        },
        {
          tag: "p",
          text: "Topological Sort produces a linear ordering of the vertices of a Directed Acyclic Graph (DAG) such that for every directed edge u → v, u appears before v in the ordering. It only makes sense for DAGs — a graph with a cycle has no valid topological order, since cyclic dependencies create a contradiction (A must come before B, but B must also come before A).",
        },
        {
          tag: "p",
          text: "Two standard approaches exist: Kahn's algorithm (BFS-based, repeatedly removing nodes with in-degree zero) and DFS-based (post-order traversal, reversed). Both run in O(V + E) and both naturally detect cycles as a side effect — Kahn's by failing to process all vertices, DFS-based by detecting a back-edge.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Build/task scheduling where some tasks depend on others completing first (build systems, package managers, course prerequisite ordering)",
            "Detecting circular dependencies (the algorithm fails or reports a cycle if one exists)",
            "Compiler/spreadsheet dependency resolution — determining the order to evaluate expressions",
            "As a preprocessing step for dynamic programming on DAGs (process nodes in topological order so all dependencies are already resolved)",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "A topological order is not necessarily unique — any graph with vertices that have no dependency relationship between them admits multiple valid orderings.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(V + E)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(V + E)",
          },
          {
            tag: "p",
            text: "Kahn's algorithm always processes every vertex once and every edge once while decrementing in-degrees, regardless of the DAG's specific shape — there's no early-exit shortcut.",
          },
          {
            tag: "ul",
            items: [
              "Initial in-degree computation: scan all edges once — O(E)",
              "Each vertex is enqueued and dequeued exactly once when its in-degree hits zero: O(V)",
              "Each edge is examined exactly once to decrement a neighbor's in-degree: O(E)",
              "Total: O(V + E)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(V + E)",
          },
          {
            tag: "p",
            text: "Both Kahn's and DFS-based approaches perform a fixed, structurally-determined amount of work per vertex and edge — there's no value-dependent branching that changes the iteration count.",
          },
          {
            tag: "ul",
            items: [
              "DFS-based: standard DFS traversal cost, O(V + E), plus O(V) to reverse the post-order result",
              "Kahn's: O(V + E) as above",
              "Both approaches are asymptotically identical regardless of graph shape, as long as it's a valid DAG",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(V + E)",
          },
          {
            tag: "p",
            text: "No DAG structure increases the cost beyond visiting every vertex and edge exactly once — even a graph that is 'almost' a total order (a single long chain) costs the same asymptotic O(V + E).",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(V + E)",
              "Cycle detection (when the graph is not actually a DAG) also completes in O(V + E) — Kahn's simply terminates with fewer than V vertices processed",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Kahn's algorithm needs an in-degree array and a queue, both sized to V; the DFS-based approach needs a visited set and a result stack, also both O(V).",
          },
          {
            tag: "ul",
            items: ["in-degree array: O(V)", "queue: up to O(V)", "result list: O(V)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by the number of vertices, regardless of edge density or graph shape (the adjacency list itself is typically counted as O(V + E) input, not algorithm overhead).",
          },
          {
            tag: "ul",
            items: ["in-degree / visited tracking: O(V)", "output ordering: O(V)"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Even a graph where the entire vertex set is simultaneously 'ready' (in-degree zero) at the start keeps the queue bounded by O(V) — it can never exceed the total vertex count.",
          },
          {
            tag: "ul",
            items: [
              "Maximum queue size: O(V)",
              "DFS recursion stack (DFS-based variant): up to O(V) in the worst case of a single long chain",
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
          text: "Kahn's algorithm (BFS-based):",
        },
        {
          tag: "code",
          language: "text",
          text: "function topologicalSort(graph):\n    inDegree ← map of vertex → 0, for all vertices\n    for u in graph.vertices:\n        for v in graph.adjacent(u):\n            inDegree[v] ← inDegree[v] + 1\n\n    queue ← all vertices with inDegree == 0\n    result ← empty list\n\n    while queue is not empty:\n        u ← dequeue(queue)\n        append u to result\n\n        for v in graph.adjacent(u):\n            inDegree[v] ← inDegree[v] − 1\n            if inDegree[v] == 0:\n                enqueue(queue, v)\n\n    if length(result) != number of vertices:\n        return CYCLE_DETECTED       // graph is not a DAG\n\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Compute the in-degree (number of incoming edges) for every vertex by scanning all edges once.",
            "Initialise a queue with every vertex that has in-degree zero — these have no unresolved dependencies and can be processed first.",
            "Repeatedly dequeue a vertex, append it to the result ordering, and 'remove' it from the graph by decrementing the in-degree of each of its neighbors.",
            "Whenever a neighbor's in-degree drops to zero, all its dependencies have now been satisfied — enqueue it.",
            "If the final result contains all V vertices, it's a valid topological order. If fewer vertices were processed, the remaining vertices form a cycle (their in-degree never reaches zero because they depend on each other).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: a vertex is only enqueued once all of its prerequisite vertices (everything with an edge pointing to it) have already been added to the result. This directly enforces the topological-order requirement: every edge u → v has u processed (and removed from consideration) before v's in-degree can reach zero. If the graph has a cycle, every vertex in that cycle perpetually has at least one unresolved incoming edge from within the cycle, so none of them can ever reach in-degree zero — correctly signalling that no valid topological order exists.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nvector<int> topologicalSort(vector<vector<int>>& graph_adj, int n) {\n    vector<int> inDegree(n, 0);\n    for (int u = 0; u < n; u++)\n        for (int v : graph_adj[u])\n            inDegree[v]++;\n\n    queue<int> q;\n    for (int i = 0; i < n; i++)\n        if (inDegree[i] == 0) q.push(i);\n\n    vector<int> result;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        result.push_back(u);\n        for (int v : graph_adj[u]) {\n            if (--inDegree[v] == 0) q.push(v);\n        }\n    }\n\n    if ((int)result.size() != n) {\n        cout << "Cycle detected — not a DAG\\n";\n        return {};\n    }\n    return result;\n}\n\nint main() {\n    int n = 6;\n    vector<vector<int>> graph_adj(n);\n    graph_adj[5].push_back(2); graph_adj[5].push_back(0);\n    graph_adj[4].push_back(0); graph_adj[4].push_back(1);\n    graph_adj[2].push_back(3); graph_adj[3].push_back(1);\n\n    vector<int> order = topologicalSort(graph_adj, n);\n    cout << "Topological Order: ";\n    for (int v : order) cout << v << " ";\n    cout << endl;\n    return 0;\n}',
        python:
          'from collections import deque\n\ndef topological_sort(graph_adj, n):\n    in_degree = [0] * n\n    for u in range(n):\n        for v in graph_adj[u]:\n            in_degree[v] += 1\n\n    queue = deque(i for i in range(n) if in_degree[i] == 0)\n    result = []\n\n    while queue:\n        u = queue.popleft()\n        result.append(u)\n        for v in graph_adj[u]:\n            in_degree[v] -= 1\n            if in_degree[v] == 0:\n                queue.append(v)\n\n    if len(result) != n:\n        print("Cycle detected — not a DAG")\n        return []\n    return result\n\nif __name__ == "__main__":\n    n = 6\n    graph_adj = [[] for _ in range(n)]\n    graph_adj[5].extend([2, 0])\n    graph_adj[4].extend([0, 1])\n    graph_adj[2].append(3)\n    graph_adj[3].append(1)\n\n    order = topological_sort(graph_adj, n)\n    print("Topological Order:", order)',
        java: 'import java.util.*;\n\npublic class Main {\n    static int[] topologicalSort(List<List<Integer>> graphAdj, int n) {\n        int[] inDegree = new int[n];\n        for (int u = 0; u < n; u++)\n            for (int v : graphAdj.get(u)) inDegree[v]++;\n\n        Queue<Integer> queue = new LinkedList<>();\n        for (int i = 0; i < n; i++)\n            if (inDegree[i] == 0) queue.add(i);\n\n        int[] result = new int[n];\n        int idx = 0;\n        while (!queue.isEmpty()) {\n            int u = queue.poll();\n            result[idx++] = u;\n            for (int v : graphAdj.get(u))\n                if (--inDegree[v] == 0) queue.add(v);\n        }\n\n        if (idx != n) { System.out.println("Cycle detected"); return new int[]{}; }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int n = 6;\n        List<List<Integer>> graphAdj = new ArrayList<>();\n        for (int i = 0; i < n; i++) graphAdj.add(new ArrayList<>());\n        graphAdj.get(5).addAll(Arrays.asList(2, 0));\n        graphAdj.get(4).addAll(Arrays.asList(0, 1));\n        graphAdj.get(2).add(3);\n        graphAdj.get(3).add(1);\n\n        int[] order = topologicalSort(graphAdj, n);\n        System.out.print("Topological Order: ");\n        for (int v : order) System.out.print(v + " ");\n        System.out.println();\n    }\n}',
        js: 'function topologicalSort(graphAdj, n) {\n    const inDegree = new Array(n).fill(0);\n    for (let u = 0; u < n; u++)\n        for (const v of graphAdj[u]) inDegree[v]++;\n\n    const queue = [];\n    for (let i = 0; i < n; i++)\n        if (inDegree[i] === 0) queue.push(i);\n\n    const result = [];\n    let front = 0;\n    while (front < queue.length) {\n        const u = queue[front++];\n        result.push(u);\n        for (const v of graphAdj[u])\n            if (--inDegree[v] === 0) queue.push(v);\n    }\n\n    if (result.length !== n) { console.log("Cycle detected"); return []; }\n    return result;\n}\n\nconst n = 6;\nconst graphAdj = Array.from({length: n}, () => []);\ngraphAdj[5].push(2, 0); graphAdj[4].push(0, 1);\ngraphAdj[2].push(3); graphAdj[3].push(1);\nconsole.log("Topological Order:", topologicalSort(graphAdj, n));',
        c: '#include <stdio.h>\n#include <string.h>\n#define MAXN 100\n\nint graph_adj[MAXN][MAXN], deg[MAXN], inDegree[MAXN];\nint queue[MAXN], result[MAXN];\n\nvoid addEdge(int u, int v) { graph_adj[u][deg[u]++] = v; inDegree[v]++; }\n\nint topologicalSort(int n) {\n    int front = 0, back = 0, idx = 0;\n    for (int i = 0; i < n; i++)\n        if (inDegree[i] == 0) queue[back++] = i;\n\n    while (front < back) {\n        int u = queue[front++];\n        result[idx++] = u;\n        for (int i = 0; i < deg[u]; i++) {\n            int v = graph_adj[u][i];\n            if (--inDegree[v] == 0) queue[back++] = v;\n        }\n    }\n    return idx == n;\n}\n\nint main() {\n    int n = 6;\n    memset(deg, 0, sizeof(deg));\n    memset(inDegree, 0, sizeof(inDegree));\n    addEdge(5,2); addEdge(5,0); addEdge(4,0);\n    addEdge(4,1); addEdge(2,3); addEdge(3,1);\n\n    if (topologicalSort(n)) {\n        printf("Topological Order: ");\n        for (int i = 0; i < n; i++) printf("%d ", result[i]);\n        printf("\\n");\n    } else printf("Cycle detected\\n");\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int[] TopologicalSort(List<int>[] graphAdj, int n) {\n        int[] inDegree = new int[n];\n        for (int u = 0; u < n; u++)\n            foreach (int v in graphAdj[u]) inDegree[v]++;\n\n        var queue = new Queue<int>();\n        for (int i = 0; i < n; i++)\n            if (inDegree[i] == 0) queue.Enqueue(i);\n\n        var result = new List<int>();\n        while (queue.Count > 0) {\n            int u = queue.Dequeue();\n            result.Add(u);\n            foreach (int v in graphAdj[u])\n                if (--inDegree[v] == 0) queue.Enqueue(v);\n        }\n\n        if (result.Count != n) { Console.WriteLine("Cycle detected"); return new int[]{}; }\n        return result.ToArray();\n    }\n\n    static void Main() {\n        int n = 6;\n        var graphAdj = new List<int>[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new List<int>();\n        graphAdj[5].AddRange(new[]{2,0}); graphAdj[4].AddRange(new[]{0,1});\n        graphAdj[2].Add(3); graphAdj[3].Add(1);\n\n        int[] order = TopologicalSort(graphAdj, n);\n        Console.WriteLine("Topological Order: " + string.Join(" ", order));\n    }\n}',
        swift:
          'func topologicalSort(graphAdj: [[Int]], n: Int) -> [Int] {\n    var inDegree = Array(repeating: 0, count: n)\n    for u in 0..<n { for v in graphAdj[u] { inDegree[v] += 1 } }\n\n    var queue = (0..<n).filter { inDegree[$0] == 0 }\n    var result = [Int]()\n    var front = 0\n\n    while front < queue.count {\n        let u = queue[front]; front += 1\n        result.append(u)\n        for v in graphAdj[u] {\n            inDegree[v] -= 1\n            if inDegree[v] == 0 { queue.append(v) }\n        }\n    }\n\n    if result.count != n { print("Cycle detected"); return [] }\n    return result\n}\n\nvar graphAdj = [[Int]](repeating: [], count: 6)\ngraphAdj[5] = [2, 0]; graphAdj[4] = [0, 1]\ngraphAdj[2] = [3]; graphAdj[3] = [1]\nprint("Topological Order:", topologicalSort(graphAdj: graphAdj, n: 6))',
        kotlin:
          'import java.util.LinkedList\n\nfun topologicalSort(graphAdj: Array<MutableList<Int>>, n: Int): List<Int> {\n    val inDegree = IntArray(n)\n    for (u in 0 until n) for (v in graphAdj[u]) inDegree[v]++\n\n    val queue = LinkedList<Int>()\n    for (i in 0 until n) if (inDegree[i] == 0) queue.add(i)\n\n    val result = mutableListOf<Int>()\n    while (queue.isNotEmpty()) {\n        val u = queue.poll()\n        result.add(u)\n        for (v in graphAdj[u])\n            if (--inDegree[v] == 0) queue.add(v)\n    }\n\n    if (result.size != n) { println("Cycle detected"); return emptyList() }\n    return result\n}\n\nfun main() {\n    val n = 6\n    val graphAdj = Array(n) { mutableListOf<Int>() }\n    graphAdj[5].addAll(listOf(2, 0)); graphAdj[4].addAll(listOf(0, 1))\n    graphAdj[2].add(3); graphAdj[3].add(1)\n    println("Topological Order: ${topologicalSort(graphAdj, n)}")\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def topologicalSort(graphAdj: Array[mutable.ListBuffer[Int]], n: Int): List[Int] = {\n        val inDegree = Array.fill(n)(0)\n        for (u <- 0 until n; v <- graphAdj(u)) inDegree(v) += 1\n\n        val queue = mutable.Queue[Int]()\n        for (i <- 0 until n if inDegree(i) == 0) queue.enqueue(i)\n\n        val result = mutable.ListBuffer[Int]()\n        while (queue.nonEmpty) {\n            val u = queue.dequeue()\n            result += u\n            for (v <- graphAdj(u)) {\n                inDegree(v) -= 1\n                if (inDegree(v) == 0) queue.enqueue(v)\n            }\n        }\n\n        if (result.length != n) { println("Cycle detected"); return List() }\n        result.toList\n    }\n\n    val n = 6\n    val graphAdj = Array.fill(n)(mutable.ListBuffer[Int]())\n    graphAdj(5) ++= List(2, 0); graphAdj(4) ++= List(0, 1)\n    graphAdj(2) += 3; graphAdj(3) += 1\n    println(s"Topological Order: ${topologicalSort(graphAdj, n)}")\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc topologicalSort(graphAdj [][]int, n int) []int {\n    inDegree := make([]int, n)\n    for u := 0; u < n; u++ {\n        for _, v := range graphAdj[u] { inDegree[v]++ }\n    }\n\n    queue := []int{}\n    for i := 0; i < n; i++ {\n        if inDegree[i] == 0 { queue = append(queue, i) }\n    }\n\n    result := []int{}\n    for len(queue) > 0 {\n        u := queue[0]; queue = queue[1:]\n        result = append(result, u)\n        for _, v := range graphAdj[u] {\n            inDegree[v]--\n            if inDegree[v] == 0 { queue = append(queue, v) }\n        }\n    }\n\n    if len(result) != n { fmt.Println("Cycle detected"); return nil }\n    return result\n}\n\nfunc main() {\n    n := 6\n    graphAdj := make([][]int, n)\n    graphAdj[5] = []int{2, 0}; graphAdj[4] = []int{0, 1}\n    graphAdj[2] = []int{3}; graphAdj[3] = []int{1}\n    fmt.Println("Topological Order:", topologicalSort(graphAdj, n))\n}',
        rust: 'use std::collections::VecDeque;\n\nfn topological_sort(graph_adj: &Vec<Vec<usize>>, n: usize) -> Option<Vec<usize>> {\n    let mut in_degree = vec![0usize; n];\n    for u in 0..n {\n        for &v in &graph_adj[u] { in_degree[v] += 1; }\n    }\n\n    let mut queue = VecDeque::new();\n    for i in 0..n { if in_degree[i] == 0 { queue.push_back(i); } }\n\n    let mut result = Vec::new();\n    while let Some(u) = queue.pop_front() {\n        result.push(u);\n        for &v in &graph_adj[u] {\n            in_degree[v] -= 1;\n            if in_degree[v] == 0 { queue.push_back(v); }\n        }\n    }\n\n    if result.len() != n { println!("Cycle detected"); return None; }\n    Some(result)\n}\n\nfn main() {\n    let n = 6;\n    let mut graph_adj = vec![vec![]; n];\n    graph_adj[5] = vec![2, 0]; graph_adj[4] = vec![0, 1];\n    graph_adj[2] = vec![3]; graph_adj[3] = vec![1];\n    if let Some(order) = topological_sort(&graph_adj, n) {\n        println!("Topological Order: {:?}", order);\n    }\n}',
      },
    },
    {
      name: "Union-Find (Disjoint Set Union)",
      href: "/algorithms/graphs/union-find",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Union-Find (Disjoint Set Union)",
        },
        {
          tag: "p",
          text: "Imagine managing a social network where people constantly form friendships and you keep getting asked: 'Are Alice and Bob in the same friend circle?' Running a full BFS or DFS on every single question would take O(V + E) each time—far too slow when edges arrive live.",
        },
        {
          tag: "p",
          text: "Union-Find (also called Disjoint Set Union, or DSU) represents every group as a tiny tree with one 'team captain' (the root). Two optimizations—Path Compression (pointing every visited node directly to its captain) and Union by Rank (always attaching the shorter tree under the taller one)—make both merging groups and checking connectivity run in virtually O(1) time.",
        },
        {
          tag: "h2",
          text: "Where Union-Find shines",
        },
        {
          tag: "ul",
          items: [
            "Kruskal's Minimum Spanning Tree: checking in O(alpha(V)) whether adding an edge creates a cycle.",
            "Dynamic connectivity: counting connected components as edges are added online.",
            "Equivalence classes: grouping accounts with shared emails, pixels in image segmentation, or network routers.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The amortized time per operation is O(alpha(n)), where alpha is the inverse Ackermann function—less than 5 for any input size smaller than the number of atoms in the universe.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(α(n))",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1)",
          },
          {
            tag: "p",
            text: "When a node is already a root or points directly to its root after prior path compression, find() completes in a single array lookup.",
          },
          {
            tag: "ul",
            items: [
              "Direct root check parent[x] == x: O(1)",
              "unite() with already-compressed roots: O(1)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(α(n)) amortized",
          },
          {
            tag: "p",
            text: "Tarjan proved that m operations of find and unite with both Path Compression and Union by Rank take O(m · α(n)) total time, where α is the inverse Ackermann function.",
          },
          {
            tag: "ul",
            items: [
              "α(n) ≤ 4 for every practical input size up to n = 10^80 (more than atoms in the observable universe)",
              "Effectively O(1) amortized per operation",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(α(n)) amortized / O(log n) single op",
          },
          {
            tag: "p",
            text: "Union by Rank alone bounds any single uncompressed tree height to ⌊log₂ n⌋; adding Path Compression flattens traversed paths so any sequence of m operations stays O(m · α(n)).",
          },
          {
            tag: "ul",
            items: [
              "Initialization of n nodes: O(n)",
              "Sequence of m find/unite operations: O(m · α(n))",
              "Without either optimization, a single find could degrade to O(n) on a chain",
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
            text: "The DSU always allocates two flat integer arrays of length n (parent and rank/size).",
          },
          {
            tag: "ul",
            items: ["parent array: n integers → O(n)", "rank (or size) array: n integers → O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "No adjacency lists or edge pointers are stored — only the parent and rank arrays plus negligible recursion depth in find().",
          },
          {
            tag: "ul",
            items: [
              "Total array storage: 2n integers = O(n)",
              "Recursive find() stack depth is bounded by tree height (effectively O(1) after compression)",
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
            text: "Even with m ≫ n union/find operations, no additional memory is allocated beyond the initial O(n) arrays.",
          },
          {
            tag: "ul",
            items: [
              "Fixed O(n) space regardless of edge count m",
              "Iterative path compression (path halving) eliminates even the O(log n) call stack",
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
          text: "Union-Find maintains a forest of rooted trees where each tree represents one connected component. Combining Path Compression in find() with Union by Rank (or Size) in unite() keeps every tree almost flat.",
        },
        {
          tag: "code",
          language: "text",
          text: "struct DSU(n):\n    parent ← [0, 1, 2, ..., n − 1]\n    rank   ← [0, 0, 0, ..., 0]\n\n    function find(x):\n        if parent[x] ≠ x:\n            parent[x] ← find(parent[x])    // path compression\n        return parent[x]\n\n    function unite(a, b):\n        rootA ← find(a)\n        rootB ← find(b)\n        if rootA == rootB:\n            return false                   // already in same component (cycle!)\n\n        if rank[rootA] < rank[rootB]:\n            swap(rootA, rootB)\n        parent[rootB] ← rootA              // attach shorter tree under taller root\n        if rank[rootA] == rank[rootB]:\n            rank[rootA] ← rank[rootA] + 1\n        return true",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise n isolated components: every node starts as its own root (parent[i] = i) with rank[i] = 0.",
            "In find(x), walk upward until hitting the root where parent[r] == r. On the way back down the recursion, rewire every visited node directly to the root (Path Compression).",
            "In unite(a, b), resolve both roots via find(a) and find(b). If rootA == rootB, a and b are already connected — adding an edge between them would form a cycle, so return false.",
            "Otherwise, attach the lower-rank root under the higher-rank root (Union by Rank) so the resulting tree height never grows unnecessarily.",
            "Only when both roots share the exact same rank does attaching one under the other increase the combined height by 1 — increment rank[rootA].",
            "Return true to confirm two previously disjoint components were merged.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: "With n = 5 ({0}, {1}, {2}, {3}, {4}): unite(0, 1) makes parent[1]=0 and rank[0]=1. unite(2, 3) makes parent[3]=2 and rank[2]=1. unite(1, 3) resolves roots 0 and 2 (both rank 1), attaches 2 under 0 (parent[2]=0, rank[0]=2). Now calling find(3) walks 3 → 2 → 0 and compresses parent[3]=0 directly, so future find(3) calls finish in 1 hop.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct DSU {\n    vector<int> parent, rankArr;\n    DSU(int n) : parent(n), rankArr(n, 0) {\n        for (int i = 0; i < n; i++) parent[i] = i;\n    }\n    int find(int x) {\n        if (parent[x] != x) parent[x] = find(parent[x]);\n        return parent[x];\n    }\n    bool unite(int a, int b) {\n        int ra = find(a), rb = find(b);\n        if (ra == rb) return false;\n        if (rankArr[ra] < rankArr[rb]) swap(ra, rb);\n        parent[rb] = ra;\n        if (rankArr[ra] == rankArr[rb]) rankArr[ra]++;\n        return true;\n    }\n};\n\nint main() {\n    DSU dsu(5);\n    dsu.unite(0, 1);\n    dsu.unite(1, 2);\n    dsu.unite(3, 4);\n    cout << "0 & 2 connected: " << (dsu.find(0) == dsu.find(2)) << endl;\n    cout << "0 & 4 connected: " << (dsu.find(0) == dsu.find(4)) << endl;\n    return 0;\n}',
        python:
          "class DSU:\n    def __init__(self, n: int):\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def unite(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        if self.rank[ra] < self.rank[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra\n        if self.rank[ra] == self.rank[rb]:\n            self.rank[ra] += 1\n        return True\n\ndsu = DSU(5)\ndsu.unite(0, 1); dsu.unite(1, 2); dsu.unite(3, 4)\nprint(dsu.find(0) == dsu.find(2), dsu.find(0) == dsu.find(4))",
        java: 'public class UnionFind {\n    private final int[] parent, rank;\n    public UnionFind(int n) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n    }\n    public int find(int x) {\n        if (parent[x] != x) parent[x] = find(parent[x]);\n        return parent[x];\n    }\n    public boolean unite(int a, int b) {\n        int ra = find(a), rb = find(b);\n        if (ra == rb) return false;\n        if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }\n        parent[rb] = ra;\n        if (rank[ra] == rank[rb]) rank[ra]++;\n        return true;\n    }\n    public static void main(String[] args) {\n        UnionFind uf = new UnionFind(5);\n        uf.unite(0, 1); uf.unite(1, 2); uf.unite(3, 4);\n        System.out.println((uf.find(0) == uf.find(2)) + " " + (uf.find(0) == uf.find(4)));\n    }\n}',
        js: "class DSU {\n  constructor(n) {\n    this.parent = Array.from({ length: n }, (_, i) => i);\n    this.rank = new Array(n).fill(0);\n  }\n  find(x) {\n    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);\n    return this.parent[x];\n  }\n  unite(a, b) {\n    let ra = this.find(a), rb = this.find(b);\n    if (ra === rb) return false;\n    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];\n    this.parent[rb] = ra;\n    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;\n    return true;\n  }\n}\n\nconst dsu = new DSU(5);\ndsu.unite(0, 1); dsu.unite(1, 2); dsu.unite(3, 4);\nconsole.log(dsu.find(0) === dsu.find(2), dsu.find(0) === dsu.find(4));",
        c: '#include <stdio.h>\n#include <stdbool.h>\n\nint parent[64], rnk[64];\nvoid initDSU(int n) { for (int i = 0; i < n; i++) { parent[i] = i; rnk[i] = 0; } }\nint find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\nbool unite(int a, int b) {\n    int ra = find(a), rb = find(b);\n    if (ra == rb) return false;\n    if (rnk[ra] < rnk[rb]) { int t = ra; ra = rb; rb = t; }\n    parent[rb] = ra;\n    if (rnk[ra] == rnk[rb]) rnk[ra]++;\n    return true;\n}\n\nint main(void) {\n    initDSU(5); unite(0, 1); unite(1, 2); unite(3, 4);\n    printf("%d %d\\n", find(0) == find(2), find(0) == find(4));\n    return 0;\n}',
        "c#": 'using System;\n\nclass DSU {\n    private readonly int[] parent, rank;\n    public DSU(int n) {\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n    }\n    public int Find(int x) => parent[x] == x ? x : parent[x] = Find(parent[x]);\n    public bool Unite(int a, int b) {\n        int ra = Find(a), rb = Find(b);\n        if (ra == rb) return false;\n        if (rank[ra] < rank[rb]) (ra, rb) = (rb, ra);\n        parent[rb] = ra;\n        if (rank[ra] == rank[rb]) rank[ra]++;\n        return true;\n    }\n    static void Main() {\n        var dsu = new DSU(5);\n        dsu.Unite(0, 1); dsu.Unite(1, 2); dsu.Unite(3, 4);\n        Console.WriteLine($"{dsu.Find(0) == dsu.Find(2)} {dsu.Find(0) == dsu.Find(4)}");\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype DSU struct{ parent, rank []int }\n\nfunc NewDSU(n int) *DSU {\n    p := make([]int, n)\n    for i := range p { p[i] = i }\n    return &DSU{parent: p, rank: make([]int, n)}\n}\nfunc (d *DSU) Find(x int) int {\n    if d.parent[x] != x { d.parent[x] = d.Find(d.parent[x]) }\n    return d.parent[x]\n}\nfunc (d *DSU) Unite(a, b int) bool {\n    ra, rb := d.Find(a), d.Find(b)\n    if ra == rb { return false }\n    if d.rank[ra] < d.rank[rb] { ra, rb = rb, ra }\n    d.parent[rb] = ra\n    if d.rank[ra] == d.rank[rb] { d.rank[ra]++ }\n    return true\n}\n\nfunc main() {\n    d := NewDSU(5); d.Unite(0, 1); d.Unite(1, 2); d.Unite(3, 4)\n    fmt.Println(d.Find(0) == d.Find(2), d.Find(0) == d.Find(4))\n}',
        rust: 'struct DSU { parent: Vec<usize>, rank: Vec<usize> }\n\nimpl DSU {\n    fn new(n: usize) -> Self { Self { parent: (0..n).collect(), rank: vec![0; n] } }\n    fn find(&mut self, x: usize) -> usize {\n        if self.parent[x] != x { self.parent[x] = self.find(self.parent[x]); }\n        self.parent[x]\n    }\n    fn unite(&mut self, a: usize, b: usize) -> bool {\n        let (mut ra, mut rb) = (self.find(a), self.find(b));\n        if ra == rb { return false; }\n        if self.rank[ra] < self.rank[rb] { std::mem::swap(&mut ra, &mut rb); }\n        self.parent[rb] = ra;\n        if self.rank[ra] == self.rank[rb] { self.rank[ra] += 1; }\n        true\n    }\n}\n\nfn main() {\n    let mut d = DSU::new(5);\n    d.unite(0, 1); d.unite(1, 2); d.unite(3, 4);\n    println!("{} {}", d.find(0) == d.find(2), d.find(0) == d.find(4));\n}',
        swift:
          "class DSU {\n    var parent: [Int], rank: [Int]\n    init(_ n: Int) { parent = Array(0..<n); rank = Array(repeating: 0, count: n) }\n    func find(_ x: Int) -> Int {\n        if parent[x] != x { parent[x] = find(parent[x]) }\n        return parent[x]\n    }\n    func unite(_ a: Int, _ b: Int) -> Bool {\n        var ra = find(a), rb = find(b)\n        if ra == rb { return false }\n        if rank[ra] < rank[rb] { swap(&ra, &rb) }\n        parent[rb] = ra\n        if rank[ra] == rank[rb] { rank[ra] += 1 }\n        return true\n    }\n}\n\nlet d = DSU(5); _ = d.unite(0, 1); _ = d.unite(1, 2); _ = d.unite(3, 4)\nprint(d.find(0) == d.find(2), d.find(0) == d.find(4))",
        kotlin:
          'class DSU(n: Int) {\n    private val parent = IntArray(n) { it }\n    private val rank = IntArray(n)\n    fun find(x: Int): Int {\n        if (parent[x] != x) parent[x] = find(parent[x])\n        return parent[x]\n    }\n    fun unite(a: Int, b: Int): Boolean {\n        var ra = find(a); var rb = find(b)\n        if (ra == rb) return false\n        if (rank[ra] < rank[rb]) { val t = ra; ra = rb; rb = t }\n        parent[rb] = ra\n        if (rank[ra] == rank[rb]) rank[ra]++\n        return true\n    }\n}\n\nfun main() {\n    val d = DSU(5); d.unite(0, 1); d.unite(1, 2); d.unite(3, 4)\n    println("${d.find(0) == d.find(2)} ${d.find(0) == d.find(4)}")\n}',
        scala:
          'class DSU(n: Int) {\n  private val parent = Array.tabulate(n)(identity)\n  private val rank = new Array[Int](n)\n  def find(x: Int): Int = {\n    if (parent(x) != x) parent(x) = find(parent(x))\n    parent(x)\n  }\n  def unite(a: Int, b: Int): Boolean = {\n    var ra = find(a); var rb = find(b)\n    if (ra == rb) return false\n    if (rank(ra) < rank(rb)) { val t = ra; ra = rb; rb = t }\n    parent(rb) = ra\n    if (rank(ra) == rank(rb)) rank(ra) += 1\n    true\n  }\n}\n\nobject Main extends App {\n  val d = new DSU(5); d.unite(0, 1); d.unite(1, 2); d.unite(3, 4)\n  println(s"${d.find(0) == d.find(2)} ${d.find(0) == d.find(4)}")\n}',
      },
      related: [
        {
          name: "Kruskal's Algorithm",
          href: "/algorithms/graphs/kruskal",
        },
        {
          name: "Prim's Algorithm",
          href: "/algorithms/graphs/prim",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
      ],
    },
    {
      name: "Dijkstra's Algorithm",
      href: "/algorithms/graphs/dijkstra",
      type: "Medium",
      related: [
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "Bellman-Ford Algorithm",
          href: "/algorithms/graphs/bellman-ford",
        },
        {
          name: "Floyd-Warshall Algorithm",
          href: "/algorithms/graphs/floyd-warshall",
        },
        {
          name: "Prim's Algorithm",
          href: "/algorithms/graphs/prim",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Dijkstra's Algorithm",
        },
        {
          tag: "p",
          text: "Dijkstra's Algorithm, devised by Edsger Dijkstra in 1956, finds the shortest path from a single source vertex to every other vertex in a weighted graph with non-negative edge weights. It greedily expands outward from the source, always finalising the closest not-yet-finalised vertex next, using a priority queue (min-heap) to efficiently find that closest vertex at every step.",
        },
        {
          tag: "p",
          text: "It can be thought of as a weighted generalisation of BFS: where BFS uses a plain queue and treats every edge as cost 1, Dijkstra uses a priority queue ordered by cumulative path cost, allowing it to correctly handle edges of different weights while still guaranteeing the first-finalised distance for each vertex is its true shortest distance.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Single-source shortest path on a weighted graph with all non-negative edge weights",
            "Routing/navigation problems (e.g. road networks where edge weight = distance or time)",
            "Network routing protocols (e.g. OSPF uses a Dijkstra-based approach)",
            "Any problem reducible to 'minimum cost to reach state X from state Y' where costs are non-negative",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Dijkstra produces silently incorrect results in the presence of negative edge weights — it does not raise an error, it just returns a wrong shortest-path value, since its greedy finalisation assumes distances only ever increase.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O((V + E) log V)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "Using a binary heap priority queue, every vertex extraction and every edge relaxation costs O(log V), and the algorithm always processes every reachable vertex and edge at least once — there's no shortcut even for the most favourable weight distribution.",
          },
          {
            tag: "ul",
            items: [
              "Each of the V vertices is extracted from the priority queue exactly once: O(V log V)",
              "Each of the E edges can trigger at most one decrease-key/insert operation: O(E log V)",
              "Combined: O((V + E) log V)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "The binary-heap-based implementation performs the same structural sequence of extract-min and insert/decrease-key operations regardless of the specific edge weight values, only their relative ordering affects which vertex gets extracted when, not the asymptotic operation count.",
          },
          {
            tag: "ul",
            items: [
              "V extract-min operations: O(V log V)",
              "Up to E insert/decrease-key operations (one potential relaxation per edge): O(E log V)",
              "Total: O((V + E) log V), the standard binary-heap bound",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "No edge-weight configuration increases Dijkstra's asymptotic cost beyond the standard bound — even a fully dense graph where every edge triggers a relaxation still fits within this envelope.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average: O((V + E) log V) with a binary heap",
              "Using a Fibonacci heap instead, this improves to O(E + V log V), since decrease-key becomes O(1) amortised — relevant for very dense graphs",
              "For a dense graph (E ≈ V²), an adjacency-matrix-based O(V²) implementation (without a heap) can actually outperform the heap-based version, since the heap overhead isn't worth it when nearly every edge exists",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Dijkstra maintains a distance array, a visited/finalised set, and a priority queue, all sized proportional to the number of vertices.",
          },
          {
            tag: "ul",
            items: [
              "distance array: O(V)",
              "priority queue: up to O(V) entries",
              "visited/finalised set: O(V)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by vertex count, since the distance and visited tracking structures must accommodate every vertex regardless of how the priority queue churns through insertions.",
          },
          {
            tag: "ul",
            items: [
              "distance[], visited[]: O(V) each",
              "priority queue contents: bounded by O(V) distinct vertices (with decrease-key) or O(E) lazy entries (with lazy deletion)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V + E)",
          },
          {
            tag: "p",
            text: "Implementations using 'lazy deletion' (inserting a new priority queue entry on every relaxation instead of updating in place) can grow the queue to O(E) entries in the worst case, though logical vertex-tracking arrays remain O(V).",
          },
          {
            tag: "ul",
            items: [
              "distance[], visited[]: O(V)",
              "Lazy-deletion priority queue: up to O(E) stale entries in the worst case",
              "True decrease-key-based implementations keep the queue strictly at O(V), trading implementation complexity for tighter space",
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
          text: "function dijkstra(graph_adj, source):\n    arr_dist ← array of size V, set to infinity\n    arr_visit ← array of size V, set to 0\n    arr_dist[source] ← 0\n    pq ← min-priority-queue, ordered by distance\n    pq.insert(source, 0)\n\n    while pq is not empty:\n        (d, u) ← pq.extractMin()\n        current ← u                    // isolates the active node\n\n        if d > arr_dist[current]:\n            continue                   // stale entry, skip\n\n        arr_visit[current] ← 1         // mark as finalised\n\n        for (weight, v) in graph_adj[current]:\n            if arr_dist[current] + weight < arr_dist[v]:\n                arr_dist[v] ← arr_dist[current] + weight\n                pq.insert(v, arr_dist[v])\n\n    return arr_dist",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise every vertex's distance (`arr_dist`) to infinity except the source, which is 0.",
            "Use a priority queue to always extract the not-yet-finalised vertex with the smallest known distance.",
            "Set the extracted vertex to `current`. Once a vertex is finalised, its distance is guaranteed correct and will never be updated again — mark it in `arr_visit`.",
            "For each neighbor of `current`, check if reaching it through the current vertex gives a shorter path than previously known — this is called 'relaxing' the edge.",
            "If a shorter path is found, update the neighbor's distance and push the new, better distance onto the priority queue.",
            "Repeat until the priority queue is empty — every reachable vertex has been finalised with its true shortest distance.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The key invariant relies on non-negative weights: when a vertex `current` is extracted from the priority queue, its current distance value is provably its true shortest distance from the source. This holds because every vertex still in the queue has a distance ≥ `current`'s distance (by the min-heap property), and since all edge weights are non-negative, any path through a not-yet-finalised vertex could only be longer or equal — never shorter — than the direct path already found. This greedy 'finalise the closest vertex first' strategy therefore never needs to revisit or correct an already-finalised vertex, which is exactly what breaks down if negative weights are allowed.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n#include <climits>\nusing namespace std;\n\ntypedef pair<int,int> pii;\n\nvector<int> dijkstra(vector<vector<pii>>& graph_adj, int source, int n) {\n    vector<int> arr_dist(n, INT_MAX);\n    vector<int> arr_visit(n, 0);\n    priority_queue<pii, vector<pii>, greater<pii>> pq;\n\n    arr_dist[source] = 0;\n    pq.push({0, source});\n\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        int current = u; // Visualizer active node highlight\n\n        if (d > arr_dist[current]) continue;\n        arr_visit[current] = 1; // Visualizer visit pulse\n\n        for (auto [weight, v] : graph_adj[current]) {\n            if (arr_dist[current] + weight < arr_dist[v]) {\n                arr_dist[v] = arr_dist[current] + weight;\n                pq.push({arr_dist[v], v});\n            }\n        }\n    }\n    return arr_dist;\n}\n\nint main() {\n    int n = 5;\n    vector<vector<pii>> graph_adj(n);\n    auto addEdge = [&](int u, int v, int w) {\n        graph_adj[u].push_back({w, v});\n        graph_adj[v].push_back({w, u});\n    };\n    addEdge(0,1,10); addEdge(0,2,3); addEdge(1,2,1);\n    addEdge(1,3,2);  addEdge(2,3,8); addEdge(2,4,2);\n    addEdge(3,4,7);\n\n    vector<int> arr_dist = dijkstra(graph_adj, 0, n);\n    cout << "Shortest distances from node 0:\\n";\n    for (int i = 0; i < n; i++)\n        cout << "  Node " << i << ": " << arr_dist[i] << "\\n";\n    return 0;\n}',
        python:
          'import heapq\n\ndef dijkstra(graph_adj, source, n):\n    arr_dist = [float(\'inf\')] * n\n    arr_visit = [0] * n\n    arr_dist[source] = 0\n    pq = [(0, source)]\n\n    while pq:\n        d, u = heapq.heappop(pq)\n        current = u\n\n        if d > arr_dist[current]:\n            continue\n            \n        arr_visit[current] = 1\n\n        for weight, v in graph_adj[current]:\n            if arr_dist[current] + weight < arr_dist[v]:\n                arr_dist[v] = arr_dist[current] + weight\n                heapq.heappush(pq, (arr_dist[v], v))\n\n    return arr_dist\n\nif __name__ == "__main__":\n    n = 5\n    graph_adj = [[] for _ in range(n)]\n    def add_edge(u, v, w):\n        graph_adj[u].append((w, v))\n        graph_adj[v].append((w, u))\n    add_edge(0,1,10); add_edge(0,2,3); add_edge(1,2,1)\n    add_edge(1,3,2);  add_edge(2,3,8); add_edge(2,4,2)\n    add_edge(3,4,7)\n\n    arr_dist = dijkstra(graph_adj, 0, n)\n    print("Shortest distances from node 0:")\n    for i, d in enumerate(arr_dist):\n        print(f"  Node {i}: {d}")',
        java: 'import java.util.*;\n\npublic class Main {\n    static int[] dijkstra(List<int[]>[] graphAdj, int source, int n) {\n        int[] arr_dist = new int[n];\n        int[] arr_visit = new int[n];\n        Arrays.fill(arr_dist, Integer.MAX_VALUE);\n        arr_dist[source] = 0;\n\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\n        pq.offer(new int[]{0, source});\n\n        while (!pq.isEmpty()) {\n            int[] nodeData = pq.poll();\n            int d = nodeData[0];\n            int current = nodeData[1];\n            \n            if (d > arr_dist[current]) continue;\n            arr_visit[current] = 1;\n\n            for (int[] edge : graphAdj[current]) {\n                int v = edge[0], w = edge[1];\n                if (arr_dist[current] + w < arr_dist[v]) {\n                    arr_dist[v] = arr_dist[current] + w;\n                    pq.offer(new int[]{arr_dist[v], v});\n                }\n            }\n        }\n        return arr_dist;\n    }\n\n    @SuppressWarnings("unchecked")\n    public static void main(String[] args) {\n        int n = 5;\n        List<int[]>[] graphAdj = new ArrayList[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new ArrayList<>();\n        int[][] edges = {{0,1,10},{0,2,3},{1,2,1},{1,3,2},{2,3,8},{2,4,2},{3,4,7}};\n        for (int[] e : edges) {\n            graphAdj[e[0]].add(new int[]{e[1], e[2]});\n            graphAdj[e[1]].add(new int[]{e[0], e[2]});\n        }\n\n        int[] arr_dist = dijkstra(graphAdj, 0, n);\n        System.out.println("Shortest distances from node 0:");\n        for (int i = 0; i < n; i++)\n            System.out.println("  Node " + i + ": " + arr_dist[i]);\n    }\n}',
        js: 'function dijkstra(graph_adj, source, n) {\n    const arr_dist = new Array(n).fill(Infinity);\n    const arr_visit = new Array(n).fill(0);\n    arr_dist[source] = 0;\n    const pq = [[0, source]];\n\n    while (pq.length > 0) {\n        pq.sort((a, b) => a[0] - b[0]);\n        const [d, u] = pq.shift();\n        const current = u;\n\n        if (d > arr_dist[current]) continue;\n        arr_visit[current] = 1;\n\n        for (const [v, w] of graph_adj[current]) {\n            if (arr_dist[current] + w < arr_dist[v]) {\n                arr_dist[v] = arr_dist[current] + w;\n                pq.push([arr_dist[v], v]);\n            }\n        }\n    }\n    return arr_dist;\n}\n\nconst n = 5;\nconst graph_adj = Array.from({length: n}, () => []);\nconst addEdge = (u, v, w) => { graph_adj[u].push([v,w]); graph_adj[v].push([u,w]); };\naddEdge(0,1,10); addEdge(0,2,3); addEdge(1,2,1);\naddEdge(1,3,2);  addEdge(2,3,8); addEdge(2,4,2); addEdge(3,4,7);\n\nconst arr_dist = dijkstra(graph_adj, 0, n);\nconsole.log("Shortest distances from node 0:");\narr_dist.forEach((d, i) => console.log(`  Node ${i}: ${d}`));',
        c: '#include <stdio.h>\n#include <limits.h>\n#include <string.h>\n#define MAXN 100\n#define INF INT_MAX\n\nint graph_adj[MAXN][MAXN], weight[MAXN][MAXN], deg[MAXN];\nint arr_dist[MAXN];\nint arr_visit[MAXN];\n\nvoid addEdge(int u, int v, int w) {\n    graph_adj[u][deg[u]] = v; weight[u][deg[u]++] = w;\n    graph_adj[v][deg[v]] = u; weight[v][deg[v]++] = w;\n}\n\nvoid dijkstra(int source, int n) {\n    for (int i = 0; i < n; i++) { arr_dist[i] = INF; arr_visit[i] = 0; }\n    arr_dist[source] = 0;\n\n    for (int iter = 0; iter < n; iter++) {\n        int u = -1;\n        for (int i = 0; i < n; i++) {\n            if (!arr_visit[i] && (u == -1 || arr_dist[i] < arr_dist[u])) u = i;\n        }\n        \n        int current = u;\n        if (arr_dist[current] == INF) break;\n        arr_visit[current] = 1;\n\n        for (int i = 0; i < deg[current]; i++) {\n            int v = graph_adj[current][i], w = weight[current][i];\n            if (arr_dist[current] + w < arr_dist[v]) {\n                arr_dist[v] = arr_dist[current] + w;\n            }\n        }\n    }\n}\n\nint main() {\n    int n = 5;\n    memset(deg, 0, sizeof(deg));\n    addEdge(0,1,10); addEdge(0,2,3); addEdge(1,2,1);\n    addEdge(1,3,2);  addEdge(2,3,8); addEdge(2,4,2); addEdge(3,4,7);\n    dijkstra(0, n);\n    printf("Shortest distances from node 0:\\n");\n    for (int i = 0; i < n; i++)\n        printf("  Node %d: %d\\n", i, arr_dist[i]);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int[] Dijkstra(List<(int v, int w)>[] graph_adj, int source, int n) {\n        int[] arr_dist = new int[n];\n        int[] arr_visit = new int[n];\n        Array.Fill(arr_dist, int.MaxValue);\n        arr_dist[source] = 0;\n\n        var pq = new SortedSet<(int d, int u)>(Comparer<(int,int)>.Create((a,b) =>\n            a.d != b.d ? a.d.CompareTo(b.d) : a.u.CompareTo(b.u)));\n        pq.Add((0, source));\n\n        while (pq.Count > 0) {\n            var (d, u) = pq.Min; pq.Remove(pq.Min);\n            int current = u;\n\n            if (d > arr_dist[current]) continue;\n            arr_visit[current] = 1;\n\n            foreach (var (v, w) in graph_adj[current]) {\n                if (arr_dist[current] + w < arr_dist[v]) {\n                    pq.Remove((arr_dist[v], v));\n                    arr_dist[v] = arr_dist[current] + w;\n                    pq.Add((arr_dist[v], v));\n                }\n            }\n        }\n        return arr_dist;\n    }\n\n    static void Main() {\n        int n = 5;\n        var graph_adj = new List<(int,int)>[n];\n        for (int i = 0; i < n; i++) graph_adj[i] = new List<(int,int)>();\n        int[][] edges = {{0,1,10},{0,2,3},{1,2,1},{1,3,2},{2,3,8},{2,4,2},{3,4,7}};\n        foreach (var e in edges) {\n            graph_adj[e[0]].Add((e[1], e[2]));\n            graph_adj[e[1]].Add((e[0], e[2]));\n        }\n\n        int[] arr_dist = Dijkstra(graph_adj, 0, n);\n        Console.WriteLine("Shortest distances from node 0:");\n        for (int i = 0; i < n; i++)\n            Console.WriteLine($"  Node {i}: {arr_dist[i]}");\n    }\n}',
        swift:
          'func dijkstra(graph_adj: [[(Int, Int)]], source: Int, n: Int) -> [Int] {\n    var arr_dist = Array(repeating: Int.max, count: n)\n    var arr_visit = Array(repeating: 0, count: n)\n    arr_dist[source] = 0\n    var pq: [(Int, Int)] = [(0, source)]\n\n    while !pq.isEmpty {\n        pq.sort { $0.0 < $1.0 }\n        let (d, u) = pq.removeFirst()\n        let current = u\n\n        if d > arr_dist[current] { continue }\n        arr_visit[current] = 1\n\n        for (v, w) in graph_adj[current] {\n            if arr_dist[current] + w < arr_dist[v] {\n                arr_dist[v] = arr_dist[current] + w\n                pq.append((arr_dist[v], v))\n            }\n        }\n    }\n    return arr_dist\n}\n\nvar graph_adj = [[(Int, Int)]](repeating: [], count: 5)\nlet edges = [(0,1,10),(0,2,3),(1,2,1),(1,3,2),(2,3,8),(2,4,2),(3,4,7)]\nfor (u, v, w) in edges {\n    graph_adj[u].append((v, w)); graph_adj[v].append((u, w))\n}\nlet arr_dist = dijkstra(graph_adj: graph_adj, source: 0, n: 5)\nprint("Shortest distances from node 0:")\nfor (i, d) in arr_dist.enumerated() { print("  Node \\(i): \\(d)") }',
        kotlin:
          'import java.util.PriorityQueue\n\nfun dijkstra(graph_adj: Array<MutableList<Pair<Int,Int>>>, source: Int, n: Int): IntArray {\n    val arr_dist = IntArray(n) { Int.MAX_VALUE }\n    val arr_visit = IntArray(n) { 0 }\n    arr_dist[source] = 0\n    val pq = PriorityQueue<Pair<Int,Int>>(compareBy { it.first })\n    pq.add(0 to source)\n\n    while (pq.isNotEmpty()) {\n        val (d, u) = pq.poll()\n        val current = u\n\n        if (d > arr_dist[current]) continue\n        arr_visit[current] = 1\n\n        for ((v, w) in graph_adj[current]) {\n            if (arr_dist[current] + w < arr_dist[v]) {\n                arr_dist[v] = arr_dist[current] + w\n                pq.add(arr_dist[v] to v)\n            }\n        }\n    }\n    return arr_dist\n}\n\nfun main() {\n    val n = 5\n    val graph_adj = Array(n) { mutableListOf<Pair<Int,Int>>() }\n    val edges = listOf(0 to Pair(1,10), 0 to Pair(2,3), 1 to Pair(2,1),\n                       1 to Pair(3,2), 2 to Pair(3,8), 2 to Pair(4,2), 3 to Pair(4,7))\n    for ((u, vw) in edges) {\n        graph_adj[u].add(vw); graph_adj[vw.first].add(u to vw.second)\n    }\n\n    val arr_dist = dijkstra(graph_adj, 0, n)\n    println("Shortest distances from node 0:")\n    arr_dist.forEachIndexed { i, d -> println("  Node $i: $d") }\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def dijkstra(graph_adj: Array[mutable.ListBuffer[(Int,Int)]], source: Int, n: Int): Array[Int] = {\n        val arr_dist = Array.fill(n)(Int.MaxValue)\n        val arr_visit = Array.fill(n)(0)\n        arr_dist(source) = 0\n        val pq = mutable.PriorityQueue[(Int,Int)]()(Ordering.by(-_._1))\n        pq.enqueue((0, source))\n\n        while (pq.nonEmpty) {\n            val (d, u) = pq.dequeue()\n            val current = u\n\n            if (d <= arr_dist(current)) {\n                arr_visit(current) = 1\n                for ((v, w) <- graph_adj(current)) {\n                    if (arr_dist(current) + w < arr_dist(v)) {\n                        arr_dist(v) = arr_dist(current) + w\n                        pq.enqueue((arr_dist(v), v))\n                    }\n                }\n            }\n        }\n        arr_dist\n    }\n\n    val n = 5\n    val graph_adj = Array.fill(n)(mutable.ListBuffer[(Int,Int)]())\n    val edges = List((0,1,10),(0,2,3),(1,2,1),(1,3,2),(2,3,8),(2,4,2),(3,4,7))\n    for ((u, v, w) <- edges) { graph_adj(u) += ((v,w)); graph_adj(v) += ((u,w)) }\n\n    val arr_dist = dijkstra(graph_adj, 0, n)\n    println("Shortest distances from node 0:")\n    arr_dist.zipWithIndex.foreach { case (d, i) => println(s"  Node $i: $d") }\n}',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n    "math"\n)\n\ntype Item struct { dist, node int }\ntype PQ []Item\nfunc (pq PQ) Len() int            { return len(pq) }\nfunc (pq PQ) Less(i, j int) bool  { return pq[i].dist < pq[j].dist }\nfunc (pq PQ) Swap(i, j int)       { pq[i], pq[j] = pq[j], pq[i] }\nfunc (pq *PQ) Push(x interface{}) { *pq = append(*pq, x.(Item)) }\nfunc (pq *PQ) Pop() interface{}   { old := *pq; n := len(old); x := old[n-1]; *pq = old[:n-1]; return x }\n\nfunc dijkstra(graph_adj [][][2]int, source, n int) []int {\n    arr_dist := make([]int, n)\n    arr_visit := make([]int, n)\n    for i := range arr_dist { arr_dist[i] = math.MaxInt32 }\n    arr_dist[source] = 0\n\n    pq := &PQ{{0, source}}\n    heap.Init(pq)\n\n    for pq.Len() > 0 {\n        curr := heap.Pop(pq).(Item)\n        d, u := curr.dist, curr.node\n        current := u\n\n        if d > arr_dist[current] { continue }\n        arr_visit[current] = 1\n\n        for _, edge := range graph_adj[current] {\n            v, w := edge[0], edge[1]\n            if arr_dist[current]+w < arr_dist[v] {\n                arr_dist[v] = arr_dist[current] + w\n                heap.Push(pq, Item{arr_dist[v], v})\n            }\n        }\n    }\n    return arr_dist\n}\n\nfunc main() {\n    n := 5\n    graph_adj := make([][][2]int, n)\n    addEdge := func(u, v, w int) {\n        graph_adj[u] = append(graph_adj[u], [2]int{v, w})\n        graph_adj[v] = append(graph_adj[v], [2]int{u, w})\n    }\n    addEdge(0,1,10); addEdge(0,2,3); addEdge(1,2,1)\n    addEdge(1,3,2);  addEdge(2,3,8); addEdge(2,4,2); addEdge(3,4,7)\n\n    arr_dist := dijkstra(graph_adj, 0, n)\n    fmt.Println("Shortest distances from node 0:")\n    for i, d := range arr_dist { fmt.Printf("  Node %d: %d\\n", i, d) }\n}',
        rust: 'use std::collections::BinaryHeap;\nuse std::cmp::Reverse;\n\nfn dijkstra(graph_adj: &Vec<Vec<(usize, i32)>>, source: usize, n: usize) -> Vec<i32> {\n    let mut arr_dist = vec![i32::MAX; n];\n    let mut arr_visit = vec![0; n];\n    arr_dist[source] = 0;\n    let mut pq = BinaryHeap::new();\n    pq.push(Reverse((0i32, source)));\n\n    while let Some(Reverse((d, u))) = pq.pop() {\n        let current = u;\n        \n        if d > arr_dist[current] { continue; }\n        arr_visit[current] = 1;\n\n        for &(v, w) in &graph_adj[current] {\n            if arr_dist[current] + w < arr_dist[v] {\n                arr_dist[v] = arr_dist[current] + w;\n                pq.push(Reverse((arr_dist[v], v)));\n            }\n        }\n    }\n    arr_dist\n}\n\nfn main() {\n    let n = 5;\n    let mut graph_adj = vec![vec![]; n];\n    let edges = vec![(0,1,10),(0,2,3),(1,2,1),(1,3,2),(2,3,8),(2,4,2),(3,4,7)];\n    for (u, v, w) in edges {\n        graph_adj[u].push((v, w));\n        graph_adj[v].push((u, w));\n    }\n\n    let arr_dist = dijkstra(&graph_adj, 0, n);\n    println!("Shortest distances from node 0:");\n    for (i, d) in arr_dist.iter().enumerate() {\n        println!("  Node {}: {}", i, d);\n    }\n}',
      },
    },
    {
      name: "Kruskal's Algorithm",
      href: "/algorithms/graphs/kruskal",
      type: "Medium",
      related: [
        {
          name: "Union-Find (Disjoint Set Union)",
          href: "/algorithms/graphs/union-find",
        },
        {
          name: "Prim's Algorithm",
          href: "/algorithms/graphs/prim",
        },
        {
          name: "Activity Selection",
          href: "/algorithms/greedy/activity-selection",
        },
        {
          name: "Quick Sort",
          href: "/algorithms/sorting/quick-sort",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Kruskal's Algorithm",
        },
        {
          tag: "p",
          text: "Kruskal's Algorithm, published by Joseph Kruskal in 1956, finds a Minimum Spanning Tree (MST) — a subset of edges connecting all vertices with the minimum possible total edge weight, and no cycles. It is greedy and edge-centric: sort all edges by weight ascending, then repeatedly add the cheapest remaining edge as long as it doesn't create a cycle with edges already chosen.",
        },
        {
          tag: "p",
          text: "Cycle detection is handled efficiently using a Union-Find (Disjoint Set Union) data structure: two vertices are in the same 'set' if and only if they're already connected by previously chosen edges, so an edge creates a cycle exactly when its two endpoints are already in the same set.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Network design problems: minimum cost to connect all locations (cabling, pipelines, road networks)",
            "The graph is sparse (E close to V) — Kruskal's E log E sorting cost is then very competitive",
            "You naturally have a list of edges available (rather than needing efficient per-vertex neighbor lookup, which favours Prim's)",
            "Clustering applications: stopping Kruskal's early (before connecting everything) produces a natural hierarchical clustering",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Kruskal's is typically preferred for sparse graphs (few edges relative to vertices), while Prim's with a Fibonacci heap is typically preferred for dense graphs — though both have the same theoretical correctness.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(E log E)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(E log E)",
          },
          {
            tag: "p",
            text: "Sorting all edges always dominates the cost and is required regardless of input structure — there's no shortcut even if the MST happens to be trivially the first V−1 edges in sorted order.",
          },
          {
            tag: "ul",
            items: [
              "Sorting E edges: O(E log E)",
              "Processing each edge with Union-Find (near O(1) amortised with path compression and union by rank): O(E · α(V)), where α is the inverse Ackermann function — effectively constant",
              "Total dominated by sorting: O(E log E)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(E log E)",
          },
          {
            tag: "p",
            text: "Both the sorting step and the union-find processing perform the same structural work regardless of edge weight distribution — comparison-based sorting is Θ(E log E) for any input, and Union-Find operations are near-constant regardless of which specific edges form the eventual MST.",
          },
          {
            tag: "ul",
            items: [
              "O(E log E) for sorting (dominates)",
              "O(E · α(V)) for the union-find based cycle checks, which is effectively O(E) for all practical purposes",
              "Total: O(E log E)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(E log E)",
          },
          {
            tag: "p",
            text: "No edge weight configuration increases the cost beyond the sorting step's bound — even a graph requiring every single edge to be checked for cycles still fits within this envelope, since Union-Find operations are near-constant time.",
          },
          {
            tag: "ul",
            items: [
              "Worst case equals best/average: O(E log E)",
              "Since E ≤ V² always, this can also be expressed as O(E log V) (because log(V²) = 2 log V, a constant factor difference) — both notations are commonly seen in textbooks",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V + E)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V + E)",
          },
          {
            tag: "p",
            text: "The algorithm needs the full edge list (O(E)) plus a Union-Find structure sized to the vertex count (O(V)).",
          },
          {
            tag: "ul",
            items: [
              "Edge list: O(E)",
              "Union-Find parent/rank arrays: O(V)",
              "MST result (at most V−1 edges): O(V)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V + E)",
          },
          {
            tag: "p",
            text: "Memory usage is fixed by graph size alone, since both the edge list and the union-find structure are sized independently of the specific weight values or which edges end up in the MST.",
          },
          {
            tag: "ul",
            items: ["Same O(V + E) bound regardless of edge weight distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V + E)",
          },
          {
            tag: "p",
            text: "No graph configuration increases space beyond storing the full edge list and the fixed-size Union-Find structure.",
          },
          {
            tag: "ul",
            items: ["O(E) for edges + O(V) for Union-Find = O(V + E), identical across all cases"],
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
          text: "function kruskal(graph):\n    mst ← empty list\n    sortedEdges ← sort graph.edges by weight ascending\n\n    unionFind ← new DisjointSet(graph.vertices)   // each vertex starts in its own set\n\n    for (u, v, weight) in sortedEdges:\n        if unionFind.find(u) != unionFind.find(v):\n            mst.append((u, v, weight))\n            unionFind.union(u, v)\n            if length(mst) == numVertices − 1:\n                break                              // MST complete\n\n    return mst",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Sort every edge in the graph by weight, ascending — this lets the algorithm greedily consider the cheapest edges first.",
            "Initialise a Union-Find structure where every vertex starts in its own singleton set.",
            "Process edges in sorted order: for each edge (u, v), check whether u and v are already in the same set (meaning they're already connected via previously chosen MST edges).",
            "If they're in different sets, adding this edge connects two previously separate components without creating a cycle — add it to the MST and merge (union) the two sets.",
            "If they're already in the same set, adding this edge would create a cycle — skip it.",
            "Stop once V − 1 edges have been added (a spanning tree on V vertices always has exactly V − 1 edges).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "This follows from the Cut Property of MSTs: for any partition of the vertices into two non-empty sets, the minimum-weight edge crossing that partition must be part of some MST. Processing edges in ascending weight order and only adding an edge when it connects two different components is exactly choosing, at each step, the minimum-weight edge crossing the cut between 'already-connected components' and 'everything else' — which the Cut Property guarantees is always safe to include. The greedy choice never needs to be undone, and since Union-Find correctly tracks connectivity, every cycle-forming edge is correctly rejected, yielding a true minimum spanning tree.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<int> parent_arr;\nvector<int> rank_arr;\n\nvoid uf_init(int n) {\n    for (int i = 0; i < n; i++) {\n        parent_arr.push_back(i);\n        rank_arr.push_back(0);\n    }\n}\n\nint uf_find(int x) {\n    if (parent_arr[x] == x) return x;\n    parent_arr[x] = uf_find(parent_arr[x]);\n    return parent_arr[x];\n}\n\nbool uf_unite(int x, int y) {\n    x = uf_find(x); \n    y = uf_find(y);\n    if (x == y) return false;\n    \n    if (rank_arr[x] < rank_arr[y]) swap(x, y);\n    \n    parent_arr[y] = x;\n    if (rank_arr[x] == rank_arr[y]) rank_arr[x]++;\n    return true;\n}\n\n// 2. Use 2D arrays instead of Structs for edges!\n// Visualizer strict requirement: the edge list MUST be an array of arrays.\nvector<vector<int>> graph_edges;\n\nvoid addEdge(int u, int v, int w) {\n    // We create a vector to represent the edge: {u, v, weight}\n    vector<int> e;\n    e.push_back(u);\n    e.push_back(v);\n    e.push_back(w);\n    graph_edges.push_back(e);\n}\n\nvector<vector<int>> kruskal(int n) {\n    // Sort based on weight (the 3rd element at index 2)\n    sort(graph_edges.begin(), graph_edges.end(), [](auto& a, auto& b){ return a[2] < b[2]; });\n    \n    uf_init(n);\n    vector<vector<int>> mst;\n\n    for (auto& e : graph_edges) {\n        // Expose \'current\' and \'v\' so the visualizer highlights the active edge!\n        int current = e[0];\n        int v = e[1];\n        \n        if (uf_unite(current, v)) {\n            mst.push_back(e);\n            if ((int)mst.size() == n - 1) break;\n        }\n    }\n    return mst;\n}\n\nint main() {\n    int n = 4;\n    \n    // Build edges (this builds an array of arrays)\n    addEdge(0, 1, 10);\n    addEdge(0, 2, 6);\n    addEdge(0, 3, 5);\n    addEdge(1, 3, 15);\n    addEdge(2, 3, 4);\n\n    auto mst = kruskal(n);\n    int total = 0;\n    \n    cout << "MST edges:\\n";\n    for (auto& e : mst) {\n        cout << "  " << e[0] << " -- " << e[1] << " (weight " << e[2] << ")\\n";\n        total += e[2];\n    }\n    cout << "Total MST weight: " << total << "\\n";\n    \n    return 0;\n}\n',
        python:
          'def find(parent, x):\n    if parent[x] != x:\n        parent[x] = find(parent, parent[x])\n    return parent[x]\n\ndef union(parent, rank, x, y):\n    px, py = find(parent, x), find(parent, y)\n    if px == py: return False\n    if rank[px] < rank[py]: px, py = py, px\n    parent[py] = px\n    if rank[px] == rank[py]: rank[px] += 1\n    return True\n\ndef kruskal(n, graph_edges):\n    graph_edges.sort(key=lambda e: e[2])\n    parent = list(range(n))\n    rank = [0] * n\n    mst = []\n\n    for u, v, w in graph_edges:\n        if union(parent, rank, u, v):\n            mst.append((u, v, w))\n            if len(mst) == n - 1: break\n    return mst\n\nif __name__ == "__main__":\n    n = 4\n    graph_edges = [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]\n    mst = kruskal(n, graph_edges)\n    total = sum(w for _,_,w in mst)\n    print("MST edges:")\n    for u, v, w in mst: print(f"  {u} -- {v} (weight {w})")\n    print(f"Total MST weight: {total}")',
        java: 'import java.util.*;\n\npublic class Main {\n    static int[] parent, rank;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n    static boolean union(int x, int y) {\n        x = find(x); y = find(y);\n        if (x == y) return false;\n        if (rank[x] < rank[y]) { int t = x; x = y; y = t; }\n        parent[y] = x;\n        if (rank[x] == rank[y]) rank[x]++;\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int n = 4;\n        int[][] graphEdges = {{0,1,10},{0,2,6},{0,3,5},{1,3,15},{2,3,4}};\n        Arrays.sort(graphEdges, Comparator.comparingInt(e -> e[2]));\n        parent = new int[n]; rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n\n        List<int[]> mst = new ArrayList<>();\n        for (int[] e : graphEdges) {\n            if (union(e[0], e[1])) {\n                mst.add(e);\n                if (mst.size() == n - 1) break;\n            }\n        }\n\n        int total = 0;\n        System.out.println("MST edges:");\n        for (int[] e : mst) {\n            System.out.println("  " + e[0] + " -- " + e[1] + " (weight " + e[2] + ")");\n            total += e[2];\n        }\n        System.out.println("Total MST weight: " + total);\n    }\n}',
        js: 'function find(parent, x) {\n    if (parent[x] !== x) parent[x] = find(parent, parent[x]);\n    return parent[x];\n}\nfunction union(parent, rank, x, y) {\n    let px = find(parent, x), py = find(parent, y);\n    if (px === py) return false;\n    if (rank[px] < rank[py]) [px, py] = [py, px];\n    parent[py] = px;\n    if (rank[px] === rank[py]) rank[px]++;\n    return true;\n}\n\nfunction kruskal(n, graphEdges) {\n    graphEdges.sort((a, b) => a[2] - b[2]);\n    const parent = Array.from({length: n}, (_, i) => i);\n    const rank = new Array(n).fill(0);\n    const mst = [];\n\n    for (const [u, v, w] of graphEdges) {\n        if (union(parent, rank, u, v)) {\n            mst.push([u, v, w]);\n            if (mst.length === n - 1) break;\n        }\n    }\n    return mst;\n}\n\nconst n = 4;\nconst graphEdges = [[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]];\nconst mst = kruskal(n, graphEdges);\nconst total = mst.reduce((s, [,,w]) => s + w, 0);\nconsole.log("MST edges:");\nmst.forEach(([u,v,w]) => console.log(`  ${u} -- ${v} (weight ${w})`));\nconsole.log("Total MST weight:", total);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#define MAXN 100\n\nint parent[MAXN], rnk[MAXN];\n\nint find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\nint unite(int x, int y) {\n    x = find(x); y = find(y);\n    if (x == y) return 0;\n    if (rnk[x] < rnk[y]) { int t = x; x = y; y = t; }\n    parent[y] = x;\n    if (rnk[x] == rnk[y]) rnk[x]++;\n    return 1;\n}\n\ntypedef struct { int u, v, w; } Edge;\n\nint cmp(const void* a, const void* b) {\n    return ((Edge*)a)->w - ((Edge*)b)->w;\n}\n\nint main() {\n    int n = 4;\n    Edge graph_edges[] = {{0,1,10},{0,2,6},{0,3,5},{1,3,15},{2,3,4}};\n    int m = 5;\n    qsort(graph_edges, m, sizeof(Edge), cmp);\n    for (int i = 0; i < n; i++) { parent[i] = i; rnk[i] = 0; }\n\n    int total = 0, cnt = 0;\n    printf("MST edges:\\n");\n    for (int i = 0; i < m && cnt < n-1; i++) {\n        if (unite(graph_edges[i].u, graph_edges[i].v)) {\n            printf("  %d -- %d (weight %d)\\n", graph_edges[i].u, graph_edges[i].v, graph_edges[i].w);\n            total += graph_edges[i].w; cnt++;\n        }\n    }\n    printf("Total MST weight: %d\\n", total);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program {\n    static int[] parent, rank;\n    static int Find(int x) => parent[x] == x ? x : (parent[x] = Find(parent[x]));\n    static bool Union(int x, int y) {\n        x = Find(x); y = Find(y);\n        if (x == y) return false;\n        if (rank[x] < rank[y]) (x, y) = (y, x);\n        parent[y] = x;\n        if (rank[x] == rank[y]) rank[x]++;\n        return true;\n    }\n\n    static void Main() {\n        int n = 4;\n        int[][] graphEdges = {{0,1,10},{0,2,6},{0,3,5},{1,3,15},{2,3,4}};\n        var sorted = graphEdges.OrderBy(e => e[2]).ToList();\n        parent = Enumerable.Range(0, n).ToArray();\n        rank = new int[n];\n\n        var mst = new List<int[]>();\n        foreach (var e in sorted) {\n            if (Union(e[0], e[1])) {\n                mst.Add(e);\n                if (mst.Count == n - 1) break;\n            }\n        }\n\n        int total = mst.Sum(e => e[2]);\n        Console.WriteLine("MST edges:");\n        foreach (var e in mst)\n            Console.WriteLine($"  {e[0]} -- {e[1]} (weight {e[2]})");\n        Console.WriteLine($"Total MST weight: {total}");\n    }\n}',
        swift:
          'func kruskal(n: Int, graphEdges: [(Int,Int,Int)]) -> [(Int,Int,Int)] {\n    var parent = Array(0..<n)\n    var rank = Array(repeating: 0, count: n)\n\n    func find(_ x: Int) -> Int {\n        if parent[x] != x { parent[x] = find(parent[x]) }\n        return parent[x]\n    }\n    func union(_ x: Int, _ y: Int) -> Bool {\n        var px = find(x), py = find(y)\n        if px == py { return false }\n        if rank[px] < rank[py] { swap(&px, &py) }\n        parent[py] = px\n        if rank[px] == rank[py] { rank[px] += 1 }\n        return true\n    }\n\n    let sorted = graphEdges.sorted { $0.2 < $1.2 }\n    var mst = [(Int,Int,Int)]()\n    for (u, v, w) in sorted {\n        if union(u, v) {\n            mst.append((u, v, w))\n            if mst.count == n - 1 { break }\n        }\n    }\n    return mst\n}\n\nlet graphEdges = [(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]\nlet mst = kruskal(n: 4, graphEdges: graphEdges)\nlet total = mst.reduce(0) { $0 + $1.2 }\nprint("MST edges:")\nfor (u, v, w) in mst { print("  \\(u) -- \\(v) (weight \\(w))") }\nprint("Total MST weight: \\(total)")',
        kotlin:
          'fun kruskal(n: Int, graphEdges: List<Triple<Int,Int,Int>>): List<Triple<Int,Int,Int>> {\n    val parent = IntArray(n) { it }\n    val rank = IntArray(n)\n\n    fun find(x: Int): Int = if (parent[x] == x) x else { parent[x] = find(parent[x]); parent[x] }\n    fun union(x: Int, y: Int): Boolean {\n        var px = find(x); var py = find(y)\n        if (px == py) return false\n        if (rank[px] < rank[py]) { val t = px; px = py; py = t }\n        parent[py] = px\n        if (rank[px] == rank[py]) rank[px]++\n        return true\n    }\n\n    val mst = mutableListOf<Triple<Int,Int,Int>>()\n    for ((u, v, w) in graphEdges.sortedBy { it.third }) {\n        if (union(u, v)) {\n            mst.add(Triple(u, v, w))\n            if (mst.size == n - 1) break\n        }\n    }\n    return mst\n}\n\nfun main() {\n    val graphEdges = listOf(Triple(0,1,10),Triple(0,2,6),Triple(0,3,5),Triple(1,3,15),Triple(2,3,4))\n    val mst = kruskal(4, graphEdges)\n    val total = mst.sumOf { it.third }\n    println("MST edges:")\n    mst.forEach { (u, v, w) -> println("  $u -- $v (weight $w)") }\n    println("Total MST weight: $total")\n}',
        scala:
          'object Main extends App {\n    def kruskal(n: Int, graphEdges: List[(Int,Int,Int)]): List[(Int,Int,Int)] = {\n        val parent = Array.tabulate(n)(identity)\n        val rank = Array.fill(n)(0)\n\n        def find(x: Int): Int = if (parent(x) == x) x else { parent(x) = find(parent(x)); parent(x) }\n        def union(x: Int, y: Int): Boolean = {\n            var px = find(x); var py = find(y)\n            if (px == py) return false\n            if (rank(px) < rank(py)) { val t = px; px = py; py = t }\n            parent(py) = px\n            if (rank(px) == rank(py)) rank(px) += 1\n            true\n        }\n\n        val mst = scala.collection.mutable.ListBuffer[(Int,Int,Int)]()\n        for ((u, v, w) <- graphEdges.sortBy(_._3)) {\n            if (union(u, v)) {\n                mst += ((u, v, w))\n                if (mst.length == n - 1) return mst.toList\n            }\n        }\n        mst.toList\n    }\n\n    val graphEdges = List((0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4))\n    val mst = kruskal(4, graphEdges)\n    val total = mst.map(_._3).sum\n    println("MST edges:")\n    mst.foreach { case (u,v,w) => println(s"  $u -- $v (weight $w)") }\n    println(s"Total MST weight: $total")\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "sort"\n)\n\ntype Edge struct{ u, v, w int }\n\nvar parent, rank []int\n\nfunc find(x int) int {\n    if parent[x] != x { parent[x] = find(parent[x]) }\n    return parent[x]\n}\nfunc unite(x, y int) bool {\n    px, py := find(x), find(y)\n    if px == py { return false }\n    if rank[px] < rank[py] { px, py = py, px }\n    parent[py] = px\n    if rank[px] == rank[py] { rank[px]++ }\n    return true\n}\n\nfunc kruskal(n int, graphEdges []Edge) []Edge {\n    sort.Slice(graphEdges, func(i, j int) bool { return graphEdges[i].w < graphEdges[j].w })\n    parent = make([]int, n); rank = make([]int, n)\n    for i := range parent { parent[i] = i }\n\n    mst := []Edge{}\n    for _, e := range graphEdges {\n        if unite(e.u, e.v) {\n            mst = append(mst, e)\n            if len(mst) == n-1 { break }\n        }\n    }\n    return mst\n}\n\nfunc main() {\n    graphEdges := []Edge{{0,1,10},{0,2,6},{0,3,5},{1,3,15},{2,3,4}}\n    mst := kruskal(4, graphEdges)\n    total := 0\n    fmt.Println("MST edges:")\n    for _, e := range mst {\n        fmt.Printf("  %d -- %d (weight %d)\\n", e.u, e.v, e.w)\n        total += e.w\n    }\n    fmt.Println("Total MST weight:", total)\n}',
        rust: 'fn find(parent: &mut Vec<usize>, x: usize) -> usize {\n    if parent[x] != x { parent[x] = find(parent, parent[x]); }\n    parent[x]\n}\nfn union(parent: &mut Vec<usize>, rank: &mut Vec<usize>, x: usize, y: usize) -> bool {\n    let (mut px, mut py) = (find(parent, x), find(parent, y));\n    if px == py { return false; }\n    if rank[px] < rank[py] { std::mem::swap(&mut px, &mut py); }\n    parent[py] = px;\n    if rank[px] == rank[py] { rank[px] += 1; }\n    true\n}\n\nfn kruskal(n: usize, mut graph_edges: Vec<(usize, usize, i32)>) -> Vec<(usize, usize, i32)> {\n    graph_edges.sort_by_key(|e| e.2);\n    let mut parent: Vec<usize> = (0..n).collect();\n    let mut rank = vec![0usize; n];\n    let mut mst = vec![];\n\n    for (u, v, w) in graph_edges {\n        if union(&mut parent, &mut rank, u, v) {\n            mst.push((u, v, w));\n            if mst.len() == n - 1 { break; }\n        }\n    }\n    mst\n}\n\nfn main() {\n    let graph_edges = vec![(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)];\n    let mst = kruskal(4, graph_edges);\n    let total: i32 = mst.iter().map(|e| e.2).sum();\n    println!("MST edges:");\n    for (u, v, w) in &mst { println!("  {} -- {} (weight {})", u, v, w); }\n    println!("Total MST weight: {}", total);\n}',
      },
    },
    {
      name: "Prim's Algorithm",
      href: "/algorithms/graphs/prim",
      type: "Medium",
      related: [
        {
          name: "Kruskal's Algorithm",
          href: "/algorithms/graphs/kruskal",
        },
        {
          name: "Dijkstra's Algorithm",
          href: "/algorithms/graphs/dijkstra",
        },
        {
          name: "Union-Find (Disjoint Set Union)",
          href: "/algorithms/graphs/union-find",
        },
        {
          name: "Kth Largest Element",
          href: "/algorithms/heap/kth-largest",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Prim's Algorithm",
        },
        {
          tag: "p",
          text: "Prim's Algorithm, developed by Robert Prim in 1957 (and earlier by Vojtěch Jarník in 1930), also finds a Minimum Spanning Tree, but is vertex-centric rather than edge-centric: it grows a single tree outward from an arbitrary starting vertex, at each step adding the cheapest edge that connects the current tree to a vertex not yet in it.",
        },
        {
          tag: "p",
          text: "Structurally, Prim's is very similar to Dijkstra's Algorithm — both use a priority queue to greedily select the 'next best' vertex — but where Dijkstra's tracks cumulative path distance from the source, Prim's tracks the minimum single edge weight connecting a vertex to the growing tree, which is what makes it build a minimum spanning tree rather than a shortest-path tree.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The graph is dense (E close to V²) — Prim's with a Fibonacci heap achieves O(E + V log V), beating Kruskal's E log E on dense graphs",
            "You have efficient adjacency-list/neighbor access but not necessarily a sorted global edge list",
            "Network design problems identical to Kruskal's use case (minimum cabling/connection cost) — the choice between the two is mostly about graph density and implementation convenience",
            "Real-time/incremental MST construction where you're growing the tree from a fixed starting point",
          ],
        },
        {
          tag: "note",
          variant: "info",
          text: "Both Prim's and Kruskal's always produce a valid MST (the minimum total weight is unique even when the specific tree structure isn't), so the choice between them is purely about performance characteristics for the given graph density.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O((V + E) log V)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "Using a binary heap, every vertex extraction and edge relaxation costs O(log V), and the algorithm always processes every vertex and edge at least once to build the spanning tree — there's no early exit regardless of edge weight favourability.",
          },
          {
            tag: "ul",
            items: [
              "V extract-min operations: O(V log V)",
              "Up to E decrease-key/insert operations: O(E log V)",
              "Total: O((V + E) log V), the standard binary-heap bound, identical to Dijkstra's structure",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "The priority-queue-driven structure performs the same fixed sequence of operations (extract minimum, examine neighbors, possibly update priority) regardless of the specific edge weight values, only their relative order affects extraction sequence, not operation count.",
          },
          {
            tag: "ul",
            items: [
              "V extractions × O(log V) + E potential updates × O(log V) = O((V + E) log V)",
              "No input distribution changes this structural bound for the standard binary-heap implementation",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O((V + E) log V)",
          },
          {
            tag: "p",
            text: "No graph structure increases the cost beyond the standard binary-heap bound — for a dense graph this becomes O(V² log V) with a binary heap, which is exactly why a Fibonacci heap implementation is preferred for dense graphs.",
          },
          {
            tag: "ul",
            items: [
              "Binary heap: O((V + E) log V) worst case",
              "Fibonacci heap: O(E + V log V) worst case — significantly better for dense graphs since decrease-key becomes O(1) amortised",
              "Adjacency-matrix-based O(V²) implementation (no heap at all): competitive specifically for very dense graphs where E approaches V²",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Prim's maintains a key/weight array (cheapest edge weight connecting each vertex to the tree), an in-tree boolean array, and a priority queue, all sized to V.",
          },
          {
            tag: "ul",
            items: [
              "key[] (min edge weight to tree): O(V)",
              "inTree[] boolean array: O(V)",
              "priority queue: up to O(V) entries",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by vertex count, since the tracking arrays must accommodate every vertex regardless of how densely connected the graph is.",
          },
          {
            tag: "ul",
            items: ["key[], inTree[]: O(V) each, independent of E"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V + E)",
          },
          {
            tag: "p",
            text: "Lazy-deletion priority queue implementations (pushing a new entry on every key update rather than updating in place) can grow the queue to O(E) stale entries in the worst case.",
          },
          {
            tag: "ul",
            items: [
              "key[], inTree[]: O(V)",
              "Lazy-deletion priority queue: up to O(E) entries in the worst case",
              "Decrease-key-based implementations keep this strictly at O(V)",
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
          text: "function prim(graph, start):\n    key    ← map of vertex → infinity, for all vertices\n    inTree ← map of vertex → false, for all vertices\n    key[start] ← 0\n    pq ← min-priority-queue, ordered by key\n    pq.insert(start, 0)\n    mstWeight ← 0\n\n    while pq is not empty:\n        (u, k) ← pq.extractMin()\n        if inTree[u]:\n            continue                    // stale entry, skip\n        inTree[u] ← true\n        mstWeight ← mstWeight + k\n\n        for (v, weight) in graph.adjacent(u):\n            if not inTree[v] and weight < key[v]:\n                key[v] ← weight\n                pq.insert(v, weight)     // or decreaseKey(v, weight)\n\n    return mstWeight",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Start with an arbitrary vertex; its key (cheapest known edge to the growing tree) is set to 0 since it needs no edge to join itself.",
            "Use a priority queue to always extract the not-yet-included vertex with the smallest key — the cheapest way to connect a new vertex to the existing tree.",
            "Once extracted, mark the vertex as part of the tree and add its key value to the running total MST weight.",
            "For each neighbor not yet in the tree, check if the direct edge to it is cheaper than the neighbor's currently known key — if so, this edge is now the best known way to attach that neighbor to the tree.",
            "Update the neighbor's key and push the new value onto the priority queue.",
            "Repeat until every vertex has been added to the tree.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "This also follows from the Cut Property: at every step, the current tree and the remaining unvisited vertices form a cut of the graph. The algorithm always selects the minimum-weight edge crossing that cut (the smallest key among not-yet-included vertices), which the Cut Property guarantees is safe to add to some MST. Since this greedy choice is repeated for every vertex addition and is always provably safe, the final tree — having connected all V vertices with exactly V − 1 such safe edges — is guaranteed to be a true minimum spanning tree.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <queue>\n#include <climits>\nusing namespace std;\n\ntypedef pair<int,int> pii;\n\nint prim(vector<vector<pii>>& graph_adj, int n, int start = 0) {\n    vector<int> key(n, INT_MAX);\n    vector<bool> inTree(n, false);\n    priority_queue<pii, vector<pii>, greater<pii>> pq;\n\n    key[start] = 0;\n    pq.push({0, start});\n    int mstWeight = 0;\n\n    while (!pq.empty()) {\n        auto [k, u] = pq.top(); pq.pop();\n        if (inTree[u]) continue;\n        inTree[u] = true;\n        mstWeight += k;\n\n        for (auto [v, w] : graph_adj[u]) {\n            if (!inTree[v] && w < key[v]) {\n                key[v] = w;\n                pq.push({w, v});\n            }\n        }\n    }\n    return mstWeight;\n}\n\nint main() {\n    int n = 5;\n    vector<vector<pii>> graph_adj(n);\n    auto addEdge = [&](int u, int v, int w) {\n        graph_adj[u].push_back({v, w});\n        graph_adj[v].push_back({u, w});\n    };\n    addEdge(0,1,2); addEdge(0,3,6); addEdge(1,2,3);\n    addEdge(1,3,8); addEdge(1,4,5); addEdge(2,4,7); addEdge(3,4,9);\n\n    cout << "MST total weight: " << prim(graph_adj, n) << "\\n";\n    return 0;\n}',
        python:
          'import heapq\n\ndef prim(graph_adj, n, start=0):\n    key = [float(\'inf\')] * n\n    in_tree = [False] * n\n    pq = [(0, start)]\n    key[start] = 0\n    mst_weight = 0\n\n    while pq:\n        k, u = heapq.heappop(pq)\n        if in_tree[u]: continue\n        in_tree[u] = True\n        mst_weight += k\n\n        for v, w in graph_adj[u]:\n            if not in_tree[v] and w < key[v]:\n                key[v] = w\n                heapq.heappush(pq, (w, v))\n\n    return mst_weight\n\nif __name__ == "__main__":\n    n = 5\n    graph_adj = [[] for _ in range(n)]\n    def add_edge(u, v, w):\n        graph_adj[u].append((v, w))\n        graph_adj[v].append((u, w))\n    add_edge(0,1,2); add_edge(0,3,6); add_edge(1,2,3)\n    add_edge(1,3,8); add_edge(1,4,5); add_edge(2,4,7); add_edge(3,4,9)\n    print("MST total weight:", prim(graph_adj, n))',
        java: 'import java.util.*;\n\npublic class Main {\n    @SuppressWarnings("unchecked")\n    public static void main(String[] args) {\n        int n = 5;\n        List<int[]>[] graphAdj = new ArrayList[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new ArrayList<>();\n        int[][] edges = {{0,1,2},{0,3,6},{1,2,3},{1,3,8},{1,4,5},{2,4,7},{3,4,9}};\n        for (int[] e : edges) {\n            graphAdj[e[0]].add(new int[]{e[1], e[2]});\n            graphAdj[e[1]].add(new int[]{e[0], e[2]});\n        }\n\n        int[] key = new int[n];\n        boolean[] inTree = new boolean[n];\n        Arrays.fill(key, Integer.MAX_VALUE);\n        key[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\n        pq.offer(new int[]{0, 0});\n        int mstWeight = 0;\n\n        while (!pq.isEmpty()) {\n            int[] curr = pq.poll();\n            int k = curr[0], u = curr[1];\n            if (inTree[u]) continue;\n            inTree[u] = true;\n            mstWeight += k;\n\n            for (int[] e : graphAdj[u]) {\n                int v = e[0], w = e[1];\n                if (!inTree[v] && w < key[v]) {\n                    key[v] = w;\n                    pq.offer(new int[]{w, v});\n                }\n            }\n        }\n        System.out.println("MST total weight: " + mstWeight);\n    }\n}',
        js: 'function prim(graphAdj, n, start = 0) {\n    const key = new Array(n).fill(Infinity);\n    const inTree = new Array(n).fill(false);\n    const pq = [[0, start]];\n    key[start] = 0;\n    let mstWeight = 0;\n\n    while (pq.length > 0) {\n        pq.sort((a, b) => a[0] - b[0]);\n        const [k, u] = pq.shift();\n        if (inTree[u]) continue;\n        inTree[u] = true;\n        mstWeight += k;\n\n        for (const [v, w] of graphAdj[u]) {\n            if (!inTree[v] && w < key[v]) {\n                key[v] = w;\n                pq.push([w, v]);\n            }\n        }\n    }\n    return mstWeight;\n}\n\nconst n = 5;\nconst graphAdj = Array.from({length: n}, () => []);\nconst addEdge = (u,v,w) => { graphAdj[u].push([v,w]); graphAdj[v].push([u,w]); };\naddEdge(0,1,2); addEdge(0,3,6); addEdge(1,2,3);\naddEdge(1,3,8); addEdge(1,4,5); addEdge(2,4,7); addEdge(3,4,9);\nconsole.log("MST total weight:", prim(graphAdj, n));',
        c: '#include <stdio.h>\n#include <limits.h>\n#define MAXN 100\n\nint graph_adj[MAXN][MAXN], gweight[MAXN][MAXN], deg[MAXN];\nint key[MAXN]; int inTree[MAXN];\n\nvoid addEdge(int u, int v, int w) {\n    graph_adj[u][deg[u]] = v; gweight[u][deg[u]++] = w;\n    graph_adj[v][deg[v]] = u; gweight[v][deg[v]++] = w;\n}\n\nint prim(int n) {\n    for (int i = 0; i < n; i++) { key[i] = INT_MAX; inTree[i] = 0; }\n    key[0] = 0;\n    int mstWeight = 0;\n\n    for (int iter = 0; iter < n; iter++) {\n        int u = -1;\n        for (int i = 0; i < n; i++)\n            if (!inTree[i] && (u == -1 || key[i] < key[u])) u = i;\n        inTree[u] = 1;\n        mstWeight += key[u];\n\n        for (int i = 0; i < deg[u]; i++) {\n            int v = graph_adj[u][i], w = gweight[u][i];\n            if (!inTree[v] && w < key[v]) key[v] = w;\n        }\n    }\n    return mstWeight;\n}\n\nint main() {\n    int n = 5;\n    addEdge(0,1,2); addEdge(0,3,6); addEdge(1,2,3);\n    addEdge(1,3,8); addEdge(1,4,5); addEdge(2,4,7); addEdge(3,4,9);\n    printf("MST total weight: %d\\n", prim(n));\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static void Main() {\n        int n = 5;\n        var graphAdj = new List<(int v, int w)>[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new List<(int,int)>();\n        int[][] edges = {{0,1,2},{0,3,6},{1,2,3},{1,3,8},{1,4,5},{2,4,7},{3,4,9}};\n        foreach (var e in edges) {\n            graphAdj[e[0]].Add((e[1], e[2]));\n            graphAdj[e[1]].Add((e[0], e[2]));\n        }\n\n        int[] key = new int[n];\n        bool[] inTree = new bool[n];\n        Array.Fill(key, int.MaxValue);\n        key[0] = 0;\n        var pq = new SortedSet<(int,int)>(Comparer<(int,int)>.Create((a,b) =>\n            a.Item1 != b.Item1 ? a.Item1.CompareTo(b.Item1) : a.Item2.CompareTo(b.Item2)));\n        pq.Add((0, 0));\n        int mstWeight = 0;\n\n        while (pq.Count > 0) {\n            var (k, u) = pq.Min; pq.Remove(pq.Min);\n            if (inTree[u]) continue;\n            inTree[u] = true;\n            mstWeight += k;\n\n            foreach (var (v, w) in graphAdj[u]) {\n                if (!inTree[v] && w < key[v]) {\n                    pq.Remove((key[v], v));\n                    key[v] = w;\n                    pq.Add((w, v));\n                }\n            }\n        }\n        Console.WriteLine("MST total weight: " + mstWeight);\n    }\n}',
        swift:
          'import Foundation\n\nfunc prim(graphAdj: [[(Int, Int)]], n: Int, start: Int = 0) -> Int {\n    var key = Array(repeating: Int.max, count: n)\n    var inTree = Array(repeating: false, count: n)\n    var pq: [(Int, Int)] = [(0, start)]\n    key[start] = 0\n    var mstWeight = 0\n\n    while !pq.isEmpty {\n        pq.sort { $0.0 < $1.0 }\n        let (k, u) = pq.removeFirst()\n        if inTree[u] { continue }\n        inTree[u] = true\n        mstWeight += k\n\n        for (v, w) in graphAdj[u] {\n            if !inTree[v] && w < key[v] {\n                key[v] = w\n                pq.append((w, v))\n            }\n        }\n    }\n    return mstWeight\n}\n\nvar graphAdj = [[(Int,Int)]](repeating: [], count: 5)\nlet edges = [(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)]\nfor (u, v, w) in edges {\n    graphAdj[u].append((v, w)); graphAdj[v].append((u, w))\n}\nprint("MST total weight:", prim(graphAdj: graphAdj, n: 5))',
        kotlin:
          'import java.util.PriorityQueue\n\nfun prim(graphAdj: Array<MutableList<Pair<Int,Int>>>, n: Int, start: Int = 0): Int {\n    val key = IntArray(n) { Int.MAX_VALUE }\n    val inTree = BooleanArray(n)\n    val pq = PriorityQueue<Pair<Int,Int>>(compareBy { it.first })\n    key[start] = 0\n    pq.add(0 to start)\n    var mstWeight = 0\n\n    while (pq.isNotEmpty()) {\n        val (k, u) = pq.poll()\n        if (inTree[u]) continue\n        inTree[u] = true\n        mstWeight += k\n\n        for ((v, w) in graphAdj[u]) {\n            if (!inTree[v] && w < key[v]) {\n                key[v] = w\n                pq.add(w to v)\n            }\n        }\n    }\n    return mstWeight\n}\n\nfun main() {\n    val n = 5\n    val graphAdj = Array(n) { mutableListOf<Pair<Int,Int>>() }\n    val edges = listOf(0 to Pair(1,2),0 to Pair(3,6),1 to Pair(2,3),\n                       1 to Pair(3,8),1 to Pair(4,5),2 to Pair(4,7),3 to Pair(4,9))\n    for ((u, vw) in edges) { graphAdj[u].add(vw); graphAdj[vw.first].add(u to vw.second) }\n    println("MST total weight: ${prim(graphAdj, n)}")\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def prim(graphAdj: Array[mutable.ListBuffer[(Int,Int)]], n: Int, start: Int = 0): Int = {\n        val key = Array.fill(n)(Int.MaxValue)\n        val inTree = Array.fill(n)(false)\n        val pq = mutable.PriorityQueue[(Int,Int)]()(Ordering.by(-_._1))\n        key(start) = 0; pq.enqueue((0, start))\n        var mstWeight = 0\n\n        while (pq.nonEmpty) {\n            val (k, u) = pq.dequeue()\n            if (!inTree(u)) {\n                inTree(u) = true; mstWeight += k\n                for ((v, w) <- graphAdj(u)) {\n                    if (!inTree(v) && w < key(v)) {\n                        key(v) = w; pq.enqueue((w, v))\n                    }\n                }\n            }\n        }\n        mstWeight\n    }\n\n    val n = 5\n    val graphAdj = Array.fill(n)(mutable.ListBuffer[(Int,Int)]())\n    val edges = List((0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9))\n    for ((u, v, w) <- edges) { graphAdj(u) += ((v,w)); graphAdj(v) += ((u,w)) }\n    println(s"MST total weight: ${prim(graphAdj, n)}")\n}',
        go: 'package main\n\nimport (\n    "container/heap"\n    "fmt"\n    "math"\n)\n\ntype Item struct{ w, v int }\ntype PQ []Item\nfunc (pq PQ) Len() int            { return len(pq) }\nfunc (pq PQ) Less(i, j int) bool  { return pq[i].w < pq[j].w }\nfunc (pq PQ) Swap(i, j int)       { pq[i], pq[j] = pq[j], pq[i] }\nfunc (pq *PQ) Push(x interface{}) { *pq = append(*pq, x.(Item)) }\nfunc (pq *PQ) Pop() interface{}   { old := *pq; n := len(old); x := old[n-1]; *pq = old[:n-1]; return x }\n\nfunc prim(graphAdj [][][2]int, n int) int {\n    key := make([]int, n)\n    for i := range key { key[i] = math.MaxInt32 }\n    inTree := make([]bool, n)\n    key[0] = 0\n\n    pq := &PQ{{0, 0}}\n    heap.Init(pq)\n    mstWeight := 0\n\n    for pq.Len() > 0 {\n        curr := heap.Pop(pq).(Item)\n        k, u := curr.w, curr.v\n        if inTree[u] { continue }\n        inTree[u] = true\n        mstWeight += k\n\n        for _, edge := range graphAdj[u] {\n            v, w := edge[0], edge[1]\n            if !inTree[v] && w < key[v] {\n                key[v] = w\n                heap.Push(pq, Item{w, v})\n            }\n        }\n    }\n    return mstWeight\n}\n\nfunc main() {\n    n := 5\n    graphAdj := make([][][2]int, n)\n    addEdge := func(u, v, w int) {\n        graphAdj[u] = append(graphAdj[u], [2]int{v, w})\n        graphAdj[v] = append(graphAdj[v], [2]int{u, w})\n    }\n    addEdge(0,1,2); addEdge(0,3,6); addEdge(1,2,3)\n    addEdge(1,3,8); addEdge(1,4,5); addEdge(2,4,7); addEdge(3,4,9)\n    fmt.Println("MST total weight:", prim(graphAdj, n))\n}',
        rust: 'use std::collections::BinaryHeap;\nuse std::cmp::Reverse;\n\nfn prim(graph_adj: &Vec<Vec<(usize, i32)>>, n: usize) -> i32 {\n    let mut key = vec![i32::MAX; n];\n    let mut in_tree = vec![false; n];\n    let mut pq = BinaryHeap::new();\n    key[0] = 0;\n    pq.push(Reverse((0i32, 0usize)));\n    let mut mst_weight = 0;\n\n    while let Some(Reverse((k, u))) = pq.pop() {\n        if in_tree[u] { continue; }\n        in_tree[u] = true;\n        mst_weight += k;\n\n        for &(v, w) in &graph_adj[u] {\n            if !in_tree[v] && w < key[v] {\n                key[v] = w;\n                pq.push(Reverse((w, v)));\n            }\n        }\n    }\n    mst_weight\n}\n\nfn main() {\n    let n = 5;\n    let mut graph_adj = vec![vec![]; n];\n    let edges = vec![(0,1,2),(0,3,6),(1,2,3),(1,3,8),(1,4,5),(2,4,7),(3,4,9)];\n    for (u, v, w) in edges {\n        graph_adj[u].push((v, w));\n        graph_adj[v].push((u, w));\n    }\n    println!("MST total weight: {}", prim(&graph_adj, n));\n}',
      },
    },
    {
      name: "Bellman-Ford Algorithm",
      href: "/algorithms/graphs/bellman-ford",
      type: "Hard",
      related: [
        {
          name: "Dijkstra's Algorithm",
          href: "/algorithms/graphs/dijkstra",
        },
        {
          name: "Floyd-Warshall Algorithm",
          href: "/algorithms/graphs/floyd-warshall",
        },
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "0/1 Knapsack",
          href: "/algorithms/dynamic_programming/knapsack",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Bellman-Ford Algorithm",
        },
        {
          tag: "p",
          text: "Bellman-Ford, independently developed by Richard Bellman and Lester Ford in the 1950s, finds the shortest path from a single source to all other vertices, and unlike Dijkstra's, it correctly handles negative edge weights. It works by relaxing every edge in the graph, repeated V − 1 times — a brute-force but provably sufficient strategy for propagating correct shortest distances through the graph.",
        },
        {
          tag: "p",
          text: "Its second crucial capability is negative cycle detection: after the standard V − 1 rounds of relaxation, a single additional round is run — if any edge can still be relaxed (i.e. distance further decreases), the graph contains a negative-weight cycle reachable from the source, meaning no shortest path is well-defined (you could loop the cycle forever to decrease the path cost indefinitely).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The graph may contain negative edge weights (e.g. financial models with costs and gains, or arbitrage detection in currency exchange graphs)",
            "You need to detect whether a negative-weight cycle exists",
            "Distributed routing protocols where path computation must tolerate cost decreases (the basis of the original distance-vector routing protocols)",
            "When Dijkstra's non-negative-weight assumption can't be guaranteed for the problem domain",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Bellman-Ford's V−1-round relaxation is exactly the number of edges in the longest possible simple shortest path (a path visits at most V vertices, hence at most V−1 edges) — that's why exactly V−1 rounds always suffice when no negative cycle exists.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(VE)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(VE)",
          },
          {
            tag: "p",
            text: "The standard implementation always performs the full V − 1 rounds of relaxing every edge, regardless of how quickly distances actually converge — there's no structural early exit in the basic version, though an optimised variant can detect early convergence.",
          },
          {
            tag: "ul",
            items: [
              "V − 1 rounds, each examining all E edges: (V−1) × E = O(VE)",
              "An early-exit optimisation (stop if a full round makes no changes) can reduce this in practice, but the worst-case asymptotic bound remains O(VE)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(VE)",
          },
          {
            tag: "p",
            text: "Every round performs the same fixed amount of work — examining every edge once — regardless of the specific weight values or graph topology, as long as the round count (V−1) is fixed.",
          },
          {
            tag: "ul",
            items: [
              "(V − 1) rounds × E edge examinations per round = O(VE)",
              "Each edge relaxation is O(1) — one addition and one comparison",
              "No input distribution changes this structural bound",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(VE)",
          },
          {
            tag: "p",
            text: "The worst case matches the average exactly — there's no graph structure that increases the cost beyond the fixed (V−1) × E relaxation rounds, plus one additional round for negative-cycle detection.",
          },
          {
            tag: "ul",
            items: [
              "(V − 1) relaxation rounds + 1 detection round, each O(E): O(VE)",
              "For a dense graph (E ≈ V²), this becomes O(V³), notably worse than Dijkstra's O((V+E) log V) — the price paid for tolerating negative weights",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Only a distance array (and optionally a predecessor array for path reconstruction) is needed, both sized to the number of vertices.",
          },
          {
            tag: "ul",
            items: ["distance array: O(V)", "predecessor array (optional): O(V)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by vertex count alone — there's no auxiliary structure that grows with edge count or specific weight values.",
          },
          {
            tag: "ul",
            items: [
              "No priority queue or heap needed, unlike Dijkstra — just two flat arrays of size V",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V)",
          },
          {
            tag: "p",
            text: "No graph configuration increases memory usage beyond the fixed distance and predecessor arrays — even maximal edge density doesn't change this.",
          },
          {
            tag: "ul",
            items: [
              "distance[], predecessor[]: O(V) each, regardless of E",
              "The edge list itself (input, not auxiliary) is O(E)",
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
          text: "function bellmanFord(graph, source):\n    distance ← map of vertex → infinity, for all vertices\n    distance[source] ← 0\n\n    // Relax all edges V − 1 times\n    for i from 1 to numVertices − 1:\n        for (u, v, weight) in graph.edges:\n            if distance[u] + weight < distance[v]:\n                distance[v] ← distance[u] + weight\n\n    // One more pass to detect negative cycles\n    for (u, v, weight) in graph.edges:\n        if distance[u] + weight < distance[v]:\n            return NEGATIVE_CYCLE_DETECTED\n\n    return distance",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise every vertex's distance to infinity except the source, which starts at 0.",
            "Repeat exactly V − 1 times: for every edge (u, v) with weight w, check if going through u gives a shorter path to v than currently known, and update if so. This is 'relaxation'.",
            "After V − 1 full rounds, every shortest path (which can have at most V − 1 edges, since a simple path visits at most V vertices) has been fully propagated, assuming no negative cycle exists.",
            "Run one final round: if any edge can still be relaxed, that means there's a path that keeps getting shorter even after V − 1 rounds — which is only possible if a negative-weight cycle is reachable from the source.",
            "If no further relaxation is possible, the distance array holds the correct shortest path to every vertex.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Inductive claim: after k rounds of relaxing all edges, distance[v] is correct for every vertex v whose true shortest path from the source uses at most k edges. The base case (k=0) holds trivially (only the source, at distance 0, has a 0-edge path). The inductive step holds because if the true shortest path to v uses exactly k edges and ends with edge (u, v), then by the inductive hypothesis distance[u] is already correct after k−1 rounds, so round k's relaxation of edge (u,v) correctly sets distance[v]. Since any simple shortest path has at most V−1 edges, V−1 rounds guarantee correctness for all vertices — and if a valid relaxation is still possible after that, the only explanation is a negative cycle, since no simple shortest path can have more than V−1 edges.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <climits>\nusing namespace std;\n\nstruct Edge { int u, v, w; };\n\nvector<int> bellmanFord(int n, vector<Edge>& graph_edges, int source) {\n    vector<int> dist(n, INT_MAX);\n    dist[source] = 0;\n\n    for (int i = 1; i < n; i++) {\n        for (auto& [u, v, w] : graph_edges) {\n            if (dist[u] != INT_MAX && dist[u] + w < dist[v])\n                dist[v] = dist[u] + w;\n        }\n    }\n\n    for (auto& [u, v, w] : graph_edges) {\n        if (dist[u] != INT_MAX && dist[u] + w < dist[v]) {\n            cout << "Negative cycle detected!\\n";\n            return {};\n        }\n    }\n    return dist;\n}\n\nint main() {\n    int n = 5;\n    vector<Edge> graph_edges = {\n        {0,1,-1},{0,2,4},{1,2,3},{1,3,2},{1,4,2},{3,2,5},{3,1,1},{4,3,-3}\n    };\n\n    vector<int> dist = bellmanFord(n, graph_edges, 0);\n    if (!dist.empty()) {\n        cout << "Shortest distances from node 0:\\n";\n        for (int i = 0; i < n; i++)\n            cout << "  Node " << i << ": " << dist[i] << "\\n";\n    }\n    return 0;\n}',
        python:
          'def bellman_ford(n, graph_edges, source):\n    dist = [float(\'inf\')] * n\n    dist[source] = 0\n\n    for _ in range(n - 1):\n        for u, v, w in graph_edges:\n            if dist[u] != float(\'inf\') and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n\n    for u, v, w in graph_edges:\n        if dist[u] != float(\'inf\') and dist[u] + w < dist[v]:\n            print("Negative cycle detected!")\n            return None\n\n    return dist\n\nif __name__ == "__main__":\n    n = 5\n    graph_edges = [(0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3)]\n    dist = bellman_ford(n, graph_edges, 0)\n    if dist:\n        print("Shortest distances from node 0:")\n        for i, d in enumerate(dist):\n            print(f"  Node {i}: {d}")',
        java: 'import java.util.*;\n\npublic class Main {\n    static int[] bellmanFord(int n, int[][] graphEdges, int source) {\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[source] = 0;\n\n        for (int i = 1; i < n; i++) {\n            for (int[] e : graphEdges) {\n                int u = e[0], v = e[1], w = e[2];\n                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v])\n                    dist[v] = dist[u] + w;\n            }\n        }\n\n        for (int[] e : graphEdges) {\n            if (dist[e[0]] != Integer.MAX_VALUE && dist[e[0]] + e[2] < dist[e[1]]) {\n                System.out.println("Negative cycle detected!");\n                return new int[]{};\n            }\n        }\n        return dist;\n    }\n\n    public static void main(String[] args) {\n        int n = 5;\n        int[][] graphEdges = {{0,1,-1},{0,2,4},{1,2,3},{1,3,2},{1,4,2},{3,2,5},{3,1,1},{4,3,-3}};\n        int[] dist = bellmanFord(n, graphEdges, 0);\n        if (dist.length > 0) {\n            System.out.println("Shortest distances from node 0:");\n            for (int i = 0; i < n; i++)\n                System.out.println("  Node " + i + ": " + dist[i]);\n        }\n    }\n}',
        js: 'function bellmanFord(n, graphEdges, source) {\n    const dist = new Array(n).fill(Infinity);\n    dist[source] = 0;\n\n    for (let i = 1; i < n; i++) {\n        for (const [u, v, w] of graphEdges) {\n            if (dist[u] !== Infinity && dist[u] + w < dist[v])\n                dist[v] = dist[u] + w;\n        }\n    }\n\n    for (const [u, v, w] of graphEdges) {\n        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {\n            console.log("Negative cycle detected!");\n            return null;\n        }\n    }\n    return dist;\n}\n\nconst n = 5;\nconst graphEdges = [[0,1,-1],[0,2,4],[1,2,3],[1,3,2],[1,4,2],[3,2,5],[3,1,1],[4,3,-3]];\nconst dist = bellmanFord(n, graphEdges, 0);\nif (dist) {\n    console.log("Shortest distances from node 0:");\n    dist.forEach((d, i) => console.log(`  Node ${i}: ${d}`));\n}',
        c: '#include <stdio.h>\n#include <limits.h>\n\ntypedef struct { int u, v, w; } Edge;\n\nvoid bellmanFord(int n, Edge* graph_edges, int m, int source) {\n    int dist[100];\n    for (int i = 0; i < n; i++) dist[i] = INT_MAX;\n    dist[source] = 0;\n\n    for (int i = 1; i < n; i++)\n        for (int j = 0; j < m; j++)\n            if (dist[graph_edges[j].u] != INT_MAX &&\n                dist[graph_edges[j].u] + graph_edges[j].w < dist[graph_edges[j].v])\n                dist[graph_edges[j].v] = dist[graph_edges[j].u] + graph_edges[j].w;\n\n    for (int j = 0; j < m; j++)\n        if (dist[graph_edges[j].u] != INT_MAX &&\n            dist[graph_edges[j].u] + graph_edges[j].w < dist[graph_edges[j].v]) {\n            printf("Negative cycle detected!\\n"); return;\n        }\n\n    printf("Shortest distances from node %d:\\n", source);\n    for (int i = 0; i < n; i++) printf("  Node %d: %d\\n", i, dist[i]);\n}\n\nint main() {\n    Edge graph_edges[] = {{0,1,-1},{0,2,4},{1,2,3},{1,3,2},{1,4,2},{3,2,5},{3,1,1},{4,3,-3}};\n    bellmanFord(5, graph_edges, 8, 0);\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    static int[] BellmanFord(int n, int[][] graphEdges, int source) {\n        int[] dist = new int[n];\n        Array.Fill(dist, int.MaxValue);\n        dist[source] = 0;\n\n        for (int i = 1; i < n; i++)\n            foreach (var e in graphEdges)\n                if (dist[e[0]] != int.MaxValue && dist[e[0]] + e[2] < dist[e[1]])\n                    dist[e[1]] = dist[e[0]] + e[2];\n\n        foreach (var e in graphEdges)\n            if (dist[e[0]] != int.MaxValue && dist[e[0]] + e[2] < dist[e[1]]) {\n                Console.WriteLine("Negative cycle detected!"); return new int[]{};\n            }\n        return dist;\n    }\n\n    static void Main() {\n        int n = 5;\n        int[][] graphEdges = {{0,1,-1},{0,2,4},{1,2,3},{1,3,2},{1,4,2},{3,2,5},{3,1,1},{4,3,-3}};\n        int[] dist = BellmanFord(n, graphEdges, 0);\n        if (dist.Length > 0) {\n            Console.WriteLine("Shortest distances from node 0:");\n            for (int i = 0; i < n; i++)\n                Console.WriteLine($"  Node {i}: {dist[i]}");\n        }\n    }\n}',
        swift:
          'func bellmanFord(n: Int, graphEdges: [(Int,Int,Int)], source: Int) -> [Int]? {\n    var dist = Array(repeating: Int.max, count: n)\n    dist[source] = 0\n\n    for _ in 1..<n {\n        for (u, v, w) in graphEdges {\n            if dist[u] != Int.max && dist[u] + w < dist[v] {\n                dist[v] = dist[u] + w\n            }\n        }\n    }\n\n    for (u, v, w) in graphEdges {\n        if dist[u] != Int.max && dist[u] + w < dist[v] {\n            print("Negative cycle detected!"); return nil\n        }\n    }\n    return dist\n}\n\nlet graphEdges = [(0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3)]\nif let dist = bellmanFord(n: 5, graphEdges: graphEdges, source: 0) {\n    print("Shortest distances from node 0:")\n    for (i, d) in dist.enumerated() { print("  Node \\(i): \\(d)") }\n}',
        kotlin:
          'fun bellmanFord(n: Int, graphEdges: List<Triple<Int,Int,Int>>, source: Int): IntArray? {\n    val dist = IntArray(n) { Int.MAX_VALUE }\n    dist[source] = 0\n\n    repeat(n - 1) {\n        for ((u, v, w) in graphEdges)\n            if (dist[u] != Int.MAX_VALUE && dist[u] + w < dist[v])\n                dist[v] = dist[u] + w\n    }\n\n    for ((u, v, w) in graphEdges)\n        if (dist[u] != Int.MAX_VALUE && dist[u] + w < dist[v]) {\n            println("Negative cycle detected!"); return null\n        }\n    return dist\n}\n\nfun main() {\n    val graphEdges = listOf(\n        Triple(0,1,-1), Triple(0,2,4), Triple(1,2,3), Triple(1,3,2),\n        Triple(1,4,2), Triple(3,2,5), Triple(3,1,1), Triple(4,3,-3)\n    )\n    bellmanFord(5, graphEdges, 0)?.let { dist ->\n        println("Shortest distances from node 0:")\n        dist.forEachIndexed { i, d -> println("  Node $i: $d") }\n    }\n}',
        scala:
          'object Main extends App {\n    def bellmanFord(n: Int, graphEdges: List[(Int,Int,Int)], source: Int): Option[Array[Int]] = {\n        val dist = Array.fill(n)(Int.MaxValue)\n        dist(source) = 0\n\n        for (_ <- 1 until n; (u, v, w) <- graphEdges)\n            if (dist(u) != Int.MaxValue && dist(u) + w < dist(v))\n                dist(v) = dist(u) + w\n\n        for ((u, v, w) <- graphEdges)\n            if (dist(u) != Int.MaxValue && dist(u) + w < dist(v)) {\n                println("Negative cycle detected!"); return None\n            }\n        Some(dist)\n    }\n\n    val graphEdges = List((0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3))\n    bellmanFord(5, graphEdges, 0).foreach { dist =>\n        println("Shortest distances from node 0:")\n        dist.zipWithIndex.foreach { case (d, i) => println(s"  Node $i: $d") }\n    }\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "math"\n)\n\ntype Edge struct{ u, v, w int }\n\nfunc bellmanFord(n int, graphEdges []Edge, source int) []int {\n    dist := make([]int, n)\n    for i := range dist { dist[i] = math.MaxInt32 }\n    dist[source] = 0\n\n    for i := 1; i < n; i++ {\n        for _, e := range graphEdges {\n            if dist[e.u] != math.MaxInt32 && dist[e.u]+e.w < dist[e.v] {\n                dist[e.v] = dist[e.u] + e.w\n            }\n        }\n    }\n\n    for _, e := range graphEdges {\n        if dist[e.u] != math.MaxInt32 && dist[e.u]+e.w < dist[e.v] {\n            fmt.Println("Negative cycle detected!")\n            return nil\n        }\n    }\n    return dist\n}\n\nfunc main() {\n    graphEdges := []Edge{{0,1,-1},{0,2,4},{1,2,3},{1,3,2},{1,4,2},{3,2,5},{3,1,1},{4,3,-3}}\n    dist := bellmanFord(5, graphEdges, 0)\n    if dist != nil {\n        fmt.Println("Shortest distances from node 0:")\n        for i, d := range dist { fmt.Printf("  Node %d: %d\\n", i, d) }\n    }\n}',
        rust: 'fn bellman_ford(n: usize, graph_edges: &[(usize, usize, i32)], source: usize) -> Option<Vec<i32>> {\n    let mut dist = vec![i32::MAX; n];\n    dist[source] = 0;\n\n    for _ in 1..n {\n        for &(u, v, w) in graph_edges {\n            if dist[u] != i32::MAX && dist[u] + w < dist[v] {\n                dist[v] = dist[u] + w;\n            }\n        }\n    }\n\n    for &(u, v, w) in graph_edges {\n        if dist[u] != i32::MAX && dist[u] + w < dist[v] {\n            println!("Negative cycle detected!");\n            return None;\n        }\n    }\n    Some(dist)\n}\n\nfn main() {\n    let graph_edges = vec![(0,1,-1),(0,2,4),(1,2,3),(1,3,2),(1,4,2),(3,2,5),(3,1,1),(4,3,-3)];\n    if let Some(dist) = bellman_ford(5, &graph_edges, 0) {\n        println!("Shortest distances from node 0:");\n        for (i, d) in dist.iter().enumerate() {\n            println!("  Node {}: {}", i, d);\n        }\n    }\n}',
      },
    },
    {
      name: "Floyd-Warshall Algorithm",
      href: "/algorithms/graphs/floyd-warshall",
      type: "Hard",
      related: [
        {
          name: "Dijkstra's Algorithm",
          href: "/algorithms/graphs/dijkstra",
        },
        {
          name: "Bellman-Ford Algorithm",
          href: "/algorithms/graphs/bellman-ford",
        },
        {
          name: "Matrix Chain Multiplication",
          href: "/algorithms/dynamic_programming/matrix-chain",
        },
        {
          name: "Travelling Salesperson",
          href: "/algorithms/dynamic_programming/tsp",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Floyd-Warshall Algorithm",
        },
        {
          tag: "p",
          text: "Floyd-Warshall, developed by Robert Floyd and Stephen Warshall in 1962, computes the shortest path between every pair of vertices in a weighted graph simultaneously — an all-pairs shortest path (APSP) algorithm, in contrast to Dijkstra's and Bellman-Ford's single-source focus. It works on a V×V distance matrix using dynamic programming over an 'allowed intermediate vertex' dimension.",
        },
        {
          tag: "p",
          text: "The core idea: dist[i][j] using only vertices {1...k} as intermediates is either the same as using only {1...k-1}, or it's improved by routing through vertex k specifically (dist[i][k] + dist[k][j]). By incrementally allowing one more vertex as a possible 'waypoint' at each of V iterations, the algorithm converges to the true shortest path between every pair.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need shortest paths between ALL pairs of vertices, not just from one source",
            "The graph is small to medium-sized (V up to a few hundred/left thousands) — O(V³) becomes prohibitive beyond that",
            "Edge weights can be negative, as long as there are no negative-weight cycles (the algorithm can detect their presence via negative values on the diagonal)",
            "You need transitive closure of a relation (a boolean variant answers 'is there ANY path from i to j')",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Running Dijkstra V times (once per source) costs O(V(V+E) log V), which beats Floyd-Warshall's O(V³) for sparse graphs with non-negative weights — Floyd-Warshall's simplicity and negative-weight tolerance are its real advantages, not raw speed.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(V³)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(V³)",
          },
          {
            tag: "p",
            text: "The algorithm always runs three fully nested loops over all V vertices (for the intermediate vertex k, and for every pair i, j), regardless of the graph's actual connectivity or weight values — there is no early exit.",
          },
          {
            tag: "ul",
            items: [
              "Outer loop over intermediate vertex k: V iterations",
              "Middle and inner loops over i and j: V × V = V² iterations each",
              "Total: V × V² = O(V³), unconditionally",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(V³)",
          },
          {
            tag: "p",
            text: "Every cell of the V×V distance matrix is checked and potentially updated exactly once per value of k, regardless of how many actual edges exist or what values they carry.",
          },
          {
            tag: "ul",
            items: [
              "V values of k × V² (i, j) pairs per k = O(V³) total comparisons",
              "Each comparison/update is O(1)",
              "No input distribution changes this fixed triple-nested-loop structure",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(V³)",
          },
          {
            tag: "p",
            text: "No graph configuration increases the cost beyond the fixed triple loop — this is identical to best and average case, a hallmark of dense dynamic-programming algorithms with no data-dependent branching that skips iterations.",
          },
          {
            tag: "ul",
            items: [
              "O(V³) is simultaneously the best, average, and worst case — Floyd-Warshall has no adaptive behaviour",
              "This makes it predictable but also means it can't be sped up by 'lucky' input the way Bellman-Ford's early-exit optimisation can",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V²)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V²)",
          },
          {
            tag: "p",
            text: "The algorithm requires a full V×V distance matrix, since it computes and stores the shortest distance between every single pair of vertices.",
          },
          {
            tag: "ul",
            items: [
              "distance matrix: V² entries — O(V²)",
              "optional next/predecessor matrix for path reconstruction: another O(V²)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V²)",
          },
          {
            tag: "p",
            text: "Matrix size is fixed by vertex count alone, regardless of how many edges actually exist in the original graph — even a sparse graph still produces a dense V×V output matrix.",
          },
          {
            tag: "ul",
            items: [
              "The output is inherently dense (all-pairs distances), so space is always O(V²) regardless of input edge sparsity",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V²)",
          },
          {
            tag: "p",
            text: "No input increases space usage beyond the fixed V×V matrices — this is both the floor and ceiling for the algorithm's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "Distance matrix + optional path-reconstruction matrix: O(V²) total",
              "Can be done in-place (updating the same matrix across all k iterations) without needing separate matrices per iteration",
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
          text: "function floydWarshall(graph):\n    dist ← V x V matrix\n    for i from 0 to V − 1:\n        for j from 0 to V − 1:\n            if i == j:\n                dist[i][j] ← 0\n            else if edge (i, j) exists:\n                dist[i][j] ← weight(i, j)\n            else:\n                dist[i][j] ← infinity\n\n    for k from 0 to V − 1:              // allowed intermediate vertex\n        for i from 0 to V − 1:\n            for j from 0 to V − 1:\n                if dist[i][k] + dist[k][j] < dist[i][j]:\n                    dist[i][j] ← dist[i][k] + dist[k][j]\n\n    // Negative cycle check: any dist[i][i] < 0 means a negative cycle exists\n    return dist",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise the distance matrix directly from the graph's edge weights, with 0 on the diagonal and infinity for non-adjacent pairs.",
            "For each vertex k from 0 to V−1, treat it as a newly 'allowed' intermediate stopping point.",
            "For every pair (i, j), check whether routing through k — i.e. taking the best known path from i to k, then from k to j — produces a shorter total distance than the current dist[i][j].",
            "If so, update dist[i][j] to this improved value.",
            "After all V values of k have been processed, dist[i][j] holds the true shortest distance from i to j using any vertex as an intermediate — i.e. the full graph.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Inductive claim: after processing intermediate vertex k, dist[i][j] correctly holds the shortest path from i to j using only vertices from {0, 1, ..., k} as possible intermediates. Base case (before any k is processed) holds because dist[i][j] is initialised to the direct edge weight, which is trivially the shortest path using zero intermediates. Inductive step: the shortest path from i to j using vertices up to k either avoids k entirely (so it's already captured by dist[i][j] from the previous iteration) or passes through k exactly once (since revisiting k offers no benefit), in which case it equals dist[i][k] + dist[k][j], both of which are already correctly computed using vertices up to k−1 by the inductive hypothesis. Taking the minimum of these two options correctly updates dist[i][j] for intermediates up to k. By induction, after k = V−1, all pairs are correctly computed using any vertex as an intermediate.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <climits>\nusing namespace std;\n\nconst int INF = 1e9;\n\nvector<vector<int>> floydWarshall(int n, vector<tuple<int,int,int>>& graph_edges) {\n    vector<vector<int>> dist(n, vector<int>(n, INF));\n    for (int i = 0; i < n; i++) dist[i][i] = 0;\n    for (auto& [u, v, w] : graph_edges) {\n        dist[u][v] = min(dist[u][v], w);\n        dist[v][u] = min(dist[v][u], w);\n    }\n\n    for (int k = 0; k < n; k++)\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                if (dist[i][k] < INF && dist[k][j] < INF)\n                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);\n\n    return dist;\n}\n\nint main() {\n    int n = 4;\n    vector<tuple<int,int,int>> graph_edges = {{0,1,3},{0,3,7},{1,2,2},{2,3,1},{1,3,5}};\n    auto dist = floydWarshall(n, graph_edges);\n\n    cout << "All-pairs shortest distances:\\n";\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++)\n            cout << (dist[i][j] == INF ? -1 : dist[i][j]) << "\\t";\n        cout << "\\n";\n    }\n    return 0;\n}',
        python:
          'INF = float(\'inf\')\n\ndef floyd_warshall(n, graph_edges):\n    dist = [[INF]*n for _ in range(n)]\n    for i in range(n): dist[i][i] = 0\n    for u, v, w in graph_edges:\n        dist[u][v] = min(dist[u][v], w)\n        dist[v][u] = min(dist[v][u], w)\n\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if dist[i][k] + dist[k][j] < dist[i][j]:\n                    dist[i][j] = dist[i][k] + dist[k][j]\n    return dist\n\nif __name__ == "__main__":\n    n = 4\n    graph_edges = [(0,1,3),(0,3,7),(1,2,2),(2,3,1),(1,3,5)]\n    dist = floyd_warshall(n, graph_edges)\n    print("All-pairs shortest distances:")\n    for row in dist:\n        print("  ", [d if d != INF else -1 for d in row])',
        java: 'import java.util.*;\n\npublic class Main {\n    static final int INF = (int)1e9;\n\n    static int[][] floydWarshall(int n, int[][] graphEdges) {\n        int[][] dist = new int[n][n];\n        for (int[] row : dist) Arrays.fill(row, INF);\n        for (int i = 0; i < n; i++) dist[i][i] = 0;\n        for (int[] e : graphEdges) {\n            dist[e[0]][e[1]] = Math.min(dist[e[0]][e[1]], e[2]);\n            dist[e[1]][e[0]] = Math.min(dist[e[1]][e[0]], e[2]);\n        }\n\n        for (int k = 0; k < n; k++)\n            for (int i = 0; i < n; i++)\n                for (int j = 0; j < n; j++)\n                    if (dist[i][k] < INF && dist[k][j] < INF)\n                        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);\n        return dist;\n    }\n\n    public static void main(String[] args) {\n        int n = 4;\n        int[][] graphEdges = {{0,1,3},{0,3,7},{1,2,2},{2,3,1},{1,3,5}};\n        int[][] dist = floydWarshall(n, graphEdges);\n        System.out.println("All-pairs shortest distances:");\n        for (int[] row : dist) {\n            for (int d : row) System.out.print((d == INF ? -1 : d) + "\\t");\n            System.out.println();\n        }\n    }\n}',
        js: 'const INF = 1e9;\n\nfunction floydWarshall(n, graphEdges) {\n    const dist = Array.from({length: n}, (_, i) =>\n        Array.from({length: n}, (_, j) => i === j ? 0 : INF));\n\n    for (const [u, v, w] of graphEdges) {\n        dist[u][v] = Math.min(dist[u][v], w);\n        dist[v][u] = Math.min(dist[v][u], w);\n    }\n\n    for (let k = 0; k < n; k++)\n        for (let i = 0; i < n; i++)\n            for (let j = 0; j < n; j++)\n                if (dist[i][k] + dist[k][j] < dist[i][j])\n                    dist[i][j] = dist[i][k] + dist[k][j];\n    return dist;\n}\n\nconst n = 4;\nconst graphEdges = [[0,1,3],[0,3,7],[1,2,2],[2,3,1],[1,3,5]];\nconst dist = floydWarshall(n, graphEdges);\nconsole.log("All-pairs shortest distances:");\ndist.forEach(row => console.log(" ", row.map(d => d === INF ? -1 : d)));',
        c: '#include <stdio.h>\n#define INF 1000000000\n#define MAXN 100\n\nint dist[MAXN][MAXN];\n\nvoid floydWarshall(int n, int graphEdges[][3], int m) {\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++)\n            dist[i][j] = (i == j) ? 0 : INF;\n\n    for (int e = 0; e < m; e++) {\n        int u = graphEdges[e][0], v = graphEdges[e][1], w = graphEdges[e][2];\n        if (w < dist[u][v]) dist[u][v] = w;\n        if (w < dist[v][u]) dist[v][u] = w;\n    }\n\n    for (int k = 0; k < n; k++)\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                if (dist[i][k] < INF && dist[k][j] < INF &&\n                    dist[i][k] + dist[k][j] < dist[i][j])\n                    dist[i][j] = dist[i][k] + dist[k][j];\n}\n\nint main() {\n    int n = 4;\n    int graphEdges[][3] = {{0,1,3},{0,3,7},{1,2,2},{2,3,1},{1,3,5}};\n    floydWarshall(n, graphEdges, 5);\n    printf("All-pairs shortest distances:\\n");\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++)\n            printf("%d\\t", dist[i][j] == INF ? -1 : dist[i][j]);\n        printf("\\n");\n    }\n    return 0;\n}',
        "c#": 'using System;\n\nclass Program {\n    const int INF = (int)1e9;\n\n    static int[,] FloydWarshall(int n, int[][] graphEdges) {\n        int[,] dist = new int[n, n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                dist[i, j] = (i == j) ? 0 : INF;\n\n        foreach (var e in graphEdges) {\n            dist[e[0], e[1]] = Math.Min(dist[e[0], e[1]], e[2]);\n            dist[e[1], e[0]] = Math.Min(dist[e[1], e[0]], e[2]);\n        }\n\n        for (int k = 0; k < n; k++)\n            for (int i = 0; i < n; i++)\n                for (int j = 0; j < n; j++)\n                    if (dist[i,k] < INF && dist[k,j] < INF)\n                        dist[i,j] = Math.Min(dist[i,j], dist[i,k] + dist[k,j]);\n        return dist;\n    }\n\n    static void Main() {\n        int n = 4;\n        int[][] graphEdges = {{0,1,3},{0,3,7},{1,2,2},{2,3,1},{1,3,5}};\n        int[,] dist = FloydWarshall(n, graphEdges);\n        Console.WriteLine("All-pairs shortest distances:");\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++)\n                Console.Write((dist[i,j] == INF ? -1 : dist[i,j]) + "\\t");\n            Console.WriteLine();\n        }\n    }\n}',
        swift:
          'let INF = Int.max / 2\n\nfunc floydWarshall(n: Int, graphEdges: [(Int,Int,Int)]) -> [[Int]] {\n    var dist = Array(repeating: Array(repeating: INF, count: n), count: n)\n    for i in 0..<n { dist[i][i] = 0 }\n    for (u, v, w) in graphEdges {\n        dist[u][v] = min(dist[u][v], w)\n        dist[v][u] = min(dist[v][u], w)\n    }\n\n    for k in 0..<n {\n        for i in 0..<n {\n            for j in 0..<n {\n                if dist[i][k] < INF && dist[k][j] < INF &&\n                   dist[i][k] + dist[k][j] < dist[i][j] {\n                    dist[i][j] = dist[i][k] + dist[k][j]\n                }\n            }\n        }\n    }\n    return dist\n}\n\nlet graphEdges = [(0,1,3),(0,3,7),(1,2,2),(2,3,1),(1,3,5)]\nlet dist = floydWarshall(n: 4, graphEdges: graphEdges)\nprint("All-pairs shortest distances:")\nfor row in dist { print(" ", row.map { $0 == INF ? -1 : $0 }) }',
        kotlin:
          'fun floydWarshall(n: Int, graphEdges: List<Triple<Int,Int,Int>>): Array<IntArray> {\n    val INF = Int.MAX_VALUE / 2\n    val dist = Array(n) { i -> IntArray(n) { j -> if (i == j) 0 else INF } }\n    for ((u, v, w) in graphEdges) {\n        dist[u][v] = minOf(dist[u][v], w)\n        dist[v][u] = minOf(dist[v][u], w)\n    }\n\n    for (k in 0 until n)\n        for (i in 0 until n)\n            for (j in 0 until n)\n                if (dist[i][k] < INF && dist[k][j] < INF)\n                    dist[i][j] = minOf(dist[i][j], dist[i][k] + dist[k][j])\n    return dist\n}\n\nfun main() {\n    val graphEdges = listOf(Triple(0,1,3),Triple(0,3,7),Triple(1,2,2),Triple(2,3,1),Triple(1,3,5))\n    val dist = floydWarshall(4, graphEdges)\n    val INF = Int.MAX_VALUE / 2\n    println("All-pairs shortest distances:")\n    for (row in dist) println("  " + row.map { if (it == INF) -1 else it })\n}',
        scala:
          'object Main extends App {\n    val INF = Int.MaxValue / 2\n\n    def floydWarshall(n: Int, graphEdges: List[(Int,Int,Int)]): Array[Array[Int]] = {\n        val dist = Array.tabulate(n, n)((i, j) => if (i == j) 0 else INF)\n        for ((u, v, w) <- graphEdges) {\n            dist(u)(v) = dist(u)(v) min w\n            dist(v)(u) = dist(v)(u) min w\n        }\n        for (k <- 0 until n; i <- 0 until n; j <- 0 until n)\n            if (dist(i)(k) < INF && dist(k)(j) < INF)\n                dist(i)(j) = dist(i)(j) min (dist(i)(k) + dist(k)(j))\n        dist\n    }\n\n    val graphEdges = List((0,1,3),(0,3,7),(1,2,2),(2,3,1),(1,3,5))\n    val dist = floydWarshall(4, graphEdges)\n    println("All-pairs shortest distances:")\n    for (row <- dist) println("  " + row.map(d => if (d == INF) -1 else d).mkString(", "))\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "math"\n)\n\nfunc floydWarshall(n int, graphEdges [][3]int) [][]int {\n    dist := make([][]int, n)\n    for i := range dist {\n        dist[i] = make([]int, n)\n        for j := range dist[i] {\n            if i == j { dist[i][j] = 0 } else { dist[i][j] = math.MaxInt32 / 2 }\n        }\n    }\n    for _, e := range graphEdges {\n        u, v, w := e[0], e[1], e[2]\n        if w < dist[u][v] { dist[u][v] = w }\n        if w < dist[v][u] { dist[v][u] = w }\n    }\n\n    for k := 0; k < n; k++ {\n        for i := 0; i < n; i++ {\n            for j := 0; j < n; j++ {\n                if dist[i][k]+dist[k][j] < dist[i][j] {\n                    dist[i][j] = dist[i][k] + dist[k][j]\n                }\n            }\n        }\n    }\n    return dist\n}\n\nfunc main() {\n    graphEdges := [][3]int{{0,1,3},{0,3,7},{1,2,2},{2,3,1},{1,3,5}}\n    dist := floydWarshall(4, graphEdges)\n    fmt.Println("All-pairs shortest distances:")\n    INF := math.MaxInt32 / 2\n    for _, row := range dist {\n        for _, d := range row {\n            if d == INF { fmt.Print("-1\\t") } else { fmt.Printf("%d\\t", d) }\n        }\n        fmt.Println()\n    }\n}',
        rust: 'fn floyd_warshall(n: usize, graph_edges: &[(usize, usize, i32)]) -> Vec<Vec<i32>> {\n    let INF = i32::MAX / 2;\n    let mut dist = vec![vec![INF; n]; n];\n    for i in 0..n { dist[i][i] = 0; }\n    for &(u, v, w) in graph_edges {\n        dist[u][v] = dist[u][v].min(w);\n        dist[v][u] = dist[v][u].min(w);\n    }\n\n    for k in 0..n {\n        for i in 0..n {\n            for j in 0..n {\n                if dist[i][k] < INF && dist[k][j] < INF {\n                    dist[i][j] = dist[i][j].min(dist[i][k] + dist[k][j]);\n                }\n            }\n        }\n    }\n    dist\n}\n\nfn main() {\n    let graph_edges = vec![(0,1,3),(0,3,7),(1,2,2),(2,3,1),(1,3,5)];\n    let dist = floyd_warshall(4, &graph_edges);\n    let INF = i32::MAX / 2;\n    println!("All-pairs shortest distances:");\n    for row in &dist {\n        let display: Vec<_> = row.iter().map(|&d| if d == INF { -1 } else { d }).collect();\n        println!("  {:?}", display);\n    }\n}',
      },
    },
    {
      name: "Tarjan's SCC",
      href: "/algorithms/graphs/tarjans",
      type: "Hard",
      related: [
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
        {
          name: "Topological Sort",
          href: "/algorithms/graphs/topological-sort",
        },
        {
          name: "Union-Find (Disjoint Set Union)",
          href: "/algorithms/graphs/union-find",
        },
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Tarjan's Strongly Connected Components Algorithm",
        },
        {
          tag: "p",
          text: "Tarjan's SCC algorithm, devised by Robert Tarjan in 1972, finds all Strongly Connected Components of a directed graph — maximal groups of vertices where every vertex can reach every other vertex in the group via directed edges — in a single DFS pass, without needing to transpose the graph or run DFS twice (unlike Kosaraju's alternative algorithm).",
        },
        {
          tag: "p",
          text: "It works by tracking two values per vertex during DFS: a discovery index (the order in which vertices are first visited) and a 'left-link' value (the smallest discovery index reachable from that vertex via the DFS tree plus at most one back-edge). A vertex is the 'root' of an SCC exactly when its left-link equals its own discovery index — at that point, every vertex currently on an auxiliary stack above it (inclusive) forms one complete SCC, and they're popped off together.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Finding strongly connected components in a directed graph (e.g. detecting cyclic dependency clusters, web page clustering, circuit analysis)",
            "Building a condensation graph (collapsing each SCC into a single node) to analyse the DAG of components — useful as a preprocessing step for many directed-graph problems",
            "2-SAT problem solving (boolean satisfiability with implication graphs), which reduces directly to SCC detection",
            "You need a single-pass solution and want to avoid the graph-transpose step required by Kosaraju's algorithm",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Every strongly connected component containing more than one vertex necessarily contains at least one cycle — so Tarjan's SCC is also a valid (if somewhat heavyweight) way to detect cycles in a directed graph.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(V + E)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(V + E)",
          },
          {
            tag: "p",
            text: "Tarjan's algorithm is built on a single DFS pass, augmented with constant extra bookkeeping per vertex and edge — so its cost structure is identical to plain DFS's: every vertex and edge is visited exactly once, with no early-exit shortcut.",
          },
          {
            tag: "ul",
            items: [
              "DFS visits each vertex once: O(V)",
              "DFS examines each edge once: O(E)",
              "Low-link updates and stack push/pop operations are O(1) per vertex: adds no extra asymptotic cost",
              "Total: O(V + E), identical structure to plain DFS",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(V + E)",
          },
          {
            tag: "p",
            text: "The discovery-index and left-link tracking, along with the auxiliary stack management, all perform fixed O(1) work per vertex/edge regardless of how the SCCs happen to be structured in the input graph.",
          },
          {
            tag: "ul",
            items: [
              "Same O(V + E) DFS backbone as best case",
              "Stack operations (push on discovery, pop on SCC root detection) total O(V) across the whole algorithm, since each vertex is pushed and popped exactly once",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(V + E)",
          },
          {
            tag: "p",
            text: "No graph structure — whether the entire graph is one giant SCC, or every vertex is its own trivial SCC — increases the cost beyond the standard single-pass DFS bound.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(V + E)",
              "This is asymptotically identical to Kosaraju's two-pass algorithm despite Tarjan's needing only one DFS traversal — the single-pass approach mainly offers a better constant factor and avoids the graph-transpose step, not a better Big-O class",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(V)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(V)",
          },
          {
            tag: "p",
            text: "The algorithm needs discovery-index and left-link arrays, an 'on-stack' boolean tracker, and the auxiliary stack itself — all sized to V.",
          },
          {
            tag: "ul",
            items: [
              "discoveryIndex[], lowLink[]: O(V) each",
              "onStack[] boolean array: O(V)",
              "auxiliary stack: up to O(V)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by vertex count alone, since every tracking array and the auxiliary stack must accommodate every vertex regardless of how many SCCs the graph actually decomposes into.",
          },
          {
            tag: "ul",
            items: ["Same O(V) bound regardless of SCC count or distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(V)",
          },
          {
            tag: "p",
            text: "Even in the degenerate case of one single SCC spanning the entire graph, the auxiliary stack only ever holds each vertex once before it's popped — never exceeding O(V).",
          },
          {
            tag: "ul",
            items: [
              "discoveryIndex[], lowLink[], onStack[]: O(V) each",
              "Auxiliary stack: bounded by O(V), since each vertex is pushed exactly once",
              "DFS recursion stack: up to O(V) in the worst case of a deep graph",
              "Total: O(V)",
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
          text: "function tarjanSCC(graph):\n    index    ← 0\n    stack    ← empty stack\n    onStack  ← map of vertex → false\n    disc     ← map of vertex → undefined\n    left      ← map of vertex → undefined\n    sccs     ← empty list\n\n    for v in graph.vertices:\n        if disc[v] is undefined:\n            strongConnect(v)\n\n    function strongConnect(u):\n        disc[u] ← index\n        left[u]  ← index\n        index ← index + 1\n        push u onto stack\n        onStack[u] ← true\n\n        for v in graph.adjacent(u):\n            if disc[v] is undefined:\n                strongConnect(v)\n                left[u] ← min(left[u], left[v])\n            else if onStack[v]:\n                left[u] ← min(left[u], disc[v])\n\n        if left[u] == disc[u]:          // u is the root of an SCC\n            newSCC ← empty list\n            repeat:\n                w ← pop from stack\n                onStack[w] ← false\n                add w to newSCC\n            until w == u\n            sccs.append(newSCC)\n\n    return sccs",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Run a standard DFS, but assign each vertex a discovery index (the order it was first visited) and initialise its left-link value to the same index.",
            "Push each vertex onto an auxiliary stack as soon as it's discovered, and mark it as 'on stack'.",
            "When exploring an edge to an already-visited vertex that's still on the stack, that's a 'back edge' (or cross edge to the same component) — update the current vertex's left-link to the minimum of its current left-link and the target's discovery index.",
            "When exploring an edge to an unvisited vertex, recurse into it first, then update the current vertex's left-link using the child's resulting left-link (not its discovery index) — this propagates 'how far back' the subtree can reach.",
            "After processing all of a vertex's neighbors, check if its left-link equals its own discovery index — if so, it's the root of a complete SCC: pop vertices off the stack until (and including) this vertex, and that popped group is exactly one SCC.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The left-link value of a vertex u, by construction, represents the smallest discovery index reachable from u's DFS subtree via tree edges plus at most one back/cross edge to a vertex still on the stack (i.e. still part of an unfinished SCC). A vertex u is the root of its SCC exactly when left[u] == disc[u] — meaning no vertex in u's subtree can reach back to an ancestor of u, so u's subtree (restricted to the still-on-stack vertices) cannot be merged with any SCC further up the DFS tree. Popping the stack down to and including u therefore yields exactly the set of vertices mutually reachable through u, which is by definition u's complete strongly connected component, and this argument applies recursively to every SCC root encountered during the traversal.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\n// 1. Box primitive global variables inside vectors to bypass \n// the interpreter\'s primitive pass-by-value bug across function frames.\nvector<int> timer_box;\nvector<vector<int>> graph_adj;\nvector<int> disc;\nvector<int> low;\nvector<bool> onStack;\nstack<int> stk;\nvector<vector<int>> sccs;\n\nvoid strongConnect(int u) {\n    // 2. Use the boxed timer value\n    disc[u] = timer_box[0];\n    low[u] = timer_box[0];\n    timer_box[0]++;\n    \n    stk.push(u); \n    onStack[u] = true;\n\n    for (int v : graph_adj[u]) {\n        if (disc[v] == -1) {\n            strongConnect(v);\n            low[u] = min(low[u], low[v]);\n        } else if (onStack[v]) {\n            low[u] = min(low[u], disc[v]);\n        }\n    }\n\n    if (low[u] == disc[u]) {\n        vector<int> scc;\n        while (true) {\n            int w = stk.top(); \n            stk.pop();\n            onStack[w] = false;\n            scc.push_back(w);\n            if (w == u) break;\n        }\n        sccs.push_back(scc);\n    }\n}\n\nint main() {\n    int n = 8;\n    // Initialize our boxed timer\n    timer_box.push_back(0); \n    \n    // Dynamically initialize the global vectors \n    for (int i = 0; i < n; i++) {\n        vector<int> row;\n        graph_adj.push_back(row);\n        disc.push_back(-1);\n        low.push_back(0);\n        onStack.push_back(false);\n    }\n    \n    // Add edges\n    graph_adj[0].push_back(1);\n    graph_adj[1].push_back(2);\n    graph_adj[2].push_back(0);\n    graph_adj[1].push_back(3);\n    graph_adj[3].push_back(4);\n    graph_adj[4].push_back(5);\n    graph_adj[5].push_back(3);\n    graph_adj[4].push_back(6);\n    graph_adj[6].push_back(7);\n    graph_adj[7].push_back(6);\n\n    for (int i = 0; i < n; i++) {\n        if (disc[i] == -1) {\n            strongConnect(i);\n        }\n    }\n\n    cout << "Strongly Connected Components:\n";\n    for (auto& scc : sccs) {\n        cout << "  { ";\n        for (int v : scc) cout << v << " ";\n        cout << "}\n";\n    }\n    return 0;\n}\n',
        python:
          'def tarjan_scc(graph_adj, n):\n    disc = [-1] * n\n    low = [0] * n\n    on_stack = [False] * n\n    stack = []\n    sccs = []\n    timer = [0]\n\n    def strong_connect(u):\n        disc[u] = low[u] = timer[0]; timer[0] += 1\n        stack.append(u); on_stack[u] = True\n\n        for v in graph_adj[u]:\n            if disc[v] == -1:\n                strong_connect(v)\n                low[u] = min(low[u], low[v])\n            elif on_stack[v]:\n                low[u] = min(low[u], disc[v])\n\n        if low[u] == disc[u]:\n            scc = []\n            while True:\n                w = stack.pop(); on_stack[w] = False; scc.append(w)\n                if w == u: break\n            sccs.append(scc)\n\n    for i in range(n):\n        if disc[i] == -1:\n            strong_connect(i)\n    return sccs\n\nif __name__ == "__main__":\n    n = 8\n    graph_adj = [[] for _ in range(n)]\n    edges = [(0,1),(1,2),(2,0),(1,3),(3,4),(4,5),(5,3),(4,6),(6,7),(7,6)]\n    for u, v in edges: graph_adj[u].append(v)\n\n    sccs = tarjan_scc(graph_adj, n)\n    print("Strongly Connected Components:")\n    for scc in sccs: print(" ", scc)',
        java: 'import java.util.*;\n\npublic class Main {\n    static int n, timer;\n    static int[] disc, low;\n    static boolean[] onStack;\n    static Deque<Integer> stack;\n    static List<List<Integer>> graphAdj, sccs;\n\n    static void strongConnect(int u) {\n        disc[u] = low[u] = timer++;\n        stack.push(u); onStack[u] = true;\n\n        for (int v : graphAdj.get(u)) {\n            if (disc[v] == -1) {\n                strongConnect(v);\n                low[u] = Math.min(low[u], low[v]);\n            } else if (onStack[v]) {\n                low[u] = Math.min(low[u], disc[v]);\n            }\n        }\n\n        if (low[u] == disc[u]) {\n            List<Integer> scc = new ArrayList<>();\n            while (true) {\n                int w = stack.pop();\n                onStack[w] = false;\n                scc.add(w);\n                if (w == u) break;\n            }\n            sccs.add(scc);\n        }\n    }\n\n    public static void main(String[] args) {\n        n = 8; timer = 0;\n        disc = new int[n]; Arrays.fill(disc, -1);\n        low = new int[n]; onStack = new boolean[n];\n        stack = new ArrayDeque<>(); sccs = new ArrayList<>();\n        graphAdj = new ArrayList<>();\n        for (int i = 0; i < n; i++) graphAdj.add(new ArrayList<>());\n\n        int[][] edges = {{0,1},{1,2},{2,0},{1,3},{3,4},{4,5},{5,3},{4,6},{6,7},{7,6}};\n        for (int[] e : edges) graphAdj.get(e[0]).add(e[1]);\n\n        for (int i = 0; i < n; i++) if (disc[i] == -1) strongConnect(i);\n\n        System.out.println("Strongly Connected Components:");\n        for (List<Integer> scc : sccs) System.out.println("  " + scc);\n    }\n}',
        js: 'function tarjanSCC(graphAdj, n) {\n    const disc = new Array(n).fill(-1);\n    const low = new Array(n).fill(0);\n    const onStack = new Array(n).fill(false);\n    const stack = [];\n    const sccs = [];\n    let timer = 0;\n\n    function strongConnect(u) {\n        disc[u] = low[u] = timer++;\n        stack.push(u); onStack[u] = true;\n\n        for (const v of graphAdj[u]) {\n            if (disc[v] === -1) {\n                strongConnect(v);\n                low[u] = Math.min(low[u], low[v]);\n            } else if (onStack[v]) {\n                low[u] = Math.min(low[u], disc[v]);\n            }\n        }\n\n        if (low[u] === disc[u]) {\n            const scc = [];\n            while (true) {\n                const w = stack.pop(); onStack[w] = false; scc.push(w);\n                if (w === u) break;\n            }\n            sccs.push(scc);\n        }\n    }\n\n    for (let i = 0; i < n; i++) if (disc[i] === -1) strongConnect(i);\n    return sccs;\n}\n\nconst n = 8;\nconst graphAdj = Array.from({length: n}, () => []);\nconst edges = [[0,1],[1,2],[2,0],[1,3],[3,4],[4,5],[5,3],[4,6],[6,7],[7,6]];\nfor (const [u, v] of edges) graphAdj[u].push(v);\nconst sccs = tarjanSCC(graphAdj, n);\nconsole.log("Strongly Connected Components:");\nsccs.forEach(scc => console.log(" ", scc));',
        c: '#include <stdio.h>\n#include <string.h>\n#define MAXN 100\n\nint graph_adj[MAXN][MAXN], deg[MAXN];\nint disc[MAXN], low[MAXN], onStack[MAXN];\nint stk[MAXN], top_stk = 0, timer_val = 0;\nint scc[MAXN][MAXN], scc_size[MAXN], num_scc = 0;\n\nvoid addEdge(int u, int v) { graph_adj[u][deg[u]++] = v; }\n\nint min2(int a, int b) { return a < b ? a : b; }\n\nvoid strongConnect(int u) {\n    disc[u] = low[u] = timer_val++;\n    stk[top_stk++] = u; onStack[u] = 1;\n\n    for (int i = 0; i < deg[u]; i++) {\n        int v = graph_adj[u][i];\n        if (disc[v] == -1) {\n            strongConnect(v);\n            low[u] = min2(low[u], low[v]);\n        } else if (onStack[v]) {\n            low[u] = min2(low[u], disc[v]);\n        }\n    }\n\n    if (low[u] == disc[u]) {\n        int idx = num_scc; scc_size[idx] = 0;\n        while (1) {\n            int w = stk[--top_stk]; onStack[w] = 0;\n            scc[idx][scc_size[idx]++] = w;\n            if (w == u) break;\n        }\n        num_scc++;\n    }\n}\n\nint main() {\n    int n = 8;\n    memset(deg, 0, sizeof(deg)); memset(disc, -1, sizeof(disc));\n    memset(onStack, 0, sizeof(onStack));\n    int edges[][2] = {{0,1},{1,2},{2,0},{1,3},{3,4},{4,5},{5,3},{4,6},{6,7},{7,6}};\n    for (int i = 0; i < 10; i++) addEdge(edges[i][0], edges[i][1]);\n    for (int i = 0; i < n; i++) if (disc[i] == -1) strongConnect(i);\n\n    printf("Strongly Connected Components:\\n");\n    for (int i = 0; i < num_scc; i++) {\n        printf("  { ");\n        for (int j = 0; j < scc_size[i]; j++) printf("%d ", scc[i][j]);\n        printf("}\\n");\n    }\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    static int n, timer;\n    static int[] disc, low;\n    static bool[] onStack;\n    static Stack<int> stack;\n    static List<int>[] graphAdj;\n    static List<List<int>> sccs;\n\n    static void StrongConnect(int u) {\n        disc[u] = low[u] = timer++;\n        stack.Push(u); onStack[u] = true;\n\n        foreach (int v in graphAdj[u]) {\n            if (disc[v] == -1) {\n                StrongConnect(v);\n                low[u] = Math.Min(low[u], low[v]);\n            } else if (onStack[v]) {\n                low[u] = Math.Min(low[u], disc[v]);\n            }\n        }\n\n        if (low[u] == disc[u]) {\n            var scc = new List<int>();\n            while (true) {\n                int w = stack.Pop(); onStack[w] = false; scc.Add(w);\n                if (w == u) break;\n            }\n            sccs.Add(scc);\n        }\n    }\n\n    static void Main() {\n        n = 8; timer = 0;\n        disc = new int[n]; Array.Fill(disc, -1);\n        low = new int[n]; onStack = new bool[n];\n        stack = new Stack<int>(); sccs = new List<List<int>>();\n        graphAdj = new List<int>[n];\n        for (int i = 0; i < n; i++) graphAdj[i] = new List<int>();\n\n        int[][] edges = {{0,1},{1,2},{2,0},{1,3},{3,4},{4,5},{5,3},{4,6},{6,7},{7,6}};\n        foreach (var e in edges) graphAdj[e[0]].Add(e[1]);\n\n        for (int i = 0; i < n; i++) if (disc[i] == -1) StrongConnect(i);\n\n        Console.WriteLine("Strongly Connected Components:");\n        foreach (var scc in sccs)\n            Console.WriteLine("  [" + string.Join(", ", scc) + "]");\n    }\n}',
        swift:
          'func tarjanSCC(graphAdj: [[Int]], n: Int) -> [[Int]] {\n    var disc = Array(repeating: -1, count: n)\n    var low = Array(repeating: 0, count: n)\n    var onStack = Array(repeating: false, count: n)\n    var stack = [Int]()\n    var sccs = [[Int]]()\n    var timer = 0\n\n    func strongConnect(_ u: Int) {\n        disc[u] = timer; low[u] = timer; timer += 1\n        stack.append(u); onStack[u] = true\n\n        for v in graphAdj[u] {\n            if disc[v] == -1 {\n                strongConnect(v)\n                low[u] = min(low[u], low[v])\n            } else if onStack[v] {\n                low[u] = min(low[u], disc[v])\n            }\n        }\n\n        if low[u] == disc[u] {\n            var scc = [Int]()\n            while true {\n                let w = stack.removeLast(); onStack[w] = false; scc.append(w)\n                if w == u { break }\n            }\n            sccs.append(scc)\n        }\n    }\n\n    for i in 0..<n { if disc[i] == -1 { strongConnect(i) } }\n    return sccs\n}\n\nvar graphAdj = [[Int]](repeating: [], count: 8)\nlet edges = [(0,1),(1,2),(2,0),(1,3),(3,4),(4,5),(5,3),(4,6),(6,7),(7,6)]\nfor (u, v) in edges { graphAdj[u].append(v) }\nlet sccs = tarjanSCC(graphAdj: graphAdj, n: 8)\nprint("Strongly Connected Components:")\nfor scc in sccs { print(" ", scc) }',
        kotlin:
          'fun tarjanSCC(graphAdj: Array<MutableList<Int>>, n: Int): List<List<Int>> {\n    val disc = IntArray(n) { -1 }\n    val low = IntArray(n)\n    val onStack = BooleanArray(n)\n    val stack = ArrayDeque<Int>()\n    val sccs = mutableListOf<List<Int>>()\n    var timer = 0\n\n    fun strongConnect(u: Int) {\n        disc[u] = timer; low[u] = timer; timer++\n        stack.addLast(u); onStack[u] = true\n\n        for (v in graphAdj[u]) {\n            if (disc[v] == -1) {\n                strongConnect(v)\n                low[u] = minOf(low[u], low[v])\n            } else if (onStack[v]) {\n                low[u] = minOf(low[u], disc[v])\n            }\n        }\n\n        if (low[u] == disc[u]) {\n            val scc = mutableListOf<Int>()\n            while (true) {\n                val w = stack.removeLast(); onStack[w] = false; scc.add(w)\n                if (w == u) break\n            }\n            sccs.add(scc)\n        }\n    }\n\n    for (i in 0 until n) if (disc[i] == -1) strongConnect(i)\n    return sccs\n}\n\nfun main() {\n    val n = 8\n    val graphAdj = Array(n) { mutableListOf<Int>() }\n    val edges = listOf(0 to 1,1 to 2,2 to 0,1 to 3,3 to 4,4 to 5,5 to 3,4 to 6,6 to 7,7 to 6)\n    for ((u, v) in edges) graphAdj[u].add(v)\n    val sccs = tarjanSCC(graphAdj, n)\n    println("Strongly Connected Components:")\n    sccs.forEach { println("  $it") }\n}',
        scala:
          'import scala.collection.mutable\n\nobject Main extends App {\n    def tarjanSCC(graphAdj: Array[mutable.ListBuffer[Int]], n: Int): List[List[Int]] = {\n        val disc = Array.fill(n)(-1)\n        val low = Array.fill(n)(0)\n        val onStack = Array.fill(n)(false)\n        val stack = mutable.Stack[Int]()\n        val sccs = mutable.ListBuffer[List[Int]]()\n        var timer = 0\n\n        def strongConnect(u: Int): Unit = {\n            disc(u) = timer; low(u) = timer; timer += 1\n            stack.push(u); onStack(u) = true\n\n            for (v <- graphAdj(u)) {\n                if (disc(v) == -1) {\n                    strongConnect(v); low(u) = low(u) min low(v)\n                } else if (onStack(v)) {\n                    low(u) = low(u) min disc(v)\n                }\n            }\n\n            if (low(u) == disc(u)) {\n                val scc = mutable.ListBuffer[Int]()\n                var cont = true\n                while (cont) {\n                    val w = stack.pop(); onStack(w) = false; scc += w\n                    if (w == u) cont = false\n                }\n                sccs += scc.toList\n            }\n        }\n\n        for (i <- 0 until n if disc(i) == -1) strongConnect(i)\n        sccs.toList\n    }\n\n    val n = 8\n    val graphAdj = Array.fill(n)(mutable.ListBuffer[Int]())\n    val edges = List((0,1),(1,2),(2,0),(1,3),(3,4),(4,5),(5,3),(4,6),(6,7),(7,6))\n    for ((u, v) <- edges) graphAdj(u) += v\n\n    val sccs = tarjanSCC(graphAdj, n)\n    println("Strongly Connected Components:")\n    sccs.foreach(scc => println(s"  $scc"))\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc tarjanSCC(graphAdj [][]int, n int) [][]int {\n    disc := make([]int, n)\n    low := make([]int, n)\n    onStack := make([]bool, n)\n    for i := range disc { disc[i] = -1 }\n    stack := []int{}\n    sccs := [][]int{}\n    timer := 0\n\n    var strongConnect func(u int)\n    strongConnect = func(u int) {\n        disc[u] = timer; low[u] = timer; timer++\n        stack = append(stack, u); onStack[u] = true\n\n        for _, v := range graphAdj[u] {\n            if disc[v] == -1 {\n                strongConnect(v)\n                if low[v] < low[u] { low[u] = low[v] }\n            } else if onStack[v] {\n                if disc[v] < low[u] { low[u] = disc[v] }\n            }\n        }\n\n        if low[u] == disc[u] {\n            scc := []int{}\n            for {\n                w := stack[len(stack)-1]; stack = stack[:len(stack)-1]\n                onStack[w] = false; scc = append(scc, w)\n                if w == u { break }\n            }\n            sccs = append(sccs, scc)\n        }\n    }\n\n    for i := 0; i < n; i++ { if disc[i] == -1 { strongConnect(i) } }\n    return sccs\n}\n\nfunc main() {\n    n := 8\n    graphAdj := make([][]int, n)\n    edges := [][2]int{{0,1},{1,2},{2,0},{1,3},{3,4},{4,5},{5,3},{4,6},{6,7},{7,6}}\n    for _, e := range edges { graphAdj[e[0]] = append(graphAdj[e[0]], e[1]) }\n    sccs := tarjanSCC(graphAdj, n)\n    fmt.Println("Strongly Connected Components:")\n    for _, scc := range sccs { fmt.Println(" ", scc) }\n}',
        rust: 'fn tarjan_scc(graph_adj: &Vec<Vec<usize>>, n: usize) -> Vec<Vec<usize>> {\n    let mut disc = vec![usize::MAX; n];\n    let mut low = vec![0usize; n];\n    let mut on_stack = vec![false; n];\n    let mut stack = Vec::new();\n    let mut sccs = Vec::new();\n    let mut timer = 0usize;\n\n    fn strong_connect(\n        u: usize, graph_adj: &Vec<Vec<usize>>, disc: &mut Vec<usize>,\n        low: &mut Vec<usize>, on_stack: &mut Vec<bool>,\n        stack: &mut Vec<usize>, sccs: &mut Vec<Vec<usize>>, timer: &mut usize,\n    ) {\n        disc[u] = *timer; low[u] = *timer; *timer += 1;\n        stack.push(u); on_stack[u] = true;\n\n        for &v in &graph_adj[u] {\n            if disc[v] == usize::MAX {\n                strong_connect(v, graph_adj, disc, low, on_stack, stack, sccs, timer);\n                low[u] = low[u].min(low[v]);\n            } else if on_stack[v] {\n                low[u] = low[u].min(disc[v]);\n            }\n        }\n\n        if low[u] == disc[u] {\n            let mut scc = Vec::new();\n            loop {\n                let w = stack.pop().unwrap();\n                on_stack[w] = false; scc.push(w);\n                if w == u { break; }\n            }\n            sccs.push(scc);\n        }\n    }\n\n    for i in 0..n {\n        if disc[i] == usize::MAX {\n            strong_connect(i, graph_adj, &mut disc, &mut low,\n                          &mut on_stack, &mut stack, &mut sccs, &mut timer);\n        }\n    }\n    sccs\n}\n\nfn main() {\n    let n = 8;\n    let mut graph_adj = vec![vec![]; n];\n    let edges = vec![(0,1),(1,2),(2,0),(1,3),(3,4),(4,5),(5,3),(4,6),(6,7),(7,6)];\n    for (u, v) in edges { graph_adj[u].push(v); }\n    let sccs = tarjan_scc(&graph_adj, n);\n    println!("Strongly Connected Components:");\n    for scc in &sccs { println!("  {:?}", scc); }\n}',
      },
    },
  ],
  desc: "BFS, DFS, Dijkstra, Bellman-Ford, Floyd",
  complexity: "O(V + E)",
  featured: true,
};

export default GRAPHS_SECTION;

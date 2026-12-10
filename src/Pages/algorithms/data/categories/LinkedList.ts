const LINKED_LISTS_SECTION = {
  name: "Linked Lists",
  href: "/algorithms/linked_lists",
  iconId: "LinkedList",
  hoverIconId: "LinkedList",
  about: [
    {
      tag: "h1",
      text: "Linked Lists",
    },
    {
      tag: "p",
      text: "If an array is a row of bolted-down lockers, a linked list is a scavenger hunt: each node holds a value and a clue (pointer) pointing to wherever the next node lives in memory. You give up instant O(1) indexing—to reach node #50 you must follow 50 clues—but you gain O(1) insertion and deletion anywhere you already hold a pointer, with zero element shifting or resizing.",
    },
    {
      tag: "p",
      text: "Nearly every linked-list interview problem boils down to three clean pointer techniques: reversing links in place, racing a slow and fast pointer (Floyd's tortoise-and-hare), and using a dummy sentinel node so edge cases at the head vanish completely. Pair a doubly linked list with a hash map, and you unlock real-world workhorses like the O(1) LRU Cache.",
    },
    {
      tag: "h2",
      text: "Linked Lists roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Reverse Linked List](/algorithms/linked_lists/reverse)",
          "Easy",
          "Flip next pointers in place using prev, curr, and next references",
          "O(n)",
          "O(1)",
        ],
        [
          "[Floyd's Cycle Detection](/algorithms/linked_lists/cycle-detection)",
          "Easy",
          "Race slow (1x) and fast (2x) pointers to detect loops in O(1) space",
          "O(n)",
          "O(1)",
        ],
        [
          "[Merge Sorted Lists](/algorithms/linked_lists/merge)",
          "Easy",
          "Weave two sorted lists together in O(1) extra space using a dummy head",
          "O(n + m)",
          "O(1)",
        ],
        [
          "[Doubly Linked Lists](/algorithms/linked_lists/doubly)",
          "Medium",
          "Maintain both prev and next pointers for O(1) deletion and bidirectional traversal",
          "O(n)",
          "O(n)",
        ],
        [
          "[LRU Cache Design](/algorithms/linked_lists/lru-cache)",
          "Hard",
          "Pair a hash map with a doubly linked list for O(1) get, put, and least-recent eviction",
          "O(1)",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Use a dummy head node whenever the head of the list might change (merging, deleting, partitioning)—it eliminates half your null-pointer edge cases.",
    },
  ],
  items: [
    {
      name: "Reverse Linked List",
      href: "/algorithms/linked_lists/reverse",
      type: "Easy",
      related: [
        {
          name: "Doubly Linked Lists",
          href: "/algorithms/linked_lists/doubly",
        },
        {
          name: "Merge Sorted Lists",
          href: "/algorithms/linked_lists/merge",
        },
        {
          name: "Floyd's Cycle Detection",
          href: "/algorithms/linked_lists/cycle-detection",
        },
        {
          name: "Valid Palindrome",
          href: "/algorithms/strings/palindrome",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Reverse Linked List",
        },
        {
          tag: "p",
          text: "Reversing a singly linked list flips the direction of every next pointer, so the list traverses in the opposite order — what was the head becomes the new tail, and what was the tail becomes the new head. It can be done iteratively (walking through once, rewiring pointers as you go) or recursively (reversing the rest of the list first, then fixing up the current node's links).",
        },
        {
          tag: "p",
          text: "It's the quintessential linked-list pointer-manipulation exercise, and a common building block inside larger problems: reversing a sub-portion of a list, checking for palindrome structure, or reordering a list in a specific pattern (e.g. L0→Ln→L1→Ln-1→...) all rely on reversal as a sub-step.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Literal reversal requests, or reversing a sub-range [left, right] of a larger list",
            "Palindrome-checking on a linked list: reverse the second half, then compare it against the first half",
            "As a building block for 'reorder list' style problems that interleave the front and back halves",
            "Undo/redo style operations modeled as a list, where reversing direction has direct semantic meaning",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "The single most common bug: overwriting current.next before saving a reference to it. Always capture the 'next' node into a temporary variable BEFORE reassigning current.next, or the rest of the original list becomes permanently unreachable.",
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
            text: "Reversal must visit and rewire every single node's pointer — there's no early-exit shortcut, since every node's next pointer needs to be flipped for the reversal to be complete and correct.",
          },
          {
            tag: "ul",
            items: [
              "Each of the n nodes is visited exactly once: O(n)",
              "Each visit does O(1) work: save next, reverse the pointer, advance",
              "Total: O(n), even for the shortest meaningful list",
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
            text: "Every node requires identical O(1) pointer-rewiring work regardless of the values stored in the list — there's no value-dependent branching in the traversal.",
          },
          {
            tag: "ul",
            items: [
              "n nodes × O(1) work each = O(n)",
              "No input distribution changes this fixed iteration structure",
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
            text: "No list configuration increases the cost beyond visiting every node exactly once — this is simultaneously the best, average, and worst case, since reversal has no input-dependent shortcuts at all.",
          },
          {
            tag: "ul",
            items: [
              "O(n) holds unconditionally",
              "This matches the trivial lower bound: every node's pointer must be examined and modified at least once for a correct reversal",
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
            text: "The iterative approach reverses pointers in-place, needing only a constant number of pointer variables to track the current, previous, and next nodes during traversal.",
          },
          {
            tag: "ul",
            items: ["prev, current, next pointers — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never depends on list length or content for the iterative approach — it's always exactly three pointer variables.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array or new nodes are created — purely in-place pointer rewiring",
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
            text: "Even reversing the longest possible list uses no more than the fixed three pointer variables for the iterative version — though the recursive version's call stack grows with list length.",
          },
          {
            tag: "ul",
            items: [
              "Iterative version: O(1), regardless of n",
              "Recursive version: O(n) call-stack depth, since each recursive call waits for the rest of the list to be reversed before fixing up its own link — this is the classic time-space trade-off between the two implementation styles",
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
          text: "function reverseList(head):\n    prev ← null\n    current ← head\n\n    while current is not null:\n        nextNode ← current.next   // save before overwriting\n        current.next ← prev       // reverse the pointer\n        prev ← current            // advance prev\n        current ← nextNode        // advance current\n\n    return prev                   // prev is the new head",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise prev to null (since the original head's reversed next pointer should point to nothing — it becomes the new tail) and current to the original head.",
            "At each step, before touching current.next, save it into nextNode — this preserves the link to 'the rest of the original list' that would otherwise be lost the moment current.next is overwritten.",
            "Reverse the current node's pointer: set current.next to prev, flipping the direction.",
            "Advance both prev and current one step forward (using the saved nextNode for current, since current.next has already been overwritten).",
            "Repeat until current becomes null — at that point, prev points to what was the original list's last node, which is now the new head.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at the start of every loop iteration, the sub-list from the original head up to (but not including) current has already been fully and correctly reversed, with prev pointing to its new head (the original list's most recently processed node). The loop body extends this invariant by exactly one more node: it reverses current's pointer to point at prev (correctly attaching it to the already-reversed prefix), then advances both pointers. By induction, when current reaches null (having processed all n nodes), prev points to the fully reversed list's head — the original list's tail.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int value;\n    Node* next;\n\n    Node(int val) {\n        value = val;\n        next = nullptr;\n    }\n};\n\n// Insert at the end\nvoid insert(Node*& head, int value) {\n    Node* curr = new Node(value);\n\n    if (head == nullptr) {\n        head = curr;\n        return;\n    }\n\n    Node* temp = head;\n\n    while (temp->next != nullptr) {\n        temp = temp->next;\n    }\n\n    temp->next = curr;\n}\n\n// Print the linked list\nvoid printList(Node* head) {\n    Node* curr = head;\n\n    while (curr != nullptr) {\n        cout << curr->value;\n        if (curr->next != nullptr)\n            cout << " -> ";\n        curr = curr->next;\n    }\n\n    cout << endl;\n}\n\n// Reverse the linked list\nvoid reverseList(Node*& head) {\n\n    Node* prev = nullptr;\n    Node* curr = head;\n\n    while (curr != nullptr) {\n\n        Node* next = curr->next;\n\n        curr->next = prev;\n\n        prev = curr;\n        curr = next;\n        head = prev;\n    }\n\n    \n}\n\nint main() {\n    Node* head = nullptr;\n\n    insert(head, 1);\n    insert(head, 2);\n    insert(head, 3);\n    insert(head, 4);\n\n    printList(head);\n\n    reverseList(head);\n\n    printList(head);\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\ndef insert(head, value):\n    node = Node(value)\n    if head is None:\n        return node\n    curr = head\n    while curr.next is not None:\n        curr = curr.next\n    curr.next = node\n    return head\n\n\ndef print_list(head):\n    parts = []\n    curr = head\n    while curr is not None:\n        parts.append(str(curr.value))\n        curr = curr.next\n    print(" -> ".join(parts))\n\n\ndef reverse_list(head):\n    prev = None\n    curr = head\n    while curr is not None:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n    return prev\n\n\nif __name__ == "__main__":\n    head = None\n    for v in (1, 2, 3, 4):\n        head = insert(head, v)\n\n    print_list(head)\n\n    head = reverse_list(head)\n\n    print_list(head)',
        java: 'public class Main {\n    static class Node {\n        int value;\n        Node next;\n        Node(int value) {\n            this.value = value;\n        }\n    }\n\n    static Node insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node curr = head;\n        while (curr.next != null) curr = curr.next;\n        curr.next = node;\n        return head;\n    }\n\n    static void printList(Node head) {\n        StringBuilder sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.append(curr.value);\n            if (curr.next != null) sb.append(" -> ");\n            curr = curr.next;\n        }\n        System.out.println(sb);\n    }\n\n    static Node reverseList(Node head) {\n        Node prev = null;\n        Node curr = head;\n        while (curr != null) {\n            Node next = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        Node head = null;\n        for (int v : new int[]{1, 2, 3, 4}) {\n            head = insert(head, v);\n        }\n\n        printList(head);\n\n        head = reverseList(head);\n\n        printList(head);\n    }\n}',
        js: 'class Node {\n    constructor(value) {\n        this.value = value;\n        this.next = null;\n    }\n}\n\nfunction insert(head, value) {\n    const node = new Node(value);\n    if (head === null) return node;\n    let curr = head;\n    while (curr.next !== null) curr = curr.next;\n    curr.next = node;\n    return head;\n}\n\nfunction printList(head) {\n    const parts = [];\n    let curr = head;\n    while (curr !== null) {\n        parts.push(curr.value);\n        curr = curr.next;\n    }\n    console.log(parts.join(" -> "));\n}\n\nfunction reverseList(head) {\n    let prev = null;\n    let curr = head;\n    while (curr !== null) {\n        const next = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = next;\n    }\n    return prev;\n}\n\nlet head = null;\nfor (const v of [1, 2, 3, 4]) {\n    head = insert(head, v);\n}\n\nprintList(head);\n\nhead = reverseList(head);\n\nprintList(head);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node* next;\n} Node;\n\nNode* insert(Node* head, int value) {\n    Node* node = (Node*)malloc(sizeof(Node));\n    node->value = value;\n    node->next = NULL;\n\n    if (head == NULL) return node;\n\n    Node* curr = head;\n    while (curr->next != NULL) curr = curr->next;\n    curr->next = node;\n    return head;\n}\n\nvoid printList(Node* head) {\n    Node* curr = head;\n    while (curr != NULL) {\n        printf("%d", curr->value);\n        if (curr->next != NULL) printf(" -> ");\n        curr = curr->next;\n    }\n    printf("\\n");\n}\n\nNode* reverseList(Node* head) {\n    Node* prev = NULL;\n    Node* curr = head;\n    while (curr != NULL) {\n        Node* next = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = next;\n    }\n    return prev;\n}\n\nint main() {\n    Node* head = NULL;\n    int values[] = {1, 2, 3, 4};\n    for (int i = 0; i < 4; i++) head = insert(head, values[i]);\n\n    printList(head);\n\n    head = reverseList(head);\n\n    printList(head);\n\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\nusing System.Text;\n\nclass Node {\n    public int Value;\n    public Node Next;\n    public Node(int value) { Value = value; }\n}\n\nclass Program {\n    static Node Insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node curr = head;\n        while (curr.Next != null) curr = curr.Next;\n        curr.Next = node;\n        return head;\n    }\n\n    static void PrintList(Node head) {\n        var sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.Append(curr.Value);\n            if (curr.Next != null) sb.Append(" -> ");\n            curr = curr.Next;\n        }\n        Console.WriteLine(sb.ToString());\n    }\n\n    static Node ReverseList(Node head) {\n        Node prev = null;\n        Node curr = head;\n        while (curr != null) {\n            Node next = curr.Next;\n            curr.Next = prev;\n            prev = curr;\n            curr = next;\n        }\n        return prev;\n    }\n\n    static void Main() {\n        Node head = null;\n        foreach (int v in new int[] { 1, 2, 3, 4 }) {\n            head = Insert(head, v);\n        }\n\n        PrintList(head);\n\n        head = ReverseList(head);\n\n        PrintList(head);\n    }\n}',
        swift:
          'class Node {\n    var value: Int\n    var next: Node?\n    init(_ value: Int) { self.value = value }\n}\n\nfunc insert(_ head: Node?, _ value: Int) -> Node {\n    let node = Node(value)\n    guard let head = head else { return node }\n    var curr = head\n    while let next = curr.next { curr = next }\n    curr.next = node\n    return head\n}\n\nfunc printList(_ head: Node?) {\n    var parts: [String] = []\n    var curr = head\n    while let node = curr {\n        parts.append(String(node.value))\n        curr = node.next\n    }\n    print(parts.joined(separator: " -> "))\n}\n\nfunc reverseList(_ head: Node?) -> Node? {\n    var prev: Node? = nil\n    var curr = head\n    while let node = curr {\n        let next = node.next\n        node.next = prev\n        prev = node\n        curr = next\n    }\n    return prev\n}\n\nvar head: Node? = nil\nfor v in [1, 2, 3, 4] {\n    head = insert(head, v)\n}\n\nprintList(head)\n\nhead = reverseList(head)\n\nprintList(head)',
        kotlin:
          'class Node(val value: Int) {\n    var next: Node? = null\n}\n\nfun insert(head: Node?, value: Int): Node {\n    val node = Node(value)\n    if (head == null) return node\n    var curr = head\n    while (curr.next != null) curr = curr.next!!\n    curr.next = node\n    return head\n}\n\nfun printList(head: Node?) {\n    val parts = mutableListOf<String>()\n    var curr = head\n    while (curr != null) {\n        parts.add(curr.value.toString())\n        curr = curr.next\n    }\n    println(parts.joinToString(" -> "))\n}\n\nfun reverseList(head: Node?): Node? {\n    var prev: Node? = null\n    var curr = head\n    while (curr != null) {\n        val next = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next\n    }\n    return prev\n}\n\nfun main() {\n    var head: Node? = null\n    for (v in listOf(1, 2, 3, 4)) {\n        head = insert(head, v)\n    }\n\n    printList(head)\n\n    head = reverseList(head)\n\n    printList(head)\n}',
        scala:
          'class Node(val value: Int) {\n  var next: Node = _\n}\n\nobject Main extends App {\n  def insert(head: Node, value: Int): Node = {\n    val node = new Node(value)\n    if (head == null) return node\n    var curr = head\n    while (curr.next != null) curr = curr.next\n    curr.next = node\n    head\n  }\n\n  def printList(head: Node): Unit = {\n    val parts = scala.collection.mutable.ListBuffer[String]()\n    var curr = head\n    while (curr != null) {\n      parts += curr.value.toString\n      curr = curr.next\n    }\n    println(parts.mkString(" -> "))\n  }\n\n  def reverseList(head: Node): Node = {\n    var prev: Node = null\n    var curr = head\n    while (curr != null) {\n      val next = curr.next\n      curr.next = prev\n      prev = curr\n      curr = next\n    }\n    prev\n  }\n\n  var head: Node = null\n  for (v <- List(1, 2, 3, 4)) {\n    head = insert(head, v)\n  }\n\n  printList(head)\n\n  head = reverseList(head)\n\n  printList(head)\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n\tvalue int\n\tnext  *Node\n}\n\nfunc insert(head *Node, value int) *Node {\n\tnode := &Node{value: value}\n\tif head == nil {\n\t\treturn node\n\t}\n\tcurr := head\n\tfor curr.next != nil {\n\t\tcurr = curr.next\n\t}\n\tcurr.next = node\n\treturn head\n}\n\nfunc printList(head *Node) {\n\tcurr := head\n\tfirst := true\n\tfor curr != nil {\n\t\tif !first {\n\t\t\tfmt.Print(" -> ")\n\t\t}\n\t\tfmt.Print(curr.value)\n\t\tfirst = false\n\t\tcurr = curr.next\n\t}\n\tfmt.Println()\n}\n\nfunc reverseList(head *Node) *Node {\n\tvar prev *Node\n\tcurr := head\n\tfor curr != nil {\n\t\tnext := curr.next\n\t\tcurr.next = prev\n\t\tprev = curr\n\t\tcurr = next\n\t}\n\treturn prev\n}\n\nfunc main() {\n\tvar head *Node\n\tfor _, v := range []int{1, 2, 3, 4} {\n\t\thead = insert(head, v)\n\t}\n\n\tprintList(head)\n\n\thead = reverseList(head)\n\n\tprintList(head)\n}',
        rust: '// A singly linked list with no cycles and a single owner per node maps cleanly\n// onto Box<Node> — ownership simply transfers as the list is traversed and\n// reversed, with no need for Rc/RefCell (unlike LRU Cache Design above).\nstruct Node {\n    value: i32,\n    next: Option<Box<Node>>,\n}\n\nfn insert(head: Option<Box<Node>>, value: i32) -> Option<Box<Node>> {\n    match head {\n        None => Some(Box::new(Node { value, next: None })),\n        Some(mut node) => {\n            node.next = insert(node.next.take(), value);\n            Some(node)\n        }\n    }\n}\n\nfn print_list(head: &Option<Box<Node>>) {\n    let mut parts = Vec::new();\n    let mut curr = head;\n    while let Some(node) = curr {\n        parts.push(node.value.to_string());\n        curr = &node.next;\n    }\n    println!("{}", parts.join(" -> "));\n}\n\nfn reverse_list(mut head: Option<Box<Node>>) -> Option<Box<Node>> {\n    let mut prev: Option<Box<Node>> = None;\n    while let Some(mut curr) = head {\n        head = curr.next.take();\n        curr.next = prev;\n        prev = Some(curr);\n    }\n    prev\n}\n\nfn main() {\n    let mut head: Option<Box<Node>> = None;\n    for v in [1, 2, 3, 4] {\n        head = insert(head, v);\n    }\n\n    print_list(&head);\n\n    head = reverse_list(head);\n\n    print_list(&head);\n}',
      },
    },
    {
      name: "Floyd's Cycle Detection",
      href: "/algorithms/linked_lists/cycle-detection",
      type: "Easy",
      related: [
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Reverse Linked List",
          href: "/algorithms/linked_lists/reverse",
        },
        {
          name: "Merge Sorted Lists",
          href: "/algorithms/linked_lists/merge",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Floyd's Cycle Detection (Tortoise and Hare)",
        },
        {
          tag: "p",
          text: "Floyd's Cycle Detection algorithm, also known as the 'Tortoise and Hare' algorithm, determines whether a linked list contains a cycle using two pointers that traverse the list at different speeds — a slow pointer advancing one node at a time, and a fast pointer advancing two nodes at a time. If a cycle exists, the fast pointer will eventually lap the slow pointer and they'll meet at the same node; if no cycle exists, the fast pointer simply reaches the end (null) first.",
        },
        {
          tag: "p",
          text: "Its elegance is achieving O(1) auxiliary space — a hash-set-based approach (recording every visited node and checking for repeats) would also detect a cycle correctly, but at O(n) space cost. The two-pointer trick gets the same O(n) time with no extra memory at all, beyond two pointer variables.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Detecting whether a linked list has a cycle, with O(1) space being a hard requirement (otherwise a hash set is simpler to reason about)",
            "Finding the exact node where a cycle begins (a direct extension of the basic detection algorithm, using a second phase after the initial meeting point is found)",
            "Finding the middle of a linked list in a single pass — the same fast/slow pointer technique, just without the cycle-detection logic (when fast reaches the end, slow is at the midpoint)",
            "Detecting cycles in any 'next pointer'-style sequence, including the classic 'find the duplicate number' array problem, which can be modeled as a function-graph traversal with the exact same two-pointer technique",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Finding the CYCLE START (not just detecting a cycle exists) requires a clever second phase: after the two pointers meet, reset one pointer to the head and advance both one step at a time — they'll meet exactly at the cycle's starting node. This relies on a specific mathematical relationship between the distances involved.",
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
            text: "If the list is extremely short with no cycle (e.g. zero or one node), the fast pointer reaches null almost immediately, terminating the algorithm very quickly.",
          },
          {
            tag: "ul",
            items: [
              "Empty list or single node with no self-loop: fast pointer hits null within 1-2 steps — O(1)",
              "This is a favourable-input case, not a structural guarantee for all inputs",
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
            text: "For a list with no cycle, the fast pointer (moving twice as fast as slow) reaches the end in roughly n/2 steps. For a list WITH a cycle, the two pointers are guaranteed to meet within at most one full cycle length after the slow pointer enters the cycle.",
          },
          {
            tag: "ul",
            items: [
              "No cycle: fast pointer reaches null in O(n/2) = O(n) steps",
              "With a cycle: once both pointers are inside the cycle, the fast pointer gains exactly one step of relative distance on the slow pointer per iteration, so they must meet within at most (cycle length) iterations after entering it — bounded by O(n) total",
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
            text: "Even in the least favourable cycle configuration (e.g. a very long 'tail' before a short cycle), the total number of steps before detection remains linear in the total number of nodes.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: tail length + cycle length combined is still bounded by O(n), since both pointers traverse at most O(n) total nodes before either reaching null or meeting inside the cycle",
              "This matches the trivial lower bound: detecting a cycle (or its absence) requires examining enough nodes to be certain, which is inherently proportional to list length",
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
            text: "Only two pointer variables (slow and fast) are needed throughout the entire algorithm, regardless of list length or cycle presence.",
          },
          {
            tag: "ul",
            items: ["slow, fast pointers — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never grows with list length — it's always exactly two pointer variables, a stark contrast to the O(n) space a hash-set-based cycle detection approach would require.",
          },
          {
            tag: "ul",
            items: ["No auxiliary set, array, or recursion stack — purely two traversal pointers"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Even the longest possible list with the most elaborate cycle structure doesn't require any additional memory beyond the two fixed pointers.",
          },
          {
            tag: "ul",
            items: [
              "O(1) regardless of n — this space efficiency is Floyd's primary advantage over the simpler hash-set approach, which is O(n) space but conceptually easier to verify correct",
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
          text: "function hasCycle(head):\n    if head is null: return false\n\n    slow ← head\n    fast ← head\n\n    while fast is not null and fast.next is not null:\n        slow ← slow.next           // advance 1 step\n        fast ← fast.next.next      // advance 2 steps\n\n        if slow == fast:\n            return true             // pointers met — cycle detected\n\n    return false                    // fast reached the end — no cycle\n\nfunction findCycleStart(head):\n    slow ← head; fast ← head\n    while fast is not null and fast.next is not null:\n        slow ← slow.next\n        fast ← fast.next.next\n        if slow == fast:\n            // Phase 2: find the entry point\n            ptr ← head\n            while ptr != slow:\n                ptr ← ptr.next\n                slow ← slow.next\n            return ptr               // the cycle's starting node\n    return null                      // no cycle",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise both slow and fast pointers at the head of the list.",
            "On each iteration, advance slow by one node and fast by two nodes.",
            "If fast ever reaches null (or fast.next is null, meaning it can't take its next two-step move), the list has no cycle — there's a definite end.",
            "If at any point slow and fast point to the exact same node, a cycle has been detected — they couldn't have 'crossed' each other without meeting, since fast only gains ground relative to slow one step at a time inside a cycle.",
            "(For finding the cycle's start) Once a meeting point is found, reset a new pointer to the head and advance it together with the (now-slowed-to-matching-pace) slow pointer, one step at a time — they will meet exactly at the cycle's entry node, a consequence of the specific distance relationships established by the first phase.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "If no cycle exists, fast (moving twice as fast) simply reaches the null-terminated end of the list strictly before slow could ever catch up to it — so the loop correctly terminates with no meeting. If a cycle DOES exist, once slow enters the cycle, fast is already somewhere inside it (having entered first, since it moves faster), and on every subsequent iteration, fast's distance ahead of slow (measured around the cycle) decreases by exactly 1 (fast gains 2 steps, slow gains 1, net gain of 1 per iteration) — since the cycle has finite length, this gap must reach exactly 0 within at most (cycle length) iterations, at which point the two pointers necessarily occupy the same node. The cycle-start-finding phase's correctness follows from a number-theoretic relationship: if the tail (pre-cycle) length is μ and the cycle length is λ, the meeting point is always exactly μ mod λ steps into the cycle — which means advancing a fresh pointer from the head exactly μ steps lands it at the cycle start at precisely the same time the slow pointer (continuing from the meeting point) does, by simple modular arithmetic.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int value;\n    Node* next;\n\n    Node(int val) {\n        value = val;\n        next = nullptr;\n    }\n};\n\n// Insert at end\nvoid insert(Node*& head, int value) {\n\n    Node* curr = new Node(value);\n\n    if (head == nullptr) {\n        head = curr;\n        return;\n    }\n\n    Node* tail = head;\n\n    while (tail->next != nullptr) {\n        tail = tail->next;\n    }\n\n    tail->next = curr;\n}\n\n// Print list (only use before creating cycle)\nvoid printList(Node* head) {\n\n    Node* curr = head;\n\n    while (curr != nullptr) {\n\n        cout << curr->value;\n\n        if (curr->next != nullptr)\n            cout << " -> ";\n\n        curr = curr->next;\n    }\n\n    cout << endl;\n}\n\n// Create a cycle\nvoid createCycle(Node* head) {\n\n    Node* tail = head;\n    Node* target = head;\n\n    // Move target to node with value 30\n    target = target->next;\n    target = target->next;\n\n    while (tail->next != nullptr) {\n        tail = tail->next;\n    }\n\n    // 50 -> 30\n    tail->next = target;\n}\n\n// Floyd Cycle Detection\nbool hasCycle(Node* head) {\n\n    Node* slow = head;\n    Node* fast = head;\n\n    while (fast != nullptr && fast->next != nullptr) {\n\n        slow = slow->next;\n        fast = fast->next->next;\n\n        if (slow == fast)\n            return true;\n    }\n\n    return false;\n}\n\nint main() {\n\n    Node* head = nullptr;\n\n    insert(head, 10);\n    insert(head, 20);\n    insert(head, 30);\n    insert(head, 40);\n    insert(head, 50);\n\n    cout << "Original List:" << endl;\n    printList(head);\n\n    createCycle(head);\n\n    if (hasCycle(head))\n        cout << "Cycle Detected" << endl;\n    else\n        cout << "No Cycle Found" << endl;\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\ndef insert(head, value):\n    node = Node(value)\n    if head is None:\n        return node\n    tail = head\n    while tail.next is not None:\n        tail = tail.next\n    tail.next = node\n    return head\n\n\ndef print_list(head):\n    parts = []\n    curr = head\n    while curr is not None:\n        parts.append(str(curr.value))\n        curr = curr.next\n    print(" -> ".join(parts))\n\n\ndef create_cycle(head):\n    # Connect the tail back to the 3rd node (value 30), mirroring 50 -> 30\n    target = head.next.next\n    tail = head\n    while tail.next is not None:\n        tail = tail.next\n    tail.next = target\n\n\ndef has_cycle(head):\n    slow = head\n    fast = head\n\n    while fast is not None and fast.next is not None:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n\n    return False\n\n\nif __name__ == "__main__":\n    head = None\n    for v in (10, 20, 30, 40, 50):\n        head = insert(head, v)\n\n    print("Original List:")\n    print_list(head)\n\n    create_cycle(head)\n\n    print("Cycle Detected" if has_cycle(head) else "No Cycle Found")',
        java: 'public class Main {\n    static class Node {\n        int value;\n        Node next;\n        Node(int value) { this.value = value; }\n    }\n\n    static Node insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node tail = head;\n        while (tail.next != null) tail = tail.next;\n        tail.next = node;\n        return head;\n    }\n\n    static void printList(Node head) {\n        StringBuilder sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.append(curr.value);\n            if (curr.next != null) sb.append(" -> ");\n            curr = curr.next;\n        }\n        System.out.println(sb);\n    }\n\n    static void createCycle(Node head) {\n        Node target = head.next.next; // node with value 30\n        Node tail = head;\n        while (tail.next != null) tail = tail.next;\n        tail.next = target;\n    }\n\n    static boolean hasCycle(Node head) {\n        Node slow = head;\n        Node fast = head;\n\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Node head = null;\n        for (int v : new int[]{10, 20, 30, 40, 50}) head = insert(head, v);\n\n        System.out.println("Original List:");\n        printList(head);\n\n        createCycle(head);\n\n        System.out.println(hasCycle(head) ? "Cycle Detected" : "No Cycle Found");\n    }\n}',
        js: 'class Node {\n    constructor(value) {\n        this.value = value;\n        this.next = null;\n    }\n}\n\nfunction insert(head, value) {\n    const node = new Node(value);\n    if (head === null) return node;\n    let tail = head;\n    while (tail.next !== null) tail = tail.next;\n    tail.next = node;\n    return head;\n}\n\nfunction printList(head) {\n    const parts = [];\n    let curr = head;\n    while (curr !== null) {\n        parts.push(curr.value);\n        curr = curr.next;\n    }\n    console.log(parts.join(" -> "));\n}\n\nfunction createCycle(head) {\n    const target = head.next.next; // node with value 30\n    let tail = head;\n    while (tail.next !== null) tail = tail.next;\n    tail.next = target;\n}\n\nfunction hasCycle(head) {\n    let slow = head;\n    let fast = head;\n\n    while (fast !== null && fast.next !== null) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n\n    return false;\n}\n\nlet head = null;\nfor (const v of [10, 20, 30, 40, 50]) {\n    head = insert(head, v);\n}\n\nconsole.log("Original List:");\nprintList(head);\n\ncreateCycle(head);\n\nconsole.log(hasCycle(head) ? "Cycle Detected" : "No Cycle Found");',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node* next;\n} Node;\n\nNode* insert(Node* head, int value) {\n    Node* node = (Node*)malloc(sizeof(Node));\n    node->value = value;\n    node->next = NULL;\n\n    if (head == NULL) return node;\n\n    Node* tail = head;\n    while (tail->next != NULL) tail = tail->next;\n    tail->next = node;\n    return head;\n}\n\nvoid printList(Node* head) {\n    Node* curr = head;\n    while (curr != NULL) {\n        printf("%d", curr->value);\n        if (curr->next != NULL) printf(" -> ");\n        curr = curr->next;\n    }\n    printf("\\n");\n}\n\nvoid createCycle(Node* head) {\n    Node* target = head->next->next; // node with value 30\n    Node* tail = head;\n    while (tail->next != NULL) tail = tail->next;\n    tail->next = target;\n}\n\nint hasCycle(Node* head) {\n    Node* slow = head;\n    Node* fast = head;\n\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) return 1;\n    }\n\n    return 0;\n}\n\nint main() {\n    Node* head = NULL;\n    int values[] = {10, 20, 30, 40, 50};\n    for (int i = 0; i < 5; i++) head = insert(head, values[i]);\n\n    printf("Original List:\\n");\n    printList(head);\n\n    createCycle(head);\n\n    printf(hasCycle(head) ? "Cycle Detected\\n" : "No Cycle Found\\n");\n\n    return 0;\n}',
        "c#": 'using System;\nusing System.Text;\n\nclass Node {\n    public int Value;\n    public Node Next;\n    public Node(int value) { Value = value; }\n}\n\nclass Program {\n    static Node Insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node tail = head;\n        while (tail.Next != null) tail = tail.Next;\n        tail.Next = node;\n        return head;\n    }\n\n    static void PrintList(Node head) {\n        var sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.Append(curr.Value);\n            if (curr.Next != null) sb.Append(" -> ");\n            curr = curr.Next;\n        }\n        Console.WriteLine(sb.ToString());\n    }\n\n    static void CreateCycle(Node head) {\n        Node target = head.Next.Next; // node with value 30\n        Node tail = head;\n        while (tail.Next != null) tail = tail.Next;\n        tail.Next = target;\n    }\n\n    static bool HasCycle(Node head) {\n        Node slow = head;\n        Node fast = head;\n\n        while (fast != null && fast.Next != null) {\n            slow = slow.Next;\n            fast = fast.Next.Next;\n            if (slow == fast) return true;\n        }\n\n        return false;\n    }\n\n    static void Main() {\n        Node head = null;\n        foreach (int v in new int[] { 10, 20, 30, 40, 50 }) head = Insert(head, v);\n\n        Console.WriteLine("Original List:");\n        PrintList(head);\n\n        CreateCycle(head);\n\n        Console.WriteLine(HasCycle(head) ? "Cycle Detected" : "No Cycle Found");\n    }\n}',
        swift:
          'class Node {\n    var value: Int\n    var next: Node?\n    init(_ value: Int) { self.value = value }\n}\n\nfunc insert(_ head: Node?, _ value: Int) -> Node {\n    let node = Node(value)\n    guard let head = head else { return node }\n    var tail = head\n    while let next = tail.next { tail = next }\n    tail.next = node\n    return head\n}\n\nfunc printList(_ head: Node?) {\n    var parts: [String] = []\n    var curr = head\n    while let node = curr {\n        parts.append(String(node.value))\n        curr = node.next\n    }\n    print(parts.joined(separator: " -> "))\n}\n\nfunc createCycle(_ head: Node) {\n    let target = head.next!.next! // node with value 30\n    var tail = head\n    while let next = tail.next { tail = next }\n    tail.next = target\n}\n\nfunc hasCycle(_ head: Node?) -> Bool {\n    var slow = head\n    var fast = head\n\n    while fast != nil && fast?.next != nil {\n        slow = slow?.next\n        fast = fast?.next?.next\n        if slow === fast { return true }\n    }\n\n    return false\n}\n\nvar head: Node? = nil\nfor v in [10, 20, 30, 40, 50] {\n    head = insert(head, v)\n}\n\nprint("Original List:")\nprintList(head)\n\ncreateCycle(head!)\n\nprint(hasCycle(head) ? "Cycle Detected" : "No Cycle Found")',
        kotlin:
          'class Node(val value: Int) {\n    var next: Node? = null\n}\n\nfun insert(head: Node?, value: Int): Node {\n    val node = Node(value)\n    if (head == null) return node\n    var tail = head\n    while (tail.next != null) tail = tail.next!!\n    tail.next = node\n    return head\n}\n\nfun printList(head: Node?) {\n    val parts = mutableListOf<String>()\n    var curr = head\n    while (curr != null) {\n        parts.add(curr.value.toString())\n        curr = curr.next\n    }\n    println(parts.joinToString(" -> "))\n}\n\nfun createCycle(head: Node) {\n    val target = head.next!!.next!! // node with value 30\n    var tail = head\n    while (tail.next != null) tail = tail.next!!\n    tail.next = target\n}\n\nfun hasCycle(head: Node?): Boolean {\n    var slow = head\n    var fast = head\n\n    while (fast != null && fast.next != null) {\n        slow = slow!!.next\n        fast = fast.next!!.next\n        if (slow === fast) return true\n    }\n\n    return false\n}\n\nfun main() {\n    var head: Node? = null\n    for (v in listOf(10, 20, 30, 40, 50)) {\n        head = insert(head, v)\n    }\n\n    println("Original List:")\n    printList(head)\n\n    createCycle(head!!)\n\n    println(if (hasCycle(head)) "Cycle Detected" else "No Cycle Found")\n}',
        scala:
          'class Node(val value: Int) {\n  var next: Node = _\n}\n\nobject Main extends App {\n  def insert(head: Node, value: Int): Node = {\n    val node = new Node(value)\n    if (head == null) return node\n    var tail = head\n    while (tail.next != null) tail = tail.next\n    tail.next = node\n    head\n  }\n\n  def printList(head: Node): Unit = {\n    val parts = scala.collection.mutable.ListBuffer[String]()\n    var curr = head\n    while (curr != null) {\n      parts += curr.value.toString\n      curr = curr.next\n    }\n    println(parts.mkString(" -> "))\n  }\n\n  def createCycle(head: Node): Unit = {\n    val target = head.next.next // node with value 30\n    var tail = head\n    while (tail.next != null) tail = tail.next\n    tail.next = target\n  }\n\n  def hasCycle(head: Node): Boolean = {\n    var slow = head\n    var fast = head\n\n    while (fast != null && fast.next != null) {\n      slow = slow.next\n      fast = fast.next.next\n      if (slow eq fast) return true\n    }\n\n    false\n  }\n\n  var head: Node = null\n  for (v <- List(10, 20, 30, 40, 50)) {\n    head = insert(head, v)\n  }\n\n  println("Original List:")\n  printList(head)\n\n  createCycle(head)\n\n  println(if (hasCycle(head)) "Cycle Detected" else "No Cycle Found")\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n\tvalue int\n\tnext  *Node\n}\n\nfunc insert(head *Node, value int) *Node {\n\tnode := &Node{value: value}\n\tif head == nil {\n\t\treturn node\n\t}\n\ttail := head\n\tfor tail.next != nil {\n\t\ttail = tail.next\n\t}\n\ttail.next = node\n\treturn head\n}\n\nfunc printList(head *Node) {\n\tcurr := head\n\tfirst := true\n\tfor curr != nil {\n\t\tif !first {\n\t\t\tfmt.Print(" -> ")\n\t\t}\n\t\tfmt.Print(curr.value)\n\t\tfirst = false\n\t\tcurr = curr.next\n\t}\n\tfmt.Println()\n}\n\nfunc createCycle(head *Node) {\n\ttarget := head.next.next // node with value 30\n\ttail := head\n\tfor tail.next != nil {\n\t\ttail = tail.next\n\t}\n\ttail.next = target\n}\n\nfunc hasCycle(head *Node) bool {\n\tslow, fast := head, head\n\n\tfor fast != nil && fast.next != nil {\n\t\tslow = slow.next\n\t\tfast = fast.next.next\n\t\tif slow == fast {\n\t\t\treturn true\n\t\t}\n\t}\n\n\treturn false\n}\n\nfunc main() {\n\tvar head *Node\n\tfor _, v := range []int{10, 20, 30, 40, 50} {\n\t\thead = insert(head, v)\n\t}\n\n\tfmt.Println("Original List:")\n\tprintList(head)\n\n\tcreateCycle(head)\n\n\tif hasCycle(head) {\n\t\tfmt.Println("Cycle Detected")\n\t} else {\n\t\tfmt.Println("No Cycle Found")\n\t}\n}',
        rust: 'use std::cell::RefCell;\nuse std::rc::Rc;\n\n// A genuine cycle (a node reachable from itself) cannot be expressed with\n// Box<Node> — ownership would never bottom out. Rc<RefCell<Node>> allows\n// multiple owners, which is what lets the tail\'s "next" and an interior\n// node be the same allocation, exactly like the intentionally-cyclic\n// structure createCycle() builds in every other language here.\nstruct Node {\n    value: i32,\n    next: Option<Rc<RefCell<Node>>>,\n}\n\ntype NodeRef = Rc<RefCell<Node>>;\n\nfn insert(head: Option<NodeRef>, value: i32) -> NodeRef {\n    let node = Rc::new(RefCell::new(Node { value, next: None }));\n    match head {\n        None => node,\n        Some(h) => {\n            let mut tail = Rc::clone(&h);\n            loop {\n                let next = tail.borrow().next.clone();\n                match next {\n                    Some(n) => tail = n,\n                    None => break,\n                }\n            }\n            tail.borrow_mut().next = Some(Rc::clone(&node));\n            h\n        }\n    }\n}\n\nfn print_list(head: &NodeRef) {\n    let mut parts = Vec::new();\n    let mut curr = Some(Rc::clone(head));\n    while let Some(node) = curr {\n        parts.push(node.borrow().value.to_string());\n        curr = node.borrow().next.clone();\n    }\n    println!("{}", parts.join(" -> "));\n}\n\nfn create_cycle(head: &NodeRef) {\n    // Target = node with value 30 (3rd node): head -> next -> next\n    let target = {\n        let first_next = head.borrow().next.clone().unwrap();\n        let second_next = first_next.borrow().next.clone().unwrap();\n        second_next\n    };\n\n    let mut tail = Rc::clone(head);\n    loop {\n        let next = tail.borrow().next.clone();\n        match next {\n            Some(n) => tail = n,\n            None => break,\n        }\n    }\n    tail.borrow_mut().next = Some(target);\n}\n\nfn has_cycle(head: &NodeRef) -> bool {\n    let mut slow = Rc::clone(head);\n    let mut fast = Rc::clone(head);\n\n    loop {\n        let fast_next = fast.borrow().next.clone();\n        let fast_next = match fast_next {\n            Some(n) => n,\n            None => return false,\n        };\n        let fast_next_next = fast_next.borrow().next.clone();\n        let fast_next_next = match fast_next_next {\n            Some(n) => n,\n            None => return false,\n        };\n\n        slow = { let n = slow.borrow().next.clone().unwrap(); n };\n        fast = fast_next_next;\n\n        if Rc::ptr_eq(&slow, &fast) {\n            return true;\n        }\n    }\n}\n\nfn main() {\n    let mut head: Option<NodeRef> = None;\n    for v in [10, 20, 30, 40, 50] {\n        head = Some(insert(head, v));\n    }\n    let head = head.unwrap();\n\n    println!("Original List:");\n    print_list(&head);\n\n    create_cycle(&head);\n\n    println!("{}", if has_cycle(&head) { "Cycle Detected" } else { "No Cycle Found" });\n}',
      },
    },
    {
      name: "Merge Sorted Lists",
      href: "/algorithms/linked_lists/merge",
      type: "Easy",
      related: [
        {
          name: "Merge Sort",
          href: "/algorithms/sorting/merge-sort",
        },
        {
          name: "Merge K Sorted Lists",
          href: "/algorithms/heap/merge-k",
        },
        {
          name: "Reverse Linked List",
          href: "/algorithms/linked_lists/reverse",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Merge Sorted Lists",
        },
        {
          tag: "p",
          text: "Given two (or more) already-sorted linked lists, merging combines them into a single sorted linked list, in-place, by repeatedly comparing the front nodes of each list and splicing the smaller one onto the result — without ever allocating a new node, only rewiring existing next pointers.",
        },
        {
          tag: "p",
          text: "This is exactly the merge step from Merge Sort, but adapted to linked lists' pointer-rewiring nature instead of arrays' index-copying nature — and it's actually SIMPLER on a linked list, since there's no need for a separate auxiliary buffer the way array-based merging requires; nodes are just relinked directly into their final positions.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Merging two sorted linked lists into one (a direct interview-style problem)",
            "As the merge step in an external sort or in Merge Sort adapted specifically for linked lists, where the simplicity of pointer relinking (vs. array buffer copying) is a genuine implementation advantage",
            "Merging K sorted lists (extends this pairwise merge using a divide-and-conquer or priority-queue approach across multiple lists)",
            "Any 'combine multiple already-ordered streams into one ordered stream' problem, including streaming/iterator-based merge patterns in real systems",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Using a dummy/sentinel head node for the result list eliminates the special case of 'what is the very first node of the merged result' — you simply return dummy.next at the end, regardless of which input list contributed the actual first node.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n + m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(min(n, m))",
          },
          {
            tag: "p",
            text: "If one list is entirely smaller than every element of the other (e.g. list A's largest value is still less than list B's smallest value), the merge can finish scanning list A quickly and then attach the entirety of list B in O(1) — though the overall classification still depends on which list is shorter.",
          },
          {
            tag: "ul",
            items: [
              "If every element of the shorter list (length min(n,m)) is smaller than the first element of the longer list, the comparison loop only runs min(n,m) times before the remaining longer list is spliced on directly: O(min(n, m))",
              "This is a favourable-input case; correctness for the general algorithm still requires the full O(n+m) classification below",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n + m)",
          },
          {
            tag: "p",
            text: "For interleaved sorted values, the comparison loop must process nodes from both lists roughly proportionally, until one list is exhausted, after which the remainder of the other is spliced on directly.",
          },
          {
            tag: "ul",
            items: [
              "Each node from both lists is examined and relinked exactly once across the whole merge: O(n + m) total",
              "Each comparison/relink step is O(1)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(n + m)",
          },
          {
            tag: "p",
            text: "The worst case — values perfectly interleaved between the two lists (alternating which list contributes the smaller value at every step) — still results in exactly n + m total node visits, since merging always processes every node exactly once regardless of interleaving pattern.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches the typical case: O(n + m), since every node from both lists must be visited and relinked exactly once for a correct merge",
              "This matches the trivial lower bound: a correct merge of n + m total elements must examine every element at least once",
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
            text: "The merge operates entirely by relinking existing nodes' next pointers — no new nodes are ever allocated, only a few pointer variables to track the current position in each list and the result.",
          },
          {
            tag: "ul",
            items: ["dummy/result tail pointer, plus pointers into each input list — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never depends on the number of nodes being merged — it's always exactly a fixed handful of pointer variables, regardless of how the values interleave.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array or new node allocation, unlike array-based Merge Sort's O(n) auxiliary buffer requirement",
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
            text: "No interleaving pattern or list length increases memory usage beyond the fixed set of tracking pointers — this is a genuine structural advantage of linked-list merging over array-based merging.",
          },
          {
            tag: "ul",
            items: [
              "O(1) regardless of n and m — a key reason linked-list-based merge sort variants are sometimes preferred when O(1) auxiliary space (beyond recursion stack) is a hard requirement",
              "(Recursive implementations add O(n + m) call-stack depth in the worst case; the iterative version shown here avoids this entirely)",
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
          text: "function mergeTwoLists(l1, l2):\n    dummy ← new Node(0)            // sentinel, simplifies head handling\n    tail ← dummy\n\n    while l1 is not null and l2 is not null:\n        if l1.value <= l2.value:\n            tail.next ← l1\n            l1 ← l1.next\n        else:\n            tail.next ← l2\n            l2 ← l2.next\n        tail ← tail.next\n\n    // Attach whichever list still has remaining nodes\n    tail.next ← l1 if l1 is not null else l2\n\n    return dummy.next               // skip the sentinel",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Create a dummy sentinel node to serve as a placeholder 'before the start' of the merged result — this avoids needing a separate special case for setting the very first node of the output.",
            "Maintain a 'tail' pointer at the end of the merged-so-far result, always pointing at the dummy node initially.",
            "While both input lists still have remaining nodes, compare their current front values and splice the smaller one onto the result's tail, then advance that input list's pointer past the node just used.",
            "Advance the result's tail pointer to the node that was just attached.",
            "Once one of the two input lists is exhausted, the other input list is already entirely sorted and entirely greater than (or equal to) everything merged so far — so it can be attached directly to the tail in one O(1) step, with no further comparisons needed.",
            "Return dummy.next, which correctly points to the actual first node of the merged result (skipping over the sentinel itself).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at every point during the merge, everything already attached to the result (from dummy.next up to tail) is correctly sorted, and represents exactly the smallest (length-so-far) elements available from the combination of l1 and l2's REMAINING (not-yet-merged) portions. Each loop iteration correctly extends this invariant by one element: comparing the current fronts of both remaining sorted sub-lists and choosing the smaller one is guaranteed to produce the next-smallest element overall, since both sub-lists are individually sorted (so neither sub-list's later elements could be smaller than its own current front). Once one list is exhausted, every remaining node in the other list is, by its own sortedness, guaranteed to be ≥ everything already merged — so attaching it directly preserves the sorted invariant without needing further comparison.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int value;\n    Node* next;\n\n    Node(int val) {\n        value = val;\n        next = nullptr;\n    }\n};\n\n// Insert at end\nvoid insert(Node*& head, int value) {\n\n    Node* curr = new Node(value);\n\n    if (head == nullptr) {\n        head = curr;\n        return;\n    }\n\n    Node* tail = head;\n\n    while (tail->next != nullptr) {\n        tail = tail->next;\n    }\n\n    tail->next = curr;\n}\n\n// Print linked list\nvoid printList(Node* head) {\n\n    Node* curr = head;\n\n    while (curr != nullptr) {\n\n        cout << curr->value;\n\n        if (curr->next != nullptr)\n            cout << " -> ";\n\n        curr = curr->next;\n    }\n\n    cout << endl;\n}\n\n// Merge two sorted linked lists\nNode* mergeLists(Node* head1, Node* head2) {\n\n    Node dummy(0);\n    Node* curr = &dummy;\n\n    while (head1 != nullptr && head2 != nullptr) {\n\n        if (head1->value <= head2->value) {\n            curr->next = head1;\n            head1 = head1->next;\n        }\n        else {\n            curr->next = head2;\n            head2 = head2->next;\n        }\n\n        curr = curr->next;\n    }\n\n    if (head1 != nullptr)\n        curr->next = head1;\n    else\n        curr->next = head2;\n\n    Node* head = dummy.next;\n\n    return head;\n}\n\nint main() {\n\n    Node* head1 = nullptr;\n    Node* head2 = nullptr;\n\n    insert(head1, 1);\n    insert(head1, 3);\n    insert(head1, 5);\n    insert(head1, 7);\n\n    insert(head2, 2);\n    insert(head2, 4);\n    insert(head2, 6);\n    insert(head2, 8);\n\n    cout << "List 1:" << endl;\n    printList(head1);\n\n    cout << "List 2:" << endl;\n    printList(head2);\n\n    Node* head = mergeLists(head1, head2);\n\n    cout << "Merged List:" << endl;\n    printList(head);\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\ndef insert(head, value):\n    node = Node(value)\n    if head is None:\n        return node\n    tail = head\n    while tail.next is not None:\n        tail = tail.next\n    tail.next = node\n    return head\n\n\ndef print_list(head):\n    parts = []\n    curr = head\n    while curr is not None:\n        parts.append(str(curr.value))\n        curr = curr.next\n    print(" -> ".join(parts))\n\n\ndef merge_lists(head1, head2):\n    dummy = Node(0)\n    curr = dummy\n\n    while head1 is not None and head2 is not None:\n        if head1.value <= head2.value:\n            curr.next = head1\n            head1 = head1.next\n        else:\n            curr.next = head2\n            head2 = head2.next\n        curr = curr.next\n\n    curr.next = head1 if head1 is not None else head2\n\n    return dummy.next\n\n\nif __name__ == "__main__":\n    head1 = None\n    for v in (1, 3, 5, 7):\n        head1 = insert(head1, v)\n\n    head2 = None\n    for v in (2, 4, 6, 8):\n        head2 = insert(head2, v)\n\n    print("List 1:")\n    print_list(head1)\n\n    print("List 2:")\n    print_list(head2)\n\n    merged = merge_lists(head1, head2)\n\n    print("Merged List:")\n    print_list(merged)',
        java: 'public class Main {\n    static class Node {\n        int value;\n        Node next;\n        Node(int value) { this.value = value; }\n    }\n\n    static Node insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node tail = head;\n        while (tail.next != null) tail = tail.next;\n        tail.next = node;\n        return head;\n    }\n\n    static void printList(Node head) {\n        StringBuilder sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.append(curr.value);\n            if (curr.next != null) sb.append(" -> ");\n            curr = curr.next;\n        }\n        System.out.println(sb);\n    }\n\n    static Node mergeLists(Node head1, Node head2) {\n        Node dummy = new Node(0);\n        Node curr = dummy;\n\n        while (head1 != null && head2 != null) {\n            if (head1.value <= head2.value) {\n                curr.next = head1;\n                head1 = head1.next;\n            } else {\n                curr.next = head2;\n                head2 = head2.next;\n            }\n            curr = curr.next;\n        }\n\n        curr.next = (head1 != null) ? head1 : head2;\n\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        Node head1 = null;\n        for (int v : new int[]{1, 3, 5, 7}) head1 = insert(head1, v);\n\n        Node head2 = null;\n        for (int v : new int[]{2, 4, 6, 8}) head2 = insert(head2, v);\n\n        System.out.println("List 1:");\n        printList(head1);\n\n        System.out.println("List 2:");\n        printList(head2);\n\n        Node merged = mergeLists(head1, head2);\n\n        System.out.println("Merged List:");\n        printList(merged);\n    }\n}',
        js: 'class Node {\n    constructor(value) {\n        this.value = value;\n        this.next = null;\n    }\n}\n\nfunction insert(head, value) {\n    const node = new Node(value);\n    if (head === null) return node;\n    let tail = head;\n    while (tail.next !== null) tail = tail.next;\n    tail.next = node;\n    return head;\n}\n\nfunction printList(head) {\n    const parts = [];\n    let curr = head;\n    while (curr !== null) {\n        parts.push(curr.value);\n        curr = curr.next;\n    }\n    console.log(parts.join(" -> "));\n}\n\nfunction mergeLists(head1, head2) {\n    const dummy = new Node(0);\n    let curr = dummy;\n\n    while (head1 !== null && head2 !== null) {\n        if (head1.value <= head2.value) {\n            curr.next = head1;\n            head1 = head1.next;\n        } else {\n            curr.next = head2;\n            head2 = head2.next;\n        }\n        curr = curr.next;\n    }\n\n    curr.next = head1 !== null ? head1 : head2;\n\n    return dummy.next;\n}\n\nlet head1 = null;\nfor (const v of [1, 3, 5, 7]) head1 = insert(head1, v);\n\nlet head2 = null;\nfor (const v of [2, 4, 6, 8]) head2 = insert(head2, v);\n\nconsole.log("List 1:");\nprintList(head1);\n\nconsole.log("List 2:");\nprintList(head2);\n\nconst merged = mergeLists(head1, head2);\n\nconsole.log("Merged List:");\nprintList(merged);',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node* next;\n} Node;\n\nNode* insert(Node* head, int value) {\n    Node* node = (Node*)malloc(sizeof(Node));\n    node->value = value;\n    node->next = NULL;\n\n    if (head == NULL) return node;\n\n    Node* tail = head;\n    while (tail->next != NULL) tail = tail->next;\n    tail->next = node;\n    return head;\n}\n\nvoid printList(Node* head) {\n    Node* curr = head;\n    while (curr != NULL) {\n        printf("%d", curr->value);\n        if (curr->next != NULL) printf(" -> ");\n        curr = curr->next;\n    }\n    printf("\\n");\n}\n\nNode* mergeLists(Node* head1, Node* head2) {\n    Node dummy;\n    dummy.next = NULL;\n    Node* curr = &dummy;\n\n    while (head1 != NULL && head2 != NULL) {\n        if (head1->value <= head2->value) {\n            curr->next = head1;\n            head1 = head1->next;\n        } else {\n            curr->next = head2;\n            head2 = head2->next;\n        }\n        curr = curr->next;\n    }\n\n    curr->next = (head1 != NULL) ? head1 : head2;\n\n    return dummy.next;\n}\n\nint main() {\n    Node* head1 = NULL;\n    int values1[] = {1, 3, 5, 7};\n    for (int i = 0; i < 4; i++) head1 = insert(head1, values1[i]);\n\n    Node* head2 = NULL;\n    int values2[] = {2, 4, 6, 8};\n    for (int i = 0; i < 4; i++) head2 = insert(head2, values2[i]);\n\n    printf("List 1:\\n");\n    printList(head1);\n\n    printf("List 2:\\n");\n    printList(head2);\n\n    Node* merged = mergeLists(head1, head2);\n\n    printf("Merged List:\\n");\n    printList(merged);\n\n    return 0;\n}',
        "c#": 'using System;\nusing System.Text;\n\nclass Node {\n    public int Value;\n    public Node Next;\n    public Node(int value) { Value = value; }\n}\n\nclass Program {\n    static Node Insert(Node head, int value) {\n        Node node = new Node(value);\n        if (head == null) return node;\n        Node tail = head;\n        while (tail.Next != null) tail = tail.Next;\n        tail.Next = node;\n        return head;\n    }\n\n    static void PrintList(Node head) {\n        var sb = new StringBuilder();\n        Node curr = head;\n        while (curr != null) {\n            sb.Append(curr.Value);\n            if (curr.Next != null) sb.Append(" -> ");\n            curr = curr.Next;\n        }\n        Console.WriteLine(sb.ToString());\n    }\n\n    static Node MergeLists(Node head1, Node head2) {\n        Node dummy = new Node(0);\n        Node curr = dummy;\n\n        while (head1 != null && head2 != null) {\n            if (head1.Value <= head2.Value) {\n                curr.Next = head1;\n                head1 = head1.Next;\n            } else {\n                curr.Next = head2;\n                head2 = head2.Next;\n            }\n            curr = curr.Next;\n        }\n\n        curr.Next = (head1 != null) ? head1 : head2;\n\n        return dummy.Next;\n    }\n\n    static void Main() {\n        Node head1 = null;\n        foreach (int v in new int[] { 1, 3, 5, 7 }) head1 = Insert(head1, v);\n\n        Node head2 = null;\n        foreach (int v in new int[] { 2, 4, 6, 8 }) head2 = Insert(head2, v);\n\n        Console.WriteLine("List 1:");\n        PrintList(head1);\n\n        Console.WriteLine("List 2:");\n        PrintList(head2);\n\n        Node merged = MergeLists(head1, head2);\n\n        Console.WriteLine("Merged List:");\n        PrintList(merged);\n    }\n}',
        swift:
          'class Node {\n    var value: Int\n    var next: Node?\n    init(_ value: Int) { self.value = value }\n}\n\nfunc insert(_ head: Node?, _ value: Int) -> Node {\n    let node = Node(value)\n    guard let head = head else { return node }\n    var tail = head\n    while let next = tail.next { tail = next }\n    tail.next = node\n    return head\n}\n\nfunc printList(_ head: Node?) {\n    var parts: [String] = []\n    var curr = head\n    while let node = curr {\n        parts.append(String(node.value))\n        curr = node.next\n    }\n    print(parts.joined(separator: " -> "))\n}\n\nfunc mergeLists(_ head1: Node?, _ head2: Node?) -> Node? {\n    let dummy = Node(0)\n    var curr = dummy\n    var l1 = head1\n    var l2 = head2\n\n    while let n1 = l1, let n2 = l2 {\n        if n1.value <= n2.value {\n            curr.next = n1\n            l1 = n1.next\n        } else {\n            curr.next = n2\n            l2 = n2.next\n        }\n        curr = curr.next!\n    }\n\n    curr.next = (l1 != nil) ? l1 : l2\n\n    return dummy.next\n}\n\nvar head1: Node? = nil\nfor v in [1, 3, 5, 7] { head1 = insert(head1, v) }\n\nvar head2: Node? = nil\nfor v in [2, 4, 6, 8] { head2 = insert(head2, v) }\n\nprint("List 1:")\nprintList(head1)\n\nprint("List 2:")\nprintList(head2)\n\nlet merged = mergeLists(head1, head2)\n\nprint("Merged List:")\nprintList(merged)',
        kotlin:
          'class Node(val value: Int) {\n    var next: Node? = null\n}\n\nfun insert(head: Node?, value: Int): Node {\n    val node = Node(value)\n    if (head == null) return node\n    var tail = head\n    while (tail.next != null) tail = tail.next!!\n    tail.next = node\n    return head\n}\n\nfun printList(head: Node?) {\n    val parts = mutableListOf<String>()\n    var curr = head\n    while (curr != null) {\n        parts.add(curr.value.toString())\n        curr = curr.next\n    }\n    println(parts.joinToString(" -> "))\n}\n\nfun mergeLists(head1: Node?, head2: Node?): Node? {\n    val dummy = Node(0)\n    var curr = dummy\n    var l1 = head1\n    var l2 = head2\n\n    while (l1 != null && l2 != null) {\n        if (l1.value <= l2.value) {\n            curr.next = l1\n            l1 = l1.next\n        } else {\n            curr.next = l2\n            l2 = l2.next\n        }\n        curr = curr.next!!\n    }\n\n    curr.next = l1 ?: l2\n\n    return dummy.next\n}\n\nfun main() {\n    var head1: Node? = null\n    for (v in listOf(1, 3, 5, 7)) head1 = insert(head1, v)\n\n    var head2: Node? = null\n    for (v in listOf(2, 4, 6, 8)) head2 = insert(head2, v)\n\n    println("List 1:")\n    printList(head1)\n\n    println("List 2:")\n    printList(head2)\n\n    val merged = mergeLists(head1, head2)\n\n    println("Merged List:")\n    printList(merged)\n}',
        scala:
          'class Node(val value: Int) {\n  var next: Node = _\n}\n\nobject Main extends App {\n  def insert(head: Node, value: Int): Node = {\n    val node = new Node(value)\n    if (head == null) return node\n    var tail = head\n    while (tail.next != null) tail = tail.next\n    tail.next = node\n    head\n  }\n\n  def printList(head: Node): Unit = {\n    val parts = scala.collection.mutable.ListBuffer[String]()\n    var curr = head\n    while (curr != null) {\n      parts += curr.value.toString\n      curr = curr.next\n    }\n    println(parts.mkString(" -> "))\n  }\n\n  def mergeLists(head1: Node, head2: Node): Node = {\n    val dummy = new Node(0)\n    var curr = dummy\n    var l1 = head1\n    var l2 = head2\n\n    while (l1 != null && l2 != null) {\n      if (l1.value <= l2.value) {\n        curr.next = l1\n        l1 = l1.next\n      } else {\n        curr.next = l2\n        l2 = l2.next\n      }\n      curr = curr.next\n    }\n\n    curr.next = if (l1 != null) l1 else l2\n\n    dummy.next\n  }\n\n  var head1: Node = null\n  for (v <- List(1, 3, 5, 7)) head1 = insert(head1, v)\n\n  var head2: Node = null\n  for (v <- List(2, 4, 6, 8)) head2 = insert(head2, v)\n\n  println("List 1:")\n  printList(head1)\n\n  println("List 2:")\n  printList(head2)\n\n  val merged = mergeLists(head1, head2)\n\n  println("Merged List:")\n  printList(merged)\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n\tvalue int\n\tnext  *Node\n}\n\nfunc insert(head *Node, value int) *Node {\n\tnode := &Node{value: value}\n\tif head == nil {\n\t\treturn node\n\t}\n\ttail := head\n\tfor tail.next != nil {\n\t\ttail = tail.next\n\t}\n\ttail.next = node\n\treturn head\n}\n\nfunc printList(head *Node) {\n\tcurr := head\n\tfirst := true\n\tfor curr != nil {\n\t\tif !first {\n\t\t\tfmt.Print(" -> ")\n\t\t}\n\t\tfmt.Print(curr.value)\n\t\tfirst = false\n\t\tcurr = curr.next\n\t}\n\tfmt.Println()\n}\n\nfunc mergeLists(head1, head2 *Node) *Node {\n\tdummy := &Node{}\n\tcurr := dummy\n\tl1, l2 := head1, head2\n\n\tfor l1 != nil && l2 != nil {\n\t\tif l1.value <= l2.value {\n\t\t\tcurr.next = l1\n\t\t\tl1 = l1.next\n\t\t} else {\n\t\t\tcurr.next = l2\n\t\t\tl2 = l2.next\n\t\t}\n\t\tcurr = curr.next\n\t}\n\n\tif l1 != nil {\n\t\tcurr.next = l1\n\t} else {\n\t\tcurr.next = l2\n\t}\n\n\treturn dummy.next\n}\n\nfunc main() {\n\tvar head1 *Node\n\tfor _, v := range []int{1, 3, 5, 7} {\n\t\thead1 = insert(head1, v)\n\t}\n\n\tvar head2 *Node\n\tfor _, v := range []int{2, 4, 6, 8} {\n\t\thead2 = insert(head2, v)\n\t}\n\n\tfmt.Println("List 1:")\n\tprintList(head1)\n\n\tfmt.Println("List 2:")\n\tprintList(head2)\n\n\tmerged := mergeLists(head1, head2)\n\n\tfmt.Println("Merged List:")\n\tprintList(merged)\n}',
        rust: '// A single, non-cyclic owner chain, exactly like Reverse Linked List — Box<Node>\n// is sufficient here since merging only ever re-links "next" pointers forward\n// and never needs two references to the same node alive at once.\nstruct Node {\n    value: i32,\n    next: Option<Box<Node>>,\n}\n\nfn insert(head: Option<Box<Node>>, value: i32) -> Option<Box<Node>> {\n    match head {\n        None => Some(Box::new(Node { value, next: None })),\n        Some(mut node) => {\n            node.next = insert(node.next.take(), value);\n            Some(node)\n        }\n    }\n}\n\nfn print_list(head: &Option<Box<Node>>) {\n    let mut parts = Vec::new();\n    let mut curr = head;\n    while let Some(node) = curr {\n        parts.push(node.value.to_string());\n        curr = &node.next;\n    }\n    println!("{}", parts.join(" -> "));\n}\n\nfn merge_lists(mut l1: Option<Box<Node>>, mut l2: Option<Box<Node>>) -> Option<Box<Node>> {\n    let mut dummy = Box::new(Node { value: 0, next: None });\n    let mut tail: &mut Box<Node> = &mut dummy;\n\n    loop {\n        match (l1.take(), l2.take()) {\n            (Some(n1), Some(n2)) => {\n                if n1.value <= n2.value {\n                    l2 = Some(n2);\n                    l1 = n1.next.take().map(|rest| {\n                        let mut boxed = n1;\n                        boxed.next = None;\n                        tail.next = Some(boxed);\n                        rest\n                    }).or_else(|| {\n                        tail.next = Some(n1);\n                        None\n                    });\n                } else {\n                    l1 = Some(n1);\n                    l2 = n2.next.take().map(|rest| {\n                        let mut boxed = n2;\n                        boxed.next = None;\n                        tail.next = Some(boxed);\n                        rest\n                    }).or_else(|| {\n                        tail.next = Some(n2);\n                        None\n                    });\n                }\n                tail = tail.next.as_mut().unwrap();\n            }\n            (Some(n1), None) => {\n                tail.next = Some(n1);\n                break;\n            }\n            (None, Some(n2)) => {\n                tail.next = Some(n2);\n                break;\n            }\n            (None, None) => break,\n        }\n    }\n\n    dummy.next\n}\n\nfn main() {\n    let mut head1: Option<Box<Node>> = None;\n    for v in [1, 3, 5, 7] {\n        head1 = insert(head1, v);\n    }\n\n    let mut head2: Option<Box<Node>> = None;\n    for v in [2, 4, 6, 8] {\n        head2 = insert(head2, v);\n    }\n\n    println!("List 1:");\n    print_list(&head1);\n\n    println!("List 2:");\n    print_list(&head2);\n\n    let merged = merge_lists(head1, head2);\n\n    println!("Merged List:");\n    print_list(&merged);\n}',
      },
    },
    {
      name: "Doubly Linked Lists",
      href: "/algorithms/linked_lists/doubly",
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
          name: "Double-ended Queue (Deque)",
          href: "/algorithms/queues/deque",
        },
        {
          name: "Reverse Linked List",
          href: "/algorithms/linked_lists/reverse",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Doubly Linked Lists",
        },
        {
          tag: "p",
          text: "A doubly linked list extends the singly linked list by giving every node a prev pointer in addition to next, allowing traversal in both directions. This bidirectional linking is what enables O(1) deletion given only a node reference (no need to search for the previous node) and O(1) insertion before a given node, neither of which a singly linked list can do without an O(n) search.",
        },
        {
          tag: "p",
          text: "The structural cost is double the pointer-maintenance work on every insertion and deletion — every operation that touches a node's next pointer in a singly linked list must now also correctly maintain the corresponding prev pointer on the neighboring node, doubling the number of pointer assignments (though not the asymptotic complexity).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need O(1) deletion of an arbitrary node given only a reference to it (no head-to-node traversal required)",
            "You need to traverse backward as well as forward — browser history (back/forward navigation), undo/redo stacks, music playlist 'previous track'",
            "Building blocks for more complex structures: LRU Cache Design (above), deques, and certain balanced tree implementations use doubly linked lists internally",
            "Any structure needing efficient insertion/deletion at BOTH ends, which a plain singly linked list can only do efficiently at one end without extra bookkeeping",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Sentinel (dummy) head and tail nodes are the standard production technique for doubly linked lists — they eliminate every null-check special case for 'is this the first/last node', at the small fixed cost of two extra permanent nodes.",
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
            text: "Insertion or deletion AT A KNOWN NODE (given a direct reference, not found via search) is genuinely O(1) — this is the entire structural advantage doubly linked lists offer over arrays for this specific operation.",
          },
          {
            tag: "ul",
            items: [
              "Insert before/after a given node reference: O(1) — rewire at most 4 pointers (2 next, 2 prev)",
              "Delete a given node reference: O(1) — splice it out using only its own prev and next pointers, no search needed",
              "This O(1) bound assumes the node reference is ALREADY KNOWN — finding a node by value still requires O(n) traversal",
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
            text: "When the operation requires first FINDING a node by value (rather than already having a direct reference), the search itself dominates the cost, since a doubly linked list offers no faster-than-linear search regardless of direction.",
          },
          {
            tag: "ul",
            items: [
              "Search by value: O(n) on average, since there's no ordering property to exploit (unlike a BST) — traversal from either end still must check each node in the worst case",
              "Once found, the actual insert/delete operation is O(1) — the O(n) cost is entirely attributable to the search, not the structural modification",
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
            text: "If the target node is at the far end of the list relative to the traversal's starting point, the search (and thus the overall find-and-modify operation) costs O(n).",
          },
          {
            tag: "ul",
            items: [
              "Search-then-modify: O(n) worst case, dominated by the search",
              "Pure structural operations (given a direct node reference) remain O(1) regardless of where in the list that node happens to be — bidirectional pointers mean position within the list never affects modification cost, only search cost",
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
            text: "Each node requires storage for its value plus two pointers (next and prev) — double the pointer overhead of a singly linked list, but still linear in the number of nodes.",
          },
          {
            tag: "ul",
            items: ["n nodes, each with value + next + prev pointers: O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by node count alone, since every node has exactly the same fixed-size structure regardless of its position or the values stored in the list.",
          },
          {
            tag: "ul",
            items: [
              "Same O(n) bound regardless of value distribution or insertion/deletion history",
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
            text: "No sequence of operations increases per-node overhead beyond the fixed two-pointer structure — space scales linearly and predictably with the current node count.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, plus a small constant for optional sentinel head/tail nodes if used",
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
          text: "function insertAfter(node, value):\n    newNode ← new Node(value)\n    newNode.prev ← node\n    newNode.next ← node.next\n\n    if node.next is not null:\n        node.next.prev ← newNode\n    node.next ← newNode\n\n    return newNode\n\nfunction deleteNode(node):\n    if node.prev is not null:\n        node.prev.next ← node.next\n    if node.next is not null:\n        node.next.prev ← node.prev\n    // node is now fully unlinked from the list",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Insertion: create the new node and immediately set its prev to the existing node and its next to the existing node's current next — this correctly positions the new node's own pointers before touching any neighboring node's pointers.",
            "Update the OLD next node's prev pointer to point back at the new node (if it exists — it might be null if inserting at the tail).",
            "Finally, update the original node's next pointer to point at the new node — order matters here: this must happen AFTER reading node.next for the new node's own next pointer, or the original next reference would be lost.",
            "Deletion: for the node being removed, redirect its prev's next pointer to skip over it directly to its next, and redirect its next's prev pointer to skip back over it directly to its prev — both updates are needed to fully remove the node from both traversal directions.",
            "Each of these checks (prev is not null / next is not null) handles the edge cases of deleting/inserting at the very head or tail of the list, where one of the two neighbor pointers doesn't exist.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Correctness for insertion follows from carefully ordering the four pointer updates so no needed reference is overwritten before it's used: the new node's own pointers are set first (capturing the original neighbor relationship), and only then are the neighbors' pointers updated to point at the new node, by which point the new node's pointers already correctly hold the original neighbor references. For deletion, the two redirections (prev's next, and next's prev) together ensure the deleted node is fully bypassed in BOTH traversal directions simultaneously — after these two updates, no remaining node in the list has a pointer referencing the deleted node, making it fully and correctly unlinked.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int value;\n    Node* prev;\n    Node* next;\n\n    Node(int val) {\n        value = val;\n        prev = nullptr;\n        next = nullptr;\n    }\n};\n\nNode* head = nullptr;\nNode* tail = nullptr;\n\n// Insert at the end\nvoid insert(int value) {\n\n    Node* curr = new Node(value);\n\n    if (head == nullptr) {\n        head = curr;\n        tail = curr;\n        return;\n    }\n\n    tail->next = curr;\n    curr->prev = tail;\n    tail = curr;\n}\n\n// Delete first occurrence of value\nvoid remove(int value) {\n\n    Node* curr = head;\n\n    while (curr != nullptr && curr->value != value) {\n        curr = curr->next;\n    }\n\n    if (curr == nullptr)\n        return;\n\n    if (curr == head)\n        head = curr->next;\n\n    if (curr == tail)\n        tail = curr->prev;\n\n    if (curr->prev != nullptr)\n        curr->prev->next = curr->next;\n\n    if (curr->next != nullptr)\n        curr->next->prev = curr->prev;\n\n    delete curr;\n}\n\n// Print forward\nvoid printForward() {\n\n    cout << "Forward : ";\n\n    Node* curr = head;\n\n    while (curr != nullptr) {\n\n        cout << curr->value;\n\n        if (curr->next != nullptr)\n            cout << " <-> ";\n\n        curr = curr->next;\n    }\n\n    cout << endl;\n}\n\n// Print backward\nvoid printBackward() {\n\n    cout << "Backward: ";\n\n    Node* curr = tail;\n\n    while (curr != nullptr) {\n\n        cout << curr->value;\n\n        if (curr->prev != nullptr)\n            cout << " <-> ";\n\n        curr = curr->prev;\n    }\n\n    cout << endl;\n}\n\nint main() {\n\n    insert(10);\n    insert(20);\n    insert(30);\n    insert(40);\n    insert(50);\n\n    cout << "Initial List\\n";\n    printForward();\n    printBackward();\n\n    cout << endl;\n\n    remove(30);\n\n    cout << "After deleting 30\\n";\n    printForward();\n    printBackward();\n\n    cout << endl;\n\n    insert(60);\n\n    cout << "After inserting 60\\n";\n    printForward();\n    printBackward();\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.prev = None\n        self.next = None\n\n\nhead = None\ntail = None\n\n\ndef insert(value):\n    global head, tail\n    node = Node(value)\n\n    if head is None:\n        head = node\n        tail = node\n        return\n\n    tail.next = node\n    node.prev = tail\n    tail = node\n\n\ndef remove(value):\n    global head, tail\n    curr = head\n\n    while curr is not None and curr.value != value:\n        curr = curr.next\n\n    if curr is None:\n        return\n\n    if curr is head:\n        head = curr.next\n\n    if curr is tail:\n        tail = curr.prev\n\n    if curr.prev is not None:\n        curr.prev.next = curr.next\n\n    if curr.next is not None:\n        curr.next.prev = curr.prev\n\n\ndef print_forward():\n    parts = []\n    curr = head\n    while curr is not None:\n        parts.append(str(curr.value))\n        curr = curr.next\n    print("Forward :", " <-> ".join(parts))\n\n\ndef print_backward():\n    parts = []\n    curr = tail\n    while curr is not None:\n        parts.append(str(curr.value))\n        curr = curr.prev\n    print("Backward:", " <-> ".join(parts))\n\n\nif __name__ == "__main__":\n    for v in (10, 20, 30, 40, 50):\n        insert(v)\n\n    print("Initial List")\n    print_forward()\n    print_backward()\n    print()\n\n    remove(30)\n\n    print("After deleting 30")\n    print_forward()\n    print_backward()\n    print()\n\n    insert(60)\n\n    print("After inserting 60")\n    print_forward()\n    print_backward()',
        java: 'public class Main {\n    static class Node {\n        int value;\n        Node prev, next;\n        Node(int value) { this.value = value; }\n    }\n\n    static Node head, tail;\n\n    static void insert(int value) {\n        Node curr = new Node(value);\n        if (head == null) {\n            head = curr;\n            tail = curr;\n            return;\n        }\n        tail.next = curr;\n        curr.prev = tail;\n        tail = curr;\n    }\n\n    static void remove(int value) {\n        Node curr = head;\n        while (curr != null && curr.value != value) curr = curr.next;\n        if (curr == null) return;\n\n        if (curr == head) head = curr.next;\n        if (curr == tail) tail = curr.prev;\n        if (curr.prev != null) curr.prev.next = curr.next;\n        if (curr.next != null) curr.next.prev = curr.prev;\n    }\n\n    static void printForward() {\n        StringBuilder sb = new StringBuilder("Forward : ");\n        Node curr = head;\n        while (curr != null) {\n            sb.append(curr.value);\n            if (curr.next != null) sb.append(" <-> ");\n            curr = curr.next;\n        }\n        System.out.println(sb);\n    }\n\n    static void printBackward() {\n        StringBuilder sb = new StringBuilder("Backward: ");\n        Node curr = tail;\n        while (curr != null) {\n            sb.append(curr.value);\n            if (curr.prev != null) sb.append(" <-> ");\n            curr = curr.prev;\n        }\n        System.out.println(sb);\n    }\n\n    public static void main(String[] args) {\n        for (int v : new int[]{10, 20, 30, 40, 50}) insert(v);\n\n        System.out.println("Initial List");\n        printForward();\n        printBackward();\n        System.out.println();\n\n        remove(30);\n\n        System.out.println("After deleting 30");\n        printForward();\n        printBackward();\n        System.out.println();\n\n        insert(60);\n\n        System.out.println("After inserting 60");\n        printForward();\n        printBackward();\n    }\n}',
        js: 'class Node {\n    constructor(value) {\n        this.value = value;\n        this.prev = null;\n        this.next = null;\n    }\n}\n\nlet head = null;\nlet tail = null;\n\nfunction insert(value) {\n    const curr = new Node(value);\n    if (head === null) {\n        head = curr;\n        tail = curr;\n        return;\n    }\n    tail.next = curr;\n    curr.prev = tail;\n    tail = curr;\n}\n\nfunction remove(value) {\n    let curr = head;\n    while (curr !== null && curr.value !== value) curr = curr.next;\n    if (curr === null) return;\n\n    if (curr === head) head = curr.next;\n    if (curr === tail) tail = curr.prev;\n    if (curr.prev !== null) curr.prev.next = curr.next;\n    if (curr.next !== null) curr.next.prev = curr.prev;\n}\n\nfunction printForward() {\n    const parts = [];\n    let curr = head;\n    while (curr !== null) {\n        parts.push(curr.value);\n        curr = curr.next;\n    }\n    console.log("Forward :", parts.join(" <-> "));\n}\n\nfunction printBackward() {\n    const parts = [];\n    let curr = tail;\n    while (curr !== null) {\n        parts.push(curr.value);\n        curr = curr.prev;\n    }\n    console.log("Backward:", parts.join(" <-> "));\n}\n\nfor (const v of [10, 20, 30, 40, 50]) insert(v);\n\nconsole.log("Initial List");\nprintForward();\nprintBackward();\nconsole.log();\n\nremove(30);\n\nconsole.log("After deleting 30");\nprintForward();\nprintBackward();\nconsole.log();\n\ninsert(60);\n\nconsole.log("After inserting 60");\nprintForward();\nprintBackward();',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int value;\n    struct Node* prev;\n    struct Node* next;\n} Node;\n\nNode* head = NULL;\nNode* tail = NULL;\n\nvoid insert(int value) {\n    Node* curr = (Node*)malloc(sizeof(Node));\n    curr->value = value;\n    curr->prev = NULL;\n    curr->next = NULL;\n\n    if (head == NULL) {\n        head = curr;\n        tail = curr;\n        return;\n    }\n\n    tail->next = curr;\n    curr->prev = tail;\n    tail = curr;\n}\n\nvoid removeValue(int value) {\n    Node* curr = head;\n    while (curr != NULL && curr->value != value) curr = curr->next;\n    if (curr == NULL) return;\n\n    if (curr == head) head = curr->next;\n    if (curr == tail) tail = curr->prev;\n    if (curr->prev != NULL) curr->prev->next = curr->next;\n    if (curr->next != NULL) curr->next->prev = curr->prev;\n\n    free(curr);\n}\n\nvoid printForward() {\n    printf("Forward : ");\n    Node* curr = head;\n    while (curr != NULL) {\n        printf("%d", curr->value);\n        if (curr->next != NULL) printf(" <-> ");\n        curr = curr->next;\n    }\n    printf("\\n");\n}\n\nvoid printBackward() {\n    printf("Backward: ");\n    Node* curr = tail;\n    while (curr != NULL) {\n        printf("%d", curr->value);\n        if (curr->prev != NULL) printf(" <-> ");\n        curr = curr->prev;\n    }\n    printf("\\n");\n}\n\nint main() {\n    int values[] = {10, 20, 30, 40, 50};\n    for (int i = 0; i < 5; i++) insert(values[i]);\n\n    printf("Initial List\\n");\n    printForward();\n    printBackward();\n    printf("\\n");\n\n    removeValue(30);\n\n    printf("After deleting 30\\n");\n    printForward();\n    printBackward();\n    printf("\\n");\n\n    insert(60);\n\n    printf("After inserting 60\\n");\n    printForward();\n    printBackward();\n\n    return 0;\n}',
        "c#": 'using System;\nusing System.Text;\n\nclass Node {\n    public int Value;\n    public Node Prev, Next;\n    public Node(int value) { Value = value; }\n}\n\nclass Program {\n    static Node head, tail;\n\n    static void Insert(int value) {\n        Node curr = new Node(value);\n        if (head == null) {\n            head = curr;\n            tail = curr;\n            return;\n        }\n        tail.Next = curr;\n        curr.Prev = tail;\n        tail = curr;\n    }\n\n    static void Remove(int value) {\n        Node curr = head;\n        while (curr != null && curr.Value != value) curr = curr.Next;\n        if (curr == null) return;\n\n        if (curr == head) head = curr.Next;\n        if (curr == tail) tail = curr.Prev;\n        if (curr.Prev != null) curr.Prev.Next = curr.Next;\n        if (curr.Next != null) curr.Next.Prev = curr.Prev;\n    }\n\n    static void PrintForward() {\n        var sb = new StringBuilder("Forward : ");\n        Node curr = head;\n        while (curr != null) {\n            sb.Append(curr.Value);\n            if (curr.Next != null) sb.Append(" <-> ");\n            curr = curr.Next;\n        }\n        Console.WriteLine(sb.ToString());\n    }\n\n    static void PrintBackward() {\n        var sb = new StringBuilder("Backward: ");\n        Node curr = tail;\n        while (curr != null) {\n            sb.Append(curr.Value);\n            if (curr.Prev != null) sb.Append(" <-> ");\n            curr = curr.Prev;\n        }\n        Console.WriteLine(sb.ToString());\n    }\n\n    static void Main() {\n        foreach (int v in new int[] { 10, 20, 30, 40, 50 }) Insert(v);\n\n        Console.WriteLine("Initial List");\n        PrintForward();\n        PrintBackward();\n        Console.WriteLine();\n\n        Remove(30);\n\n        Console.WriteLine("After deleting 30");\n        PrintForward();\n        PrintBackward();\n        Console.WriteLine();\n\n        Insert(60);\n\n        Console.WriteLine("After inserting 60");\n        PrintForward();\n        PrintBackward();\n    }\n}',
        swift:
          'class Node {\n    var value: Int\n    var prev: Node?\n    var next: Node?\n    init(_ value: Int) { self.value = value }\n}\n\nvar head: Node?\nvar tail: Node?\n\nfunc insert(_ value: Int) {\n    let curr = Node(value)\n    guard let currentTail = tail else {\n        head = curr\n        tail = curr\n        return\n    }\n    currentTail.next = curr\n    curr.prev = currentTail\n    tail = curr\n}\n\nfunc remove(_ value: Int) {\n    var curr = head\n    while let node = curr, node.value != value {\n        curr = node.next\n    }\n    guard let target = curr else { return }\n\n    if target === head { head = target.next }\n    if target === tail { tail = target.prev }\n    target.prev?.next = target.next\n    target.next?.prev = target.prev\n}\n\nfunc printForward() {\n    var parts: [String] = []\n    var curr = head\n    while let node = curr {\n        parts.append(String(node.value))\n        curr = node.next\n    }\n    print("Forward : " + parts.joined(separator: " <-> "))\n}\n\nfunc printBackward() {\n    var parts: [String] = []\n    var curr = tail\n    while let node = curr {\n        parts.append(String(node.value))\n        curr = node.prev\n    }\n    print("Backward: " + parts.joined(separator: " <-> "))\n}\n\nfor v in [10, 20, 30, 40, 50] { insert(v) }\n\nprint("Initial List")\nprintForward()\nprintBackward()\nprint()\n\nremove(30)\n\nprint("After deleting 30")\nprintForward()\nprintBackward()\nprint()\n\ninsert(60)\n\nprint("After inserting 60")\nprintForward()\nprintBackward()',
        kotlin:
          'class Node(val value: Int) {\n    var prev: Node? = null\n    var next: Node? = null\n}\n\nvar head: Node? = null\nvar tail: Node? = null\n\nfun insert(value: Int) {\n    val curr = Node(value)\n    val currentTail = tail\n    if (currentTail == null) {\n        head = curr\n        tail = curr\n        return\n    }\n    currentTail.next = curr\n    curr.prev = currentTail\n    tail = curr\n}\n\nfun remove(value: Int) {\n    var curr = head\n    while (curr != null && curr.value != value) curr = curr.next\n    val target = curr ?: return\n\n    if (target === head) head = target.next\n    if (target === tail) tail = target.prev\n    target.prev?.next = target.next\n    target.next?.prev = target.prev\n}\n\nfun printForward() {\n    val parts = mutableListOf<String>()\n    var curr = head\n    while (curr != null) {\n        parts.add(curr.value.toString())\n        curr = curr.next\n    }\n    println("Forward : " + parts.joinToString(" <-> "))\n}\n\nfun printBackward() {\n    val parts = mutableListOf<String>()\n    var curr = tail\n    while (curr != null) {\n        parts.add(curr.value.toString())\n        curr = curr.prev\n    }\n    println("Backward: " + parts.joinToString(" <-> "))\n}\n\nfun main() {\n    for (v in listOf(10, 20, 30, 40, 50)) insert(v)\n\n    println("Initial List")\n    printForward()\n    printBackward()\n    println()\n\n    remove(30)\n\n    println("After deleting 30")\n    printForward()\n    printBackward()\n    println()\n\n    insert(60)\n\n    println("After inserting 60")\n    printForward()\n    printBackward()\n}',
        scala:
          'class Node(val value: Int) {\n  var prev: Node = _\n  var next: Node = _\n}\n\nobject Main extends App {\n  var head: Node = null\n  var tail: Node = null\n\n  def insert(value: Int): Unit = {\n    val curr = new Node(value)\n    if (head == null) {\n      head = curr\n      tail = curr\n      return\n    }\n    tail.next = curr\n    curr.prev = tail\n    tail = curr\n  }\n\n  def remove(value: Int): Unit = {\n    var curr = head\n    while (curr != null && curr.value != value) curr = curr.next\n    if (curr == null) return\n\n    if (curr == head) head = curr.next\n    if (curr == tail) tail = curr.prev\n    if (curr.prev != null) curr.prev.next = curr.next\n    if (curr.next != null) curr.next.prev = curr.prev\n  }\n\n  def printForward(): Unit = {\n    val parts = scala.collection.mutable.ListBuffer[String]()\n    var curr = head\n    while (curr != null) {\n      parts += curr.value.toString\n      curr = curr.next\n    }\n    println("Forward : " + parts.mkString(" <-> "))\n  }\n\n  def printBackward(): Unit = {\n    val parts = scala.collection.mutable.ListBuffer[String]()\n    var curr = tail\n    while (curr != null) {\n      parts += curr.value.toString\n      curr = curr.prev\n    }\n    println("Backward: " + parts.mkString(" <-> "))\n  }\n\n  for (v <- List(10, 20, 30, 40, 50)) insert(v)\n\n  println("Initial List")\n  printForward()\n  printBackward()\n  println()\n\n  remove(30)\n\n  println("After deleting 30")\n  printForward()\n  printBackward()\n  println()\n\n  insert(60)\n\n  println("After inserting 60")\n  printForward()\n  printBackward()\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n\tvalue      int\n\tprev, next *Node\n}\n\nvar head, tail *Node\n\nfunc insert(value int) {\n\tcurr := &Node{value: value}\n\tif head == nil {\n\t\thead = curr\n\t\ttail = curr\n\t\treturn\n\t}\n\ttail.next = curr\n\tcurr.prev = tail\n\ttail = curr\n}\n\nfunc remove(value int) {\n\tcurr := head\n\tfor curr != nil && curr.value != value {\n\t\tcurr = curr.next\n\t}\n\tif curr == nil {\n\t\treturn\n\t}\n\n\tif curr == head {\n\t\thead = curr.next\n\t}\n\tif curr == tail {\n\t\ttail = curr.prev\n\t}\n\tif curr.prev != nil {\n\t\tcurr.prev.next = curr.next\n\t}\n\tif curr.next != nil {\n\t\tcurr.next.prev = curr.prev\n\t}\n}\n\nfunc printForward() {\n\tfmt.Print("Forward : ")\n\tcurr := head\n\tfor curr != nil {\n\t\tfmt.Print(curr.value)\n\t\tif curr.next != nil {\n\t\t\tfmt.Print(" <-> ")\n\t\t}\n\t\tcurr = curr.next\n\t}\n\tfmt.Println()\n}\n\nfunc printBackward() {\n\tfmt.Print("Backward: ")\n\tcurr := tail\n\tfor curr != nil {\n\t\tfmt.Print(curr.value)\n\t\tif curr.prev != nil {\n\t\t\tfmt.Print(" <-> ")\n\t\t}\n\t\tcurr = curr.prev\n\t}\n\tfmt.Println()\n}\n\nfunc main() {\n\tfor _, v := range []int{10, 20, 30, 40, 50} {\n\t\tinsert(v)\n\t}\n\n\tfmt.Println("Initial List")\n\tprintForward()\n\tprintBackward()\n\tfmt.Println()\n\n\tremove(30)\n\n\tfmt.Println("After deleting 30")\n\tprintForward()\n\tprintBackward()\n\tfmt.Println()\n\n\tinsert(60)\n\n\tfmt.Println("After inserting 60")\n\tprintForward()\n\tprintBackward()\n}',
        rust: 'use std::cell::RefCell;\nuse std::rc::{Rc, Weak};\n\n// Same Rc<RefCell<Node>> + Weak<RefCell<Node>> pattern as LRU Cache Design:\n// "next" holds a strong (owning) reference, "prev" holds a weak (non-owning)\n// reference, so the list can be walked in both directions without creating\n// an ownership cycle that would prevent nodes from ever being freed.\nstruct Node {\n    value: i32,\n    prev: Option<Weak<RefCell<Node>>>,\n    next: Option<Rc<RefCell<Node>>>,\n}\n\ntype NodeRef = Rc<RefCell<Node>>;\n\nstruct DoublyLinkedList {\n    head: Option<NodeRef>,\n    tail: Option<NodeRef>,\n}\n\nimpl DoublyLinkedList {\n    fn new() -> Self {\n        DoublyLinkedList { head: None, tail: None }\n    }\n\n    fn insert(&mut self, value: i32) {\n        let node = Rc::new(RefCell::new(Node { value, prev: None, next: None }));\n        match self.tail.take() {\n            None => {\n                self.head = Some(Rc::clone(&node));\n                self.tail = Some(node);\n            }\n            Some(old_tail) => {\n                old_tail.borrow_mut().next = Some(Rc::clone(&node));\n                node.borrow_mut().prev = Some(Rc::downgrade(&old_tail));\n                self.tail = Some(node);\n            }\n        }\n    }\n\n    fn remove(&mut self, value: i32) {\n        let mut curr = self.head.clone();\n        while let Some(node) = curr {\n            if node.borrow().value == value {\n                let prev = node.borrow().prev.clone().and_then(|w| w.upgrade());\n                let next = node.borrow().next.clone();\n\n                match &prev {\n                    Some(p) => p.borrow_mut().next = next.clone(),\n                    None => self.head = next.clone(),\n                }\n                match &next {\n                    Some(n) => n.borrow_mut().prev = prev.clone().map(|p| Rc::downgrade(&p)),\n                    None => self.tail = prev.clone(),\n                }\n                return;\n            }\n            curr = node.borrow().next.clone();\n        }\n    }\n\n    fn print_forward(&self) {\n        let mut parts = Vec::new();\n        let mut curr = self.head.clone();\n        while let Some(node) = curr {\n            parts.push(node.borrow().value.to_string());\n            curr = node.borrow().next.clone();\n        }\n        println!("Forward : {}", parts.join(" <-> "));\n    }\n\n    fn print_backward(&self) {\n        let mut parts = Vec::new();\n        let mut curr = self.tail.clone();\n        while let Some(node) = curr {\n            parts.push(node.borrow().value.to_string());\n            curr = node.borrow().prev.clone().and_then(|w| w.upgrade());\n        }\n        println!("Backward: {}", parts.join(" <-> "));\n    }\n}\n\nfn main() {\n    let mut list = DoublyLinkedList::new();\n\n    for v in [10, 20, 30, 40, 50] {\n        list.insert(v);\n    }\n\n    println!("Initial List");\n    list.print_forward();\n    list.print_backward();\n    println!();\n\n    list.remove(30);\n\n    println!("After deleting 30");\n    list.print_forward();\n    list.print_backward();\n    println!();\n\n    list.insert(60);\n\n    println!("After inserting 60");\n    list.print_forward();\n    list.print_backward();\n}',
      },
    },
    {
      name: "LRU Cache Design",
      href: "/algorithms/linked_lists/lru-cache",
      type: "Hard",
      related: [
        {
          name: "LFU Cache Design",
          href: "/algorithms/hash_maps/lfu-cache",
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
          name: "Double-ended Queue (Deque)",
          href: "/algorithms/queues/deque",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "LRU Cache Design",
        },
        {
          tag: "p",
          text: "A Least Recently Used (LRU) Cache is a fixed-capacity key-value store that, when full, evicts the entry that hasn't been accessed for the longest time to make room for a new one. It's one of the most common 'design a data structure' interview questions precisely because the obvious approaches (a plain array, a plain linked list, a plain hash map) each fail to deliver O(1) on both get and put — the elegant solution requires COMBINING two structures.",
        },
        {
          tag: "p",
          text: "The combination is a hash map (for O(1) key lookup) plus a doubly linked list (for O(1) reordering and eviction). The hash map stores key → node pointer, letting you jump directly to any node without traversal. The doubly linked list maintains usage-recency order, with the most-recently-used node kept at one end and the least-recently-used at the other, ready for instant eviction.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Designing a bounded in-memory cache with a real eviction policy (database query caches, web browser caches, CDN edge caches)",
            "Any 'design a data structure supporting O(1) X, O(1) Y' interview question — the hash-map-plus-linked-list combination is the canonical template for many such problems (LFU cache uses a similar idea with an extra frequency dimension)",
            "Operating system page-replacement algorithms historically use LRU-style eviction (or approximations of it) to decide which memory page to swap out",
            "Any scenario needing both fast lookup AND fast reordering/recency tracking — neither a hash map nor a linked list alone provides both",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Why not just a hash map plus a plain array sorted by recency? Because reordering an array on every access requires shifting elements — O(n). The doubly linked list is what makes moving a node to the front (or back) genuinely O(1), with no shifting required.",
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
            text: "Both get and put always perform a fixed, small number of pointer operations and a single hash map lookup, regardless of cache contents — there's no notion of a 'luckier' input producing faster results, since the operations are structurally constant-time.",
          },
          {
            tag: "ul",
            items: [
              "get: one hash map lookup (O(1) average) + unlink and re-insert the node at the front of the list (O(1) pointer rewiring)",
              "put: one hash map lookup/insert + possibly evict the tail node + insert new node at the front — all O(1) pointer operations",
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
            text: "Both operations rely on hash map average-case O(1) lookup (assuming a reasonable hash function and load factor) combined with strictly O(1) doubly-linked-list pointer rewiring — there's no scenario where the cache's current size or access pattern changes this.",
          },
          {
            tag: "ul",
            items: [
              "Hash map get/insert/delete: O(1) average",
              "Doubly linked list unlink + re-link at front/back: O(1), since both operations are local to a node and its immediate neighbors, given a direct node reference from the hash map",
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
            text: "The only way this degrades is via hash map collisions — a pathologically bad hash function or adversarial key set could push hash map operations to O(n) in the absolute worst case, though this is not characteristic of normal use with a well-implemented hash function.",
          },
          {
            tag: "ul",
            items: [
              "Hash map worst case (excessive collisions): O(n) per operation",
              "Doubly linked list portion remains strictly O(1) regardless of input, since pointer rewiring never depends on list length",
              "In practice, with a good hash function, O(1) is the expected and reliably observed behaviour — this worst case is a pathological edge case, not typical behaviour",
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
            text: "The cache stores at most 'capacity' entries by design, requiring space proportional to the cache's configured capacity for both the hash map entries and the linked list nodes.",
          },
          {
            tag: "ul",
            items: [
              "Hash map: up to capacity key → node-pointer entries — O(n)",
              "Doubly linked list: up to capacity nodes — O(n)",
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
            text: "Space usage is bounded by the fixed cache capacity, which is a configuration parameter, not something that grows unpredictably with access patterns.",
          },
          {
            tag: "ul",
            items: [
              "Both structures stay capped at O(n), where n is the configured capacity, regardless of how many get/put operations are performed over the cache's lifetime",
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
            text: "No access pattern increases space beyond the fixed capacity — eviction guarantees the cache never grows past its configured size limit, even under continuous insertion of new keys.",
          },
          {
            tag: "ul",
            items: [
              "Hash map + doubly linked list: O(n) combined, where n is the capacity (a hard upper bound enforced by the eviction policy)",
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
          text: "Using a doubly linked list with dummy head/tail sentinels, keeping most-recently-used near the head:",
        },
        {
          tag: "code",
          language: "text",
          text: "class LRUCache:\n    capacity ← given\n    map ← empty hash map (key → node)\n    head ← new dummy Node()          // sentinel: most-recent side\n    tail ← new dummy Node()          // sentinel: least-recent side\n    head.next ← tail\n    tail.prev ← head\n\n    function get(key):\n        if key not in map: return −1\n        node ← map[key]\n        remove(node)\n        insertAtFront(node)          // mark as just-used\n        return node.value\n\n    function put(key, value):\n        if key in map:\n            node ← map[key]\n            node.value ← value\n            remove(node)\n            insertAtFront(node)\n        else:\n            if size(map) == capacity:\n                lru ← tail.prev\n                remove(lru)\n                delete map[lru.key]\n            newNode ← new Node(key, value)\n            map[key] ← newNode\n            insertAtFront(newNode)\n\n    function remove(node):\n        node.prev.next ← node.next\n        node.next.prev ← node.prev\n\n    function insertAtFront(node):\n        node.next ← head.next\n        node.prev ← head\n        head.next.prev ← node\n        head.next ← node",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a doubly linked list with two dummy sentinel nodes (head and tail) so every real node always has both a real prev and next neighbor — eliminating null-checks for the 'first' or 'last' real node.",
            "On get(key): look up the node via the hash map in O(1). If found, unlink it from its current position and re-insert it right after the head sentinel (marking it as most-recently-used), then return its value.",
            "On put(key, value): if the key already exists, update its value and move it to the front (same recency-marking logic as get).",
            "If the key is new and the cache is at capacity, evict the node just before the tail sentinel (the actual least-recently-used real node) — remove it from both the linked list and the hash map.",
            "Insert the new node at the front of the list and record it in the hash map.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: the doubly linked list is always ordered from most-recently-used (right after head) to least-recently-used (right before tail). Every get or put that touches an existing key unlinks and re-inserts it at the front, correctly re-establishing it as most-recently-used — and since unlink/re-link only touches the node's immediate neighbors (O(1) pointer rewiring, made possible because the hash map gives a direct node reference, avoiding any traversal), the recency ordering invariant is preserved on every operation. When eviction is needed, the node just before tail is, by the maintained invariant, guaranteed to be the genuinely least-recently-used entry in the entire cache.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <unordered_map>\nusing namespace std;\n\nstruct Node {\n    int key;\n    int value;\n    Node* prev;\n    Node* next;\n\n    Node(int k, int v) {\n        key = k;\n        value = v;\n        prev = nullptr;\n        next = nullptr;\n    }\n};\n\nNode* head;\nNode* tail;\n\nunordered_map<int, Node*> cache_map;\n\nint capacity = 3;\nint count = 0;\n\n// Remove a node from the list\nvoid removeNode(Node* curr) {\n\n    curr->prev->next = curr->next;\n    curr->next->prev = curr->prev;\n}\n\n// Insert node right after head\nvoid insertFront(Node* curr) {\n\n    curr->next = head->next;\n    curr->prev = head;\n\n    head->next->prev = curr;\n    head->next = curr;\n}\n\n// Get value\nint get(int key) {\n\n    if (cache_map.find(key) == cache_map.end())\n        return -1;\n\n    Node* curr = cache_map[key];\n\n    removeNode(curr);\n    insertFront(curr);\n\n    return curr->value;\n}\n\n// Put key-value pair\nvoid put(int key, int value) {\n\n    // Key already exists\n    if (cache_map.find(key) != cache_map.end()) {\n\n        Node* curr = cache_map[key];\n\n        curr->value = value;\n\n        removeNode(curr);\n        insertFront(curr);\n\n        return;\n    }\n\n    // Cache full\n    if (count == capacity) {\n\n        Node* curr = tail->prev;\n\n        removeNode(curr);\n\n        cache_map.erase(curr->key);\n\n        delete curr;\n\n        count--;\n    }\n\n    // Insert new node\n    Node* curr = new Node(key, value);\n\n    insertFront(curr);\n\n    cache_map[key] = curr;\n\n    count++;\n}\n\n// Print cache\nvoid printCache() {\n\n    Node* curr = head->next;\n\n    cout << "Cache: ";\n\n    while (curr != tail) {\n\n        cout << "(" << curr->key << "," << curr->value << ")";\n\n        if (curr->next != tail)\n            cout << " <-> ";\n\n        curr = curr->next;\n    }\n\n    cout << endl;\n}\n\nint main() {\n\n    head = new Node(-1, -1);\n    tail = new Node(-1, -1);\n\n    head->next = tail;\n    tail->prev = head;\n\n    put(1, 10);\n    put(2, 20);\n    put(3, 30);\n\n    printCache();\n\n    cout << "get(2) = " << get(2) << endl;\n\n    printCache();\n\n    put(4, 40);\n\n    printCache();\n\n    cout << "get(1) = " << get(1) << endl;\n\n    printCache();\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, key, value):\n        self.key = key\n        self.value = value\n        self.prev = None\n        self.next = None\n\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.count = 0\n        self.cache_map = {}\n        # Sentinels: head (most-recent side) and tail (least-recent side)\n        self.head = Node(-1, -1)\n        self.tail = Node(-1, -1)\n        self.head.next = self.tail\n        self.tail.prev = self.head\n\n    def _remove_node(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert_front(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key):\n        if key not in self.cache_map:\n            return -1\n        node = self.cache_map[key]\n        self._remove_node(node)\n        self._insert_front(node)\n        return node.value\n\n    def put(self, key, value):\n        if key in self.cache_map:\n            node = self.cache_map[key]\n            node.value = value\n            self._remove_node(node)\n            self._insert_front(node)\n            return\n\n        if self.count == self.capacity:\n            lru = self.tail.prev\n            self._remove_node(lru)\n            del self.cache_map[lru.key]\n            self.count -= 1\n\n        node = Node(key, value)\n        self._insert_front(node)\n        self.cache_map[key] = node\n        self.count += 1\n\n    def print_cache(self):\n        curr = self.head.next\n        parts = []\n        while curr is not self.tail:\n            parts.append(f"({curr.key},{curr.value})")\n            curr = curr.next\n        print("Cache:", " <-> ".join(parts))\n\n\nif __name__ == "__main__":\n    cache = LRUCache(3)\n\n    cache.put(1, 10)\n    cache.put(2, 20)\n    cache.put(3, 30)\n    cache.print_cache()\n\n    print(f"get(2) = {cache.get(2)}")\n    cache.print_cache()\n\n    cache.put(4, 40)\n    cache.print_cache()\n\n    print(f"get(1) = {cache.get(1)}")\n    cache.print_cache()',
        java: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    static class Node {\n        int key, value;\n        Node prev, next;\n        Node(int key, int value) {\n            this.key = key;\n            this.value = value;\n        }\n    }\n\n    static Node head, tail;\n    static Map<Integer, Node> cacheMap = new HashMap<>();\n    static int capacity = 3;\n    static int count = 0;\n\n    static void removeNode(Node curr) {\n        curr.prev.next = curr.next;\n        curr.next.prev = curr.prev;\n    }\n\n    static void insertFront(Node curr) {\n        curr.next = head.next;\n        curr.prev = head;\n        head.next.prev = curr;\n        head.next = curr;\n    }\n\n    static int get(int key) {\n        if (!cacheMap.containsKey(key)) return -1;\n        Node curr = cacheMap.get(key);\n        removeNode(curr);\n        insertFront(curr);\n        return curr.value;\n    }\n\n    static void put(int key, int value) {\n        if (cacheMap.containsKey(key)) {\n            Node curr = cacheMap.get(key);\n            curr.value = value;\n            removeNode(curr);\n            insertFront(curr);\n            return;\n        }\n\n        if (count == capacity) {\n            Node curr = tail.prev;\n            removeNode(curr);\n            cacheMap.remove(curr.key);\n            count--;\n        }\n\n        Node curr = new Node(key, value);\n        insertFront(curr);\n        cacheMap.put(key, curr);\n        count++;\n    }\n\n    static void printCache() {\n        Node curr = head.next;\n        StringBuilder sb = new StringBuilder("Cache: ");\n        while (curr != tail) {\n            sb.append("(").append(curr.key).append(",").append(curr.value).append(")");\n            if (curr.next != tail) sb.append(" <-> ");\n            curr = curr.next;\n        }\n        System.out.println(sb);\n    }\n\n    public static void main(String[] args) {\n        head = new Node(-1, -1);\n        tail = new Node(-1, -1);\n        head.next = tail;\n        tail.prev = head;\n\n        put(1, 10);\n        put(2, 20);\n        put(3, 30);\n        printCache();\n\n        System.out.println("get(2) = " + get(2));\n        printCache();\n\n        put(4, 40);\n        printCache();\n\n        System.out.println("get(1) = " + get(1));\n        printCache();\n    }\n}',
        js: 'class Node {\n    constructor(key, value) {\n        this.key = key;\n        this.value = value;\n        this.prev = null;\n        this.next = null;\n    }\n}\n\nclass LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.count = 0;\n        this.cacheMap = new Map();\n        this.head = new Node(-1, -1);\n        this.tail = new Node(-1, -1);\n        this.head.next = this.tail;\n        this.tail.prev = this.head;\n    }\n\n    removeNode(curr) {\n        curr.prev.next = curr.next;\n        curr.next.prev = curr.prev;\n    }\n\n    insertFront(curr) {\n        curr.next = this.head.next;\n        curr.prev = this.head;\n        this.head.next.prev = curr;\n        this.head.next = curr;\n    }\n\n    get(key) {\n        if (!this.cacheMap.has(key)) return -1;\n        const curr = this.cacheMap.get(key);\n        this.removeNode(curr);\n        this.insertFront(curr);\n        return curr.value;\n    }\n\n    put(key, value) {\n        if (this.cacheMap.has(key)) {\n            const curr = this.cacheMap.get(key);\n            curr.value = value;\n            this.removeNode(curr);\n            this.insertFront(curr);\n            return;\n        }\n\n        if (this.count === this.capacity) {\n            const curr = this.tail.prev;\n            this.removeNode(curr);\n            this.cacheMap.delete(curr.key);\n            this.count--;\n        }\n\n        const curr = new Node(key, value);\n        this.insertFront(curr);\n        this.cacheMap.set(key, curr);\n        this.count++;\n    }\n\n    printCache() {\n        let curr = this.head.next;\n        const parts = [];\n        while (curr !== this.tail) {\n            parts.push(`(${curr.key},${curr.value})`);\n            curr = curr.next;\n        }\n        console.log("Cache:", parts.join(" <-> "));\n    }\n}\n\nconst cache = new LRUCache(3);\n\ncache.put(1, 10);\ncache.put(2, 20);\ncache.put(3, 30);\ncache.printCache();\n\nconsole.log("get(2) =", cache.get(2));\ncache.printCache();\n\ncache.put(4, 40);\ncache.printCache();\n\nconsole.log("get(1) =", cache.get(1));\ncache.printCache();',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int key;\n    int value;\n    struct Node* prev;\n    struct Node* next;\n} Node;\n\nNode* head;\nNode* tail;\n\n#define CAPACITY 3\nNode* cacheMap[1000]; // simple direct-mapped table keyed by small int keys\nint count = 0;\n\nNode* newNode(int key, int value) {\n    Node* n = (Node*)malloc(sizeof(Node));\n    n->key = key;\n    n->value = value;\n    n->prev = NULL;\n    n->next = NULL;\n    return n;\n}\n\nvoid removeNode(Node* curr) {\n    curr->prev->next = curr->next;\n    curr->next->prev = curr->prev;\n}\n\nvoid insertFront(Node* curr) {\n    curr->next = head->next;\n    curr->prev = head;\n    head->next->prev = curr;\n    head->next = curr;\n}\n\nint get(int key) {\n    Node* curr = cacheMap[key];\n    if (curr == NULL) return -1;\n    removeNode(curr);\n    insertFront(curr);\n    return curr->value;\n}\n\nvoid put(int key, int value) {\n    Node* existing = cacheMap[key];\n    if (existing != NULL) {\n        existing->value = value;\n        removeNode(existing);\n        insertFront(existing);\n        return;\n    }\n\n    if (count == CAPACITY) {\n        Node* lru = tail->prev;\n        removeNode(lru);\n        cacheMap[lru->key] = NULL;\n        free(lru);\n        count--;\n    }\n\n    Node* curr = newNode(key, value);\n    insertFront(curr);\n    cacheMap[key] = curr;\n    count++;\n}\n\nvoid printCache() {\n    Node* curr = head->next;\n    printf("Cache: ");\n    while (curr != tail) {\n        printf("(%d,%d)", curr->key, curr->value);\n        if (curr->next != tail) printf(" <-> ");\n        curr = curr->next;\n    }\n    printf("\\n");\n}\n\nint main() {\n    for (int i = 0; i < 1000; i++) cacheMap[i] = NULL;\n\n    head = newNode(-1, -1);\n    tail = newNode(-1, -1);\n    head->next = tail;\n    tail->prev = head;\n\n    put(1, 10);\n    put(2, 20);\n    put(3, 30);\n    printCache();\n\n    printf("get(2) = %d\\n", get(2));\n    printCache();\n\n    put(4, 40);\n    printCache();\n\n    printf("get(1) = %d\\n", get(1));\n    printCache();\n\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Node {\n    public int Key, Value;\n    public Node Prev, Next;\n    public Node(int key, int value) {\n        Key = key;\n        Value = value;\n    }\n}\n\nclass LRUCache {\n    private readonly int capacity;\n    private int count;\n    private readonly Dictionary<int, Node> cacheMap = new Dictionary<int, Node>();\n    private readonly Node head = new Node(-1, -1);\n    private readonly Node tail = new Node(-1, -1);\n\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n        head.Next = tail;\n        tail.Prev = head;\n    }\n\n    private void RemoveNode(Node curr) {\n        curr.Prev.Next = curr.Next;\n        curr.Next.Prev = curr.Prev;\n    }\n\n    private void InsertFront(Node curr) {\n        curr.Next = head.Next;\n        curr.Prev = head;\n        head.Next.Prev = curr;\n        head.Next = curr;\n    }\n\n    public int Get(int key) {\n        if (!cacheMap.ContainsKey(key)) return -1;\n        Node curr = cacheMap[key];\n        RemoveNode(curr);\n        InsertFront(curr);\n        return curr.Value;\n    }\n\n    public void Put(int key, int value) {\n        if (cacheMap.ContainsKey(key)) {\n            Node curr = cacheMap[key];\n            curr.Value = value;\n            RemoveNode(curr);\n            InsertFront(curr);\n            return;\n        }\n\n        if (count == capacity) {\n            Node lru = tail.Prev;\n            RemoveNode(lru);\n            cacheMap.Remove(lru.Key);\n            count--;\n        }\n\n        Node node = new Node(key, value);\n        InsertFront(node);\n        cacheMap[key] = node;\n        count++;\n    }\n\n    public void PrintCache() {\n        Node curr = head.Next;\n        var parts = new List<string>();\n        while (curr != tail) {\n            parts.Add($"({curr.Key},{curr.Value})");\n            curr = curr.Next;\n        }\n        Console.WriteLine("Cache: " + string.Join(" <-> ", parts));\n    }\n}\n\nclass Program {\n    static void Main() {\n        var cache = new LRUCache(3);\n\n        cache.Put(1, 10);\n        cache.Put(2, 20);\n        cache.Put(3, 30);\n        cache.PrintCache();\n\n        Console.WriteLine($"get(2) = {cache.Get(2)}");\n        cache.PrintCache();\n\n        cache.Put(4, 40);\n        cache.PrintCache();\n\n        Console.WriteLine($"get(1) = {cache.Get(1)}");\n        cache.PrintCache();\n    }\n}',
        swift:
          'class Node {\n    var key: Int\n    var value: Int\n    var prev: Node?\n    var next: Node?\n    init(_ key: Int, _ value: Int) {\n        self.key = key\n        self.value = value\n    }\n}\n\nclass LRUCache {\n    private let capacity: Int\n    private var count = 0\n    private var cacheMap: [Int: Node] = [:]\n    private let head = Node(-1, -1)\n    private let tail = Node(-1, -1)\n\n    init(_ capacity: Int) {\n        self.capacity = capacity\n        head.next = tail\n        tail.prev = head\n    }\n\n    private func removeNode(_ curr: Node) {\n        curr.prev?.next = curr.next\n        curr.next?.prev = curr.prev\n    }\n\n    private func insertFront(_ curr: Node) {\n        curr.next = head.next\n        curr.prev = head\n        head.next?.prev = curr\n        head.next = curr\n    }\n\n    func get(_ key: Int) -> Int {\n        guard let curr = cacheMap[key] else { return -1 }\n        removeNode(curr)\n        insertFront(curr)\n        return curr.value\n    }\n\n    func put(_ key: Int, _ value: Int) {\n        if let curr = cacheMap[key] {\n            curr.value = value\n            removeNode(curr)\n            insertFront(curr)\n            return\n        }\n\n        if count == capacity {\n            if let lru = tail.prev {\n                removeNode(lru)\n                cacheMap.removeValue(forKey: lru.key)\n                count -= 1\n            }\n        }\n\n        let node = Node(key, value)\n        insertFront(node)\n        cacheMap[key] = node\n        count += 1\n    }\n\n    func printCache() {\n        var curr = head.next\n        var parts: [String] = []\n        while let node = curr, node !== tail {\n            parts.append("(\\(node.key),\\(node.value))")\n            curr = node.next\n        }\n        print("Cache: " + parts.joined(separator: " <-> "))\n    }\n}\n\nlet cache = LRUCache(3)\n\ncache.put(1, 10)\ncache.put(2, 20)\ncache.put(3, 30)\ncache.printCache()\n\nprint("get(2) = \\(cache.get(2))")\ncache.printCache()\n\ncache.put(4, 40)\ncache.printCache()\n\nprint("get(1) = \\(cache.get(1))")\ncache.printCache()',
        kotlin:
          'class Node(val key: Int, var value: Int) {\n    var prev: Node? = null\n    var next: Node? = null\n}\n\nclass LRUCache(private val capacity: Int) {\n    private var count = 0\n    private val cacheMap = HashMap<Int, Node>()\n    private val head = Node(-1, -1)\n    private val tail = Node(-1, -1)\n\n    init {\n        head.next = tail\n        tail.prev = head\n    }\n\n    private fun removeNode(curr: Node) {\n        curr.prev?.next = curr.next\n        curr.next?.prev = curr.prev\n    }\n\n    private fun insertFront(curr: Node) {\n        curr.next = head.next\n        curr.prev = head\n        head.next?.prev = curr\n        head.next = curr\n    }\n\n    fun get(key: Int): Int {\n        val curr = cacheMap[key] ?: return -1\n        removeNode(curr)\n        insertFront(curr)\n        return curr.value\n    }\n\n    fun put(key: Int, value: Int) {\n        cacheMap[key]?.let { curr ->\n            curr.value = value\n            removeNode(curr)\n            insertFront(curr)\n            return\n        }\n\n        if (count == capacity) {\n            val lru = tail.prev!!\n            removeNode(lru)\n            cacheMap.remove(lru.key)\n            count--\n        }\n\n        val node = Node(key, value)\n        insertFront(node)\n        cacheMap[key] = node\n        count++\n    }\n\n    fun printCache() {\n        var curr = head.next\n        val parts = mutableListOf<String>()\n        while (curr != null && curr !== tail) {\n            parts.add("(${curr.key},${curr.value})")\n            curr = curr.next\n        }\n        println("Cache: " + parts.joinToString(" <-> "))\n    }\n}\n\nfun main() {\n    val cache = LRUCache(3)\n\n    cache.put(1, 10)\n    cache.put(2, 20)\n    cache.put(3, 30)\n    cache.printCache()\n\n    println("get(2) = ${cache.get(2)}")\n    cache.printCache()\n\n    cache.put(4, 40)\n    cache.printCache()\n\n    println("get(1) = ${cache.get(1)}")\n    cache.printCache()\n}',
        scala:
          'import scala.collection.mutable\n\nclass Node(val key: Int, var value: Int) {\n  var prev: Node = _\n  var next: Node = _\n}\n\nclass LRUCache(capacity: Int) {\n  private var count = 0\n  private val cacheMap = mutable.HashMap[Int, Node]()\n  private val head = new Node(-1, -1)\n  private val tail = new Node(-1, -1)\n  head.next = tail\n  tail.prev = head\n\n  private def removeNode(curr: Node): Unit = {\n    curr.prev.next = curr.next\n    curr.next.prev = curr.prev\n  }\n\n  private def insertFront(curr: Node): Unit = {\n    curr.next = head.next\n    curr.prev = head\n    head.next.prev = curr\n    head.next = curr\n  }\n\n  def get(key: Int): Int = {\n    cacheMap.get(key) match {\n      case None => -1\n      case Some(curr) =>\n        removeNode(curr)\n        insertFront(curr)\n        curr.value\n    }\n  }\n\n  def put(key: Int, value: Int): Unit = {\n    cacheMap.get(key) match {\n      case Some(curr) =>\n        curr.value = value\n        removeNode(curr)\n        insertFront(curr)\n      case None =>\n        if (count == capacity) {\n          val lru = tail.prev\n          removeNode(lru)\n          cacheMap.remove(lru.key)\n          count -= 1\n        }\n        val node = new Node(key, value)\n        insertFront(node)\n        cacheMap(key) = node\n        count += 1\n    }\n  }\n\n  def printCache(): Unit = {\n    var curr = head.next\n    val parts = mutable.ListBuffer[String]()\n    while (curr != tail) {\n      parts += s"(${curr.key},${curr.value})"\n      curr = curr.next\n    }\n    println("Cache: " + parts.mkString(" <-> "))\n  }\n}\n\nobject Main extends App {\n  val cache = new LRUCache(3)\n\n  cache.put(1, 10)\n  cache.put(2, 20)\n  cache.put(3, 30)\n  cache.printCache()\n\n  println(s"get(2) = ${cache.get(2)}")\n  cache.printCache()\n\n  cache.put(4, 40)\n  cache.printCache()\n\n  println(s"get(1) = ${cache.get(1)}")\n  cache.printCache()\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n\tkey, value int\n\tprev, next *Node\n}\n\ntype LRUCache struct {\n\tcapacity int\n\tcount    int\n\tcacheMap map[int]*Node\n\thead     *Node\n\ttail     *Node\n}\n\nfunc NewLRUCache(capacity int) *LRUCache {\n\thead := &Node{key: -1, value: -1}\n\ttail := &Node{key: -1, value: -1}\n\thead.next = tail\n\ttail.prev = head\n\treturn &LRUCache{\n\t\tcapacity: capacity,\n\t\tcacheMap: make(map[int]*Node),\n\t\thead:     head,\n\t\ttail:     tail,\n\t}\n}\n\nfunc (c *LRUCache) removeNode(curr *Node) {\n\tcurr.prev.next = curr.next\n\tcurr.next.prev = curr.prev\n}\n\nfunc (c *LRUCache) insertFront(curr *Node) {\n\tcurr.next = c.head.next\n\tcurr.prev = c.head\n\tc.head.next.prev = curr\n\tc.head.next = curr\n}\n\nfunc (c *LRUCache) Get(key int) int {\n\tcurr, ok := c.cacheMap[key]\n\tif !ok {\n\t\treturn -1\n\t}\n\tc.removeNode(curr)\n\tc.insertFront(curr)\n\treturn curr.value\n}\n\nfunc (c *LRUCache) Put(key, value int) {\n\tif curr, ok := c.cacheMap[key]; ok {\n\t\tcurr.value = value\n\t\tc.removeNode(curr)\n\t\tc.insertFront(curr)\n\t\treturn\n\t}\n\n\tif c.count == c.capacity {\n\t\tlru := c.tail.prev\n\t\tc.removeNode(lru)\n\t\tdelete(c.cacheMap, lru.key)\n\t\tc.count--\n\t}\n\n\tnode := &Node{key: key, value: value}\n\tc.insertFront(node)\n\tc.cacheMap[key] = node\n\tc.count++\n}\n\nfunc (c *LRUCache) PrintCache() {\n\tcurr := c.head.next\n\tfmt.Print("Cache: ")\n\tfor curr != c.tail {\n\t\tfmt.Printf("(%d,%d)", curr.key, curr.value)\n\t\tif curr.next != c.tail {\n\t\t\tfmt.Print(" <-> ")\n\t\t}\n\t\tcurr = curr.next\n\t}\n\tfmt.Println()\n}\n\nfunc main() {\n\tcache := NewLRUCache(3)\n\n\tcache.Put(1, 10)\n\tcache.Put(2, 20)\n\tcache.Put(3, 30)\n\tcache.PrintCache()\n\n\tfmt.Println("get(2) =", cache.Get(2))\n\tcache.PrintCache()\n\n\tcache.Put(4, 40)\n\tcache.PrintCache()\n\n\tfmt.Println("get(1) =", cache.Get(1))\n\tcache.PrintCache()\n}',
        rust: 'use std::cell::RefCell;\nuse std::collections::HashMap;\nuse std::rc::{Rc, Weak};\n\n// Doubly linked lists with real cycles between owners are notoriously awkward in\n// safe Rust, since Box<T> cannot express "two owners" and raw pointers give up\n// Rust\'s safety guarantees. The idiomatic fix is Rc<RefCell<Node>> for the strong\n// "next" pointers and Weak<RefCell<Node>> for the "prev" back-pointers, which\n// avoids reference cycles that would otherwise leak memory.\nstruct Node {\n    key: i32,\n    value: i32,\n    prev: Option<Weak<RefCell<Node>>>,\n    next: Option<Rc<RefCell<Node>>>,\n}\n\ntype NodeRef = Rc<RefCell<Node>>;\n\nstruct LRUCache {\n    capacity: usize,\n    count: usize,\n    cache_map: HashMap<i32, NodeRef>,\n    head: NodeRef,\n    tail: NodeRef,\n}\n\nimpl LRUCache {\n    fn new(capacity: usize) -> Self {\n        let head = Rc::new(RefCell::new(Node { key: -1, value: -1, prev: None, next: None }));\n        let tail = Rc::new(RefCell::new(Node { key: -1, value: -1, prev: None, next: None }));\n        head.borrow_mut().next = Some(Rc::clone(&tail));\n        tail.borrow_mut().prev = Some(Rc::downgrade(&head));\n        LRUCache { capacity, count: 0, cache_map: HashMap::new(), head, tail }\n    }\n\n    fn remove_node(&self, node: &NodeRef) {\n        let prev = node.borrow().prev.clone().unwrap().upgrade().unwrap();\n        let next = node.borrow().next.clone().unwrap();\n        prev.borrow_mut().next = Some(Rc::clone(&next));\n        next.borrow_mut().prev = Some(Rc::downgrade(&prev));\n    }\n\n    fn insert_front(&self, node: &NodeRef) {\n        let old_first = self.head.borrow().next.clone().unwrap();\n        node.borrow_mut().next = Some(Rc::clone(&old_first));\n        node.borrow_mut().prev = Some(Rc::downgrade(&self.head));\n        old_first.borrow_mut().prev = Some(Rc::downgrade(node));\n        self.head.borrow_mut().next = Some(Rc::clone(node));\n    }\n\n    fn get(&self, key: i32) -> i32 {\n        match self.cache_map.get(&key) {\n            None => -1,\n            Some(node) => {\n                let node = Rc::clone(node);\n                self.remove_node(&node);\n                self.insert_front(&node);\n                node.borrow().value\n            }\n        }\n    }\n\n    fn put(&mut self, key: i32, value: i32) {\n        if let Some(existing) = self.cache_map.get(&key) {\n            let node = Rc::clone(existing);\n            node.borrow_mut().value = value;\n            self.remove_node(&node);\n            self.insert_front(&node);\n            return;\n        }\n\n        if self.count == self.capacity {\n            let lru = self.tail.borrow().prev.clone().unwrap().upgrade().unwrap();\n            self.remove_node(&lru);\n            self.cache_map.remove(&lru.borrow().key);\n            self.count -= 1;\n        }\n\n        let node = Rc::new(RefCell::new(Node { key, value, prev: None, next: None }));\n        self.insert_front(&node);\n        self.cache_map.insert(key, node);\n        self.count += 1;\n    }\n\n    fn print_cache(&self) {\n        let mut parts = Vec::new();\n        let mut curr = self.head.borrow().next.clone().unwrap();\n        while !Rc::ptr_eq(&curr, &self.tail) {\n            let (k, v) = { let c = curr.borrow(); (c.key, c.value) };\n            parts.push(format!("({},{})", k, v));\n            let next = curr.borrow().next.clone().unwrap();\n            curr = next;\n        }\n        println!("Cache: {}", parts.join(" <-> "));\n    }\n}\n\nfn main() {\n    let mut cache = LRUCache::new(3);\n\n    cache.put(1, 10);\n    cache.put(2, 20);\n    cache.put(3, 30);\n    cache.print_cache();\n\n    println!("get(2) = {}", cache.get(2));\n    cache.print_cache();\n\n    cache.put(4, 40);\n    cache.print_cache();\n\n    println!("get(1) = {}", cache.get(1));\n    cache.print_cache();\n}',
      },
    },
  ],
  desc: "Reversal, cycle detection, merge, Floyd's",
  complexity: "O(n)",
  featured: true,
};

export default LINKED_LISTS_SECTION;

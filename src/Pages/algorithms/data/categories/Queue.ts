const QUEUES_SECTION = {
  name: "Queues",
  href: "/algorithms/queues",
  iconId: "Queue",
  hoverIconId: "Queue",
  about: [
    {
      tag: "h1",
      text: "Queues",
    },
    {
      tag: "p",
      text: "A queue is a coffee-shop line: whoever arrives first gets served first—First-In, First-Out (FIFO). New items join at the back (enqueue) and leave from the front (dequeue). That fairness makes queues the natural backbone of Breadth-First Search, print spoolers, request buffers, and OS task schedulers.",
    },
    {
      tag: "p",
      text: "The main engineering trap is using a naive array where removing the front forces every other element to shift left in O(n). Circular buffers (wrapping indices with modulo) and linked lists eliminate that shift for true O(1) operations. Extend the idea to allow O(1) push/pop at BOTH ends (a Deque), keep it sorted, and you get the Monotonic Deque—the key to O(n) Sliding Window Maximum.",
    },
    {
      tag: "h2",
      text: "Queues roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Queue Implementation](/algorithms/queues/implementation)",
          "Easy",
          "Support O(1) FIFO enqueue and dequeue without O(n) array shifting",
          "O(1)",
          "O(n)",
        ],
        [
          "[Circular Queue (Linked List)](/algorithms/queues/circular-linked-list)",
          "Medium",
          "Reuse fixed capacity via wrap-around links so head and tail meet seamlessly",
          "O(1)",
          "O(n)",
        ],
        [
          "[Double-ended Queue (Deque)](/algorithms/queues/deque)",
          "Medium",
          "Allow O(1) insertion and removal at both front and back ends",
          "O(1)",
          "O(n)",
        ],
        [
          "[Sliding Window Maximum](/algorithms/queues/sliding-window-max)",
          "Hard",
          "Keep a monotonic decreasing deque of indices to read each window's max in O(1)",
          "O(n)",
          "O(k)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "If you need O(1) push/pop from both ends or need to evict outdated candidates from the front of a sliding window, upgrade from a plain queue to a Deque.",
    },
  ],
  items: [
    {
      name: "Queue Implementation",
      href: "/algorithms/queues/implementation",
      type: "Easy",
      related: [
        {
          name: "Circular Queue (Linked List)",
          href: "/algorithms/queues/circular-linked-list",
        },
        {
          name: "Double-ended Queue (Deque)",
          href: "/algorithms/queues/deque",
        },
        {
          name: "Breadth-First Search (BFS)",
          href: "/algorithms/graphs/bfs",
        },
        {
          name: "Tree Traversals",
          href: "/algorithms/trees/traversals",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Queue Implementation",
        },
        {
          tag: "p",
          text: "Implementing a queue from scratch requires achieving true O(1) enqueue and dequeue operations. The naive approach—using a standard dynamic array and shifting every remaining element left after popping the front—results in an unacceptable O(n) dequeue cost. To bypass this, engineers rely on two primary structural paradigms: a pointer-based Singly Linked List, or an index-based Circular Buffer.",
        },
        {
          tag: "p",
          text: "The linked-list approach is structurally robust and conceptually elegant. By maintaining persistent pointers to both the front (head) and the back (tail) of the list, elements can be appended to the tail and severed from the head without ever traversing the intermediate nodes. This guarantees strict O(1) performance and allows the queue to grow infinitely (bounded only by heap memory), at the cost of slight memory fragmentation and pointer overhead.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "You need to implement the queue ADT from primitives (a common requirement in system-level C/C++ or technical interviews).",
            "You are building a Breadth-First Search (BFS) algorithm; the queue naturally dictates the level-by-layer exploration order.",
            "Designing producer-consumer pipelines, message brokers, or asynchronous task schedulers where strict First-In-First-Out (FIFO) fairness is mandatory.",
            "When maximum throughput is required and you must avoid the periodic O(n) reallocation pauses associated with dynamic arrays.",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "Interview Trap: You will frequently be asked to 'Implement a Queue using Two Stacks'. This requires an 'inbox' stack for pushing and an 'outbox' stack for popping. When the outbox is empty, you flush the inbox into the outbox (which reverses the order into FIFO). While this introduces occasional O(n) flush pauses, the amortized time complexity remains O(1) per operation.",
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
            text: "A properly implemented linked-list queue executes a strictly constant number of instructions regardless of the dataset size.",
          },
          {
            tag: "ul",
            items: [
              "Enqueue: Allocate one node, assign the current tail's next pointer, and reassign the tail pointer — O(1)",
              "Dequeue: Cache the head's value, reassign the head pointer to the next node, and deallocate the old node — O(1)",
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
            text: "Performance is deterministic. Neither enqueue nor dequeue relies on value-based branching, traversal, or search operations.",
          },
          {
            tag: "ul",
            items: [
              "Every insertion and deletion executes in bounded time. There are no edge cases that alter the execution path length.",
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
            text: "Unlike a dynamic array (std::vector or ArrayList) which occasionally triggers an O(n) reallocation spike when its capacity is exceeded, a linked-list queue allocates nodes dynamically one at a time. It never requires a bulk memory copy.",
          },
          {
            tag: "ul",
            items: [
              "Both enqueue and dequeue remain strictly O(1).",
              "Note: A naive array implementation fails this bound drastically, degrading to O(n) for every dequeue.",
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
            text: "The space consumed is directly proportional to the number of elements currently residing in the queue, plus the overhead of the tracking pointers.",
          },
          {
            tag: "ul",
            items: [
              "n discrete nodes containing data — O(n)",
              "Global head and tail pointers — O(1) additional",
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
            text: "A linked-list implementation allocates memory exactly as needed. It never 'over-allocates' empty capacity in the way an array-based structure might.",
          },
          {
            tag: "ul",
            items: [
              "The memory footprint perfectly tracks the active element count.",
              "However, each element incurs the hidden O(1) overhead of a 'next' memory pointer, which makes it slightly less memory-dense than an array.",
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
            text: "Memory scales linearly with the number of enqueued elements until the process hits the system's heap limit.",
          },
          {
            tag: "ul",
            items: [
              "Total space is exactly n nodes. Memory fragmentation may occur over time due to frequent granular allocations and deallocations, but the asymptotic space remains strictly O(n).",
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
          text: "A standard pointer-backed Singly Linked List implementation:",
        },
        {
          tag: "code",
          language: "text",
          text: "class Node:\n    value\n    next ← null\n\nclass Queue:\n    head ← null\n    tail ← null\n    size ← 0\n\n    function enqueue(val):\n        newNode ← new Node(val)\n        if tail is null:\n            head ← newNode\n            tail ← newNode\n        else:\n            tail.next ← newNode\n            tail ← newNode\n        size ← size + 1\n\n    function dequeue():\n        if head is null:\n            return ERROR_UNDERFLOW\n        \n        dequeuedValue ← head.value\n        head ← head.next\n        \n        // Critical edge case: If the queue just became empty, update tail\n        if head is null:\n            tail ← null            \n            \n        size ← size − 1\n        return dequeuedValue\n\n    function peek():\n        if head is null:\n            return ERROR_UNDERFLOW\n        return head.value",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "State Management: The structure relies on two tracking pointers. 'head' monitors the front of the line (next to be processed), and 'tail' monitors the back of the line (where newcomers attach).",
            "Enqueue Logic: A new node is instantiated. If the queue is completely empty (tail is null), both head and tail are pointed at this sole node. Otherwise, the current tail's 'next' pointer is linked to the new node, and the tail pointer is advanced.",
            "Dequeue Logic: Extract the value from the 'head' node. Advance the head pointer to the second node in line (head.next), effectively severing the first node.",
            "Empty State Recovery: If advancing the head pointer results in a null reference, it means the last element was just removed. You must explicitly set 'tail' to null to ensure the queue resets to a clean empty state.",
            "Peek Logic: Simply read and return the value stored at the head pointer without mutating the linked list.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The First-In-First-Out (FIFO) invariant is guaranteed structurally. Elements are exclusively appended to the tail and exclusively severed from the head. Because the elements are physically chained in arrival order, the oldest element is always situated at the head. Furthermore, by maintaining explicit references to both extremes of the chain, the algorithm surgically avoids traversing the sequence, ensuring strict O(1) time complexity regardless of the queue's length.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n\nusing namespace std;\n\n// SHAPE: Contains 'val' and 'next' -> TRIGGERS: <LinkedList /> automatically\nstruct Node {\n    int val;\n    Node* next;\n    Node(int v) : val(v), next(nullptr) {}\n};\n\n// AUTO-BOUND: Any variable pointing to a node attaches as a floating badge\nNode* head = nullptr;\nNode* tail = nullptr;\n\n// Track size separately (using 'queue_size' to avoid conflict with reserved 'size')\nint queue_size = 0;\n\nbool isEmpty() {\n    return queue_size == 0;\n}\n\nvoid enqueue(int value) {\n    Node* curr = new Node(value); // 'curr' automatically binds as a temporary badge\n    if (!tail) {\n        head = tail = curr;\n    } else {\n        tail->next = curr;\n        tail = curr;\n    }\n    queue_size++;\n}\n\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << \"Queue Underflow\\n\";\n        return;\n    }\n    Node* temp = head; // 'temp' automatically binds to the node being removed\n    head = head->next;\n    \n    if (!head) {\n        tail = nullptr;\n    }\n    \n    delete temp;\n    queue_size--;\n}\n\nint peek() {\n    if (isEmpty()) return -1;\n    return head->val;\n}\n\nvoid display() {\n    Node* ptr = head; // 'ptr' automatically binds and walks the list\n    while (ptr) {\n        cout << ptr->val << \" \";\n        ptr = ptr->next;\n    }\n    cout << \"\\n\";\n}\n\nint main() {\n    enqueue(10);\n    enqueue(20);\n    enqueue(30);\n    display();\n\n    dequeue();\n    display();\n\n    enqueue(40);\n    display();\n\n    cout << \"Front: \" << peek() << \"\\n\";\n\n    dequeue();\n    dequeue();\n    dequeue(); // Empties the queue\n    display();\n\n    return 0;\n}",
        python:
          'class Node:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n\n# Global pointers for the visualizer to easily track as floating badges\nhead = None\ntail = None\nqueue_size = 0\n\ndef is_empty():\n    global queue_size\n    return queue_size == 0\n\ndef enqueue(val):\n    global head, tail, queue_size\n    curr = Node(val)\n    if not tail:\n        head = tail = curr\n    else:\n        tail.next = curr\n        tail = curr\n    queue_size += 1\n\ndef dequeue():\n    global head, tail, queue_size\n    if is_empty():\n        print("Queue Underflow")\n        return\n    temp = head\n    head = head.next\n    if not head:\n        tail = None\n    queue_size -= 1\n    return temp.val\n\ndef peek():\n    if is_empty():\n        return -1\n    return head.val\n\ndef display():\n    ptr = head\n    res = []\n    while ptr:\n        res.append(str(ptr.val))\n        ptr = ptr.next\n    print(" ".join(res))\n\nif __name__ == "__main__":\n    enqueue(10)\n    enqueue(20)\n    enqueue(30)\n    display()\n    \n    dequeue()\n    display()\n    \n    enqueue(40)\n    display()\n    \n    print(f"Front: {peek()}")\n    \n    dequeue()\n    dequeue()\n    dequeue()\n    display()',
        java: 'public class Main {\n    // SHAPE: Contains \'val\' and \'next\' -> TRIGGERS: <LinkedList /> automatically\n    static class Node {\n        int val;\n        Node next;\n        Node(int val) { this.val = val; }\n    }\n\n    // Static variables mapped directly to the runtime scope for floating badges\n    static Node head = null;\n    static Node tail = null;\n    static int queue_size = 0;\n\n    public static boolean isEmpty() {\n        return queue_size == 0;\n    }\n\n    public static void enqueue(int val) {\n        Node curr = new Node(val);\n        if (tail == null) {\n            head = tail = curr;\n        } else {\n            tail.next = curr;\n            tail = curr;\n        }\n        queue_size++;\n    }\n\n    public static void dequeue() {\n        if (isEmpty()) {\n            System.out.println("Queue Underflow");\n            return;\n        }\n        Node temp = head;\n        head = head.next;\n        if (head == null) {\n            tail = null;\n        }\n        queue_size--;\n    }\n\n    public static int peek() {\n        if (isEmpty()) return -1;\n        return head.val;\n    }\n\n    public static void display() {\n        Node ptr = head;\n        while (ptr != null) {\n            System.out.print(ptr.val + " ");\n            ptr = ptr.next;\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        enqueue(10);\n        enqueue(20);\n        enqueue(30);\n        display();\n        \n        dequeue();\n        display();\n        \n        enqueue(40);\n        display();\n        \n        System.out.println("Front: " + peek());\n        \n        dequeue();\n        dequeue();\n        dequeue(); // Empties the queue\n        display();\n    }\n}',
        js: 'function createNode(val) {\n    return { val, next: null };\n}\n\n// Variables mapped directly to the runtime scope for floating badges\nlet head = null;\nlet tail = null;\nlet queue_size = 0;\n\nfunction isEmpty() {\n    return queue_size === 0;\n}\n\nfunction enqueue(val) {\n    const curr = createNode(val);\n    if (!tail) {\n        head = tail = curr;\n    } else {\n        tail.next = curr;\n        tail = curr;\n    }\n    queue_size++;\n}\n\nfunction dequeue() {\n    if (isEmpty()) {\n        console.log("Queue Underflow");\n        return;\n    }\n    const temp = head;\n    head = head.next;\n    if (!head) {\n        tail = null;\n    }\n    queue_size--;\n    return temp.val;\n}\n\nfunction peek() {\n    if (isEmpty()) return -1;\n    return head.val;\n}\n\nfunction display() {\n    let ptr = head;\n    let res = [];\n    while (ptr) {\n        res.push(ptr.val);\n        ptr = ptr.next;\n    }\n    console.log(res.join(" "));\n}\n\nenqueue(10);\nenqueue(20);\nenqueue(30);\ndisplay();\n\ndequeue();\ndisplay();\n\nenqueue(40);\ndisplay();\n\nconsole.log("Front:", peek());\n\ndequeue();\ndequeue();\ndequeue(); // Empties the queue\ndisplay();',
        c: '#include <stdio.h>\n#include <stdbool.h>\n\n#define MAX_CAP 64\n\ntypedef struct {\n    int data[MAX_CAP];\n    int front;\n    int rear;\n    int count;\n} Queue;\n\nvoid initQueue(Queue *q) { q->front = 0; q->rear = 0; q->count = 0; }\nbool isEmpty(Queue *q) { return q->count == 0; }\nbool enqueue(Queue *q, int val) {\n    if (q->count == MAX_CAP) return false;\n    q->data[q->rear] = val;\n    q->rear = (q->rear + 1) % MAX_CAP;\n    q->count++;\n    return true;\n}\nint dequeue(Queue *q) {\n    if (isEmpty(q)) return -1;\n    int val = q->data[q->front];\n    q->front = (q->front + 1) % MAX_CAP;\n    q->count--;\n    return val;\n}\n\nint main(void) {\n    Queue q;\n    initQueue(&q);\n    enqueue(&q, 10);\n    enqueue(&q, 20);\n    enqueue(&q, 30);\n    printf("Dequeued: %d\\n", dequeue(&q));\n    printf("Front now: %d\\n", q.data[q.front]);\n    return 0;\n}',
        "c#": 'using System;\n\nclass ArrayQueue {\n    private readonly int[] data;\n    private int front = 0, rear = 0, count = 0;\n\n    public ArrayQueue(int capacity) { data = new int[capacity]; }\n    public bool Enqueue(int val) {\n        if (count == data.Length) return false;\n        data[rear] = val;\n        rear = (rear + 1) % data.Length;\n        count++;\n        return true;\n    }\n    public int Dequeue() {\n        if (count == 0) throw new InvalidOperationException("Queue empty");\n        int val = data[front];\n        front = (front + 1) % data.Length;\n        count--;\n        return val;\n    }\n    public int Peek() => data[front];\n\n    static void Main() {\n        var q = new ArrayQueue(8);\n        q.Enqueue(10); q.Enqueue(20); q.Enqueue(30);\n        Console.WriteLine($"Dequeued: {q.Dequeue()}, Front: {q.Peek()}");\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Queue struct {\n    data  []int\n    front int\n    rear  int\n    count int\n}\n\nfunc NewQueue(cap int) *Queue { return &Queue{data: make([]int, cap)} }\n\nfunc (q *Queue) Enqueue(val int) bool {\n    if q.count == len(q.data) { return false }\n    q.data[q.rear] = val\n    q.rear = (q.rear + 1) % len(q.data)\n    q.count++\n    return true\n}\n\nfunc (q *Queue) Dequeue() (int, bool) {\n    if q.count == 0 { return 0, false }\n    val := q.data[q.front]\n    q.front = (q.front + 1) % len(q.data)\n    q.count--\n    return val, true\n}\n\nfunc main() {\n    q := NewQueue(8)\n    q.Enqueue(10); q.Enqueue(20); q.Enqueue(30)\n    v, _ := q.Dequeue()\n    fmt.Println("Dequeued:", v, "Front:", q.data[q.front])\n}',
        rust: 'struct ArrayQueue {\n    data: Vec<i32>,\n    front: usize,\n    rear: usize,\n    count: usize,\n}\n\nimpl ArrayQueue {\n    fn new(cap: usize) -> Self {\n        Self { data: vec![0; cap], front: 0, rear: 0, count: 0 }\n    }\n    fn enqueue(&mut self, val: i32) -> bool {\n        if self.count == self.data.len() { return false; }\n        self.data[self.rear] = val;\n        self.rear = (self.rear + 1) % self.data.len();\n        self.count += 1;\n        true\n    }\n    fn dequeue(&mut self) -> Option<i32> {\n        if self.count == 0 { return None; }\n        let val = self.data[self.front];\n        self.front = (self.front + 1) % self.data.len();\n        self.count -= 1;\n        Some(val)\n    }\n}\n\nfn main() {\n    let mut q = ArrayQueue::new(8);\n    q.enqueue(10); q.enqueue(20); q.enqueue(30);\n    println!("Dequeued: {:?}", q.dequeue());\n}',
        swift:
          'struct ArrayQueue {\n    private var data: [Int]\n    private var front = 0, rear = 0, count = 0\n\n    init(capacity: Int) { data = Array(repeating: 0, count: capacity) }\n\n    mutating func enqueue(_ val: Int) -> Bool {\n        if count == data.count { return false }\n        data[rear] = val\n        rear = (rear + 1) % data.count\n        count += 1\n        return true\n    }\n\n    mutating func dequeue() -> Int? {\n        if count == 0 { return nil }\n        let val = data[front]\n        front = (front + 1) % data.count\n        count -= 1\n        return val\n    }\n}\n\nvar q = ArrayQueue(capacity: 8)\n_ = q.enqueue(10); _ = q.enqueue(20); _ = q.enqueue(30)\nprint("Dequeued:", q.dequeue() ?? -1)',
        kotlin:
          'class ArrayQueue(capacity: Int) {\n    private val data = IntArray(capacity)\n    private var front = 0\n    private var rear = 0\n    private var count = 0\n\n    fun enqueue(value: Int): Boolean {\n        if (count == data.size) return false\n        data[rear] = value\n        rear = (rear + 1) % data.size\n        count++\n        return true\n    }\n\n    fun dequeue(): Int? {\n        if (count == 0) return null\n        val value = data[front]\n        front = (front + 1) % data.size\n        count--\n        return value\n    }\n}\n\nfun main() {\n    val q = ArrayQueue(8)\n    q.enqueue(10); q.enqueue(20); q.enqueue(30)\n    println("Dequeued: ${q.dequeue()}")\n}',
        scala:
          'class ArrayQueue(capacity: Int) {\n  private val data = new Array[Int](capacity)\n  private var front = 0\n  private var rear = 0\n  private var count = 0\n\n  def enqueue(value: Int): Boolean = {\n    if (count == capacity) return false\n    data(rear) = value\n    rear = (rear + 1) % capacity\n    count += 1\n    true\n  }\n\n  def dequeue(): Option[Int] = {\n    if (count == 0) return None\n    val value = data(front)\n    front = (front + 1) % capacity\n    count -= 1\n    Some(value)\n  }\n}\n\nobject Main extends App {\n  val q = new ArrayQueue(8)\n  q.enqueue(10); q.enqueue(20); q.enqueue(30)\n  println(s"Dequeued: ${q.dequeue()}")\n}',
      },
    },
    {
      name: "Circular Queue (Linked List)",
      href: "/algorithms/queues/circular-linked-list",
      type: "Medium",
      related: [
        {
          name: "Queue Implementation",
          href: "/algorithms/queues/implementation",
        },
        {
          name: "Double-ended Queue (Deque)",
          href: "/algorithms/queues/deque",
        },
        {
          name: "Doubly Linked Lists",
          href: "/algorithms/linked_lists/doubly",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Circular Queue (Linked List)",
        },
        {
          tag: "p",
          text: "While a standard linked-list queue requires two pointers (head and tail) to achieve O(1) operations, a Circular Linked List reduces this structural overhead to a single pointer. By linking the last node's 'next' reference back to the first node, the structure forms a closed loop.",
        },
        {
          tag: "p",
          text: "Because of this loop, you only need to track the 'tail' node. The front of the queue (the 'head') is always instantly accessible via `tail.next`. This allows you to enqueue at the back and dequeue from the front seamlessly while maintaining strict O(1) time complexity and infinite dynamic growth (unlike an array-backed circular buffer).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "When you need an unbounded queue that never triggers array reallocation pauses, but you want to minimize pointer memory overhead.",
            "Round-robin scheduling algorithms (e.g., CPU time slicing, multiplayer turn management) where you continuously cycle through a list of active tasks/players.",
            "Multi-process coordination loops where the 'end' of a sequence naturally flows back into the 'beginning' without requiring edge-case logic.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "SDE Insight: The single-pointer circular linked list is a classic demonstration of memory efficiency. By sacrificing the implicit 'null' termination of a standard list, you gain cyclical iteration and drop the requirement for a separate head pointer.",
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
            text: "Both enqueue and dequeue perform a strictly bounded sequence of pointer reassignment operations.",
          },
          {
            tag: "ul",
            items: [
              "Enqueue: Allocate node, point it to tail.next (the head), and reassign tail.next to the new node — O(1)",
              "Dequeue: Reassign tail.next to bypass the current head, then deallocate the old head — O(1)",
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
            text: "There is no searching or shifting required. The runtime remains flawlessly constant.",
          },
          {
            tag: "ul",
            items: ["Strictly O(1) execution time across all queue sizes and loads."],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(1)",
          },
          {
            tag: "p",
            text: "Like all linked-list paradigms, the structure allocates memory dynamically per element. It avoids the catastrophic O(n) resizing penalties associated with arrays.",
          },
          {
            tag: "ul",
            items: ["O(1) continuous performance."],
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
            text: "The queue consumes memory proportional to the precise number of elements currently stored.",
          },
          {
            tag: "ul",
            items: ["n nodes — O(n)", "Exactly ONE tracking pointer (`tail`) — O(1) overhead"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Memory allocation perfectly mirrors active usage. The structure never allocates phantom space.",
          },
          {
            tag: "ul",
            items: ["The space is O(n), where `n` is the current number of active elements."],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "Memory overhead grows linearly with insertions until the heap is exhausted.",
          },
          {
            tag: "ul",
            items: ["Total space is exactly n nodes."],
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
          text: "class Node:\n    value\n    next ← null\n\nclass CircularLinkedListQueue:\n    tail ← null\n    size ← 0\n\n    function enqueue(val):\n        newNode ← new Node(val)\n        if tail is null:\n            tail ← newNode\n            tail.next ← tail          // Points to itself to form the loop\n        else:\n            newNode.next ← tail.next  // New node points to current head\n            tail.next ← newNode       // Current tail points to new node\n            tail ← newNode            // Advance tail to the new node\n        size ← size + 1\n\n    function dequeue():\n        if tail is null:\n            return ERROR_UNDERFLOW\n            \n        head ← tail.next\n        dequeuedValue ← head.value\n        \n        if tail == head:\n            // Only one element was in the queue\n            tail ← null\n        else:\n            // Bypass the head node\n            tail.next ← head.next\n            \n        size ← size − 1\n        return dequeuedValue",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialization: Maintain a single `tail` pointer and a `size` counter.",
            "Enqueue (Empty): If the queue is empty, assign `tail` to the new node, and crucially, point `tail.next` to itself. This establishes the initial closed loop.",
            "Enqueue (Active): The new node needs to become the new tail. It must point to the front of the queue (`tail.next`). Then, the old tail's next pointer is updated to attach the new node. Finally, the `tail` pointer is shifted to the new node.",
            "Dequeue: The item to remove is always at `tail.next` (the head). If `tail` and `tail.next` are the same node, removing it leaves the queue empty (`tail = null`). Otherwise, simply bypass the head by linking `tail.next` to `head.next`.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By maintaining a continuous loop, the list eliminates the physical boundary between the front and back of the queue. The `tail` pointer acts as a rotating anchor on this ring. Because `tail.next` invariably points to the oldest node, and we append strictly behind `tail`, the FIFO (First-In-First-Out) guarantee is flawlessly maintained.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n\nusing namespace std;\n\n// SHAPE: Contains \'val\' and \'next\' -> TRIGGERS: <LinkedList /> automatically\nstruct Node {\n    int val;\n    Node* next;\n    Node(int v) : val(v), next(nullptr) {}\n};\n\n// AUTO-BOUND: \'tail\' will attach as a floating badge\nNode* tail = nullptr;\nint queue_size = 0;\n\nbool isEmpty() {\n    return tail == nullptr;\n}\n\nvoid enqueue(int val) {\n    Node* newNode = new Node(val);\n    if (isEmpty()) {\n        tail = newNode;\n        tail->next = tail; // Loop back to itself\n    } else {\n        newNode->next = tail->next; // Point new node to head\n        tail->next = newNode;       // Link old tail to new node\n        tail = newNode;             // Shift tail pointer\n    }\n    queue_size++;\n}\n\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << "Queue Underflow\\n";\n        return;\n    }\n    \n    Node* head = tail->next; // Temporarily isolate the head\n    \n    if (tail == head) {\n        // Only one node exists\n        tail = nullptr;\n    } else {\n        // Bypass the head node\n        tail->next = head->next;\n    }\n    \n    delete head;\n    queue_size--;\n}\n\nint peek() {\n    if (isEmpty()) return -1;\n    return tail->next->val; // Head is always tail->next\n}\n\nvoid display() {\n    if (isEmpty()) return;\n    \n    Node* head = tail->next;\n    Node* curr = head;\n    \n    do {\n        cout << curr->val << " ";\n        curr = curr->next;\n    } while (curr != head); // Stop when we loop back to the start\n    \n    cout << "\\n";\n}\n\nint main() {\n    enqueue(10);\n    enqueue(20);\n    enqueue(30);\n    display(); // 10 20 30\n\n    dequeue();\n    display(); // 20 30\n\n    enqueue(40);\n    display(); // 20 30 40\n\n    cout << "Front: " << peek() << "\\n"; // 20\n\n    dequeue();\n    dequeue();\n    dequeue(); // Empties the queue\n    \n    enqueue(50);\n    display(); // 50\n    \n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n\n# Global pointers for visualizer mapping\ntail = None\nqueue_size = 0\n\ndef is_empty():\n    global tail\n    return tail is None\n\ndef enqueue(val):\n    global tail, queue_size\n    new_node = Node(val)\n    if is_empty():\n        tail = new_node\n        tail.next = tail  # Loop back\n    else:\n        new_node.next = tail.next\n        tail.next = new_node\n        tail = new_node\n    queue_size += 1\n\ndef dequeue():\n    global tail, queue_size\n    if is_empty():\n        print("Queue Underflow")\n        return\n        \n    head = tail.next\n    if tail == head:\n        tail = None\n    else:\n        tail.next = head.next\n        \n    queue_size -= 1\n\ndef peek():\n    global tail\n    if is_empty():\n        return -1\n    return tail.next.val\n\ndef display():\n    global tail\n    if is_empty():\n        return\n        \n    head = tail.next\n    curr = head\n    res = []\n    \n    while True:\n        res.append(str(curr.val))\n        curr = curr.next\n        if curr == head:\n            break\n            \n    print(" ".join(res))\n\nif __name__ == "__main__":\n    enqueue(10)\n    enqueue(20)\n    enqueue(30)\n    display()\n    \n    dequeue()\n    display()\n    \n    enqueue(40)\n    display()\n    \n    print(f"Front: {peek()}")\n    \n    dequeue()\n    dequeue()\n    dequeue()\n    \n    enqueue(50)\n    display()',
        java: 'public class Main {\n    // SHAPE: Contains \'val\' and \'next\' -> TRIGGERS: <LinkedList />\n    static class Node {\n        int val;\n        Node next;\n        Node(int val) { this.val = val; }\n    }\n\n    // Static scope variables for visualizer mapping\n    static Node tail = null;\n    static int queue_size = 0;\n\n    public static boolean isEmpty() {\n        return tail == null;\n    }\n\n    public static void enqueue(int val) {\n        Node newNode = new Node(val);\n        if (isEmpty()) {\n            tail = newNode;\n            tail.next = tail;\n        } else {\n            newNode.next = tail.next;\n            tail.next = newNode;\n            tail = newNode;\n        }\n        queue_size++;\n    }\n\n    public static void dequeue() {\n        if (isEmpty()) {\n            System.out.println("Queue Underflow");\n            return;\n        }\n        \n        Node head = tail.next;\n        if (tail == head) {\n            tail = null;\n        } else {\n            tail.next = head.next;\n        }\n        queue_size--;\n    }\n\n    public static int peek() {\n        if (isEmpty()) return -1;\n        return tail.next.val;\n    }\n\n    public static void display() {\n        if (isEmpty()) return;\n        \n        Node head = tail.next;\n        Node curr = head;\n        \n        do {\n            System.out.print(curr.val + " ");\n            curr = curr.next;\n        } while (curr != head);\n        \n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        enqueue(10);\n        enqueue(20);\n        enqueue(30);\n        display();\n        \n        dequeue();\n        display();\n        \n        enqueue(40);\n        display();\n        \n        System.out.println("Front: " + peek());\n        \n        dequeue();\n        dequeue();\n        dequeue();\n        \n        enqueue(50);\n        display();\n    }\n}',
        js: 'function createNode(val) {\n    return { val, next: null };\n}\n\n// Global scope variables for visualizer tracking\nlet tail = null;\nlet queue_size = 0;\n\nfunction isEmpty() {\n    return tail === null;\n}\n\nfunction enqueue(val) {\n    const newNode = createNode(val);\n    if (isEmpty()) {\n        tail = newNode;\n        tail.next = tail;\n    } else {\n        newNode.next = tail.next;\n        tail.next = newNode;\n        tail = newNode;\n    }\n    queue_size++;\n}\n\nfunction dequeue() {\n    if (isEmpty()) {\n        console.log("Queue Underflow");\n        return;\n    }\n    \n    const head = tail.next;\n    if (tail === head) {\n        tail = null;\n    } else {\n        tail.next = head.next;\n    }\n    queue_size--;\n}\n\nfunction peek() {\n    if (isEmpty()) return -1;\n    return tail.next.val;\n}\n\nfunction display() {\n    if (isEmpty()) return;\n    \n    const head = tail.next;\n    let curr = head;\n    const res = [];\n    \n    do {\n        res.push(curr.val);\n        curr = curr.next;\n    } while (curr !== head);\n    \n    console.log(res.join(" "));\n}\n\nenqueue(10);\nenqueue(20);\nenqueue(30);\ndisplay();\n\ndequeue();\ndisplay();\n\nenqueue(40);\ndisplay();\n\nconsole.log("Front:", peek());\n\ndequeue();\ndequeue();\ndequeue();\n\nenqueue(50);\ndisplay();',
        c: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int val;\n    struct Node *next;\n} Node;\n\ntypedef struct {\n    Node *rear;\n    int size;\n    int capacity;\n} CircularQueue;\n\nCircularQueue *createQueue(int k) {\n    CircularQueue *q = malloc(sizeof(CircularQueue));\n    q->rear = NULL; q->size = 0; q->capacity = k;\n    return q;\n}\n\nint enQueue(CircularQueue *q, int val) {\n    if (q->size == q->capacity) return 0;\n    Node *n = malloc(sizeof(Node));\n    n->val = val;\n    if (!q->rear) { n->next = n; q->rear = n; }\n    else { n->next = q->rear->next; q->rear->next = n; q->rear = n; }\n    q->size++;\n    return 1;\n}\n\nint deQueue(CircularQueue *q) {\n    if (q->size == 0) return -1;\n    Node *front = q->rear->next;\n    int val = front->val;\n    if (q->size == 1) q->rear = NULL;\n    else q->rear->next = front->next;\n    free(front);\n    q->size--;\n    return val;\n}\n\nint main(void) {\n    CircularQueue *q = createQueue(3);\n    enQueue(q, 1); enQueue(q, 2); enQueue(q, 3);\n    printf("Dequeued: %d\\n", deQueue(q));\n    enQueue(q, 4);\n    printf("Front: %d, Rear: %d\\n", q->rear->next->val, q->rear->val);\n    return 0;\n}',
        "c#": "using System;\n\nclass CircularLinkedQueue {\n    class Node { public int Val; public Node Next; public Node(int v) { Val = v; Next = this; } }\n    private Node? rear;\n    private int size = 0;\n    private readonly int capacity;\n\n    public CircularLinkedQueue(int cap) { capacity = cap; }\n    public bool Enqueue(int val) {\n        if (size == capacity) return false;\n        var n = new Node(val);\n        if (rear == null) { rear = n; }\n        else { n.Next = rear.Next; rear.Next = n; rear = n; }\n        size++;\n        return true;\n    }\n    public int Dequeue() {\n        if (rear == null) return -1;\n        Node front = rear.Next;\n        int val = front.Val;\n        if (size == 1) rear = null;\n        else rear.Next = front.Next;\n        size--;\n        return val;\n    }\n    static void Main() {\n        var q = new CircularLinkedQueue(3);\n        q.Enqueue(1); q.Enqueue(2); q.Enqueue(3);\n        Console.WriteLine(q.Dequeue());\n        q.Enqueue(4);\n    }\n}",
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n    val  int\n    next *Node\n}\n\ntype CircularQueue struct {\n    rear     *Node\n    size     int\n    capacity int\n}\n\nfunc (q *CircularQueue) Enqueue(val int) bool {\n    if q.size == q.capacity { return false }\n    n := &Node{val: val}\n    if q.rear == nil {\n        n.next = n\n        q.rear = n\n    } else {\n        n.next = q.rear.next\n        q.rear.next = n\n        q.rear = n\n    }\n    q.size++\n    return true\n}\n\nfunc (q *CircularQueue) Dequeue() (int, bool) {\n    if q.rear == nil { return 0, false }\n    front := q.rear.next\n    if q.size == 1 { q.rear = nil } else { q.rear.next = front.next }\n    q.size--\n    return front.val, true\n}\n\nfunc main() {\n    q := &CircularQueue{capacity: 3}\n    q.Enqueue(1); q.Enqueue(2); q.Enqueue(3)\n    v, _ := q.Dequeue()\n    q.Enqueue(4)\n    fmt.Println("Dequeued:", v, "Front:", q.rear.next.val, "Rear:", q.rear.val)\n}',
        rust: 'use std::collections::VecDeque;\n\nstruct CircularQueue {\n    buf: VecDeque<i32>,\n    cap: usize,\n}\n\nimpl CircularQueue {\n    fn new(cap: usize) -> Self { Self { buf: VecDeque::with_capacity(cap), cap } }\n    fn enqueue(&mut self, val: i32) -> bool {\n        if self.buf.len() == self.cap { return false; }\n        self.buf.push_back(val);\n        true\n    }\n    fn dequeue(&mut self) -> Option<i32> { self.buf.pop_front() }\n    fn front(&self) -> Option<&i32> { self.buf.front() }\n    fn rear(&self) -> Option<&i32> { self.buf.back() }\n}\n\nfn main() {\n    let mut q = CircularQueue::new(3);\n    q.enqueue(1); q.enqueue(2); q.enqueue(3);\n    println!("Dequeued: {:?}", q.dequeue());\n    q.enqueue(4);\n    println!("Front: {:?}, Rear: {:?}", q.front(), q.rear());\n}',
        swift:
          'final class Node {\n    var val: Int\n    var next: Node?\n    init(_ val: Int) { self.val = val }\n}\n\nclass CircularQueue {\n    private var rear: Node?\n    private var size = 0\n    private let capacity: Int\n    init(_ capacity: Int) { self.capacity = capacity }\n\n    func enqueue(_ val: Int) -> Bool {\n        if size == capacity { return false }\n        let node = Node(val)\n        if let r = rear {\n            node.next = r.next\n            r.next = node\n            rear = node\n        } else {\n            node.next = node\n            rear = node\n        }\n        size += 1\n        return true\n    }\n\n    func dequeue() -> Int? {\n        guard let r = rear, let front = r.next else { return nil }\n        if size == 1 { rear = nil } else { r.next = front.next }\n        size -= 1\n        return front.val\n    }\n}\n\nlet q = CircularQueue(3)\n_ = q.enqueue(1); _ = q.enqueue(2); _ = q.enqueue(3)\nprint("Dequeued:", q.dequeue() ?? -1)',
        kotlin:
          'class CircularQueue(private val capacity: Int) {\n    private class Node(val value: Int, var next: Node? = null)\n    private var rear: Node? = null\n    private var size = 0\n\n    fun enqueue(value: Int): Boolean {\n        if (size == capacity) return false\n        val node = Node(value)\n        if (rear == null) {\n            node.next = node\n            rear = node\n        } else {\n            node.next = rear!!.next\n            rear!!.next = node\n            rear = node\n        }\n        size++\n        return true\n    }\n\n    fun dequeue(): Int? {\n        val r = rear ?: return null\n        val front = r.next!!\n        if (size == 1) rear = null else r.next = front.next\n        size--\n        return front.value\n    }\n}\n\nfun main() {\n    val q = CircularQueue(3)\n    q.enqueue(1); q.enqueue(2); q.enqueue(3)\n    println("Dequeued: ${q.dequeue()}")\n}',
        scala:
          'class CircularQueue(capacity: Int) {\n  private class Node(val value: Int, var next: Node = null)\n  private var rear: Node = null\n  private var size = 0\n\n  def enqueue(value: Int): Boolean = {\n    if (size == capacity) return false\n    val node = new Node(value)\n    if (rear == null) {\n      node.next = node\n      rear = node\n    } else {\n      node.next = rear.next\n      rear.next = node\n      rear = node\n    }\n    size += 1\n    true\n  }\n\n  def dequeue(): Option[Int] = {\n    if (rear == null) return None\n    val front = rear.next\n    if (size == 1) rear = null else rear.next = front.next\n    size -= 1\n    Some(front.value)\n  }\n}\n\nobject Main extends App {\n  val q = new CircularQueue(3)\n  q.enqueue(1); q.enqueue(2); q.enqueue(3)\n  println(s"Dequeued: ${q.dequeue()}")\n}',
      },
    },
    {
      name: "Double-ended Queue (Deque)",
      href: "/algorithms/queues/deque",
      type: "Medium",
      related: [
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Queue Implementation",
          href: "/algorithms/queues/implementation",
        },
        {
          name: "Circular Queue (Linked List)",
          href: "/algorithms/queues/circular-linked-list",
        },
        {
          name: "Doubly Linked Lists",
          href: "/algorithms/linked_lists/doubly",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Double-ended Queue (Deque)",
        },
        {
          tag: "p",
          text: "A deque (pronounced 'deck') is a generalized hybrid data structure that provides strictly bounded O(1) insertions and deletions at BOTH the front and the back. It serves as a strict superset of both Stacks and Queues—if you restrict operations to one end, it behaves as a Stack; if you write to one end and read from the other, it behaves identically to a Queue.",
        },
        {
          tag: "p",
          text: "At the systems level, Deques are typically implemented in one of two ways: as a Doubly Linked List (where symmetry is achieved via bidirectional pointers), or as a dynamic Ring Buffer (an array-backed circular queue capable of resizing). While dynamic arrays offer superior CPU cache locality, the Doubly Linked List implementation guarantees worst-case O(1) operations without occasional reallocation latency spikes.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Sliding Window Extremes: The foundation for the 'Monotonic Deque' pattern used to track rolling maximums or minimums in strict O(n) time.",
            "Work-Stealing Schedulers: In multithreaded runtimes (like Go or Java's ForkJoinPool), threads push/pop tasks from the back of their own deque, but idle threads 'steal' tasks from the front of other threads' deques to minimize lock contention.",
            "Undo/Redo Systems & Browser History: Scenarios requiring seamless navigation and truncation from both the oldest and newest boundaries of a dataset.",
            "Palindrome Checkers: A trivial implementation where you consume characters simultaneously from both the front and back, comparing them inward.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "SDE Insight: When in doubt during a technical interview, default to a Deque over a primitive Stack or Queue. Standard library implementations (like Python's `collections.deque` or Java's `ArrayDeque`) are heavily optimized and mathematically identical in asymptotic cost, but give you the flexibility to adapt if the problem requirements shift.",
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
            text: "A DLL-backed deque executes a fixed sequence of symmetric pointer reassignments regardless of which end is targeted.",
          },
          {
            tag: "ul",
            items: [
              "pushFront / pushBack: Allocate one node, rewire two adjacent node pointers, and update the boundary pointer — O(1)",
              "popFront / popBack: Read the value, advance the boundary pointer inward, nullify the orphaned pointer, and deallocate — O(1)",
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
            text: "The architectural symmetry of a Doubly Linked List guarantees that neither boundary operation ever requires traversal into the list's interior.",
          },
          {
            tag: "ul",
            items: [
              "All four core operations remain strictly deterministic and evaluate in constant time.",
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
            text: "Unlike a dynamic-array-backed Deque (which can suffer from amortized O(n) reallocation penalties during capacity expansions), the pointer-based approach avoids bulk memory copies entirely.",
          },
          {
            tag: "ul",
            items: ["The time bound remains perfectly uniform under all theoretical loads."],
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
            text: "The structure allocates memory exclusively for active elements, with no over-provisioning.",
          },
          {
            tag: "ul",
            items: [
              "n discrete nodes containing data — O(n)",
              "However, each node carries a heavier O(1) overhead penalty compared to a standard queue, requiring two tracking pointers (`prev` and `next`).",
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
            text: "Memory allocation scales exactly linearly. The memory footprint dynamically expands and contracts in lockstep with the payload.",
          },
          {
            tag: "ul",
            items: ["O(n) space complexity, constrained only by the operating environment's heap."],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "The asymptotic memory overhead never exceeds linear bounds.",
          },
          {
            tag: "ul",
            items: [
              "Pointer overhead creates a higher constant factor than an array, but it remains fundamentally O(n).",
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
          text: "Doubly-linked-list-backed implementation (Sentinel-free):",
        },
        {
          tag: "code",
          language: "text",
          text: "class Node:\n    value\n    next ← null\n    prev ← null\n\nclass Deque:\n    front ← null\n    back  ← null\n    size  ← 0\n\n    function pushFront(value):\n        newNode ← new Node(value)\n        if front is null:\n            front ← newNode; back ← newNode\n        else:\n            newNode.next ← front\n            front.prev ← newNode\n            front ← newNode\n        size ← size + 1\n\n    function pushBack(value):\n        newNode ← new Node(value)\n        if back is null:\n            front ← newNode; back ← newNode\n        else:\n            newNode.prev ← back\n            back.next ← newNode\n            back ← newNode\n        size ← size + 1\n\n    function popFront():\n        if front is null: return ERROR_UNDERFLOW\n        \n        dequeuedValue ← front.value\n        front ← front.next\n        \n        if front is not null: \n            front.prev ← null\n        else: \n            back ← null       // The Deque is now completely empty\n            \n        size ← size − 1\n        return dequeuedValue\n\n    function popBack():\n        if back is null: return ERROR_UNDERFLOW\n        \n        dequeuedValue ← back.value\n        back ← back.prev\n        \n        if back is not null: \n            back.next ← null\n        else: \n            front ← null      // The Deque is now completely empty\n            \n        size ← size − 1\n        return dequeuedValue",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Symmetric Boundaries: Establish a `front` pointer and a `back` pointer to anchor the two extremes of the doubly linked chain.",
            "Push Operations: Both `pushFront` and `pushBack` are mirror images. You instantiate a new node, point its inward-facing reference (either `next` or `prev`) to the current boundary node, instruct the boundary node to point back, and finally shift the boundary tracking pointer outward to the new node.",
            "Pop Operations: `popFront` and `popBack` operate on the exact same mirrored logic. Cache the value of the targeted boundary node, shift the boundary pointer one step inward, and explicitly sever the outgoing pointer of the new boundary node.",
            "Crucial Collapse Check: Whenever a pop operation occurs, you must check if the inward shift caused the boundary pointer to become null. If it did, it means the last remaining node was deleted, and you must explicitly nullify the opposite boundary pointer to prevent it from aiming at dead memory.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The architecture relies entirely on local pointer manipulation. Because every node intimately knows both its predecessor and successor, operations executed at the `front` boundary require absolutely zero knowledge of the state, depth, or location of the `back` boundary (and vice versa). This decoupling guarantees constant-time operations, while the simultaneous nullification checks safely bind the two ends back together when the structure empties.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n\nusing namespace std;\n\n// SHAPE: Contains \'val\', \'next\', and \'prev\' -> TRIGGERS: <LinkedList /> automatically\nstruct Node {\n    int val;\n    Node* next;\n    Node* prev;\n    Node(int v) : val(v), next(nullptr), prev(nullptr) {}\n};\n\nNode* front = nullptr;\nNode* rear = nullptr;\nint deque_size = 0;\n\nbool isEmpty() {\n    return deque_size == 0;\n}\n\nvoid pushFront(int val) {\n    Node* newNode = new Node(val);\n    if (isEmpty()) {\n        front = rear = newNode;\n    } else {\n        newNode->next = front;\n        front->prev = newNode;\n        front = newNode;\n    }\n    deque_size++;\n}\n\nvoid pushBack(int val) {\n    Node* newNode = new Node(val);\n    if (isEmpty()) {\n        front = rear = newNode;\n    } else {\n        newNode->prev = rear;\n        rear->next = newNode;\n        rear = newNode;\n    }\n    deque_size++;\n}\n\nvoid popFront() {\n    if (isEmpty()) {\n        cout << "Deque Underflow\\n";\n        return;\n    }\n    Node* temp = front;\n    front = front->next;\n    \n    if (front) {\n        front->prev = nullptr;\n    } else {\n        rear = nullptr; // Queue collapsed to empty\n    }\n    \n    delete temp;\n    deque_size--;\n}\n\nvoid popBack() {\n    if (isEmpty()) {\n        cout << "Deque Underflow\\n";\n        return;\n    }\n    Node* temp = rear;\n    rear = rear->prev;\n    \n    if (rear) {\n        rear->next = nullptr;\n    } else {\n        front = nullptr; // Queue collapsed to empty\n    }\n    \n    delete temp;\n    deque_size--;\n}\n\nvoid display() {\n    Node* curr = front;\n    while(curr) {\n        cout << curr->val << " ";\n        curr = curr->next;\n    }\n    cout << "\\n";\n}\n\nint main() {\n    pushBack(20);\n    pushBack(30);\n    display(); // 20 30\n\n    pushFront(10);\n    display(); // 10 20 30\n\n    popBack();\n    display(); // 10 20\n\n    popFront();\n    display(); // 20\n    \n    popFront(); // Empties\n    display();\n\n    return 0;\n}',
        python:
          'class Node:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n        self.prev = None\n\n# Global execution scope variables for VisualGround badge attachment\nfront = None\nrear = None\ndeque_size = 0\n\ndef is_empty():\n    global deque_size\n    return deque_size == 0\n\ndef push_front(val):\n    global front, rear, deque_size\n    new_node = Node(val)\n    if is_empty():\n        front = rear = new_node\n    else:\n        new_node.next = front\n        front.prev = new_node\n        front = new_node\n    deque_size += 1\n\ndef push_back(val):\n    global front, rear, deque_size\n    new_node = Node(val)\n    if is_empty():\n        front = rear = new_node\n    else:\n        new_node.prev = rear\n        rear.next = new_node\n        rear = new_node\n    deque_size += 1\n\ndef pop_front():\n    global front, rear, deque_size\n    if is_empty():\n        print("Deque Underflow")\n        return\n        \n    temp = front\n    front = front.next\n    \n    if front:\n        front.prev = None\n    else:\n        rear = None\n        \n    deque_size -= 1\n\ndef pop_back():\n    global front, rear, deque_size\n    if is_empty():\n        print("Deque Underflow")\n        return\n        \n    temp = rear\n    rear = rear.prev\n    \n    if rear:\n        rear.next = None\n    else:\n        front = None\n        \n    deque_size -= 1\n\ndef display():\n    curr = front\n    res = []\n    while curr:\n        res.append(str(curr.val))\n        curr = curr.next\n    print(" ".join(res))\n\nif __name__ == "__main__":\n    push_back(20)\n    push_back(30)\n    display()\n\n    push_front(10)\n    display()\n\n    pop_back()\n    display()\n\n    pop_front()\n    display()\n    \n    pop_front() # Empties queue',
        java: 'public class Main {\n    static class Node {\n        int val;\n        Node next, prev;\n        Node(int val) { this.val = val; }\n    }\n\n    // Static scope maps directly to runtime tracking for the visualizer\n    static Node front = null;\n    static Node rear = null;\n    static int deque_size = 0;\n\n    public static boolean isEmpty() {\n        return deque_size == 0;\n    }\n\n    public static void pushFront(int val) {\n        Node newNode = new Node(val);\n        if (isEmpty()) {\n            front = rear = newNode;\n        } else {\n            newNode.next = front;\n            front.prev = newNode;\n            front = newNode;\n        }\n        deque_size++;\n    }\n\n    public static void pushBack(int val) {\n        Node newNode = new Node(val);\n        if (isEmpty()) {\n            front = rear = newNode;\n        } else {\n            newNode.prev = rear;\n            rear.next = newNode;\n            rear = newNode;\n        }\n        deque_size++;\n    }\n\n    public static void popFront() {\n        if (isEmpty()) {\n            System.out.println("Deque Underflow");\n            return;\n        }\n        \n        front = front.next;\n        if (front != null) {\n            front.prev = null;\n        } else {\n            rear = null;\n        }\n        deque_size--;\n    }\n\n    public static void popBack() {\n        if (isEmpty()) {\n            System.out.println("Deque Underflow");\n            return;\n        }\n        \n        rear = rear.prev;\n        if (rear != null) {\n            rear.next = null;\n        } else {\n            front = null;\n        }\n        deque_size--;\n    }\n\n    public static void display() {\n        Node curr = front;\n        while (curr != null) {\n            System.out.print(curr.val + " ");\n            curr = curr.next;\n        }\n        System.out.println();\n    }\n\n    public static void main(String[] args) {\n        pushBack(20);\n        pushBack(30);\n        display();\n\n        pushFront(10);\n        display();\n\n        popBack();\n        display();\n\n        popFront();\n        display();\n        \n        popFront(); // Empties\n        display();\n    }\n}',
        js: 'function createNode(val) {\n    return { val, next: null, prev: null };\n}\n\n// Flat variables for visualizer mapping\nlet front = null;\nlet rear = null;\nlet deque_size = 0;\n\nfunction isEmpty() {\n    return deque_size === 0;\n}\n\nfunction pushFront(val) {\n    const newNode = createNode(val);\n    if (isEmpty()) {\n        front = rear = newNode;\n    } else {\n        newNode.next = front;\n        front.prev = newNode;\n        front = newNode;\n    }\n    deque_size++;\n}\n\nfunction pushBack(val) {\n    const newNode = createNode(val);\n    if (isEmpty()) {\n        front = rear = newNode;\n    } else {\n        newNode.prev = rear;\n        rear.next = newNode;\n        rear = newNode;\n    }\n    deque_size++;\n}\n\nfunction popFront() {\n    if (isEmpty()) {\n        console.log("Deque Underflow");\n        return;\n    }\n    \n    front = front.next;\n    if (front) {\n        front.prev = null;\n    } else {\n        rear = null;\n    }\n    deque_size--;\n}\n\nfunction popBack() {\n    if (isEmpty()) {\n        console.log("Deque Underflow");\n        return;\n    }\n    \n    rear = rear.prev;\n    if (rear) {\n        rear.next = null;\n    } else {\n        front = null;\n    }\n    deque_size--;\n}\n\nfunction display() {\n    let curr = front;\n    let res = [];\n    while (curr) {\n        res.push(curr.val);\n        curr = curr.next;\n    }\n    console.log(res.join(" "));\n}\n\npushBack(20);\npushBack(30);\ndisplay();\n\npushFront(10);\ndisplay();\n\npopBack();\ndisplay();\n\npopFront();\ndisplay();\n\npopFront(); // Empties\ndisplay();',
        c: '#include <stdio.h>\n#include <stdbool.h>\n\n#define CAP 16\n\ntypedef struct {\n    int data[CAP];\n    int front, rear, count;\n} Deque;\n\nvoid initDeque(Deque *d) { d->front = 0; d->rear = 0; d->count = 0; }\nbool pushBack(Deque *d, int v) {\n    if (d->count == CAP) return false;\n    d->data[d->rear] = v;\n    d->rear = (d->rear + 1) % CAP;\n    d->count++;\n    return true;\n}\nbool pushFront(Deque *d, int v) {\n    if (d->count == CAP) return false;\n    d->front = (d->front - 1 + CAP) % CAP;\n    d->data[d->front] = v;\n    d->count++;\n    return true;\n}\nint popFront(Deque *d) {\n    if (d->count == 0) return -1;\n    int v = d->data[d->front];\n    d->front = (d->front + 1) % CAP;\n    d->count--;\n    return v;\n}\nint popBack(Deque *d) {\n    if (d->count == 0) return -1;\n    d->rear = (d->rear - 1 + CAP) % CAP;\n    d->count--;\n    return d->data[d->rear];\n}\n\nint main(void) {\n    Deque d; initDeque(&d);\n    pushBack(&d, 10); pushFront(&d, 5); pushBack(&d, 20);\n    printf("Front=%d Back=%d\\n", popFront(&d), popBack(&d));\n    return 0;\n}',
        "c#": 'using System;\n\nclass ArrayDeque {\n    private readonly int[] data;\n    private int front = 0, rear = 0, count = 0;\n    public ArrayDeque(int cap) { data = new int[cap]; }\n\n    public bool PushFront(int v) {\n        if (count == data.Length) return false;\n        front = (front - 1 + data.Length) % data.Length;\n        data[front] = v; count++; return true;\n    }\n    public bool PushBack(int v) {\n        if (count == data.Length) return false;\n        data[rear] = v; rear = (rear + 1) % data.Length; count++; return true;\n    }\n    public int PopFront() {\n        int v = data[front]; front = (front + 1) % data.Length; count--; return v;\n    }\n    public int PopBack() {\n        rear = (rear - 1 + data.Length) % data.Length; count--; return data[rear];\n    }\n    static void Main() {\n        var d = new ArrayDeque(8);\n        d.PushBack(10); d.PushFront(5); d.PushBack(20);\n        Console.WriteLine($"Front={d.PopFront()} Back={d.PopBack()}");\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Deque struct {\n    data        []int\n    front, rear int\n    count       int\n}\n\nfunc NewDeque(cap int) *Deque { return &Deque{data: make([]int, cap)} }\nfunc (d *Deque) PushFront(v int) bool {\n    if d.count == len(d.data) { return false }\n    d.front = (d.front - 1 + len(d.data)) % len(d.data)\n    d.data[d.front] = v; d.count++; return true\n}\nfunc (d *Deque) PushBack(v int) bool {\n    if d.count == len(d.data) { return false }\n    d.data[d.rear] = v; d.rear = (d.rear + 1) % len(d.data); d.count++; return true\n}\nfunc (d *Deque) PopFront() int {\n    v := d.data[d.front]; d.front = (d.front + 1) % len(d.data); d.count--; return v\n}\nfunc (d *Deque) PopBack() int {\n    d.rear = (d.rear - 1 + len(d.data)) % len(d.data); d.count--; return d.data[d.rear]\n}\n\nfunc main() {\n    d := NewDeque(8)\n    d.PushBack(10); d.PushFront(5); d.PushBack(20)\n    fmt.Println("Front:", d.PopFront(), "Back:", d.PopBack())\n}',
        rust: 'use std::collections::VecDeque;\n\nfn main() {\n    let mut deque: VecDeque<i32> = VecDeque::new();\n    deque.push_back(10);\n    deque.push_front(5);\n    deque.push_back(20);\n    println!("Front: {:?}, Back: {:?}", deque.pop_front(), deque.pop_back());\n}',
        swift:
          'struct ArrayDeque {\n    private var data: [Int]\n    private var front = 0, rear = 0, count = 0\n    init(_ cap: Int) { data = Array(repeating: 0, count: cap) }\n\n    mutating func pushFront(_ v: Int) {\n        front = (front - 1 + data.count) % data.count\n        data[front] = v; count += 1\n    }\n    mutating func pushBack(_ v: Int) {\n        data[rear] = v; rear = (rear + 1) % data.count; count += 1\n    }\n    mutating func popFront() -> Int {\n        let v = data[front]; front = (front + 1) % data.count; count -= 1; return v\n    }\n    mutating func popBack() -> Int {\n        rear = (rear - 1 + data.count) % data.count; count -= 1; return data[rear]\n    }\n}\n\nvar d = ArrayDeque(8)\nd.pushBack(10); d.pushFront(5); d.pushBack(20)\nprint("Front:", d.popFront(), "Back:", d.popBack())',
        kotlin:
          'fun main() {\n    val deque = ArrayDeque<Int>()\n    deque.addLast(10)\n    deque.addFirst(5)\n    deque.addLast(20)\n    println("Front=${deque.removeFirst()} Back=${deque.removeLast()}")\n}',
        scala:
          'import scala.collection.mutable.ArrayDeque\n\nobject Main extends App {\n  val deque = ArrayDeque[Int]()\n  deque.append(10)\n  deque.prepend(5)\n  deque.append(20)\n  println(s"Front=${deque.removeHead()} Back=${deque.removeLast()}")\n}',
      },
    },
    {
      name: "Sliding Window Maximum",
      href: "/algorithms/queues/sliding-window-max",
      type: "Hard",
      related: [
        {
          name: "Double-ended Queue (Deque)",
          href: "/algorithms/queues/deque",
        },
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
        {
          name: "Sparse Table",
          href: "/algorithms/range_structures/sparse-table",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Sliding Window Maximum",
        },
        {
          tag: "p",
          text: "Given an array and a window size k, Sliding Window Maximum asks for the maximum value within every contiguous window of size k as it slides from the start of the array to the end. The brute-force approach recomputes the maximum from scratch for every window position, costing O(nk) — a monotonic deque solves it in O(n) total, regardless of k.",
        },
        {
          tag: "p",
          text: "The technique maintains a deque of INDICES (not values) kept in strictly decreasing order of their corresponding VALUES from front to back — so the front of the deque always holds the index of the current window's maximum. As the window slides, indices that fall outside the window are removed from the front, and any index whose value is beaten by a new arriving element is removed from the back (since it can never be the maximum again, exactly like the monotonic stack pattern).",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal sliding-window-maximum (or minimum, with the deque direction flipped) problem",
            "Any 'maximum/minimum over every window of size k' query — this beats a heap-based O(n log k) approach with a true O(n) bound",
            "Streaming data analysis where a running max/min over the most recent k data points must be maintained efficiently in real time",
            "As a building block for more complex sliding-window DP optimisations, where a monotonic deque can shave an O(k) or O(log k) factor off an otherwise slower per-window computation",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The monotonic deque here is the natural 'queue version' of the monotonic stack from the Stacks section — same core idea (pop invalidated elements before pushing), but now elements ALSO need to be removed from the opposite end once they age out of the window.",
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
            text: "Every element must be pushed onto the deque at least once to be considered as a potential window maximum — there's no shortcut even for the most favourable value arrangement.",
          },
          {
            tag: "ul",
            items: [
              "n elements, each pushed exactly once: O(n)",
              "Best case still requires the full single pass to correctly determine every window's maximum",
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
            text: "Identical amortised-analysis argument to the monotonic stack: every element is pushed exactly once and removed (from either the front, due to expiring out of the window, or the back, due to being beaten by a larger value) at most once across the entire algorithm.",
          },
          {
            tag: "ul",
            items: [
              "Total pushes across the whole run: exactly n",
              "Total removals (front + back combined) across the whole run: at most n",
              "Combined: O(n), regardless of how removals are distributed across iterations",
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
            text: "Even the input arrangement causing the most back-removal in a single iteration (e.g. a strictly increasing run suddenly capped, popping many elements at once) doesn't break the amortised O(n) bound, since the total work is accounted for across the entire run, not per iteration.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(n)",
              "This is a dramatic improvement over the brute-force O(nk) approach and even beats a max-heap-based O(n log k) approach",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(k)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "If the array is strictly decreasing, each new element immediately becomes the sole occupant of the deque (since it's smaller than everything already there, it gets appended, but everything BEFORE it that's now within range was already larger and stays — actually for the deque to stay at size 1, values would need to be strictly increasing, immediately invalidating everything before): the deque size is bounded by the window size k in all cases, with O(1) being achievable only in special strictly-favourable sub-cases.",
          },
          {
            tag: "ul",
            items: [
              "Deque size is always bounded above by k, the window size, regardless of value arrangement — best case can be as small as O(1) for specific patterns",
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
            text: "The deque can never hold more than k elements at once, since indices that fall outside the current window are always removed from the front regardless of their value — this caps the deque's size structurally, not just by happenstance.",
          },
          {
            tag: "ul",
            items: [
              "Deque: bounded by O(k), the window size, regardless of input value distribution",
              "Output array (one maximum per window): O(n − k + 1) = O(n)",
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
            text: "If the array is strictly decreasing within every window (so nothing ever gets removed from the back, only eventually from the front as the window slides), the deque holds close to its maximum possible size of k throughout.",
          },
          {
            tag: "ul",
            items: [
              "Deque: up to O(k), the structural maximum imposed by the window-boundary removal rule",
              "Total space including output: O(n + k) = O(n), since k ≤ n always",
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
          text: "function maxSlidingWindow(arr, k):\n    deque ← empty deque             // stores indices, decreasing by value front-to-back\n    result ← empty array\n\n    for i from 0 to length(arr) − 1:\n        // Remove indices that have fallen out of the window from the front\n        while deque is not empty and deque.front() <= i − k:\n            popFront(deque)\n\n        // Remove indices from the back whose values are beaten by arr[i]\n        while deque is not empty and arr[deque.back()] < arr[i]:\n            popBack(deque)\n\n        pushBack(deque, i)\n\n        if i >= k − 1:\n            result.append(arr[deque.front()])   // front always holds the current max\n\n    return result",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a deque of indices kept in strictly decreasing order of their VALUES from front to back — the front always represents the largest value currently within the active window.",
            "For each new index i, first remove any index from the FRONT of the deque that has aged out of the current window (its index is too far behind i to still be within the k-wide range).",
            "Next, remove any index from the BACK of the deque whose value is smaller than arr[i] — those values can never be the maximum of any future window that also contains i, since arr[i] is both more recent and at least as large.",
            "Push the current index i onto the back of the deque.",
            "Once the window has reached its full size (i ≥ k − 1), the front of the deque holds the index of the current window's maximum — record its value in the result.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The deque invariant — strictly decreasing values from front to back, containing only indices within the current window — is maintained by two complementary removal rules: front-removal correctly discards indices that have physically left the window's range, and back-removal correctly discards values that can never again be the maximum, since any future window containing both the discarded index and i would prefer i's value (it's both newer, so it stays in range longer, and at least as large). Because every surviving index in the deque is genuinely both in-range and 'still competitive', and the deque remains sorted in decreasing order, the front element is guaranteed to be the maximum of all currently-valid candidates — which is exactly the maximum of the current window.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <deque>\n\nusing namespace std;\n\nvector<int> maxSlidingWindow(const vector<int>& nums, int k) {\n    deque<int> dequeue; \n    vector<int> ans;\n\n    for (int i = 0; i < nums.size(); i++) {\n        // Remove elements not within the window\n        if (!dequeue.empty() && dequeue.front() == i - k) {\n            dequeue.pop_front();\n        }\n        \n        // Remove elements smaller than the current element\n        while (!dequeue.empty() && nums[dequeue.back()] < nums[i]) {\n            dequeue.pop_back();\n        }\n        \n        dequeue.push_back(i);\n        \n        // Push the maximum element of the current window\n        if (i >= k - 1) {\n            ans.push_back(nums[dequeue.front()]);\n        }\n    }\n    return ans;\n}\n\nint main() {\n    vector<int> nums = {1, 3, -1, -3, 5, 3, 6, 7};\n    int k = 3;\n    vector<int> result = maxSlidingWindow(nums, k);\n    \n    for (int val : result) cout << val << " ";\n    cout << "\\n";\n    return 0;\n}',
        python:
          'from collections import deque\n\ndef max_sliding_window(nums, k):\n    dequeue = deque()\n    ans = []\n    \n    for i in range(len(nums)):\n        if dequeue and dequeue[0] == i - k:\n            dequeue.popleft()\n            \n        while dequeue and nums[dequeue[-1]] < nums[i]:\n            dequeue.pop()\n            \n        dequeue.append(i)\n        \n        if i >= k - 1:\n            ans.append(nums[dequeue[0]])\n            \n    return ans\n\nif __name__ == "__main__":\n    nums = [1, 3, -1, -3, 5, 3, 6, 7]\n    k = 3\n    print(max_sliding_window(nums, k))',
        java: "import java.util.ArrayDeque;\nimport java.util.Deque;\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static List<Integer> maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dequeue = new ArrayDeque<>();\n        List<Integer> ans = new ArrayList<>();\n        \n        for (int i = 0; i < nums.length; i++) {\n            if (!dequeue.isEmpty() && dequeue.peekFirst() == i - k) {\n                dequeue.pollFirst();\n            }\n            \n            while (!dequeue.isEmpty() && nums[dequeue.peekLast()] < nums[i]) {\n                dequeue.pollLast();\n            }\n            \n            dequeue.offerLast(i);\n            \n            if (i >= k - 1) {\n                ans.add(nums[dequeue.peekFirst()]);\n            }\n        }\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {1, 3, -1, -3, 5, 3, 6, 7};\n        int k = 3;\n        List<Integer> result = maxSlidingWindow(nums, k);\n        System.out.println(result);\n    }\n}",
        js: "function maxSlidingWindow(nums, k) {\n    const dequeue = [];\n    const ans = [];\n    let head = 0; // Simulate O(1) popFront\n    \n    for (let i = 0; i < nums.length; i++) {\n        if (head < dequeue.length && dequeue[head] === i - k) {\n            head++;\n        }\n        \n        while (dequeue.length > head && nums[dequeue[dequeue.length - 1]] < nums[i]) {\n            dequeue.pop();\n        }\n        \n        dequeue.push(i);\n        \n        if (i >= k - 1) {\n            ans.push(nums[dequeue[head]]);\n        }\n    }\n    return ans;\n}\n\nconst nums = [1, 3, -1, -3, 5, 3, 6, 7];\nconst k = 3;\nconsole.log(maxSlidingWindow(nums, k));",
        c: '#include <stdio.h>\n\nvoid maxSlidingWindow(int *nums, int n, int k) {\n    int deque[1024], head = 0, tail = 0;\n    for (int i = 0; i < n; i++) {\n        if (head < tail && deque[head] <= i - k) head++;\n        while (head < tail && nums[deque[tail - 1]] <= nums[i]) tail--;\n        deque[tail++] = i;\n        if (i >= k - 1) printf("%d ", nums[deque[head]]);\n    }\n    printf("\\n");\n}\n\nint main(void) {\n    int nums[] = {1, 3, -1, -3, 5, 3, 6, 7};\n    maxSlidingWindow(nums, 8, 3);\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Solution {\n    static int[] MaxSlidingWindow(int[] nums, int k) {\n        var deque = new LinkedList<int>();\n        var res = new int[nums.Length - k + 1];\n        for (int i = 0; i < nums.Length; i++) {\n            if (deque.Count > 0 && deque.First!.Value <= i - k) deque.RemoveFirst();\n            while (deque.Count > 0 && nums[deque.Last!.Value] <= nums[i]) deque.RemoveLast();\n            deque.AddLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[deque.First!.Value];\n        }\n        return res;\n    }\n    static void Main() {\n        Console.WriteLine(string.Join(", ", MaxSlidingWindow(new[]{1,3,-1,-3,5,3,6,7}, 3)));\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc maxSlidingWindow(nums []int, k int) []int {\n    deque := make([]int, 0, k)\n    res := make([]int, 0, len(nums)-k+1)\n    for i, x := range nums {\n        if len(deque) > 0 && deque[0] <= i-k { deque = deque[1:] }\n        for len(deque) > 0 && nums[deque[len(deque)-1]] <= x { deque = deque[:len(deque)-1] }\n        deque = append(deque, i)\n        if i >= k-1 { res = append(res, nums[deque[0]]) }\n    }\n    return res\n}\n\nfunc main() {\n    fmt.Println(maxSlidingWindow([]int{1, 3, -1, -3, 5, 3, 6, 7}, 3))\n}',
        rust: 'use std::collections::VecDeque;\n\nfn max_sliding_window(nums: &[i32], k: usize) -> Vec<i32> {\n    let mut deque: VecDeque<usize> = VecDeque::new();\n    let mut res = Vec::new();\n    for i in 0..nums.len() {\n        if let Some(&front) = deque.front() {\n            if front + k <= i { deque.pop_front(); }\n        }\n        while let Some(&back) = deque.back() {\n            if nums[back] <= nums[i] { deque.pop_back(); } else { break; }\n        }\n        deque.push_back(i);\n        if i + 1 >= k { res.push(nums[*deque.front().unwrap()]); }\n    }\n    res\n}\n\nfn main() {\n    println!("{:?}", max_sliding_window(&[1, 3, -1, -3, 5, 3, 6, 7], 3));\n}',
        swift:
          "func maxSlidingWindow(_ nums: [Int], _ k: Int) -> [Int] {\n    var deque: [Int] = []\n    var head = 0\n    var res: [Int] = []\n    for i in 0..<nums.count {\n        if head < deque.count && deque[head] <= i - k { head += 1 }\n        while head < deque.count && nums[deque.last!] <= nums[i] { deque.removeLast() }\n        deque.append(i)\n        if i >= k - 1 { res.append(nums[deque[head]]) }\n    }\n    return res\n}\n\nprint(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3))",
        kotlin:
          'fun maxSlidingWindow(nums: IntArray, k: Int): IntArray {\n    val deque = ArrayDeque<Int>()\n    val res = IntArray(nums.size - k + 1)\n    for (i in nums.indices) {\n        if (deque.isNotEmpty() && deque.first() <= i - k) deque.removeFirst()\n        while (deque.isNotEmpty() && nums[deque.last()] <= nums[i]) deque.removeLast()\n        deque.addLast(i)\n        if (i >= k - 1) res[i - k + 1] = nums[deque.first()]\n    }\n    return res\n}\n\nfun main() {\n    println(maxSlidingWindow(intArrayOf(1, 3, -1, -3, 5, 3, 6, 7), 3).joinToString(", "))\n}',
        scala:
          'import scala.collection.mutable.ArrayDeque\n\nobject Main extends App {\n  def maxSlidingWindow(nums: Array[Int], k: Int): Array[Int] = {\n    val deque = ArrayDeque[Int]()\n    val res = new Array[Int](nums.length - k + 1)\n    for (i <- nums.indices) {\n      if (deque.nonEmpty && deque.head <= i - k) deque.removeHead()\n      while (deque.nonEmpty && nums(deque.last) <= nums(i)) deque.removeLast()\n      deque.append(i)\n      if (i >= k - 1) res(i - k + 1) = nums(deque.head)\n    }\n    res\n  }\n  println(maxSlidingWindow(Array(1, 3, -1, -3, 5, 3, 6, 7), 3).mkString(", "))\n}',
      },
    },
  ],
  desc: "Deque, sliding window max, BFS patterns",
  complexity: "O(n)",
  featured: true,
};

export default QUEUES_SECTION;

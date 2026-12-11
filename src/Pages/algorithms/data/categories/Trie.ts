const TRIES_SECTION = {
  name: "Tries",
  href: "/algorithms/tries",
  iconId: "Trie",
  hoverIconId: "Trie",
  about: [
    {
      tag: "h1",
      text: "Tries (Prefix Trees)",
    },
    {
      tag: "p",
      text: "Imagine looking up a word in a giant dictionary where words that share the same opening letters—like 'algo', 'algorithm', and 'algebra'—all share the exact same path from the root: a → l → g. That is a Trie (pronounced 'try', from reTRIEval). Every edge is one character, and every node represents a prefix.",
    },
    {
      tag: "p",
      text: "Why use a Trie instead of a Hash Set? A Hash Set can tell you whether an exact word exists in O(m), but it has no idea which words START with 'alg' without scanning the entire dictionary. A Trie answers exact lookups, prefix checks, autocomplete suggestions, and wildcard searches in time proportional ONLY to the query length m—completely independent of whether you store 100 words or 10 million.",
    },
    {
      tag: "h2",
      text: "Tries roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Implement Trie](/algorithms/tries/implementation)",
          "Medium",
          "Store words as character-labeled tree paths for O(m) insert, search, and prefix check",
          "O(m)",
          "O(m)",
        ],
        [
          "[Trie Prefix Autocomplete](/algorithms/tries/autocomplete)",
          "Easy",
          "Walk to the prefix node in O(m) and DFS its subtree to collect matching completions",
          "O(m + k)",
          "O(L)",
        ],
        [
          "[Add and Search Words](/algorithms/tries/add-search)",
          "Medium",
          "Support '.' wildcards by branching DFS across all active children at wildcard positions",
          "O(m)",
          "O(m)",
        ],
        [
          "[Word Search II](/algorithms/tries/word-search-ii)",
          "Hard",
          "Guide 2D grid backtracking with a Trie to find many dictionary words simultaneously",
          "O(m · 4 · 3^(L−1))",
          "O(N)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Every time a problem mentions prefix matching, autocomplete, wildcard dictionary search, or searching many words simultaneously on a 2D grid, a Trie is your strongest tool.",
    },
  ],
  items: [
    {
      name: "Implement Trie",
      href: "/algorithms/tries/implementation",
      type: "Medium",
      related: [
        {
          name: "Trie Prefix Autocomplete",
          href: "/algorithms/tries/autocomplete",
        },
        {
          name: "Add and Search Words",
          href: "/algorithms/tries/add-search",
        },
        {
          name: "Word Search II",
          href: "/algorithms/tries/word-search-ii",
        },
        {
          name: "KMP Algorithm",
          href: "/algorithms/strings/kmp",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Implement Trie",
        },
        {
          tag: "p",
          text: "Implementing a trie from scratch means building the prefix-tree structure itself: a root node with no associated character, and a set of operations — insert, search (exact word match), and startsWith (prefix match) — each implemented as a simple character-by-character walk down the tree from the root, following or creating child links as needed.",
        },
        {
          tag: "p",
          text: "Each trie node typically holds an array (or hash map) of child pointers, one slot per possible next character, plus a boolean flag marking whether the path ending at this node spells a COMPLETE inserted word (as distinct from merely being a prefix of some longer word) — this distinction between 'is a prefix' and 'is a complete word' is what differentiates search() from startsWith().",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Implementing the trie ADT from primitives, typically as a foundational interview question testing understanding of tree-based prefix structures before tackling harder trie-based problems",
            "As the necessary building block before Word Search II (above) or Add and Search Words (below) — both rely on having a working trie implementation as their foundation",
            "Autocomplete and typeahead search systems, where the underlying data structure for 'find all words starting with this prefix' is almost always a trie variant",
            "IP routing tables (longest-prefix-match lookups) use a trie-like structure operating on the BITS of an IP address rather than characters — the same core prefix-tree principle applied to a different alphabet",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Using a fixed-size array of 26 children (for lowercase English letters) instead of a hash map per node trades some memory (most slots are unused/null for any given node) for simpler, branch-free O(1) child access — a common, deliberate trade-off in trie implementations restricted to a small, known alphabet.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(m)",
          },
          {
            tag: "p",
            text: "Every trie operation must walk the full length of the word or prefix being processed — there's no shortcut even for the most favourable trie structure, since correctness requires confirming every character along the path.",
          },
          {
            tag: "ul",
            items: [
              "insert: walk (or create) m nodes, one per character of the word: O(m)",
              "search / startsWith: walk m nodes, following existing child links: O(m)",
              "This holds even in the best case, since the full word/prefix must be traversed to confirm or deny its presence",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(m)",
          },
          {
            tag: "p",
            text: "Every operation performs exactly one O(1) child-lookup per character of the word being processed, regardless of how many other words are already stored in the trie or how deeply nested the relevant path is.",
          },
          {
            tag: "ul",
            items: [
              "m character lookups, each O(1) with array-based children (or O(1) average with hash-map-based children): O(m) total",
              "Crucially, this cost is COMPLETELY INDEPENDENT of n, the number of other words stored in the trie — a key structural advantage over a sorted list or balanced tree of strings, where operations typically scale with both word length AND the logarithm of the total word count",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(m)",
          },
          {
            tag: "p",
            text: "No trie size or word content increases the cost beyond the fixed per-character walk — this is simultaneously the best, average, and worst case, since trie traversal has no value-dependent branching or backtracking.",
          },
          {
            tag: "ul",
            items: [
              "Worst case identical to best/average: O(m)",
              "This matches the trivial lower bound: any operation that must confirm or construct every character of an m-length string requires at least m character-level steps",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(m)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "If inserting a word that's entirely a prefix of an ALREADY-inserted longer word (or shares its entire path with an existing word), no new nodes need to be created at all — only the existing end node's isEndOfWord flag needs to be set.",
          },
          {
            tag: "ul",
            items: [
              "If the word's full path already exists in the trie: O(1) additional space (just flipping a flag)",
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
            text: "Inserting a word requires creating new nodes only for the portion of its path that DOESN'T already exist in the trie — for typical word lists with some but not complete prefix overlap, this is some fraction of m.",
          },
          {
            tag: "ul",
            items: [
              "New nodes created: up to O(m), depending on how much of the word's prefix path already exists from previously inserted words",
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
            text: "If a word shares NO prefix at all with any previously inserted word, every one of its m characters requires a brand new node.",
          },
          {
            tag: "ul",
            items: [
              "Worst case (zero shared prefix with existing trie content): O(m) new nodes for a single insertion",
              "Across n total inserted words with total combined length N (sum of all word lengths), the trie's total size is bounded by O(N) in the worst case of no shared prefixes at all, but can be substantially smaller when words share common prefixes",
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
          text: "class TrieNode:\n    children ← array of size 26 (or hash map), all null\n    isEndOfWord ← false\n\nclass Trie:\n    root ← new TrieNode()\n\n    function insert(word):\n        node ← root\n        for char in word:\n            idx ← char − 'a'\n            if node.children[idx] is null:\n                node.children[idx] ← new TrieNode()\n            node ← node.children[idx]\n        node.isEndOfWord ← true\n\n    function search(word):\n        node ← walkToNode(word)\n        return node is not null and node.isEndOfWord\n\n    function startsWith(prefix):\n        node ← walkToNode(prefix)\n        return node is not null\n\n    function walkToNode(s):\n        node ← root\n        for char in s:\n            idx ← char − 'a'\n            if node.children[idx] is null:\n                return null                  // path doesn't exist — no word/prefix match\n            node ← node.children[idx]\n        return node",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "insert: starting from the root, walk the word one character at a time. For each character, if the corresponding child doesn't yet exist, create it. Move into that child, and after processing all characters, mark the final node's isEndOfWord flag as true.",
            "walkToNode (a shared helper for search and startsWith): starting from the root, follow each character's child link. If at any point the required child doesn't exist, the string isn't present (as either a full word or even a partial prefix) — return null immediately.",
            "search: walk to the node corresponding to the full word; it's a valid match only if the walk succeeded AND the final node is explicitly marked as the end of a word (not just a prefix of some longer word).",
            "startsWith: walk to the node corresponding to the prefix; it's a valid prefix match as long as the walk succeeded at all — the isEndOfWord flag is irrelevant here, since ANY successful walk (regardless of whether it ends on a complete word) confirms the prefix exists.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "By construction, a path from the root through a sequence of child links exists in the trie if and only if some inserted word has that exact sequence as a prefix — every insert operation creates exactly the nodes needed to represent the word's full character path, and never removes or alters any other word's path. The isEndOfWord flag correctly distinguishes 'this exact string was inserted as a complete word' from 'this string is merely a prefix of something longer that was inserted' — search() correctly requires this flag (since an exact word match requires both path existence AND being a designated complete-word endpoint), while startsWith() correctly ignores it (since any successful path walk, regardless of endpoint status, confirms that prefix is shared by at least one inserted word).",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++)\n            children[i] = nullptr;\n    }\n};\n\nvoid insert(TrieNode* root, const string& word) {\n    TrieNode* node = root;\n    for (char ch : word) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) {\n            node->children[idx] = new TrieNode();\n        }\n        node = node->children[idx];\n    }\n    node->isEndOfWord = true;\n}\n\nbool search(TrieNode* root, const string& word) {\n    TrieNode* node = root;\n    for (char ch : word) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) return false;\n        node = node->children[idx];\n    }\n    return node != nullptr && node->isEndOfWord;\n}\n\nbool startsWith(TrieNode* root, const string& prefix) {\n    TrieNode* node = root;\n    for (char ch : prefix) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) return false;\n        node = node->children[idx];\n    }\n    return node != nullptr;\n}\n\nint main() {\n    TrieNode* root = new TrieNode();\n    \n    // Expanded insertions to create deep branches and distinct root paths\n    insert(root, "apple"); \n    insert(root, "app"); \n    insert(root, "application"); \n    insert(root, "apt");\n    \n    insert(root, "bat"); \n    insert(root, "batter"); \n    insert(root, "batman"); \n    insert(root, "bath");\n    \n    insert(root, "cat"); \n    insert(root, "cater"); \n    insert(root, "cart");\n    \n    insert(root, "dog"); \n    insert(root, "dove"); \n    insert(root, "door");\n    \n    cout << "Search \'apple\': " << search(root, "apple") << "\\n";           // 1\n    cout << "Search \'batman\': " << search(root, "batman") << "\\n";         // 1\n    cout << "Search \'cat\': " << search(root, "cat") << "\\n";               // 1\n    cout << "Search \'do\': " << search(root, "do") << "\\n";                 // 0\n    \n    cout << "Starts with \'app\': " << startsWith(root, "app") << "\\n";      // 1\n    cout << "Starts with \'batm\': " << startsWith(root, "batm") << "\\n";    // 1\n    cout << "Starts with \'do\': " << startsWith(root, "do") << "\\n";        // 1\n    cout << "Starts with \'xyz\': " << startsWith(root, "xyz") << "\\n";      // 0\n    \n    return 0;\n}',
        python:
          'class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end_of_word = False\n\ndef insert(root, word):\n    node = root\n    for char in word:\n        if char not in node.children:\n            node.children[char] = TrieNode()\n        node = node.children[char]\n    node.is_end_of_word = True\n\ndef search(root, word):\n    node = root\n    for char in word:\n        if char not in node.children:\n            return False\n        node = node.children[char]\n    return node.is_end_of_word\n\ndef starts_with(root, prefix):\n    node = root\n    for char in prefix:\n        if char not in node.children:\n            return False\n        node = node.children[char]\n    return True\n\nif __name__ == "__main__":\n    root = TrieNode()\n    \n    # Expanded insertions to create deep branches and distinct root paths\n    words_to_insert = [\n        "apple", "app", "application", "apt",\n        "bat", "batter", "batman", "bath",\n        "cat", "cater", "cart",\n        "dog", "dove", "door"\n    ]\n    for w in words_to_insert:\n        insert(root, w)\n    \n    print(f"Search \'apple\': {search(root, \'apple\')}")           # True\n    print(f"Search \'batman\': {search(root, \'batman\')}")         # True\n    print(f"Search \'cat\': {search(root, \'cat\')}")               # True\n    print(f"Search \'do\': {search(root, \'do\')}")                 # False\n    \n    print(f"Starts with \'app\': {starts_with(root, \'app\')}")     # True\n    print(f"Starts with \'batm\': {starts_with(root, \'batm\')}")   # True\n    print(f"Starts with \'do\': {starts_with(root, \'do\')}")       # True\n    print(f"Starts with \'xyz\': {starts_with(root, \'xyz\')}")     # False',
        java: 'public class Main {\n    static class TrieNode {\n        TrieNode[] children = new TrieNode[26];\n        boolean isEndOfWord = false;\n    }\n\n    public static void insert(TrieNode root, String word) {\n        TrieNode node = root;\n        for (char c : word.toCharArray()) {\n            int index = c - \'a\';\n            if (node.children[index] == null) {\n                node.children[index] = new TrieNode();\n            }\n            node = node.children[index];\n        }\n        node.isEndOfWord = true;\n    }\n\n    public static boolean search(TrieNode root, String word) {\n        TrieNode node = root;\n        for (char c : word.toCharArray()) {\n            int index = c - \'a\';\n            if (node.children[index] == null) return false;\n            node = node.children[index];\n        }\n        return node.isEndOfWord;\n    }\n\n    public static boolean startsWith(TrieNode root, String prefix) {\n        TrieNode node = root;\n        for (char c : prefix.toCharArray()) {\n            int index = c - \'a\';\n            if (node.children[index] == null) return false;\n            node = node.children[index];\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        TrieNode root = new TrieNode();\n        \n        // Expanded insertions to create deep branches and distinct root paths\n        String[] wordsToInsert = {\n            "apple", "app", "application", "apt",\n            "bat", "batter", "batman", "bath",\n            "cat", "cater", "cart",\n            "dog", "dove", "door"\n        };\n        for (String w : wordsToInsert) insert(root, w);\n        \n        System.out.println("Search \'apple\': " + search(root, "apple"));           // true\n        System.out.println("Search \'batman\': " + search(root, "batman"));         // true\n        System.out.println("Search \'cat\': " + search(root, "cat"));               // true\n        System.out.println("Search \'do\': " + search(root, "do"));                 // false\n        \n        System.out.println("Starts with \'app\': " + startsWith(root, "app"));      // true\n        System.out.println("Starts with \'batm\': " + startsWith(root, "batm"));    // true\n        System.out.println("Starts with \'do\': " + startsWith(root, "do"));        // true\n        System.out.println("Starts with \'xyz\': " + startsWith(root, "xyz"));      // false\n    }\n}',
        js: 'function createTrieNode() {\n    return { children: {}, isEndOfWord: false };\n}\n\nfunction insert(root, word) {\n    let node = root;\n    for (let char of word) {\n        if (!node.children[char]) {\n            node.children[char] = createTrieNode();\n        }\n        node = node.children[char];\n    }\n    node.isEndOfWord = true;\n}\n\nfunction search(root, word) {\n    let node = root;\n    for (let char of word) {\n        if (!node.children[char]) return false;\n        node = node.children[char];\n    }\n    return node.isEndOfWord;\n}\n\nfunction startsWith(root, prefix) {\n    let node = root;\n    for (let char of prefix) {\n        if (!node.children[char]) return false;\n        node = node.children[char];\n    }\n    return true;\n}\n\nconst root = createTrieNode();\n\n// Expanded insertions to create deep branches and distinct root paths\nconst wordsToInsert = [\n    "apple", "app", "application", "apt",\n    "bat", "batter", "batman", "bath",\n    "cat", "cater", "cart",\n    "dog", "dove", "door"\n];\nfor (let w of wordsToInsert) insert(root, w);\n\nconsole.log("Search \'apple\':", search(root, "apple"));           // true\nconsole.log("Search \'batman\':", search(root, "batman"));         // true\nconsole.log("Search \'cat\':", search(root, "cat"));               // true\nconsole.log("Search \'do\':", search(root, "do"));                 // false\n\nconsole.log("Starts with \'app\':", startsWith(root, "app"));      // true\nconsole.log("Starts with \'batm\':", startsWith(root, "batm"));    // true\nconsole.log("Starts with \'do\':", startsWith(root, "do"));        // true\nconsole.log("Starts with \'xyz\':", startsWith(root, "xyz"));      // false',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct TrieNode {\n    struct TrieNode *children[26];\n    bool isEnd;\n} TrieNode;\n\nTrieNode *newNode(void) { return calloc(1, sizeof(TrieNode)); }\n\nvoid insert(TrieNode *root, const char *word) {\n    TrieNode *curr = root;\n    for (int i = 0; word[i]; i++) {\n        int idx = word[i] - \'a\';\n        if (!curr->children[idx]) curr->children[idx] = newNode();\n        curr = curr->children[idx];\n    }\n    curr->isEnd = true;\n}\n\nbool search(TrieNode *root, const char *word) {\n    TrieNode *curr = root;\n    for (int i = 0; word[i]; i++) {\n        int idx = word[i] - \'a\';\n        if (!curr->children[idx]) return false;\n        curr = curr->children[idx];\n    }\n    return curr->isEnd;\n}\n\nbool startsWith(TrieNode *root, const char *prefix) {\n    TrieNode *curr = root;\n    for (int i = 0; prefix[i]; i++) {\n        int idx = prefix[i] - \'a\';\n        if (!curr->children[idx]) return false;\n        curr = curr->children[idx];\n    }\n    return true;\n}\n\nint main(void) {\n    TrieNode *root = newNode();\n    insert(root, "apple");\n    printf("search(apple)=%d startsWith(app)=%d\\n", search(root, "apple"), startsWith(root, "app"));\n    return 0;\n}',
        "c#": 'using System;\n\nclass Trie {\n    class Node { public Node?[] Children = new Node[26]; public bool IsEnd; }\n    private readonly Node root = new();\n\n    public void Insert(string word) {\n        Node curr = root;\n        foreach (char c in word) {\n            int i = c - \'a\';\n            curr.Children[i] ??= new Node();\n            curr = curr.Children[i]!;\n        }\n        curr.IsEnd = true;\n    }\n    public bool Search(string word) {\n        Node? curr = root;\n        foreach (char c in word) { curr = curr.Children[c - \'a\']; if (curr == null) return false; }\n        return curr.IsEnd;\n    }\n    public bool StartsWith(string prefix) {\n        Node? curr = root;\n        foreach (char c in prefix) { curr = curr.Children[c - \'a\']; if (curr == null) return false; }\n        return true;\n    }\n    static void Main() {\n        var t = new Trie(); t.Insert("apple");\n        Console.WriteLine($"{t.Search("apple")} {t.StartsWith("app")}");\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype TrieNode struct {\n    children [26]*TrieNode\n    isEnd    bool\n}\n\ntype Trie struct{ root *TrieNode }\n\nfunc NewTrie() *Trie { return &Trie{root: &TrieNode{}} }\n\nfunc (t *Trie) Insert(word string) {\n    curr := t.root\n    for i := 0; i < len(word); i++ {\n        idx := word[i] - \'a\'\n        if curr.children[idx] == nil { curr.children[idx] = &TrieNode{} }\n        curr = curr.children[idx]\n    }\n    curr.isEnd = true\n}\n\nfunc (t *Trie) Search(word string) bool {\n    curr := t.root\n    for i := 0; i < len(word); i++ {\n        curr = curr.children[word[i]-\'a\']\n        if curr == nil { return false }\n    }\n    return curr.isEnd\n}\n\nfunc (t *Trie) StartsWith(prefix string) bool {\n    curr := t.root\n    for i := 0; i < len(prefix); i++ {\n        curr = curr.children[prefix[i]-\'a\']\n        if curr == nil { return false }\n    }\n    return true\n}\n\nfunc main() {\n    t := NewTrie(); t.Insert("apple")\n    fmt.Println(t.Search("apple"), t.StartsWith("app"))\n}',
        rust: '#[derive(Default)]\nstruct TrieNode {\n    children: [Option<Box<TrieNode>>; 26],\n    is_end: bool,\n}\n\nimpl TrieNode {\n    fn insert(&mut self, word: &str) {\n        let mut curr = self;\n        for b in word.bytes() {\n            let idx = (b - b\'a\') as usize;\n            curr = curr.children[idx].get_or_insert_with(|| Box::new(TrieNode::default()));\n        }\n        curr.is_end = true;\n    }\n    fn search(&self, word: &str) -> bool {\n        let mut curr = self;\n        for b in word.bytes() {\n            match &curr.children[(b - b\'a\') as usize] {\n                Some(next) => curr = next,\n                None => return false,\n            }\n        }\n        curr.is_end\n    }\n    fn starts_with(&self, prefix: &str) -> bool {\n        let mut curr = self;\n        for b in prefix.bytes() {\n            match &curr.children[(b - b\'a\') as usize] {\n                Some(next) => curr = next,\n                None => return false,\n            }\n        }\n        true\n    }\n}\n\nfn main() {\n    let mut trie = TrieNode::default();\n    trie.insert("apple");\n    println!("{} {}", trie.search("apple"), trie.starts_with("app"));\n}',
        swift:
          'final class TrieNode {\n    var children: [Character: TrieNode] = [:]\n    var isEnd = false\n}\n\nclass Trie {\n    private let root = TrieNode()\n    func insert(_ word: String) {\n        var curr = root\n        for ch in word {\n            if curr.children[ch] == nil { curr.children[ch] = TrieNode() }\n            curr = curr.children[ch]!\n        }\n        curr.isEnd = true\n    }\n    func search(_ word: String) -> Bool {\n        var curr = root\n        for ch in word {\n            guard let next = curr.children[ch] else { return false }\n            curr = next\n        }\n        return curr.isEnd\n    }\n    func startsWith(_ prefix: String) -> Bool {\n        var curr = root\n        for ch in prefix {\n            guard let next = curr.children[ch] else { return false }\n            curr = next\n        }\n        return true\n    }\n}\n\nlet t = Trie(); t.insert("apple")\nprint(t.search("apple"), t.startsWith("app"))',
        kotlin:
          'class Trie {\n    private class Node {\n        val children = arrayOfNulls<Node>(26)\n        var isEnd = false\n    }\n    private val root = Node()\n\n    fun insert(word: String) {\n        var curr = root\n        for (ch in word) {\n            val idx = ch - \'a\'\n            if (curr.children[idx] == null) curr.children[idx] = Node()\n            curr = curr.children[idx]!!\n        }\n        curr.isEnd = true\n    }\n    fun search(word: String): Boolean {\n        var curr: Node? = root\n        for (ch in word) { curr = curr?.children?.get(ch - \'a\') ?: return false }\n        return curr!!.isEnd\n    }\n    fun startsWith(prefix: String): Boolean {\n        var curr: Node? = root\n        for (ch in prefix) { curr = curr?.children?.get(ch - \'a\') ?: return false }\n        return true\n    }\n}\n\nfun main() {\n    val t = Trie(); t.insert("apple")\n    println("${t.search("apple")} ${t.startsWith("app")}")\n}',
        scala:
          'class Trie {\n  private class Node {\n    val children = new Array[Node](26)\n    var isEnd = false\n  }\n  private val root = new Node()\n\n  def insert(word: String): Unit = {\n    var curr = root\n    for (ch <- word) {\n      val idx = ch - \'a\'\n      if (curr.children(idx) == null) curr.children(idx) = new Node()\n      curr = curr.children(idx)\n    }\n    curr.isEnd = true\n  }\n  def search(word: String): Boolean = {\n    var curr = root\n    for (ch <- word) {\n      curr = curr.children(ch - \'a\')\n      if (curr == null) return false\n    }\n    curr.isEnd\n  }\n  def startsWith(prefix: String): Boolean = {\n    var curr = root\n    for (ch <- prefix) {\n      curr = curr.children(ch - \'a\')\n      if (curr == null) return false\n    }\n    true\n  }\n}\n\nobject Main extends App {\n  val t = new Trie(); t.insert("apple")\n  println(s"${t.search("apple")} ${t.startsWith("app")}")\n}',
      },
    },
    {
      name: "Trie Prefix Autocomplete",
      href: "/algorithms/tries/autocomplete",
      type: "Easy",
      about: [
        {
          tag: "h1",
          text: "Trie Prefix Autocomplete",
        },
        {
          tag: "p",
          text: "Imagine typing 'alg' into a search bar and instantly seeing 'algo', 'algorithm', and 'algebra' pop up before you finish the word. If your dictionary has a million words stored in a plain array or hash set, you would have to scan all one million entries on every single keystroke just to check which ones start with 'alg'.",
        },
        {
          tag: "p",
          text: "A Trie turns that million-word scan into a short walk down a tree. You follow the edges 'a' -> 'l' -> 'g' in just 3 steps, land on the node representing the prefix 'alg', and collect every complete word hanging inside that subtree. Every word that does not start with 'alg' is completely ignored without ever being touched.",
        },
        {
          tag: "h2",
          text: "How it works step by step",
        },
        {
          tag: "ul",
          items: [
            "Walk down the trie character by character along the typed prefix.",
            "If any character edge is missing, no word in the dictionary matches—return an empty list immediately.",
            "Once at the prefix node, run a depth-first search (DFS) through its children, appending characters to a running buffer.",
            "Whenever a node has isEnd = true, record the current string as a suggestion (and optionally cap results at top-k for instant UI rendering).",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "In production search bars, each trie node often caches its top-5 most frequent completions so autocomplete returns in O(m) without even running DFS on every keystroke.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(P + S)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(1) to O(P)",
          },
          {
            tag: "p",
            text: "If the very first character of the prefix is missing from the root's children, autocomplete terminates in O(1) without touching the rest of the Trie.",
          },
          {
            tag: "ul",
            items: ["Immediate miss at root: O(1)", "Miss at depth d ≤ P: O(d) character lookups"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(P + S)",
          },
          {
            tag: "p",
            text: "Walking the prefix costs O(P) and traversing the matching subtree visits S nodes (or stops early once k suggestions are found).",
          },
          {
            tag: "ul",
            items: [
              "Prefix walk: O(P) where P = length(prefix)",
              "Subtree DFS collection: O(S) where S is the number of nodes visited in the matching subtree",
              "Total: O(P + S) — ignores all unrelated dictionary branches",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(P + N · L)",
          },
          {
            tag: "p",
            text: "If the prefix is empty (or shared by every word in the dictionary) and no k cap is set, DFS must visit every node in the Trie.",
          },
          {
            tag: "ul",
            items: [
              "With N words of average length L all matching the prefix, DFS visits O(N · L) nodes",
              "Capping to top-k suggestions bounds output work to O(k · L_max)",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(N · L)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(P + L_max) query / O(N · L) Trie",
          },
          {
            tag: "p",
            text: "When a query misses immediately, query-time auxiliary space is O(1); the prebuilt Trie itself stores shared prefixes compactly.",
          },
          {
            tag: "ul",
            items: [
              "Heavy prefix sharing compresses common stems into single nodes",
              "Query recursion stack on miss: O(1)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(N · L)",
          },
          {
            tag: "p",
            text: "Total memory is dominated by the Trie nodes plus O(L_max) DFS recursion stack and buffer during autocomplete.",
          },
          {
            tag: "ul",
            items: [
              "Trie structure: up to O(N · L · Σ) with fixed-size alphabet arrays, or O(N · L) with hash maps",
              "Query stack + path buffer: O(L_max) where L_max is the longest matching word",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(N · L)",
          },
          {
            tag: "p",
            text: "When all N words share no common prefixes, every character creates a distinct Trie node, and collecting all matches stores O(N · L) output characters.",
          },
          {
            tag: "ul",
            items: [
              "Trie nodes: O(N · L) worst case",
              "DFS stack depth: O(L_max)",
              "Returned suggestions list: up to O(k · L_max) or O(N · L)",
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
          text: "Prefix autocomplete works in two clean phases: first walk down the Trie character-by-character along the query prefix to land on the prefix node, then run a lexicographical DFS over that node's subtree to collect matching words (optionally capped at k results).",
        },
        {
          tag: "code",
          language: "text",
          text: "function autocomplete(root, prefix, k):\n    node ← root\n    for ch in prefix:\n        if ch not in node.children:\n            return []                      // no word starts with prefix\n        node ← node.children[ch]\n\n    results ← []\n    buffer  ← prefix\n\n    function dfs(curr):\n        if length(results) == k:\n            return                         // collected enough suggestions\n        if curr.isEndOfWord:\n            results.append(buffer)\n        for ch in sorted keys of curr.children:\n            buffer.push(ch)\n            dfs(curr.children[ch])\n            buffer.pop()                   // backtrack\n\n    dfs(node)\n    return results",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Start at the Trie root and follow one child edge per character of prefix. This phase takes O(P) time where P = length(prefix), completely independent of dictionary size.",
            "If any character in prefix has no matching child edge, no stored word begins with prefix — return an empty list immediately.",
            "Once positioned at the prefix node, every word in the entire dictionary that starts with prefix lives strictly inside this node's subtree.",
            "Seed a mutable character buffer with prefix and launch a depth-first search (DFS) from the prefix node.",
            "Whenever DFS visits a node marked isEndOfWord, append a snapshot of buffer to results.",
            "Iterate child edges in alphabetical order ('a' → 'z') so suggestions emerge naturally sorted lexicographically; push ch before recursing and pop ch on return to backtrack cleanly.",
            "Stop early as soon as k suggestions have been gathered (if a top-k limit is specified).",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: 'Suppose the Trie stores ["app", "apple", "apply", "bat"] and we query prefix = "app" with k = 3. Phase 1 follows root → \'a\' → \'p\' → \'p\' in 3 steps, skipping the entire \'b\' branch. At node \'p\', isEndOfWord is true, so "app" is added. DFS explores \'l\' → \'e\' (adds "apple"), backtracks to \'l\' → \'y\' (adds "apply"), hits k = 3, and returns ["app", "apple", "apply"].',
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++) children[i] = nullptr;\n    }\n};\n\nvoid insertWord(TrieNode* trie, const string& strWord) {\n    TrieNode* node = trie;\n    for (char ch : strWord) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) node->children[idx] = new TrieNode();\n        node = node->children[idx];\n    }\n    node->isEndOfWord = true;\n}\n\nvoid collectWords(TrieNode* node, string strPath) {\n    if (node->isEndOfWord) cout << strPath << endl;\n    for (int i = 0; i < 26; i++) {\n        if (node->children[i]) {\n            char ch = \'a\' + i;\n            collectWords(node->children[i], strPath + ch);\n        }\n    }\n}\n\nvoid autocomplete(TrieNode* trie, const string& strPrefix) {\n    TrieNode* node = trie;\n    for (char ch : strPrefix) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) return;\n        node = node->children[idx];\n    }\n    collectWords(node, strPrefix);\n}\n\nint main() {\n    TrieNode* trie = new TrieNode();\n    insertWord(trie, "algo");\n    insertWord(trie, "algorithm");\n    insertWord(trie, "algebra");\n    insertWord(trie, "apple");\n\n    autocomplete(trie, "alg");\n    return 0;\n}',
        python:
          'class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n\nclass AutocompleteTrie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word: str) -> None:\n        curr = self.root\n        for ch in word:\n            curr = curr.children.setdefault(ch, TrieNode())\n        curr.is_end = True\n\n    def autocomplete(self, strPrefix: str) -> list[str]:\n        curr = self.root\n        for ch in strPrefix:\n            if ch not in curr.children:\n                return []\n            curr = curr.children[ch]\n        results = []\n        def dfs(node: TrieNode, path: str):\n            if node.is_end:\n                results.append(path)\n            for ch in sorted(node.children):\n                dfs(node.children[ch], path + ch)\n        dfs(curr, strPrefix)\n        return results\n\ntrie = AutocompleteTrie()\nfor w in ["algo", "algorithm", "algebra", "apple"]:\n    trie.insert(w)\nprint(trie.autocomplete("alg"))',
        java: 'import java.util.*;\n\npublic class AutocompleteTrie {\n    static class Node {\n        Node[] child = new Node[26];\n        boolean isEnd;\n    }\n    private final Node root = new Node();\n\n    public void insert(String word) {\n        Node curr = root;\n        for (char c : word.toCharArray()) {\n            int i = c - \'a\';\n            if (curr.child[i] == null) curr.child[i] = new Node();\n            curr = curr.child[i];\n        }\n        curr.isEnd = true;\n    }\n\n    public List<String> autocomplete(String strPrefix) {\n        Node curr = root;\n        for (char c : strPrefix.toCharArray()) {\n            curr = curr.child[c - \'a\'];\n            if (curr == null) return Collections.emptyList();\n        }\n        List<String> res = new ArrayList<>();\n        dfs(curr, new StringBuilder(strPrefix), res);\n        return res;\n    }\n\n    private void dfs(Node node, StringBuilder path, List<String> res) {\n        if (node.isEnd) res.add(path.toString());\n        for (int i = 0; i < 26; i++) {\n            if (node.child[i] != null) {\n                path.append((char) (\'a\' + i));\n                dfs(node.child[i], path, res);\n                path.deleteCharAt(path.length() - 1);\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        AutocompleteTrie trie = new AutocompleteTrie();\n        for (String w : new String[]{"algo", "algorithm", "algebra", "apple"}) trie.insert(w);\n        System.out.println(trie.autocomplete("alg"));\n    }\n}',
        js: 'class TrieNode {\n  constructor() { this.children = {}; this.isEnd = false; }\n}\n\nclass AutocompleteTrie {\n  constructor() { this.root = new TrieNode(); }\n  insert(word) {\n    let curr = this.root;\n    for (const ch of word) {\n      if (!curr.children[ch]) curr.children[ch] = new TrieNode();\n      curr = curr.children[ch];\n    }\n    curr.isEnd = true;\n  }\n  autocomplete(strPrefix) {\n    let curr = this.root;\n    for (const ch of strPrefix) {\n      if (!curr.children[ch]) return [];\n      curr = curr.children[ch];\n    }\n    const res = [];\n    const dfs = (node, path) => {\n      if (node.isEnd) res.push(path);\n      for (const ch of Object.keys(node.children).sort()) {\n        dfs(node.children[ch], path + ch);\n      }\n    };\n    dfs(curr, strPrefix);\n    return res;\n  }\n}\n\nconst trie = new AutocompleteTrie();\n["algo", "algorithm", "algebra", "apple"].forEach(w => trie.insert(w));\nconsole.log(trie.autocomplete("alg"));',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n#include <string.h>\n\ntypedef struct Node {\n    struct Node *child[26];\n    bool isEnd;\n} Node;\n\nNode *newNode(void) { return calloc(1, sizeof(Node)); }\n\nvoid insert(Node *root, const char *w) {\n    Node *c = root;\n    for (int i = 0; w[i]; i++) {\n        int idx = w[i] - \'a\';\n        if (!c->child[idx]) c->child[idx] = newNode();\n        c = c->child[idx];\n    }\n    c->isEnd = true;\n}\n\nvoid dfs(Node *node, char *buf, int len) {\n    if (node->isEnd) { buf[len] = \'\\0\'; printf("%s\\n", buf); }\n    for (int i = 0; i < 26; i++) {\n        if (node->child[i]) {\n            buf[len] = (char)(\'a\' + i);\n            dfs(node->child[i], buf, len + 1);\n        }\n    }\n}\n\nvoid autocomplete(Node *root, const char *strPrefix) {\n    Node *c = root;\n    char buf[128];\n    int len = 0;\n    for (int i = 0; strPrefix[i]; i++) {\n        int idx = strPrefix[i] - \'a\';\n        if (!c->child[idx]) return;\n        buf[len++] = strPrefix[i];\n        c = c->child[idx];\n    }\n    dfs(c, buf, len);\n}\n\nint main(void) {\n    Node *root = newNode();\n    insert(root, "algo"); insert(root, "algorithm"); insert(root, "algebra"); insert(root, "apple");\n    autocomplete(root, "alg");\n    return 0;\n}',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass AutocompleteTrie {\n    class Node { public Node?[] Child = new Node[26]; public bool IsEnd; }\n    private readonly Node root = new();\n\n    public void Insert(string w) {\n        Node c = root;\n        foreach (char ch in w) c = c.Child[ch - \'a\'] ??= new Node();\n        c.IsEnd = true;\n    }\n    public List<string> Autocomplete(string strPrefix) {\n        Node? c = root;\n        foreach (char ch in strPrefix) { c = c.Child[ch - \'a\']; if (c == null) return new(); }\n        var res = new List<string>();\n        void Dfs(Node node, string path) {\n            if (node.IsEnd) res.Add(path);\n            for (int i = 0; i < 26; i++)\n                if (node.Child[i] != null) Dfs(node.Child[i]!, path + (char)(\'a\' + i));\n        }\n        Dfs(c, strPrefix);\n        return res;\n    }\n    static void Main() {\n        var trie = new AutocompleteTrie();\n        foreach (var w in new[]{"algo","algorithm","algebra","apple"}) trie.Insert(w);\n        Console.WriteLine(string.Join(", ", trie.Autocomplete("alg")));\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n    child [26]*Node\n    isEnd bool\n}\n\nfunc (r *Node) Insert(w string) {\n    c := r\n    for i := 0; i < len(w); i++ {\n        idx := w[i] - \'a\'\n        if c.child[idx] == nil { c.child[idx] = &Node{} }\n        c = c.child[idx]\n    }\n    c.isEnd = true\n}\n\nfunc (r *Node) Autocomplete(strPrefix string) []string {\n    c := r\n    for i := 0; i < len(strPrefix); i++ {\n        c = c.child[strPrefix[i]-\'a\']\n        if c == nil { return nil }\n    }\n    var res []string\n    var dfs func(n *Node, path string)\n    dfs = func(n *Node, path string) {\n        if n.isEnd { res = append(res, path) }\n        for i := 0; i < 26; i++ {\n            if n.child[i] != nil { dfs(n.child[i], path+string(rune(\'a\'+i))) }\n        }\n    }\n    dfs(c, strPrefix)\n    return res\n}\n\nfunc main() {\n    trie := &Node{}\n    for _, w := range []string{"algo", "algorithm", "algebra", "apple"} { trie.Insert(w) }\n    fmt.Println(trie.Autocomplete("alg"))\n}',
        rust: '#[derive(Default)]\nstruct Node {\n    child: [Option<Box<Node>>; 26],\n    is_end: bool,\n}\n\nimpl Node {\n    fn insert(&mut self, w: &str) {\n        let mut c = self;\n        for b in w.bytes() {\n            c = c.child[(b - b\'a\') as usize].get_or_insert_with(|| Box::new(Node::default()));\n        }\n        c.is_end = true;\n    }\n    fn autocomplete(&self, strPrefix: &str) -> Vec<String> {\n        let mut c = self;\n        for b in strPrefix.bytes() {\n            match &c.child[(b - b\'a\') as usize] {\n                Some(next) => c = next,\n                None => return vec![],\n            }\n        }\n        let mut res = Vec::new();\n        fn dfs(n: &Node, path: &mut String, res: &mut Vec<String>) {\n            if n.is_end { res.push(path.clone()); }\n            for i in 0..26 {\n                if let Some(next) = &n.child[i] {\n                    path.push((b\'a\' + i as u8) as char);\n                    dfs(next, path, res);\n                    path.pop();\n                }\n            }\n        }\n        let mut buf = strPrefix.to_string();\n        dfs(c, &mut buf, &mut res);\n        res\n    }\n}\n\nfn main() {\n    let mut trie = Node::default();\n    for w in ["algo", "algorithm", "algebra", "apple"] { trie.insert(w); }\n    println!("{:?}", trie.autocomplete("alg"));\n}',
        swift:
          'final class Node {\n    var child: [Character: Node] = [:]\n    var isEnd = false\n}\n\nclass AutocompleteTrie {\n    private let root = Node()\n    func insert(_ w: String) {\n        var c = root\n        for ch in w {\n            if c.child[ch] == nil { c.child[ch] = Node() }\n            c = c.child[ch]!\n        }\n        c.isEnd = true\n    }\n    func autocomplete(_ strPrefix: String) -> [String] {\n        var c = root\n        for ch in strPrefix {\n            guard let next = c.child[ch] else { return [] }\n            c = next\n        }\n        var res: [String] = []\n        func dfs(_ n: Node, _ path: String) {\n            if n.isEnd { res.append(path) }\n            for ch in n.child.keys.sorted() { dfs(n.child[ch]!, path + String(ch)) }\n        }\n        dfs(c, strPrefix)\n        return res\n    }\n}\n\nlet trie = AutocompleteTrie()\n["algo", "algorithm", "algebra", "apple"].forEach { trie.insert($0) }\nprint(trie.autocomplete("alg"))',
        kotlin:
          'class AutocompleteTrie {\n    private class Node {\n        val child = arrayOfNulls<Node>(26)\n        var isEnd = false\n    }\n    private val root = Node()\n\n    fun insert(word: String) {\n        var c = root\n        for (ch in word) {\n            val idx = ch - \'a\'\n            if (c.child[idx] == null) c.child[idx] = Node()\n            c = c.child[idx]!!\n        }\n        c.isEnd = true\n    }\n    fun autocomplete(strPrefix: String): List<String> {\n        var c: Node? = root\n        for (ch in strPrefix) { c = c?.child?.get(ch - \'a\') ?: return emptyList() }\n        val res = mutableListOf<String>()\n        fun dfs(node: Node, path: String) {\n            if (node.isEnd) res.add(path)\n            for (i in 0 until 26) node.child[i]?.let { dfs(it, path + (\'a\' + i)) }\n        }\n        dfs(c!!, strPrefix)\n        return res\n    }\n}\n\nfun main() {\n    val trie = AutocompleteTrie()\n    listOf("algo", "algorithm", "algebra", "apple").forEach { trie.insert(it) }\n    println(trie.autocomplete("alg"))\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nclass AutocompleteTrie {\n  private class Node {\n    val child = new Array[Node](26)\n    var isEnd = false\n  }\n  private val root = new Node()\n\n  def insert(word: String): Unit = {\n    var c = root\n    for (ch <- word) {\n      val idx = ch - \'a\'\n      if (c.child(idx) == null) c.child(idx) = new Node()\n      c = c.child(idx)\n    }\n    c.isEnd = true\n  }\n  def autocomplete(strPrefix: String): List[String] = {\n    var c = root\n    for (ch <- strPrefix) {\n      c = c.child(ch - \'a\')\n      if (c == null) return Nil\n    }\n    val res = ListBuffer[String]()\n    def dfs(n: Node, path: String): Unit = {\n      if (n.isEnd) res += path\n      for (i <- 0 until 26 if n.child(i) != null) dfs(n.child(i), path + (\'a\' + i).toChar)\n    }\n    dfs(c, strPrefix)\n    res.toList\n  }\n}\n\nobject Main extends App {\n  val trie = new AutocompleteTrie()\n  List("algo", "algorithm", "algebra", "apple").foreach(trie.insert)\n  println(trie.autocomplete("alg"))\n}',
      },
      related: [
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
        {
          name: "Add and Search Words",
          href: "/algorithms/tries/add-search",
        },
        {
          name: "Word Search II",
          href: "/algorithms/tries/word-search-ii",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
      ],
    },
    {
      name: "Add and Search Words",
      href: "/algorithms/tries/add-search",
      type: "Medium",
      related: [
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
        {
          name: "Trie Prefix Autocomplete",
          href: "/algorithms/tries/autocomplete",
        },
        {
          name: "Word Search II",
          href: "/algorithms/tries/word-search-ii",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Add and Search Words",
        },
        {
          tag: "p",
          text: "This extends the basic trie's search operation to support a WILDCARD character (commonly '.') that can match ANY single character — so search('b.d') should match 'bad', 'bed', 'bid', or any other 3-letter word in the structure starting with 'b' and ending with 'd'. Add operates exactly like a standard trie insert; the wildcard-aware search is what requires a fundamentally different traversal strategy than the simple Implement Trie's deterministic single-path walk.",
        },
        {
          tag: "p",
          text: "Since a wildcard could match ANY of up to 26 possible characters at that position, the search can no longer follow a single deterministic path down the trie — instead, it must explore EVERY child branch at a wildcard position, using backtracking/DFS to try each possibility, while still benefiting from the trie's structure to prune branches the moment a definite (non-wildcard) character fails to match.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Wildcard or pattern-based word search across a large word dictionary — word puzzle solvers, regex-lite matching against a known word list",
            "Any 'exact trie lookup, but with some positions allowed to match anything' requirement — the technique generalises to other wildcard semantics (e.g. a wildcard matching any DIGIT instead of any letter, for a numeric-string trie)",
            "As a direct illustration of combining the trie's deterministic prefix-matching speed (Implement Trie) with backtracking-style branch exploration (Recursion section) specifically at the positions where the deterministic approach breaks down",
            "Demonstrates the general principle that most trie-based problems are 'plain trie traversal, except this one wrinkle requires exploring more than one branch at certain positions' — recognising which positions force branching is the key design skill",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Without any wildcards in the query, this collapses to the exact same O(m) single-path walk as plain Implement Trie's search() — the wildcard-driven branching only kicks in at positions where a '.' actually appears in the query string.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(m)",
          },
          {
            tag: "p",
            text: "A query with NO wildcard characters behaves exactly like a plain trie search — a single deterministic O(m) path walk, with no branching at all.",
          },
          {
            tag: "ul",
            items: [
              "Zero wildcards: identical to Implement Trie's search() — O(m), a single linear path walk",
              "This is the best case specifically because no exploration of multiple branches is ever needed",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(m)",
          },
          {
            tag: "p",
            text: "For a query with a SMALL number of wildcards relative to its length (the typical case in practice), the branching factor at each wildcard position is bounded by the alphabet size, but most branches are pruned quickly when they don't lead to any valid word — keeping typical-case performance close to the no-wildcard O(m) bound.",
          },
          {
            tag: "ul",
            items: [
              "Each wildcard position can trigger up to 26 branch explorations (one per possible letter), but most of these are pruned immediately if that letter isn't a valid child at that trie position",
              "For queries with few wildcards and a reasonably sparse trie, average-case performance stays close to O(m), though formally this is influenced by the specific trie structure and wildcard placement",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(26^m)",
          },
          {
            tag: "p",
            text: "If EVERY character in the query is a wildcard (e.g. search('....') for a 4-letter word), the search must explore every possible branch at every position, growing exponentially with the query length in the absolute worst case.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: a query of all wildcards forces exploration of up to 26 branches at EVERY position, giving O(26^m) in the theoretical worst case",
              "In practice, this worst case is heavily mitigated by the trie's actual branching factor at each node typically being far smaller than 26 (most nodes have only a handful of children, not all 26), and by the fact that branches representing non-existent paths are pruned immediately rather than fully explored",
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
            text: "For a query with no wildcards, the search uses only a single recursion depth of m (or O(1) extra space if implemented iteratively), matching plain trie search exactly.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack depth: O(m), bounded by the query length, regardless of wildcard count",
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
            text: "Even with multiple wildcard branches being explored, the recursion depth at any single point in time is still bounded by the query length m — branching increases the NUMBER of recursive calls made overall, not the maximum depth of any single call chain.",
          },
          {
            tag: "ul",
            items: [
              "Recursion stack: O(m), since the DFS exploring wildcard branches still only ever recurses to a depth matching the query's remaining length, regardless of how many sibling branches exist at each wildcard position",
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
            text: "Even in the worst case of a fully-wildcard query triggering maximal branching, the recursion stack at any given moment is still bounded by the query length, since branches are explored one at a time (depth-first), not all simultaneously in parallel.",
          },
          {
            tag: "ul",
            items: [
              "O(m) auxiliary space for the recursion stack, identical across all cases — the EXPONENTIAL cost of heavy wildcard usage shows up entirely in TIME complexity (many sequential branch explorations), not in space complexity (which stays bounded by query depth alone)",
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
          text: "class WordDictionary:\n    root ← new TrieNode()\n\n    function addWord(word):\n        node ← root\n        for char in word:\n            idx ← char − 'a'\n            if node.children[idx] is null:\n                node.children[idx] ← new TrieNode()\n            node ← node.children[idx]\n        node.isEndOfWord ← true\n\n    function search(word):\n        return dfsSearch(word, 0, root)\n\n    function dfsSearch(word, index, node):\n        if node is null:\n            return false\n        if index == length(word):\n            return node.isEndOfWord\n\n        char ← word[index]\n\n        if char == '.':\n            for child in node.children:               // try every possible branch\n                if child is not null and dfsSearch(word, index + 1, child):\n                    return true\n            return false\n        else:\n            idx ← char − 'a'\n            return dfsSearch(word, index + 1, node.children[idx])",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "addWord behaves exactly like a standard trie insert — no special handling is needed at insertion time, since wildcards only ever appear in SEARCH queries, never in stored words.",
            "search delegates to a recursive DFS helper that tracks both the current position within the query string and the current trie node.",
            "Base case: if the current trie node is null, the path doesn't exist — fail immediately. If the entire query has been consumed (index reaches the query's length), success depends on whether the current trie node is marked as a complete word.",
            "If the current query character is a literal letter (not a wildcard), follow the single corresponding child link deterministically — exactly like plain trie search.",
            "If the current query character is a wildcard, the search can't commit to a single path — instead, try EVERY non-null child of the current trie node, recursively continuing the search from each one. If ANY of these branches eventually succeeds, the overall search succeeds.",
            "This recursive branching-or-not-branching decision is made fresh at every character position, allowing wildcards to appear anywhere within the query, including multiple times.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "For literal characters, the search behaves identically to (and is exactly as correct as) plain trie search, since a wildcard-free query has only one possible matching path by definition. For wildcard positions, since a wildcard is defined to match ANY single character, the search is correct if and only if it explores EVERY possible character that could occupy that position — which is precisely what trying every non-null child accomplishes, since the trie's existing children at that node represent EXACTLY the characters that some stored word actually has at that position (no more, no less). The recursive OR-across-branches logic (returning true if ANY explored branch eventually succeeds) correctly implements the semantics of 'this query matches SOME stored word', since a query with a wildcard is satisfied by matching against any one valid completion, not requiring all of them to succeed simultaneously.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n\n    TrieNode() {\n        isEndOfWord = false;\n        for (int i = 0; i < 26; i++)\n            children[i] = nullptr;\n    }\n};\n\nvoid addWord(TrieNode* root, const string& word) {\n    TrieNode* node = root;\n    for (char ch : word) {\n        int idx = ch - \'a\';\n        if (!node->children[idx]) {\n            node->children[idx] = new TrieNode();\n        }\n        node = node->children[idx];\n    }\n    node->isEndOfWord = true;\n}\n\nbool dfsSearch(TrieNode* node, const string& word, int pos) {\n    if (!node) return false;\n    if (pos == word.length()) return node->isEndOfWord;\n\n    char ch = word[pos];\n    if (ch == \'.\') {\n        for (int i = 0; i < 26; i++) {\n            if (node->children[i] && dfsSearch(node->children[i], word, pos + 1)) {\n                return true;\n            }\n        }\n        return false;\n    }\n    \n    return dfsSearch(node->children[ch - \'a\'], word, pos + 1);\n}\n\nbool search(TrieNode* root, const string& word) {\n    return dfsSearch(root, word, 0);\n}\n\nint main() {\n    TrieNode* root = new TrieNode();\n    \n    // Group 1: \'ad\' endings\n    addWord(root, "bad"); addWord(root, "dad"); \n    addWord(root, "mad"); addWord(root, "pad");\n    \n    // Group 2: \'at\' endings\n    addWord(root, "bat"); addWord(root, "cat"); \n    addWord(root, "rat"); addWord(root, "mat");\n    \n    // Group 3: \'ake\' endings\n    addWord(root, "bake"); addWord(root, "cake"); \n    addWord(root, "make"); addWord(root, "lake");\n    \n    // Group 4: \'all\' endings\n    addWord(root, "ball"); addWord(root, "call"); \n    addWord(root, "fall"); addWord(root, "tall");\n\n    cout << "Search \'pad\': " << search(root, "pad") << "\\n";     // 1\n    cout << "Search \'bad\': " << search(root, "bad") << "\\n";     // 1\n    cout << "Search \'.ad\': " << search(root, ".ad") << "\\n";     // 1\n    cout << "Search \'b..\': " << search(root, "b..") << "\\n";     // 1\n    cout << "Search \'m.ke\': " << search(root, "m.ke") << "\\n";   // 1\n    cout << "Search \'c.l.\': " << search(root, "c.l.") << "\\n";   // 1\n    cout << "Search \'....\': " << search(root, "....") << "\\n";   // 1 (matches \'bake\', \'ball\', etc.)\n    cout << "Search \'b...\': " << search(root, "b...") << "\\n";   // 1 (matches \'bake\', \'ball\')\n    cout << "Search \'xyz\': " << search(root, "xyz") << "\\n";     // 0\n    \n    return 0;\n}',
        python:
          'class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end_of_word = False\n\ndef add_word(root, word):\n    node = root\n    for char in word:\n        if char not in node.children:\n            node.children[char] = TrieNode()\n        node = node.children[char]\n    node.is_end_of_word = True\n\ndef dfs_search(node, word, index):\n    if index == len(word):\n        return node.is_end_of_word\n        \n    char = word[index]\n    if char == \'.\':\n        for child in node.children.values():\n            if dfs_search(child, word, index + 1):\n                return True\n        return False\n    else:\n        if char not in node.children:\n            return False\n        return dfs_search(node.children[char], word, index + 1)\n\ndef search(root, word):\n    return dfs_search(root, word, 0)\n\nif __name__ == "__main__":\n    root = TrieNode()\n    \n    # Expanded word groups to ensure widespread wildcard branching\n    words_to_add = [\n        "bad", "dad", "mad", "pad",\n        "bat", "cat", "rat", "mat",\n        "bake", "cake", "make", "lake",\n        "ball", "call", "fall", "tall"\n    ]\n    for w in words_to_add:\n        add_word(root, w)\n    \n    print(f"Search \'pad\': {search(root, \'pad\')}")       # True\n    print(f"Search \'bad\': {search(root, \'bad\')}")       # True\n    print(f"Search \'.ad\': {search(root, \'.ad\')}")       # True\n    print(f"Search \'b..\': {search(root, \'b..\')}")       # True\n    print(f"Search \'m.ke\': {search(root, \'m.ke\')}")     # True\n    print(f"Search \'c.l.\': {search(root, \'c.l.\')}")     # True\n    print(f"Search \'....\': {search(root, \'....\')}")     # True\n    print(f"Search \'b...\': {search(root, \'b...\')}")     # True\n    print(f"Search \'xyz\': {search(root, \'xyz\')}")       # False',
        java: 'public class Main {\n    static class TrieNode {\n        TrieNode[] children = new TrieNode[26];\n        boolean isEndOfWord = false;\n    }\n\n    public static void addWord(TrieNode root, String word) {\n        TrieNode node = root;\n        for (char c : word.toCharArray()) {\n            int index = c - \'a\';\n            if (node.children[index] == null) {\n                node.children[index] = new TrieNode();\n            }\n            node = node.children[index];\n        }\n        node.isEndOfWord = true;\n    }\n\n    public static boolean dfsSearch(TrieNode node, char[] word, int index) {\n        if (node == null) return false;\n        if (index == word.length) return node.isEndOfWord;\n\n        char c = word[index];\n        if (c == \'.\') {\n            for (int i = 0; i < 26; i++) {\n                if (dfsSearch(node.children[i], word, index + 1)) {\n                    return true;\n                }\n            }\n            return false;\n        } else {\n            return dfsSearch(node.children[c - \'a\'], word, index + 1);\n        }\n    }\n\n    public static boolean search(TrieNode root, String word) {\n        return dfsSearch(root, word.toCharArray(), 0);\n    }\n\n    public static void main(String[] args) {\n        TrieNode root = new TrieNode();\n        \n        // Expanded word groups to ensure widespread wildcard branching\n        String[] wordsToAdd = {\n            "bad", "dad", "mad", "pad",\n            "bat", "cat", "rat", "mat",\n            "bake", "cake", "make", "lake",\n            "ball", "call", "fall", "tall"\n        };\n        for (String w : wordsToAdd) addWord(root, w);\n        \n        System.out.println("Search \'pad\': " + search(root, "pad"));       // true\n        System.out.println("Search \'bad\': " + search(root, "bad"));       // true\n        System.out.println("Search \'.ad\': " + search(root, ".ad"));       // true\n        System.out.println("Search \'b..\': " + search(root, "b.."));       // true\n        System.out.println("Search \'m.ke\': " + search(root, "m.ke"));     // true\n        System.out.println("Search \'c.l.\': " + search(root, "c.l."));     // true\n        System.out.println("Search \'....\': " + search(root, "...."));     // true\n        System.out.println("Search \'b...\': " + search(root, "b..."));     // true\n        System.out.println("Search \'xyz\': " + search(root, "xyz"));       // false\n    }\n}',
        js: 'function createTrieNode() {\n    return { children: {}, isEndOfWord: false };\n}\n\nfunction addWord(root, word) {\n    let node = root;\n    for (let char of word) {\n        if (!node.children[char]) {\n            node.children[char] = createTrieNode();\n        }\n        node = node.children[char];\n    }\n    node.isEndOfWord = true;\n}\n\nfunction dfsSearch(node, word, index) {\n    if (index === word.length) return node.isEndOfWord;\n\n    const char = word[index];\n    if (char === \'.\') {\n        for (let key in node.children) {\n            if (dfsSearch(node.children[key], word, index + 1)) {\n                return true;\n            }\n        }\n        return false;\n    } else {\n        if (!node.children[char]) return false;\n        return dfsSearch(node.children[char], word, index + 1);\n    }\n}\n\nfunction search(root, word) {\n    return dfsSearch(root, word, 0);\n}\n\nconst root = createTrieNode();\n\n// Expanded word groups to ensure widespread wildcard branching\nconst wordsToAdd = [\n    "bad", "dad", "mad", "pad",\n    "bat", "cat", "rat", "mat",\n    "bake", "cake", "make", "lake",\n    "ball", "call", "fall", "tall"\n];\nfor (let w of wordsToAdd) addWord(root, w);\n\nconsole.log("Search \'pad\':", search(root, "pad"));       // true\nconsole.log("Search \'bad\':", search(root, "bad"));       // true\nconsole.log("Search \'.ad\':", search(root, ".ad"));       // true\nconsole.log("Search \'b..\':", search(root, "b.."));       // true\nconsole.log("Search \'m.ke\':", search(root, "m.ke"));     // true\nconsole.log("Search \'c.l.\':", search(root, "c.l."));     // true\nconsole.log("Search \'....\':", search(root, "...."));     // true\nconsole.log("Search \'b...\':", search(root, "b..."));     // true\nconsole.log("Search \'xyz\':", search(root, "xyz"));       // false',
        c: '#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct Node {\n    struct Node *child[26];\n    bool isEnd;\n} Node;\n\nNode *newNode(void) { return calloc(1, sizeof(Node)); }\n\nvoid addWord(Node *root, const char *w) {\n    Node *c = root;\n    for (int i = 0; w[i]; i++) {\n        int idx = w[i] - \'a\';\n        if (!c->child[idx]) c->child[idx] = newNode();\n        c = c->child[idx];\n    }\n    c->isEnd = true;\n}\n\nbool dfs(Node *node, const char *w, int i) {\n    if (!node) return false;\n    if (!w[i]) return node->isEnd;\n    if (w[i] == \'.\') {\n        for (int k = 0; k < 26; k++)\n            if (node->child[k] && dfs(node->child[k], w, i + 1)) return true;\n        return false;\n    }\n    return dfs(node->child[w[i] - \'a\'], w, i + 1);\n}\n\nint main(void) {\n    Node *root = newNode();\n    addWord(root, "bad"); addWord(root, "dad"); addWord(root, "mad");\n    printf("search(.ad)=%d search(b..)=%d\\n", dfs(root, ".ad", 0), dfs(root, "b..", 0));\n    return 0;\n}',
        "c#": 'using System;\n\nclass WordDictionary {\n    class Node { public Node?[] Child = new Node[26]; public bool IsEnd; }\n    private readonly Node root = new();\n\n    public void AddWord(string w) {\n        Node c = root;\n        foreach (char ch in w) { c = c.Child[ch - \'a\'] ??= new Node(); }\n        c.IsEnd = true;\n    }\n    public bool Search(string w) => Dfs(root, w, 0);\n    private bool Dfs(Node? node, string w, int i) {\n        if (node == null) return false;\n        if (i == w.Length) return node.IsEnd;\n        if (w[i] == \'.\') {\n            foreach (var next in node.Child) if (next != null && Dfs(next, w, i + 1)) return true;\n            return false;\n        }\n        return Dfs(node.Child[w[i] - \'a\'], w, i + 1);\n    }\n    static void Main() {\n        var d = new WordDictionary(); d.AddWord("bad"); d.AddWord("dad");\n        Console.WriteLine($"{d.Search(".ad")} {d.Search("b..")}");\n    }\n}',
        go: 'package main\n\nimport "fmt"\n\ntype Node struct {\n    child [26]*Node\n    isEnd bool\n}\n\nfunc (r *Node) AddWord(w string) {\n    c := r\n    for i := 0; i < len(w); i++ {\n        idx := w[i] - \'a\'\n        if c.child[idx] == nil { c.child[idx] = &Node{} }\n        c = c.child[idx]\n    }\n    c.isEnd = true\n}\n\nfunc dfs(n *Node, w string, i int) bool {\n    if n == nil { return false }\n    if i == len(w) { return n.isEnd }\n    if w[i] == \'.\' {\n        for _, next := range n.child {\n            if next != nil && dfs(next, w, i+1) { return true }\n        }\n        return false\n    }\n    return dfs(n.child[w[i]-\'a\'], w, i+1)\n}\n\nfunc main() {\n    root := &Node{}\n    root.AddWord("bad"); root.AddWord("dad")\n    fmt.Println(dfs(root, ".ad", 0), dfs(root, "b..", 0))\n}',
        rust: '#[derive(Default)]\nstruct Node {\n    child: [Option<Box<Node>>; 26],\n    is_end: bool,\n}\n\nimpl Node {\n    fn add_word(&mut self, w: &str) {\n        let mut c = self;\n        for b in w.bytes() {\n            c = c.child[(b - b\'a\') as usize].get_or_insert_with(|| Box::new(Node::default()));\n        }\n        c.is_end = true;\n    }\n    fn search(&self, w: &[u8]) -> bool {\n        if w.is_empty() { return self.is_end; }\n        if w[0] == b\'.\' {\n            return self.child.iter().flatten().any(|n| n.search(&w[1..]));\n        }\n        match &self.child[(w[0] - b\'a\') as usize] {\n            Some(n) => n.search(&w[1..]),\n            None => false,\n        }\n    }\n}\n\nfn main() {\n    let mut dict = Node::default();\n    dict.add_word("bad"); dict.add_word("dad");\n    println!("{} {}", dict.search(b".ad"), dict.search(b"b.."));\n}',
        swift:
          'final class Node {\n    var child: [Character: Node] = [:]\n    var isEnd = false\n}\n\nclass WordDictionary {\n    private let root = Node()\n    func addWord(_ word: String) {\n        var c = root\n        for ch in word {\n            if c.child[ch] == nil { c.child[ch] = Node() }\n            c = c.child[ch]!\n        }\n        c.isEnd = true\n    }\n    func search(_ word: String) -> Bool {\n        let chars = Array(word)\n        func dfs(_ node: Node, _ i: Int) -> Bool {\n            if i == chars.count { return node.isEnd }\n            if chars[i] == "." {\n                return node.child.values.contains { dfs($0, i + 1) }\n            }\n            guard let next = node.child[chars[i]] else { return false }\n            return dfs(next, i + 1)\n        }\n        return dfs(root, 0)\n    }\n}\n\nlet d = WordDictionary(); d.addWord("bad"); d.addWord("dad")\nprint(d.search(".ad"), d.search("b.."))',
        kotlin:
          'class WordDictionary {\n    private class Node {\n        val child = arrayOfNulls<Node>(26)\n        var isEnd = false\n    }\n    private val root = Node()\n\n    fun addWord(word: String) {\n        var c = root\n        for (ch in word) {\n            val idx = ch - \'a\'\n            if (c.child[idx] == null) c.child[idx] = Node()\n            c = c.child[idx]!!\n        }\n        c.isEnd = true\n    }\n    fun search(word: String): Boolean {\n        fun dfs(node: Node?, i: Int): Boolean {\n            if (node == null) return false\n            if (i == word.length) return node.isEnd\n            if (word[i] == \'.\') return node.child.any { it != null && dfs(it, i + 1) }\n            return dfs(node.child[word[i] - \'a\'], i + 1)\n        }\n        return dfs(root, 0)\n    }\n}\n\nfun main() {\n    val d = WordDictionary(); d.addWord("bad"); d.addWord("dad")\n    println("${d.search(".ad")} ${d.search("b..")}")\n}',
        scala:
          'class WordDictionary {\n  private class Node {\n    val child = new Array[Node](26)\n    var isEnd = false\n  }\n  private val root = new Node()\n\n  def addWord(word: String): Unit = {\n    var c = root\n    for (ch <- word) {\n      val idx = ch - \'a\'\n      if (c.child(idx) == null) c.child(idx) = new Node()\n      c = c.child(idx)\n    }\n    c.isEnd = true\n  }\n  def search(word: String): Boolean = {\n    def dfs(node: Node, i: Int): Boolean = {\n      if (node == null) return false\n      if (i == word.length) return node.isEnd\n      if (word(i) == \'.\') node.child.exists(n => n != null && dfs(n, i + 1))\n      else dfs(node.child(word(i) - \'a\'), i + 1)\n    }\n    dfs(root, 0)\n  }\n}\n\nobject Main extends App {\n  val d = new WordDictionary(); d.addWord("bad"); d.addWord("dad")\n  println(s"${d.search(".ad")} ${d.search("b..")}")\n}',
      },
    },
    {
      name: "Word Search II",
      href: "/algorithms/tries/word-search-ii",
      type: "Hard",
      related: [
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
        {
          name: "Add and Search Words",
          href: "/algorithms/tries/add-search",
        },
        {
          name: "Sudoku Solver",
          href: "/algorithms/recursion/sudoku",
        },
        {
          name: "Depth-First Search (DFS)",
          href: "/algorithms/graphs/dfs",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Word Search II",
        },
        {
          tag: "p",
          text: "Given an m×n grid of letters and a list of words, find every word from the list that can be constructed by tracing a path of adjacent cells (horizontally or vertically, never reusing a cell within the same word). The naive approach — run a separate DFS/backtracking search from every cell for EVERY word in the list — repeats an enormous amount of redundant work whenever multiple words share a common prefix.",
        },
        {
          tag: "p",
          text: "The trie-based solution eliminates this redundancy by inserting ALL words into a single shared trie first, then performing ONE combined DFS across the grid that walks the trie alongside the grid traversal — as soon as a grid path no longer corresponds to any path in the trie (meaning no remaining word could possibly match), that entire branch is pruned immediately, simultaneously eliminating the dead end for every word that would have shared that prefix.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Searching a grid (or any graph-like adjacency structure) for multiple target words simultaneously — the shared-trie technique is specifically valuable when there are MANY target words, since it shares pruning work across all of them at once",
            "Boggle-style word games, where the brute-force per-word search becomes prohibitively slow as the dictionary grows large",
            "Any 'find all matches from a large word list within a larger structure' problem where words share meaningful prefix overlap — the more shared prefixes, the bigger the advantage over searching for each word independently",
            "As a direct illustration of combining a trie's prefix-pruning power with a backtracking/DFS grid search, two techniques covered separately elsewhere in this reference (Tries: Implement Trie, and Recursion's backtracking template) composed together",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "A key optimisation: once a word is found during the grid DFS, mark its trie node so it can't be matched again (e.g. clear its 'is end of word' flag), and optionally prune trie leaves with no children after a word is found — this prevents re-discovering the same word via multiple paths and keeps the trie from doing wasted work on already-found words.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(m · 4 · 3^(L−1))",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(m · 4 · 3^(L−1))",
          },
          {
            tag: "p",
            text: "Building the trie always requires inserting every word fully, and the grid DFS always starts from every one of the m grid cells regardless of how favourably the words and grid happen to align — there's no shortcut even for the most prunable input.",
          },
          {
            tag: "ul",
            items: [
              "Trie construction: O(W), where W is the total character count across all words in the list (covered by the bound for Implement Trie below)",
              "Grid DFS: starting from each of the m = rows × cols grid cells, exploring up to 4 initial directions and up to 3 subsequent directions per step (excluding the cell just came from) for up to L steps (where L is the maximum word length): O(m · 4 · 3^(L−1))",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(m · 4 · 3^(L−1))",
          },
          {
            tag: "p",
            text: "This is the conventionally cited structural bound for the grid-DFS-with-trie-pruning search tree, representing its shape before accounting for how much actual pruning the trie achieves — real-world performance is typically dramatically better than this bound because most grid paths diverge from every word's prefix very quickly, triggering trie-based pruning almost immediately.",
          },
          {
            tag: "ul",
            items: [
              "The trie's prefix-pruning (returning immediately the moment a grid path no longer corresponds to ANY remaining trie path) significantly reduces actual explored nodes in practice, though the conventional worst-case classification doesn't capture this",
              "Per-cell exploration: O(1) trie-lookup check at each step, since following a trie edge is a single O(1) array/hash lookup",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(m · 4 · 3^(L−1))",
          },
          {
            tag: "p",
            text: "No specific grid or word list increases the asymptotic classification beyond this conventional bound, representing the structural ceiling of the combined trie-pruned DFS search across the whole grid.",
          },
          {
            tag: "ul",
            items: [
              "This is the standard worst-case bound conventionally cited for this problem; trie-based pruning provides a substantial constant-factor speedup over running L independent DFS searches per word (which would scale with the NUMBER of words, not just their shared structure), without changing the asymptotic class itself",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(N)",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(N)",
          },
          {
            tag: "p",
            text: "The trie requires space proportional to the total number of distinct characters across all inserted words (with shared prefixes contributing to space only once, not once per word), plus the grid DFS's recursion stack bounded by the maximum word length.",
          },
          {
            tag: "ul",
            items: [
              "Trie: O(N), where N is the total character count across all words after accounting for shared-prefix compression",
              "DFS recursion stack: O(L), the maximum word length",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(N)",
          },
          {
            tag: "p",
            text: "Trie space is fixed by the total distinct-prefix character count across the word list, which can be substantially smaller than the sum of all individual word lengths when many words share common prefixes.",
          },
          {
            tag: "ul",
            items: [
              "Trie size scales with N, the total UNIQUE prefix-path character count, not the raw sum of word lengths — a meaningful space saving for word lists with significant prefix overlap",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(N)",
          },
          {
            tag: "p",
            text: "If every word shares no characters in common with any other (no prefix overlap at all), the trie's size approaches the raw sum of all word lengths, its structural maximum.",
          },
          {
            tag: "ul",
            items: [
              "Trie: up to O(N), where N is the sum of all word lengths in the worst case of zero shared prefixes",
              "DFS recursion/visited-tracking: O(L), bounded by the longest word's length, independent of how many words are in the list",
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
          text: 'function findWords(board, words):\n    trie ← build a trie from all words (see Implement Trie)\n    result ← empty set\n    rows ← number of rows in board; cols ← number of columns\n\n    function dfs(r, c, trieNode, pathSoFar):\n        if r/c out of bounds or board[r][c] == VISITED_MARKER:\n            return\n\n        char ← board[r][c]\n        if char not in trieNode.children:\n            return                                  // pruned: no word in the trie has this prefix\n\n        nextNode ← trieNode.children[char]\n        newPath ← pathSoFar + char\n\n        if nextNode.isEndOfWord:\n            result.add(newPath)\n            nextNode.isEndOfWord ← false             // avoid re-adding the same word\n\n        temp ← board[r][c]\n        board[r][c] ← VISITED_MARKER                  // mark visited for this path\n        for (dr, dc) in [(0,1), (0,-1), (1,0), (-1,0)]:\n            dfs(r + dr, c + dc, nextNode, newPath)\n        board[r][c] ← temp                             // un-mark: backtrack\n\n    for r from 0 to rows − 1:\n        for c from 0 to cols − 1:\n            dfs(r, c, trie.root, "")\n\n    return result',
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Build a single shared trie containing every word from the input list — this is the structure that allows pruning to benefit ALL words simultaneously, not just one at a time.",
            "Start a DFS from every cell in the grid, simultaneously tracking a position in both the grid AND the trie.",
            "At each step, check whether the current grid character corresponds to a valid child of the current trie node. If NOT, this path can't possibly extend into any remaining word — prune immediately by returning.",
            "If the trie node at this position marks the end of a word, a complete word has been found via this grid path — record it, and clear the flag to prevent re-discovering the same word through a different path later.",
            "Mark the current cell as visited (temporarily, within this single DFS path) before recursing into its neighbors, and un-mark it after the recursive calls return — exactly the standard backtracking choose-recurse-undo pattern.",
            "Explore all four grid directions from the current cell, continuing to walk both the grid and the trie in lockstep.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Every complete word in the word list corresponds to exactly one path from the trie's root to a node marked isEndOfWord — and the DFS only ever follows a grid path as long as it has a CORRESPONDING path in the trie, since the trie-lookup check at each step prunes any grid path that has diverged from every remaining word's prefix. This means any grid path the DFS continues to explore is, by construction, still a valid prefix of at least one word in the list, and the moment that path reaches a trie node marked as a complete word, the corresponding grid-traced string IS genuinely one of the target words (since it was built by walking exactly the trie's structure, which only contains paths spelling out the inserted words). The visited-marking-and-unmarking ensures no single word-search path reuses the same grid cell twice, correctly enforcing the problem's 'each cell used at most once per word' constraint.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <vector>\n#include <string>\n\nusing namespace std;\n\nstruct TrieNode {\n    TrieNode* children[26];\n    bool isEndOfWord;\n    string word;\n\n    TrieNode() {\n        isEndOfWord = false;\n        word = \"\";\n        for (int i = 0; i < 26; i++)\n            children[i] = nullptr;\n    }\n};\n\nvoid insert(TrieNode* root, const string& word) {\n    TrieNode* node = root;\n    for (char ch : word) {\n        int idx = ch - 'a';\n        if (!node->children[idx]) {\n            node->children[idx] = new TrieNode();\n        }\n        node = node->children[idx];\n    }\n    node->isEndOfWord = true;\n    node->word = word;\n}\n\nvoid dfs(vector<vector<char>>& board, int r, int c, TrieNode* node, vector<string>& result) {\n    char ch = board[r][c];\n    if (ch == '#' || !node->children[ch - 'a']) return;\n\n    node = node->children[ch - 'a'];\n    \n    if (node->isEndOfWord) {\n        result.push_back(node->word);\n        node->isEndOfWord = false; // Prevent duplicate discoveries\n    }\n\n    board[r][c] = '#'; // Mark visited\n    \n    if (r > 0) dfs(board, r - 1, c, node, result);\n    if (r < board.size() - 1) dfs(board, r + 1, c, node, result);\n    if (c > 0) dfs(board, r, c - 1, node, result);\n    if (c < board[0].size() - 1) dfs(board, r, c + 1, node, result);\n    \n    board[r][c] = ch; // Unmark visited (Backtrack)\n}\n\nvector<string> findWords(vector<vector<char>>& board, const vector<string>& words) {\n    TrieNode* root = new TrieNode();\n    for (const string& w : words) {\n        insert(root, w);\n    }\n    \n    vector<string> result;\n    for (int i = 0; i < board.size(); i++) {\n        for (int j = 0; j < board[0].size(); j++) {\n            dfs(board, i, j, root, result);\n        }\n    }\n    return result;\n}\n\nint main() {\n    // Expanded word list to create a wider, denser trie\n    vector<string> words = {\n        \"oath\", \"pea\", \"eat\", \"rain\", \n        \"hike\", \"oak\", \"oat\", \"tea\", \n        \"tie\", \"torn\", \"roam\", \"hint\"\n    };\n    \n    vector<vector<char>> board = {\n        {'o','a','a','n'},\n        {'e','t','a','e'},\n        {'i','h','k','r'},\n        {'i','f','l','v'}\n    };\n\n    vector<string> ans = findWords(board, words);\n    cout << \"Words Found:\\n\";\n    for (const string& word : ans) cout << word << \"\\n\";\n\n    return 0;\n}",
        python:
          "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.word = None\n\ndef insert(root, word):\n    node = root\n    for char in word:\n        if char not in node.children:\n            node.children[char] = TrieNode()\n        node = node.children[char]\n    node.word = word\n\ndef dfs(board, r, c, node, result):\n    char = board[r][c]\n    if char not in node.children:\n        return\n\n    node = node.children[char]\n    if node.word:\n        result.append(node.word)\n        node.word = None  # Prevent duplicates\n\n    board[r][c] = '#' # Mark visited\n    \n    for dr, dc in [(-1,0), (1,0), (0,-1), (0,1)]:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < len(board) and 0 <= nc < len(board[0]) and board[nr][nc] != '#':\n            dfs(board, nr, nc, node, result)\n            \n    board[r][c] = char # Unmark visited (Backtrack)\n\ndef find_words(board, words):\n    root = TrieNode()\n    for word in words:\n        insert(root, word)\n\n    result = []\n    for r in range(len(board)):\n        for c in range(len(board[0])):\n            dfs(board, r, c, root, result)\n            \n    return result\n\nif __name__ == \"__main__\":\n    # Expanded word list to create a wider, denser trie\n    words = [\n        \"oath\", \"pea\", \"eat\", \"rain\", \n        \"hike\", \"oak\", \"oat\", \"tea\", \n        \"tie\", \"torn\", \"roam\", \"hint\"\n    ]\n    board = [\n        ['o','a','a','n'],\n        ['e','t','a','e'],\n        ['i','h','k','r'],\n        ['i','f','l','v']\n    ]\n    ans = find_words(board, words)\n    print(\"Words Found:\")\n    for word in ans: print(word)",
        java: "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static class TrieNode {\n        TrieNode[] children = new TrieNode[26];\n        String word = null;\n    }\n\n    public static void insert(TrieNode root, String word) {\n        TrieNode node = root;\n        for (char c : word.toCharArray()) {\n            int idx = c - 'a';\n            if (node.children[idx] == null) {\n                node.children[idx] = new TrieNode();\n            }\n            node = node.children[idx];\n        }\n        node.word = word;\n    }\n\n    public static void dfs(char[][] board, int r, int c, TrieNode node, List<String> result) {\n        char ch = board[r][c];\n        if (ch == '#' || node.children[ch - 'a'] == null) return;\n        \n        node = node.children[ch - 'a'];\n        \n        if (node.word != null) {\n            result.add(node.word);\n            node.word = null; // Prevent duplicates\n        }\n\n        board[r][c] = '#'; // Mark visited\n        \n        if (r > 0) dfs(board, r - 1, c, node, result);\n        if (r < board.length - 1) dfs(board, r + 1, c, node, result);\n        if (c > 0) dfs(board, r, c - 1, node, result);\n        if (c < board[0].length - 1) dfs(board, r, c + 1, node, result);\n        \n        board[r][c] = ch; // Unmark visited (Backtrack)\n    }\n\n    public static List<String> findWords(char[][] board, String[] words) {\n        TrieNode root = new TrieNode();\n        for (String w : words) insert(root, w);\n\n        List<String> result = new ArrayList<>();\n        for (int i = 0; i < board.length; i++) {\n            for (int j = 0; j < board[0].length; j++) {\n                dfs(board, i, j, root, result);\n            }\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        // Expanded word list to create a wider, denser trie\n        String[] words = {\n            \"oath\", \"pea\", \"eat\", \"rain\", \n            \"hike\", \"oak\", \"oat\", \"tea\", \n            \"tie\", \"torn\", \"roam\", \"hint\"\n        };\n        char[][] board = {\n            {'o','a','a','n'},\n            {'e','t','a','e'},\n            {'i','h','k','r'},\n            {'i','f','l','v'}\n        };\n        \n        List<String> ans = findWords(board, words);\n        System.out.println(\"Words Found:\");\n        for (String w : ans) System.out.println(w);\n    }\n}",
        js: "function createTrieNode() {\n    return { children: {}, word: null };\n}\n\nfunction insert(root, word) {\n    let node = root;\n    for (let char of word) {\n        if (!node.children[char]) {\n            node.children[char] = createTrieNode();\n        }\n        node = node.children[char];\n    }\n    node.word = word;\n}\n\nfunction dfs(board, r, c, node, result) {\n    const char = board[r][c];\n    if (char === '#' || !node.children[char]) return;\n\n    node = node.children[char];\n    if (node.word) {\n        result.push(node.word);\n        node.word = null; // Prevent duplicates\n    }\n\n    board[r][c] = '#'; // Mark visited\n    \n    if (r > 0) dfs(board, r - 1, c, node, result);\n    if (r < board.length - 1) dfs(board, r + 1, c, node, result);\n    if (c > 0) dfs(board, r, c - 1, node, result);\n    if (c < board[0].length - 1) dfs(board, r, c + 1, node, result);\n    \n    board[r][c] = char; // Unmark visited (Backtrack)\n}\n\nfunction findWords(board, words) {\n    const root = createTrieNode();\n    for (let word of words) insert(root, word);\n\n    const result = [];\n    for (let r = 0; r < board.length; r++) {\n        for (let c = 0; c < board[0].length; c++) {\n            dfs(board, r, c, root, result);\n        }\n    }\n    return result;\n}\n\n// Expanded word list to create a wider, denser trie\nconst words = [\n    \"oath\", \"pea\", \"eat\", \"rain\", \n    \"hike\", \"oak\", \"oat\", \"tea\", \n    \"tie\", \"torn\", \"roam\", \"hint\"\n];\nconst board = [\n    ['o','a','a','n'],\n    ['e','t','a','e'],\n    ['i','h','k','r'],\n    ['i','f','l','v']\n];\nconsole.log(\"Words Found:\");\nconsole.log(findWords(board, words));",
        c: "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct TrieNode {\n    struct TrieNode *child[26];\n    const char *word;\n} TrieNode;\n\nTrieNode *newNode(void) { return calloc(1, sizeof(TrieNode)); }\n\nvoid insert(TrieNode *root, const char *w) {\n    TrieNode *c = root;\n    for (int i = 0; w[i]; i++) {\n        int idx = w[i] - 'a';\n        if (!c->child[idx]) c->child[idx] = newNode();\n        c = c->child[idx];\n    }\n    c->word = w;\n}\n\nchar board[4][4] = {\n    {'o','a','a','n'},\n    {'e','t','a','e'},\n    {'i','h','k','r'},\n    {'i','f','l','v'}\n};\n\nvoid dfs(int r, int c, TrieNode *node) {\n    char ch = board[r][c];\n    if (ch == '#' || !node->child[ch - 'a']) return;\n    node = node->child[ch - 'a'];\n    if (node->word) { printf(\"Found: %s\\n\", node->word); node->word = NULL; }\n    board[r][c] = '#';\n    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};\n    for (int d = 0; d < 4; d++) {\n        int nr = r + dr[d], nc = c + dc[d];\n        if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4) dfs(nr, nc, node);\n    }\n    board[r][c] = ch;\n}\n\nint main(void) {\n    TrieNode *root = newNode();\n    const char *words[] = {\"oath\", \"pea\", \"eat\", \"rain\"};\n    for (int i = 0; i < 4; i++) insert(root, words[i]);\n    for (int r = 0; r < 4; r++)\n        for (int c = 0; c < 4; c++) dfs(r, c, root);\n    return 0;\n}",
        "c#": "using System;\nusing System.Collections.Generic;\n\nclass WordSearchII {\n    class Node { public Node?[] Child = new Node[26]; public string? Word; }\n\n    static List<string> FindWords(char[][] board, string[] words) {\n        var root = new Node();\n        foreach (var w in words) {\n            Node c = root;\n            foreach (char ch in w) c = c.Child[ch - 'a'] ??= new Node();\n            c.Word = w;\n        }\n        var res = new List<string>();\n        void Dfs(int r, int c, Node node) {\n            char ch = board[r][c];\n            if (ch == '#' || node.Child[ch - 'a'] == null) return;\n            node = node.Child[ch - 'a']!;\n            if (node.Word != null) { res.Add(node.Word); node.Word = null; }\n            board[r][c] = '#';\n            if (r > 0) Dfs(r - 1, c, node);\n            if (r + 1 < board.Length) Dfs(r + 1, c, node);\n            if (c > 0) Dfs(r, c - 1, node);\n            if (c + 1 < board[0].Length) Dfs(r, c + 1, node);\n            board[r][c] = ch;\n        }\n        for (int r = 0; r < board.Length; r++)\n            for (int c = 0; c < board[0].Length; c++) Dfs(r, c, root);\n        return res;\n    }\n\n    static void Main() {\n        char[][] board = { new[]{'o','a','a','n'}, new[]{'e','t','a','e'}, new[]{'i','h','k','r'}, new[]{'i','f','l','v'} };\n        Console.WriteLine(string.Join(\", \", FindWords(board, new[]{\"oath\",\"pea\",\"eat\",\"rain\"})));\n    }\n}",
        go: "package main\n\nimport \"fmt\"\n\ntype TrieNode struct {\n    child [26]*TrieNode\n    word  string\n}\n\nfunc findWords(board [][]byte, words []string) []string {\n    root := &TrieNode{}\n    for _, w := range words {\n        c := root\n        for i := 0; i < len(w); i++ {\n            idx := w[i] - 'a'\n            if c.child[idx] == nil { c.child[idx] = &TrieNode{} }\n            c = c.child[idx]\n        }\n        c.word = w\n    }\n    var res []string\n    var dfs func(r, c int, n *TrieNode)\n    dfs = func(r, c int, n *TrieNode) {\n        ch := board[r][c]\n        if ch == '#' || n.child[ch-'a'] == nil { return }\n        n = n.child[ch-'a']\n        if n.word != \"\" { res = append(res, n.word); n.word = \"\" }\n        board[r][c] = '#'\n        dirs := [4][2]int{{-1,0},{1,0},{0,-1},{0,1}}\n        for _, d := range dirs {\n            nr, nc := r+d[0], c+d[1]\n            if nr >= 0 && nr < len(board) && nc >= 0 && nc < len(board[0]) { dfs(nr, nc, n) }\n        }\n        board[r][c] = ch\n    }\n    for r := range board {\n        for c := range board[0] { dfs(r, c, root) }\n    }\n    return res\n}\n\nfunc main() {\n    board := [][]byte{{'o','a','a','n'},{'e','t','a','e'},{'i','h','k','r'},{'i','f','l','v'}}\n    fmt.Println(findWords(board, []string{\"oath\", \"pea\", \"eat\", \"rain\"}))\n}",
        rust: '#[derive(Default)]\nstruct TrieNode {\n    child: [Option<Box<TrieNode>>; 26],\n    word: Option<String>,\n}\n\nfn dfs(board: &mut Vec<Vec<u8>>, r: usize, c: usize, node: &mut TrieNode, res: &mut Vec<String>) {\n    let ch = board[r][c];\n    if ch == b\'#\' { return; }\n    let idx = (ch - b\'a\') as usize;\n    let Some(next) = node.child[idx].as_mut() else { return; };\n    if let Some(w) = next.word.take() { res.push(w); }\n    board[r][c] = b\'#\';\n    if r > 0 { dfs(board, r - 1, c, next, res); }\n    if r + 1 < board.len() { dfs(board, r + 1, c, next, res); }\n    if c > 0 { dfs(board, r, c - 1, next, res); }\n    if c + 1 < board[0].len() { dfs(board, r, c + 1, next, res); }\n    board[r][c] = ch;\n}\n\nfn main() {\n    let mut root = TrieNode::default();\n    for w in ["oath", "pea", "eat", "rain"] {\n        let mut curr = &mut root;\n        for b in w.bytes() {\n            curr = curr.child[(b - b\'a\') as usize].get_or_insert_with(|| Box::new(TrieNode::default()));\n        }\n        curr.word = Some(w.to_string());\n    }\n    let mut board = vec![b"oaan".to_vec(), b"etae".to_vec(), b"ihkr".to_vec(), b"iflv".to_vec()];\n    let mut res = Vec::new();\n    for r in 0..board.len() {\n        for c in 0..board[0].len() { dfs(&mut board, r, c, &mut root, &mut res); }\n    }\n    println!("{:?}", res);\n}',
        swift:
          'final class TrieNode {\n    var child: [Character: TrieNode] = [:]\n    var word: String?\n}\n\nfunc findWords(_ boardInput: [[Character]], _ words: [String]) -> [String] {\n    let root = TrieNode()\n    for w in words {\n        var c = root\n        for ch in w {\n            if c.child[ch] == nil { c.child[ch] = TrieNode() }\n            c = c.child[ch]!\n        }\n        c.word = w\n    }\n    var board = boardInput\n    var res: [String] = []\n    func dfs(_ r: Int, _ c: Int, _ node: TrieNode) {\n        let ch = board[r][c]\n        guard ch != "#", let next = node.child[ch] else { return }\n        if let w = next.word { res.append(w); next.word = nil }\n        board[r][c] = "#"\n        for (dr, dc) in [(-1,0),(1,0),(0,-1),(0,1)] {\n            let nr = r + dr, nc = c + dc\n            if nr >= 0 && nr < board.count && nc >= 0 && nc < board[0].count { dfs(nr, nc, next) }\n        }\n        board[r][c] = ch\n    }\n    for r in 0..<board.count { for c in 0..<board[0].count { dfs(r, c, root) } }\n    return res\n}\n\nlet board: [[Character]] = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]]\nprint(findWords(board, ["oath", "pea", "eat", "rain"]))',
        kotlin:
          'class TrieNode {\n    val child = arrayOfNulls<TrieNode>(26)\n    var word: String? = null\n}\n\nfun findWords(board: Array<CharArray>, words: Array<String>): List<String> {\n    val root = TrieNode()\n    for (w in words) {\n        var c = root\n        for (ch in w) {\n            val idx = ch - \'a\'\n            if (c.child[idx] == null) c.child[idx] = TrieNode()\n            c = c.child[idx]!!\n        }\n        c.word = w\n    }\n    val res = mutableListOf<String>()\n    fun dfs(r: Int, c: Int, node: TrieNode) {\n        val ch = board[r][c]\n        if (ch == \'#\' || node.child[ch - \'a\'] == null) return\n        val next = node.child[ch - \'a\']!!\n        next.word?.let { res.add(it); next.word = null }\n        board[r][c] = \'#\'\n        if (r > 0) dfs(r - 1, c, next)\n        if (r + 1 < board.size) dfs(r + 1, c, next)\n        if (c > 0) dfs(r, c - 1, next)\n        if (c + 1 < board[0].size) dfs(r, c + 1, next)\n        board[r][c] = ch\n    }\n    for (r in board.indices) for (c in board[0].indices) dfs(r, c, root)\n    return res\n}\n\nfun main() {\n    val board = arrayOf("oaan".toCharArray(), "etae".toCharArray(), "ihkr".toCharArray(), "iflv".toCharArray())\n    println(findWords(board, arrayOf("oath", "pea", "eat", "rain")))\n}',
        scala:
          'import scala.collection.mutable.ListBuffer\n\nobject Main extends App {\n  class Node {\n    val child = new Array[Node](26)\n    var word: String = null\n  }\n  def findWords(board: Array[Array[Char]], words: Array[String]): List[String] = {\n    val root = new Node()\n    for (w <- words) {\n      var c = root\n      for (ch <- w) {\n        val idx = ch - \'a\'\n        if (c.child(idx) == null) c.child(idx) = new Node()\n        c = c.child(idx)\n      }\n      c.word = w\n    }\n    val res = ListBuffer[String]()\n    def dfs(r: Int, c: Int, node: Node): Unit = {\n      val ch = board(r)(c)\n      if (ch == \'#\' || node.child(ch - \'a\') == null) return\n      val next = node.child(ch - \'a\')\n      if (next.word != null) { res += next.word; next.word = null }\n      board(r)(c) = \'#\'\n      if (r > 0) dfs(r - 1, c, next)\n      if (r + 1 < board.length) dfs(r + 1, c, next)\n      if (c > 0) dfs(r, c - 1, next)\n      if (c + 1 < board(0).length) dfs(r, c + 1, next)\n      board(r)(c) = ch\n    }\n    for (r <- board.indices; c <- board(0).indices) dfs(r, c, root)\n    res.toList\n  }\n  val board = Array("oaan".toCharArray, "etae".toCharArray, "ihkr".toCharArray, "iflv".toCharArray)\n  println(findWords(board, Array("oath", "pea", "eat", "rain")))\n}',
      },
    },
  ],
  desc: "Prefix trees, autocomplete, word search",
  complexity: "O(m)",
  featured: true,
};

export default TRIES_SECTION;

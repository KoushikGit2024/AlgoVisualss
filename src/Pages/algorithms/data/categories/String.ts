const STRINGS_SECTION = {
  name: "Strings",
  href: "/algorithms/strings",
  iconId: "String",
  hoverIconId: "String",
  about: [
    {
      tag: "h1",
      text: "Strings",
    },
    {
      tag: "p",
      text: "At first glance a string is just an array of characters—so array tricks like Two Pointers and Sliding Window immediately solve problems like Valid Palindrome and Longest Substring Without Repeating Characters. What makes strings special is structure: repeating prefixes, mirror symmetry, and searching for a pattern inside massive text.",
    },
    {
      tag: "p",
      text: "Naive pattern matching restarts from scratch after every mismatch, wasting O(n · m) time. Classic linear-time string algorithms eliminate that wasted work in three ingenious ways: hashing windows in O(1) (Rabin-Karp), precomputing self-overlap fallbacks so the text pointer never rewinds (KMP), and reusing previously matched Z-boxes (Z-Algorithm).",
    },
    {
      tag: "h2",
      text: "Strings roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Valid Palindrome](/algorithms/strings/palindrome)",
          "Easy",
          "Converge two pointers from both ends while skipping non-alphanumeric noise",
          "O(n)",
          "O(1)",
        ],
        [
          "[Longest Substring Without Repeating Characters](/algorithms/strings/longest-substring)",
          "Medium",
          "Slide a window while tracking last-seen character positions to keep all chars unique",
          "O(n)",
          "O(min(n,m))",
        ],
        [
          "[Longest Palindromic Substring](/algorithms/strings/longest-palindromic-substring)",
          "Medium",
          "Expand outward from all 2n - 1 odd and even centers in O(1) extra space",
          "O(n^2)",
          "O(1)",
        ],
        [
          "[Rabin-Karp Algorithm](/algorithms/strings/rabin-karp)",
          "Medium",
          "Slide a rolling polynomial hash to spot pattern matches in O(n + m) average time",
          "O(n + m)",
          "O(1)",
        ],
        [
          "[KMP Algorithm](/algorithms/strings/kmp)",
          "Hard",
          "Precompute the LPS failure table so mismatches never rewind the text pointer",
          "O(n + m)",
          "O(m)",
        ],
        [
          "[Z-Algorithm](/algorithms/strings/z-algorithm)",
          "Hard",
          "Compute Z[i] (longest prefix match at i) in linear O(n + m) time using a Z-box",
          "O(n)",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Remember that in Java, Python, and JavaScript, strings are immutable—repeatedly doing s += ch inside a loop copies the whole string each time (O(n²)). Use a list/StringBuilder and join once.",
    },
  ],
  items: [
    {
      name: "Valid Palindrome",
      href: "/algorithms/strings/palindrome",
      type: "Easy",
      related: [
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Longest Palindromic Substring",
          href: "/algorithms/strings/longest-palindromic-substring",
        },
        {
          name: "Valid Parentheses",
          href: "/algorithms/stacks/valid-parentheses",
        },
        {
          name: "Reverse Linked List",
          href: "/algorithms/linked_lists/reverse",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Valid Palindrome",
        },
        {
          tag: "p",
          text: "A palindrome reads identically forward and backward. Valid Palindrome checks whether a given string is a palindrome, typically after normalising it (ignoring case, and skipping non-alphanumeric characters like spaces and punctuation) — e.g. 'A man, a plan, a canal: Panama' is a valid palindrome once normalised to 'amanaplanacanalpanama'.",
        },
        {
          tag: "p",
          text: "This is a direct, simple application of the Two Pointers technique (covered in depth in the Arrays section): one pointer starts at the beginning, one at the end, and they move toward each other, comparing characters at each step — any mismatch immediately disproves the palindrome property, and the pointers meeting (or crossing) in the middle without any mismatch confirms it.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal palindrome-checking problem, with or without normalisation (case-folding, non-alphanumeric filtering) requirements",
            "As a building block for harder palindrome problems: Longest Palindromic Substring, Palindrome Partitioning, and 'valid palindrome after removing at most one character' all build on this exact same two-pointer comparison core, with additional logic layered on top",
            "Bioinformatics: checking for palindromic sequences in DNA (which have biological significance for restriction enzyme binding sites) uses the identical two-pointer comparison technique",
            "A clean illustration that not every string problem is a 'pattern matching' problem — this one is solved entirely by the general Two Pointers technique from the Arrays section, applied to a single string's own symmetry",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "This problem is cross-referenced in the Arrays section's Two Pointers entry — they're the same algorithmic technique, just applied here to a string-symmetry check instead of a sorted-array sum search.",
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
            text: "If the very first and last characters (after normalisation) already mismatch, the algorithm can reject the string as a non-palindrome after just one comparison.",
          },
          {
            tag: "ul",
            items: [
              "A mismatch at the very first comparison: O(1)",
              "This is a favourable-input case for REJECTION, not the general bound for confirming a true palindrome",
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
            text: "For a genuine palindrome, both pointers must traverse all the way to the middle of the string, each doing one comparison per step, before concluding the string is valid.",
          },
          {
            tag: "ul",
            items: [
              "j and i together make a combined total of n character visits as they converge toward the middle: O(n)",
              "Each step does O(1) work: one comparison (plus, if normalising on the fly, a constant number of character-class checks)",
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
            text: "The worst case is a true palindrome (or a near-palindrome that fails only at the very last comparison near the middle), forcing the pointers to traverse nearly the entire string before reaching a conclusion.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches average: O(n), since confirming a true palindrome inherently requires checking every symmetric pair of characters",
              "This matches the trivial lower bound: verifying full symmetry requires examining every character at least once",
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
            text: "If normalisation is done ON THE FLY during the two-pointer scan (skipping non-alphanumeric characters and case-folding as comparisons happen, rather than building a separate cleaned string upfront), only the two pointer variables are needed.",
          },
          {
            tag: "ul",
            items: ["j, i pointers — O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never depends on string length when normalisation is performed in-place during comparison, rather than via a separate preprocessing pass that builds a new cleaned string.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array needed if normalisation logic is embedded directly in the comparison loop",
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
            text: "Even the longest possible string requires no more than the fixed two pointer variables, given the on-the-fly normalisation approach.",
          },
          {
            tag: "ul",
            items: [
              "O(1) for the optimal in-place-normalisation approach",
              "Note: an implementation that first builds a separate cleaned/normalised string before comparing would use O(n) space instead — a common but avoidable inefficiency",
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
          text: "function isPalindrome(strInput):\n    j  ← 0\n    i ← length(strInput) − 1\n\n    while j < i:\n        while j < i and not isAlphanumeric(strInput[j]):\n            j ← j + 1\n        while j < i and not isAlphanumeric(strInput[i]):\n            i ← i − 1\n\n        if toLowerCase(strInput[j]) != toLowerCase(strInput[i]):\n            return false\n\n        j  ← j + 1\n        i ← i − 1\n\n    return true",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Initialise j at the start and i at the end of the string.",
            "Before comparing, skip past any non-alphanumeric characters from BOTH ends — this performs normalisation on the fly without needing to build a separate cleaned string.",
            "Compare the two characters (case-folded to lowercase) at the current j and i positions. If they differ, the string is definitively not a palindrome — return false immediately.",
            "If they match, move both pointers inward by one and repeat.",
            "If the pointers meet or cross (j >= i) without ever finding a mismatch, every symmetric pair of characters matched — the string is a valid palindrome.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "A string is a palindrome if and only if, for every valid index i, the character at position i equals the character at the mirrored position (length − 1 − i). The two-pointer approach directly checks exactly this condition for every symmetric pair, working from the outside in: j and i always represent a mirrored pair relative to the (normalised) string's center, and since j only increases and i only decreases, every pair is checked exactly once, with no pair skipped or double-checked. Skipping non-alphanumeric characters from both ends before each comparison correctly implements the 'ignore punctuation and spaces' normalisation rule without altering the fundamental mirrored-pair-checking logic.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\n// Returns true if \'strInput\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nbool isPalindrome(const string& strInput) {\n    int j = 0;\n    int i = (int)strInput.length() - 1;\n\n    while (j < i) {\n        // Skip non-alphanumeric characters approaching from the left.\n        while (j < i && !isalnum((unsigned char)strInput[j])) {\n            j++;\n        }\n\n        // Skip non-alphanumeric characters approaching from the right.\n        while (j < i && !isalnum((unsigned char)strInput[i])) {\n            i--;\n        }\n\n        // Compare the two mirrored characters, case-insensitively.\n        char leftChar = (char)tolower((unsigned char)strInput[j]);\n        char rightChar = (char)tolower((unsigned char)strInput[i]);\n\n        if (leftChar != rightChar) {\n            return false;\n        }\n\n        j++;\n        i--;\n    }\n\n    return true;\n}\n\nint main() {\n    // Static demonstration data — deterministic output on every run.\n    string sampleText = "A man, a plan, a canal: Panama";\n\n    bool result = isPalindrome(sampleText);\n    cout << "Input string: " << sampleText << endl;\n    cout << "Is valid palindrome? " << (result ? "true" : "false") << endl;\n\n    return 0;\n}\n',
        python:
          'def is_palindrome(input_string):\n    """\n    Returns True if \'input_string\' is a palindrome once punctuation and\n    spacing are ignored and case is folded to lowercase, using the\n    two-pointer technique to compare mirrored characters from both ends.\n    """\n    left_index = 0\n    right_index = len(input_string) - 1\n\n    while left_index < right_index:\n        # Skip non-alphanumeric characters approaching from the left.\n        while left_index < right_index and not input_string[left_index].isalnum():\n            left_index += 1\n\n        # Skip non-alphanumeric characters approaching from the right.\n        while left_index < right_index and not input_string[right_index].isalnum():\n            right_index -= 1\n\n        # Compare the two mirrored characters, case-insensitively.\n        left_char = input_string[left_index].lower()\n        right_char = input_string[right_index].lower()\n\n        if left_char != right_char:\n            return False\n\n        left_index += 1\n        right_index -= 1\n\n    return True\n\n\ndef main():\n    # Static demonstration data - deterministic output on every run.\n    sample_text = "A man, a plan, a canal: Panama"\n\n    result = is_palindrome(sample_text)\n    print(f"Input string: {sample_text}")\n    print(f"Is valid palindrome? {\'true\' if result else \'false\'}")\n\n\nif __name__ == "__main__":\n    main()\n',
        java: 'public class Main {\n\n    // Returns true if \'strInput\' is a palindrome once punctuation and\n    // spacing are ignored and case is folded to lowercase, using the\n    // two-pointer technique to compare mirrored characters from both ends.\n    static boolean isPalindrome(String strInput) {\n        int j = 0;\n        int i = strInput.length() - 1;\n\n        while (j < i) {\n            // Skip non-alphanumeric characters approaching from the left.\n            while (j < i && !Character.isLetterOrDigit(strInput.charAt(j))) {\n                j++;\n            }\n\n            // Skip non-alphanumeric characters approaching from the right.\n            while (j < i && !Character.isLetterOrDigit(strInput.charAt(i))) {\n                i--;\n            }\n\n            // Compare the two mirrored characters, case-insensitively.\n            char leftChar = Character.toLowerCase(strInput.charAt(j));\n            char rightChar = Character.toLowerCase(strInput.charAt(i));\n\n            if (leftChar != rightChar) {\n                return false;\n            }\n\n            j++;\n            i--;\n        }\n\n        return true;\n    }\n\n    public static void main(String[] args) {\n        // Static demonstration data — deterministic output on every run.\n        String sampleText = "A man, a plan, a canal: Panama";\n\n        boolean result = isPalindrome(sampleText);\n        System.out.println("Input string: " + sampleText);\n        System.out.println("Is valid palindrome? " + result);\n    }\n}\n',
        js: '// Returns true if \'strInput\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nfunction isPalindrome(strInput) {\n    const isAlphanumeric = (char) => /[a-zA-Z0-9]/.test(char);\n\n    let j = 0;\n    let i = strInput.length - 1;\n\n    while (j < i) {\n        // Skip non-alphanumeric characters approaching from the left.\n        while (j < i && !isAlphanumeric(strInput[j])) {\n            j++;\n        }\n\n        // Skip non-alphanumeric characters approaching from the right.\n        while (j < i && !isAlphanumeric(strInput[i])) {\n            i--;\n        }\n\n        // Compare the two mirrored characters, case-insensitively.\n        const leftChar = strInput[j].toLowerCase();\n        const rightChar = strInput[i].toLowerCase();\n\n        if (leftChar !== rightChar) {\n            return false;\n        }\n\n        j++;\n        i--;\n    }\n\n    return true;\n}\n\nfunction main() {\n    // Static demonstration data — deterministic output on every run.\n    const sampleText = "A man, a plan, a canal: Panama";\n\n    const result = isPalindrome(sampleText);\n    console.log("Input string: " + sampleText);\n    console.log("Is valid palindrome? " + result);\n}\n\nmain();\n',
        c: '#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\n// Returns 1 if \'strInput\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nint isPalindrome(const char* strInput) {\n    int j = 0;\n    int i = (int)strlen(strInput) - 1;\n\n    while (j < i) {\n        /* Skip non-alphanumeric characters approaching from the left. */\n        while (j < i && !isalnum((unsigned char)strInput[j])) {\n            j++;\n        }\n\n        /* Skip non-alphanumeric characters approaching from the right. */\n        while (j < i && !isalnum((unsigned char)strInput[i])) {\n            i--;\n        }\n\n        /* Compare the two mirrored characters, case-insensitively. */\n        char leftChar = (char)tolower((unsigned char)strInput[j]);\n        char rightChar = (char)tolower((unsigned char)strInput[i]);\n\n        if (leftChar != rightChar) {\n            return 0;\n        }\n\n        j++;\n        i--;\n    }\n\n    return 1;\n}\n\nint main() {\n    /* Static demonstration data - deterministic output on every run. */\n    const char* sampleText = "A man, a plan, a canal: Panama";\n\n    int result = isPalindrome(sampleText);\n    printf("Input string: %s\\n", sampleText);\n    printf("Is valid palindrome? %s\\n", result ? "true" : "false");\n\n    return 0;\n}\n',
        "c#": 'using System;\n\nclass Program {\n\n    // Returns true if \'strInput\' is a palindrome once punctuation and\n    // spacing are ignored and case is folded to lowercase, using the\n    // two-pointer technique to compare mirrored characters from both ends.\n    static bool IsPalindrome(string strInput) {\n        int j = 0;\n        int i = strInput.Length - 1;\n\n        while (j < i) {\n            // Skip non-alphanumeric characters approaching from the left.\n            while (j < i && !char.IsLetterOrDigit(strInput[j])) {\n                j++;\n            }\n\n            // Skip non-alphanumeric characters approaching from the right.\n            while (j < i && !char.IsLetterOrDigit(strInput[i])) {\n                i--;\n            }\n\n            // Compare the two mirrored characters, case-insensitively.\n            char leftChar = char.ToLower(strInput[j]);\n            char rightChar = char.ToLower(strInput[i]);\n\n            if (leftChar != rightChar) {\n                return false;\n            }\n\n            j++;\n            i--;\n        }\n\n        return true;\n    }\n\n    static void Main() {\n        // Static demonstration data — deterministic output on every run.\n        string sampleText = "A man, a plan, a canal: Panama";\n\n        bool result = IsPalindrome(sampleText);\n        Console.WriteLine("Input string: " + sampleText);\n        Console.WriteLine("Is valid palindrome? " + (result ? "true" : "false"));\n    }\n}\n',
        swift:
          'import Foundation\n\n// Returns true if \'strInput\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nfunc isPalindrome(_ strInput: String) -> Bool {\n    let characters = Array(strInput)\n\n    var j = 0\n    var i = characters.count - 1\n\n    while j < i {\n        // Skip non-alphanumeric characters approaching from the left.\n        while j < i && !characters[j].isLetter && !characters[j].isNumber {\n            j += 1\n        }\n\n        // Skip non-alphanumeric characters approaching from the right.\n        while j < i && !characters[i].isLetter && !characters[i].isNumber {\n            i -= 1\n        }\n\n        // Compare the two mirrored characters, case-insensitively.\n        let leftChar = Character(characters[j].lowercased())\n        let rightChar = Character(characters[i].lowercased())\n\n        if leftChar != rightChar {\n            return false\n        }\n\n        j += 1\n        i -= 1\n    }\n\n    return true\n}\n\n// Static demonstration data — deterministic output on every run.\nlet sampleText = "A man, a plan, a canal: Panama"\n\nlet result = isPalindrome(sampleText)\nprint("Input string: \\(sampleText)")\nprint("Is valid palindrome? \\(result)")\n',
        kotlin:
          '// Returns true if \'strInput\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nfun isPalindrome(strInput: String): Boolean {\n    var j = 0\n    var i = strInput.length - 1\n\n    while (j < i) {\n        // Skip non-alphanumeric characters approaching from the left.\n        while (j < i && !strInput[j].isLetterOrDigit()) {\n            j++\n        }\n\n        // Skip non-alphanumeric characters approaching from the right.\n        while (j < i && !strInput[i].isLetterOrDigit()) {\n            i--\n        }\n\n        // Compare the two mirrored characters, case-insensitively.\n        val leftChar = strInput[j].lowercaseChar()\n        val rightChar = strInput[i].lowercaseChar()\n\n        if (leftChar != rightChar) {\n            return false\n        }\n\n        j++\n        i--\n    }\n\n    return true\n}\n\nfun main() {\n    // Static demonstration data — deterministic output on every run.\n    val sampleText = "A man, a plan, a canal: Panama"\n\n    val result = isPalindrome(sampleText)\n    println("Input string: $sampleText")\n    println("Is valid palindrome? $result")\n}\n',
        scala:
          'object Main extends App {\n\n  // Returns true if \'strInput\' is a palindrome once punctuation and\n  // spacing are ignored and case is folded to lowercase, using the\n  // two-pointer technique to compare mirrored characters from both ends.\n  def isPalindrome(strInput: String): Boolean = {\n    var j = 0\n    var i = strInput.length - 1\n\n    while (j < i) {\n      // Skip non-alphanumeric characters approaching from the left.\n      while (j < i && !strInput(j).isLetterOrDigit) {\n        j += 1\n      }\n\n      // Skip non-alphanumeric characters approaching from the right.\n      while (j < i && !strInput(i).isLetterOrDigit) {\n        i -= 1\n      }\n\n      // Compare the two mirrored characters, case-insensitively.\n      val leftChar = strInput(j).toLower\n      val rightChar = strInput(i).toLower\n\n      if (leftChar != rightChar) {\n        return false\n      }\n\n      j += 1\n      i -= 1\n    }\n\n    true\n  }\n\n  // Static demonstration data — deterministic output on every run.\n  val sampleText = "A man, a plan, a canal: Panama"\n\n  val result = isPalindrome(sampleText)\n  println(s"Input string: $sampleText")\n  println(s"Is valid palindrome? $result")\n}\n',
        go: 'package main\n\nimport (\n\t"fmt"\n\t"unicode"\n)\n\n// isPalindrome returns true if strInput is a palindrome once\n// punctuation and spacing are ignored and case is folded to lowercase,\n// using the two-pointer technique to compare mirrored characters\n// from both ends.\nfunc isPalindrome(strInput string) bool {\n\trunes := []rune(strInput)\n\n\tj := 0\n\ti := len(runes) - 1\n\n\tfor j < i {\n\t\t// Skip non-alphanumeric characters approaching from the left.\n\t\tfor j < i && !unicode.IsLetter(runes[j]) && !unicode.IsDigit(runes[j]) {\n\t\t\tj++\n\t\t}\n\n\t\t// Skip non-alphanumeric characters approaching from the right.\n\t\tfor j < i && !unicode.IsLetter(runes[i]) && !unicode.IsDigit(runes[i]) {\n\t\t\ti--\n\t\t}\n\n\t\t// Compare the two mirrored characters, case-insensitively.\n\t\tleftChar := unicode.ToLower(runes[j])\n\t\trightChar := unicode.ToLower(runes[i])\n\n\t\tif leftChar != rightChar {\n\t\t\treturn false\n\t\t}\n\n\t\tj++\n\t\ti--\n\t}\n\n\treturn true\n}\n\nfunc main() {\n\t// Static demonstration data - deterministic output on every run.\n\tsampleText := "A man, a plan, a canal: Panama"\n\n\tresult := isPalindrome(sampleText)\n\tfmt.Println("Input string:", sampleText)\n\tfmt.Println("Is valid palindrome?", result)\n}\n',
        rust: '// Returns true if \'input_string\' is a palindrome once punctuation and\n// spacing are ignored and case is folded to lowercase, using the\n// two-pointer technique to compare mirrored characters from both ends.\nfn is_palindrome(input_string: &str) -> bool {\n    let characters: Vec<char> = input_string.chars().collect();\n\n    if characters.is_empty() {\n        return true;\n    }\n\n    let mut left_index: usize = 0;\n    let mut right_index: usize = characters.len() - 1;\n\n    while left_index < right_index {\n        // Skip non-alphanumeric characters approaching from the left.\n        while left_index < right_index && !characters[left_index].is_alphanumeric() {\n            left_index += 1;\n        }\n\n        // Skip non-alphanumeric characters approaching from the right.\n        while left_index < right_index && !characters[right_index].is_alphanumeric() {\n            right_index -= 1;\n        }\n\n        // Compare the two mirrored characters, case-insensitively.\n        let left_char = characters[left_index].to_ascii_lowercase();\n        let right_char = characters[right_index].to_ascii_lowercase();\n\n        if left_char != right_char {\n            return false;\n        }\n\n        left_index += 1;\n        right_index -= 1;\n    }\n\n    true\n}\n\nfn main() {\n    // Static demonstration data - deterministic output on every run.\n    let sample_text = "A man, a plan, a canal: Panama";\n\n    let result = is_palindrome(sample_text);\n    println!("Input string: {}", sample_text);\n    println!("Is valid palindrome? {}", result);\n}\n',
      },
    },
    {
      name: "Longest Substring Without Repeating Characters",
      href: "/algorithms/strings/longest-substring",
      type: "Medium",
      related: [
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Two Sum",
          href: "/algorithms/hash_maps/two-sum",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Longest Substring Without Repeating Characters",
        },
        {
          tag: "p",
          text: "Given a string, find the length of the longest CONTIGUOUS substring that contains no repeated characters. This is a direct application of the Sliding Window technique (covered in depth in the Arrays section) rather than a dedicated pattern-matching algorithm — it's included here because it's one of the most common string-specific interview questions, and it illustrates the sliding window pattern applied specifically to character-uniqueness tracking.",
        },
        {
          tag: "p",
          text: "The brute-force approach checks every possible substring for uniqueness, costing O(n³) (O(n²) substrings, each taking O(n) to verify) or O(n²) with a smarter uniqueness check. The sliding window approach achieves O(n): expand the window's right boundary one character at a time, and whenever a duplicate is detected, shrink the window's left boundary just enough to eliminate that duplicate, never re-scanning from the start.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal 'longest substring without repeating characters' problem and its many close variants (longest substring with AT MOST k distinct characters, longest substring with exactly k distinct characters)",
            "Any 'find the longest/shortest contiguous run satisfying a character-uniqueness or character-frequency property' problem — the sliding-window-plus-hash-set/map combination generalises directly",
            "As a reminder that not every string problem needs KMP/Z-Algorithm/Rabin-Karp — this one is solved entirely by the general Sliding Window pattern from the Arrays section, applied to characters instead of numbers",
            "DNA/RNA sequence analysis looking for the longest stretch without a repeated base, a direct bioinformatics application of the identical technique",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "This problem is cross-referenced in the Arrays section's Sliding Window entry — they're the same algorithmic technique, just framed around strings here. Recognising that a 'string problem' is actually a generic array/sequence technique in disguise is itself a useful pattern-recognition skill.",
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
            text: "The right pointer always sweeps the entire string exactly once — there's no early-exit shortcut, since the longest valid window could potentially end at the very last character.",
          },
          {
            tag: "ul",
            items: [
              "right traverses all n character positions exactly once: O(n)",
              "left only ever moves forward, never backward, bounding its total movement across the whole algorithm by n as well",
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
            text: "This is the same amortised-analysis argument as the general Sliding Window pattern: although there appear to be two nested-looking pointers, neither ever resets, so their combined total movement across the entire algorithm is bounded by 2n, not n².",
          },
          {
            tag: "ul",
            items: [
              "right makes exactly n forward moves total",
              "left makes at most n forward moves total (bounded by right, since it can never exceed it)",
              "Combined: O(n)",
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
            text: "Even a pathological input forcing frequent window-shrinking (e.g. a string of all-identical characters) still keeps total left-pointer movement bounded by n across the whole run, since left can never advance past right.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average: O(n)",
              "This is the same bound established in the Arrays section's Sliding Window entry, applied directly to character data here",
            ],
          },
        ],
      },
      spaceComplexityCalculation: {
        notation: "O(min(n,m))",
        best: [
          {
            tag: "h2",
            text: "Best Case Space — O(1)",
          },
          {
            tag: "p",
            text: "For a very short string, or a string drawn from a tiny alphabet, the character-tracking structure (hash set or fixed-size array) holds very few entries at any point.",
          },
          {
            tag: "ul",
            items: [
              "Character-tracking structure: bounded by the window's current size, which can be as small as O(1) in favourable cases",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(min(n, m))",
          },
          {
            tag: "p",
            text: "The character-tracking structure (hash set, or a fixed-size array if the alphabet is known and bounded, e.g. ASCII or lowercase letters) can hold at most one entry per distinct character within the current window.",
          },
          {
            tag: "ul",
            items: [
              "Bounded by min(n, m), where n is the string length and m is the alphabet size — for ASCII text, this is effectively O(min(n, 128))",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(min(n,m))",
          },
          {
            tag: "p",
            text: "If the entire string consists of distinct characters (the longest possible no-repeat window equals the whole string), the tracking structure grows to hold every distinct character, bounded above by either the string length or the alphabet size, whichever is smaller.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: O(min(n, m)), e.g. for lowercase English text, this is capped at 26 regardless of how long the string is — a meaningfully tighter bound than plain O(n) when the alphabet is small and fixed",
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
          text: "function lengthOfLongestSubstring(strInput):\n    seenCharacters ← empty hash set\n    j   ← 0\n    bestLength  ← 0\n\n    for i from 0 to length(strInput) − 1:\n        while strInput[i] is in seenCharacters:\n            remove strInput[j] from seenCharacters\n            j ← j + 1\n\n        add strInput[i] to seenCharacters\n        bestLength ← max(bestLength, i − j + 1)\n\n    return bestLength",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "i scans the string forward one character at a time, always trying to extend the current window.",
            "Before admitting strInput[i] into the window, check whether it would create a duplicate within the window's current contents.",
            "If it would, shrink from the left — removing characters one at a time from the tracking set and advancing j — until the duplicate is eliminated and the window is valid again.",
            "Once the window is confirmed valid (no duplicates), add strInput[i] and check if the current window length is a new best.",
            "Repeat until i reaches the end of the string; the recorded bestLength is the answer.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at the top of every outer-loop iteration, strInput[j..rightIndex−1] contains no duplicate characters. The inner while-loop correctly restores this invariant whenever adding strInput[i] would violate it, by removing characters from the left one at a time until the specific conflicting character is gone — and because j only ever moves forward (never resets), no valid window is ever skipped over or incorrectly re-examined, exactly matching the general Sliding Window correctness argument from the Arrays section.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <string>\n#include <unordered_set>\nusing namespace std;\n\n// Returns the length of the longest contiguous substring of 'strInput'\n// that contains no repeated characters, using the sliding window technique.\nint lengthOfLongestSubstring(const string& strInput) {\n    // 'seenCharacters' tracks which characters currently sit inside the window.\n    unordered_set<char> seenCharacters;\n\n    int j = 0;   // left boundary of the current window (inclusive)\n    int bestLength = 0;  // longest valid window length found so far\n\n    // 'i' expands the window one character at a time.\n    for (int i = 0; i < (int)strInput.length(); i++) {\n        char candidateChar = strInput[i];\n\n        // If the candidate character already exists in the window,\n        // shrink the window from the left until the duplicate is removed.\n        while (seenCharacters.find(candidateChar) != seenCharacters.end()) {\n            char leftChar = strInput[j];\n            seenCharacters.erase(leftChar);\n            j++;\n        }\n\n        // The window [j, i] is now guaranteed duplicate-free.\n        seenCharacters.insert(candidateChar);\n\n        int currentWindowLength = i - j + 1;\n        if (currentWindowLength > bestLength) {\n            bestLength = currentWindowLength;\n        }\n    }\n\n    return bestLength;\n}\n\nint main() {\n    // Static demonstration data — deterministic output on every run.\n    string sampleText = \"abcabcbb\";\n\n    int result = lengthOfLongestSubstring(sampleText);\n    cout << \"Input string: \" << sampleText << endl;\n    cout << \"Longest substring length without repeats: \" << result << endl;\n\n    return 0;\n}\n",
        python:
          'def length_of_longest_substring(input_string):\n    """\n    Returns the length of the longest contiguous substring of\n    \'input_string\' that contains no repeated characters, using\n    the sliding window technique.\n    """\n    # \'seen_characters\' tracks which characters currently sit inside the window.\n    seen_characters = set()\n\n    left_index = 0   # left boundary of the current window (inclusive)\n    best_length = 0  # longest valid window length found so far\n\n    # \'right_index\' expands the window one character at a time.\n    for right_index in range(len(input_string)):\n        candidate_char = input_string[right_index]\n\n        # If the candidate character already exists in the window,\n        # shrink the window from the left until the duplicate is removed.\n        while candidate_char in seen_characters:\n            left_char = input_string[left_index]\n            seen_characters.remove(left_char)\n            left_index += 1\n\n        # The window [left_index, right_index] is now guaranteed duplicate-free.\n        seen_characters.add(candidate_char)\n\n        current_window_length = right_index - left_index + 1\n        best_length = max(best_length, current_window_length)\n\n    return best_length\n\n\ndef main():\n    # Static demonstration data - deterministic output on every run.\n    sample_text = "abcabcbb"\n\n    result = length_of_longest_substring(sample_text)\n    print(f"Input string: {sample_text}")\n    print(f"Longest substring length without repeats: {result}")\n\n\nif __name__ == "__main__":\n    main()\n',
        java: "import java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n\n    // Returns the length of the longest contiguous substring of\n    // 'strInput' that contains no repeated characters, using\n    // the sliding window technique.\n    static int lengthOfLongestSubstring(String strInput) {\n        // 'seenCharacters' tracks which characters currently sit inside the window.\n        Set<Character> seenCharacters = new HashSet<>();\n\n        int j = 0;   // left boundary of the current window (inclusive)\n        int bestLength = 0;  // longest valid window length found so far\n\n        // 'i' expands the window one character at a time.\n        for (int i = 0; i < strInput.length(); i++) {\n            char candidateChar = strInput.charAt(i);\n\n            // If the candidate character already exists in the window,\n            // shrink the window from the left until the duplicate is removed.\n            while (seenCharacters.contains(candidateChar)) {\n                char leftChar = strInput.charAt(j);\n                seenCharacters.remove(leftChar);\n                j++;\n            }\n\n            // The window [j, i] is now guaranteed duplicate-free.\n            seenCharacters.add(candidateChar);\n\n            int currentWindowLength = i - j + 1;\n            bestLength = Math.max(bestLength, currentWindowLength);\n        }\n\n        return bestLength;\n    }\n\n    public static void main(String[] args) {\n        // Static demonstration data — deterministic output on every run.\n        String sampleText = \"abcabcbb\";\n\n        int result = lengthOfLongestSubstring(sampleText);\n        System.out.println(\"Input string: \" + sampleText);\n        System.out.println(\"Longest substring length without repeats: \" + result);\n    }\n}\n",
        js: "// Returns the length of the longest contiguous substring of\n// 'strInput' that contains no repeated characters, using\n// the sliding window technique.\nfunction lengthOfLongestSubstring(strInput) {\n    // 'seenCharacters' tracks which characters currently sit inside the window.\n    const seenCharacters = new Set();\n\n    let j = 0;   // left boundary of the current window (inclusive)\n    let bestLength = 0;  // longest valid window length found so far\n\n    // 'i' expands the window one character at a time.\n    for (let i = 0; i < strInput.length; i++) {\n        const candidateChar = strInput[i];\n\n        // If the candidate character already exists in the window,\n        // shrink the window from the left until the duplicate is removed.\n        while (seenCharacters.has(candidateChar)) {\n            const leftChar = strInput[j];\n            seenCharacters.delete(leftChar);\n            j++;\n        }\n\n        // The window [j, i] is now guaranteed duplicate-free.\n        seenCharacters.add(candidateChar);\n\n        const currentWindowLength = i - j + 1;\n        bestLength = Math.max(bestLength, currentWindowLength);\n    }\n\n    return bestLength;\n}\n\nfunction main() {\n    // Static demonstration data — deterministic output on every run.\n    const sampleText = \"abcabcbb\";\n\n    const result = lengthOfLongestSubstring(sampleText);\n    console.log(\"Input string: \" + sampleText);\n    console.log(\"Longest substring length without repeats: \" + result);\n}\n\nmain();\n",
        c: '#include <stdio.h>\n#include <string.h>\n\n// Returns the length of the longest contiguous substring of\n// \'strInput\' that contains no repeated characters, using\n// the sliding window technique. Uses a fixed-size 256-entry\n// table (one slot per possible byte value) instead of a hash set.\nint lengthOfLongestSubstring(const char* strInput) {\n    int lastSeenIndex[256];   // lastSeenIndex[c] = most recent index of char c, or -1\n    for (int i = 0; i < 256; i++) {\n        lastSeenIndex[i] = -1;\n    }\n\n    int j = 0;   // left boundary of the current window (inclusive)\n    int bestLength = 0;  // longest valid window length found so far\n    int inputLength = (int)strlen(strInput);\n\n    // \'i\' expands the window one character at a time.\n    for (int i = 0; i < inputLength; i++) {\n        unsigned char candidateChar = (unsigned char)strInput[i];\n\n        // If the candidate character was already seen INSIDE the current\n        // window, jump the left boundary just past its previous occurrence.\n        if (lastSeenIndex[candidateChar] >= j) {\n            j = lastSeenIndex[candidateChar] + 1;\n        }\n\n        lastSeenIndex[candidateChar] = i;\n\n        int currentWindowLength = i - j + 1;\n        if (currentWindowLength > bestLength) {\n            bestLength = currentWindowLength;\n        }\n    }\n\n    return bestLength;\n}\n\nint main() {\n    /* Static demonstration data - deterministic output on every run. */\n    const char* sampleText = "abcabcbb";\n\n    int result = lengthOfLongestSubstring(sampleText);\n    printf("Input string: %s\\n", sampleText);\n    printf("Longest substring length without repeats: %d\\n", result);\n\n    return 0;\n}\n',
        "c#": "using System;\nusing System.Collections.Generic;\n\nclass Program {\n\n    // Returns the length of the longest contiguous substring of\n    // 'strInput' that contains no repeated characters, using\n    // the sliding window technique.\n    static int LengthOfLongestSubstring(string strInput) {\n        // 'seenCharacters' tracks which characters currently sit inside the window.\n        var seenCharacters = new HashSet<char>();\n\n        int j = 0;   // left boundary of the current window (inclusive)\n        int bestLength = 0;  // longest valid window length found so far\n\n        // 'i' expands the window one character at a time.\n        for (int i = 0; i < strInput.Length; i++) {\n            char candidateChar = strInput[i];\n\n            // If the candidate character already exists in the window,\n            // shrink the window from the left until the duplicate is removed.\n            while (seenCharacters.Contains(candidateChar)) {\n                char leftChar = strInput[j];\n                seenCharacters.Remove(leftChar);\n                j++;\n            }\n\n            // The window [j, i] is now guaranteed duplicate-free.\n            seenCharacters.Add(candidateChar);\n\n            int currentWindowLength = i - j + 1;\n            bestLength = Math.Max(bestLength, currentWindowLength);\n        }\n\n        return bestLength;\n    }\n\n    static void Main() {\n        // Static demonstration data — deterministic output on every run.\n        string sampleText = \"abcabcbb\";\n\n        int result = LengthOfLongestSubstring(sampleText);\n        Console.WriteLine(\"Input string: \" + sampleText);\n        Console.WriteLine(\"Longest substring length without repeats: \" + result);\n    }\n}\n",
        swift:
          "import Foundation\n\n// Returns the length of the longest contiguous substring of\n// 'strInput' that contains no repeated characters, using\n// the sliding window technique.\nfunc lengthOfLongestSubstring(_ strInput: String) -> Int {\n    let characters = Array(strInput)\n\n    // 'seenCharacters' tracks which characters currently sit inside the window.\n    var seenCharacters = Set<Character>()\n\n    var j = 0    // left boundary of the current window (inclusive)\n    var bestLength = 0   // longest valid window length found so far\n\n    // 'i' expands the window one character at a time.\n    for i in 0..<characters.count {\n        let candidateChar = characters[i]\n\n        // If the candidate character already exists in the window,\n        // shrink the window from the left until the duplicate is removed.\n        while seenCharacters.contains(candidateChar) {\n            let leftChar = characters[j]\n            seenCharacters.remove(leftChar)\n            j += 1\n        }\n\n        // The window [j, i] is now guaranteed duplicate-free.\n        seenCharacters.insert(candidateChar)\n\n        let currentWindowLength = i - j + 1\n        bestLength = max(bestLength, currentWindowLength)\n    }\n\n    return bestLength\n}\n\n// Static demonstration data — deterministic output on every run.\nlet sampleText = \"abcabcbb\"\n\nlet result = lengthOfLongestSubstring(sampleText)\nprint(\"Input string: \\(sampleText)\")\nprint(\"Longest substring length without repeats: \\(result)\")\n",
        kotlin:
          "// Returns the length of the longest contiguous substring of\n// 'strInput' that contains no repeated characters, using\n// the sliding window technique.\nfun lengthOfLongestSubstring(strInput: String): Int {\n    // 'seenCharacters' tracks which characters currently sit inside the window.\n    val seenCharacters = HashSet<Char>()\n\n    var j = 0    // left boundary of the current window (inclusive)\n    var bestLength = 0   // longest valid window length found so far\n\n    // 'i' expands the window one character at a time.\n    for (i in strInput.indices) {\n        val candidateChar = strInput[i]\n\n        // If the candidate character already exists in the window,\n        // shrink the window from the left until the duplicate is removed.\n        while (seenCharacters.contains(candidateChar)) {\n            val leftChar = strInput[j]\n            seenCharacters.remove(leftChar)\n            j++\n        }\n\n        // The window [j, i] is now guaranteed duplicate-free.\n        seenCharacters.add(candidateChar)\n\n        val currentWindowLength = i - j + 1\n        bestLength = maxOf(bestLength, currentWindowLength)\n    }\n\n    return bestLength\n}\n\nfun main() {\n    // Static demonstration data — deterministic output on every run.\n    val sampleText = \"abcabcbb\"\n\n    val result = lengthOfLongestSubstring(sampleText)\n    println(\"Input string: $sampleText\")\n    println(\"Longest substring length without repeats: $result\")\n}\n",
        scala:
          "import scala.collection.mutable\n\nobject Main extends App {\n\n  // Returns the length of the longest contiguous substring of\n  // 'strInput' that contains no repeated characters, using\n  // the sliding window technique.\n  def lengthOfLongestSubstring(strInput: String): Int = {\n    // 'seenCharacters' tracks which characters currently sit inside the window.\n    val seenCharacters = mutable.HashSet[Char]()\n\n    var j = 0    // left boundary of the current window (inclusive)\n    var bestLength = 0   // longest valid window length found so far\n\n    // 'i' expands the window one character at a time.\n    for (i <- strInput.indices) {\n      val candidateChar = strInput(i)\n\n      // If the candidate character already exists in the window,\n      // shrink the window from the left until the duplicate is removed.\n      while (seenCharacters.contains(candidateChar)) {\n        val leftChar = strInput(j)\n        seenCharacters.remove(leftChar)\n        j += 1\n      }\n\n      // The window [j, i] is now guaranteed duplicate-free.\n      seenCharacters.add(candidateChar)\n\n      val currentWindowLength = i - j + 1\n      bestLength = math.max(bestLength, currentWindowLength)\n    }\n\n    bestLength\n  }\n\n  // Static demonstration data — deterministic output on every run.\n  val sampleText = \"abcabcbb\"\n\n  val result = lengthOfLongestSubstring(sampleText)\n  println(s\"Input string: $sampleText\")\n  println(s\"Longest substring length without repeats: $result\")\n}\n",
        go: 'package main\n\nimport "fmt"\n\n// lengthOfLongestSubstring returns the length of the longest contiguous\n// substring of strInput that contains no repeated characters, using\n// the sliding window technique.\nfunc lengthOfLongestSubstring(strInput string) int {\n\t// seenCharacters tracks which characters currently sit inside the window.\n\tseenCharacters := make(map[byte]bool)\n\n\tj := 0  // left boundary of the current window (inclusive)\n\tbestLength := 0 // longest valid window length found so far\n\n\t// i expands the window one character at a time.\n\tfor i := 0; i < len(strInput); i++ {\n\t\tcandidateChar := strInput[i]\n\n\t\t// If the candidate character already exists in the window,\n\t\t// shrink the window from the left until the duplicate is removed.\n\t\tfor seenCharacters[candidateChar] {\n\t\t\tleftChar := strInput[j]\n\t\t\tdelete(seenCharacters, leftChar)\n\t\t\tj++\n\t\t}\n\n\t\t// The window [j, i] is now guaranteed duplicate-free.\n\t\tseenCharacters[candidateChar] = true\n\n\t\tcurrentWindowLength := i - j + 1\n\t\tif currentWindowLength > bestLength {\n\t\t\tbestLength = currentWindowLength\n\t\t}\n\t}\n\n\treturn bestLength\n}\n\nfunc main() {\n\t// Static demonstration data - deterministic output on every run.\n\tsampleText := "abcabcbb"\n\n\tresult := lengthOfLongestSubstring(sampleText)\n\tfmt.Println("Input string:", sampleText)\n\tfmt.Println("Longest substring length without repeats:", result)\n}\n',
        rust: "use std::collections::HashSet;\n\n// Returns the length of the longest contiguous substring of\n// 'input_string' that contains no repeated characters, using\n// the sliding window technique.\nfn length_of_longest_substring(input_string: &str) -> usize {\n    let characters: Vec<char> = input_string.chars().collect();\n\n    // 'seen_characters' tracks which characters currently sit inside the window.\n    let mut seen_characters: HashSet<char> = HashSet::new();\n\n    let mut left_index: usize = 0;   // left boundary of the current window (inclusive)\n    let mut best_length: usize = 0;  // longest valid window length found so far\n\n    // 'right_index' expands the window one character at a time.\n    for right_index in 0..characters.len() {\n        let candidate_char = characters[right_index];\n\n        // If the candidate character already exists in the window,\n        // shrink the window from the left until the duplicate is removed.\n        while seen_characters.contains(&candidate_char) {\n            let left_char = characters[left_index];\n            seen_characters.remove(&left_char);\n            left_index += 1;\n        }\n\n        // The window [left_index, right_index] is now guaranteed duplicate-free.\n        seen_characters.insert(candidate_char);\n\n        let current_window_length = right_index - left_index + 1;\n        if current_window_length > best_length {\n            best_length = current_window_length;\n        }\n    }\n\n    best_length\n}\n\nfn main() {\n    // Static demonstration data - deterministic output on every run.\n    let sample_text = \"abcabcbb\";\n\n    let result = length_of_longest_substring(sample_text);\n    println!(\"Input string: {}\", sample_text);\n    println!(\"Longest substring length without repeats: {}\", result);\n}\n",
      },
    },
    {
      name: "Longest Palindromic Substring",
      href: "/algorithms/strings/longest-palindromic-substring",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Longest Palindromic Substring",
        },
        {
          tag: "p",
          text: "A palindrome mirrors itself around its center—like 'racecar' (centered on a single letter 'e') or 'abba' (centered right between the two 'b's). If you check every possible substring with nested loops, you test O(n^2) substrings and spend O(n) verifying each one, blowing up to O(n^3).",
        },
        {
          tag: "p",
          text: "Expand-Around-Center flips the perspective: instead of picking two endpoints and checking inward, pick every possible center (there are only 2n - 1 of them: n odd centers and n - 1 even centers) and expand outward with two pointers while the characters match. That drops the time to O(n^2) with O(1) extra space.",
        },
        {
          tag: "h2",
          text: "Key intuition",
        },
        {
          tag: "ul",
          items: [
            "Every palindrome has a unique center—either one character (odd length) or the gap between two identical characters (even length).",
            "Expanding outward stops the instant s[left] != s[right], skipping doomed substrings immediately.",
            "Track only (bestStart, bestLen) so you slice the final answer once at the very end instead of allocating strings inside the loop.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Expand-Around-Center uses O(1) space and is the standard interview solution; if you ever need O(n) worst-case time on adversarial inputs like 'aaaaaa...', Manacher's algorithm reuses mirrored radii.",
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
            text: 'When all characters are distinct (e.g., "abcdefg"), every center expansion fails on its very first outward check.',
          },
          {
            tag: "ul",
            items: [
              "2n − 1 centers checked, each doing O(1) comparisons",
              "Total work on distinct-character strings: O(n)",
            ],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case — O(n) to O(n²)",
          },
          {
            tag: "p",
            text: "On random strings over an alphabet of size Σ, expected expansion length per center is O(1), though strings with repeated patterns approach O(n²).",
          },
          {
            tag: "ul",
            items: [
              "Random English/ASCII text behaves close to O(n) in practice",
              "Asymptotic upper bound across general inputs: O(n²)",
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
            text: 'When all characters are identical (e.g., "aaaaaa..."), every center expands all the way to the nearest string boundary.',
          },
          {
            tag: "ul",
            items: [
              "Center i expands min(i + 1, n − i) steps",
              "Sum over all 2n − 1 centers is Θ(n² / 2) = O(n²)",
              "Note: Manacher's algorithm improves worst-case time to O(n) at the cost of extra complexity",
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
            text: "Expand-around-center uses only four integer variables (l, r, bestStart, bestLen) and no DP table.",
          },
          {
            tag: "ul",
            items: [
              "Constant O(1) auxiliary memory",
              "Saves an O(n²) boolean DP matrix compared to 2D DP",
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
            text: "No intermediate substrings are allocated during expansion; only indices are updated.",
          },
          {
            tag: "ul",
            items: ["O(1) auxiliary variables regardless of string length n"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Even when the entire string is a palindrome, auxiliary space remains O(1) (excluding the returned substring slice).",
          },
          {
            tag: "ul",
            items: ["Auxiliary space: O(1)", "Returned output substring: up to O(n)"],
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
          text: "Every palindrome mirrors symmetrically around its center. By expanding outward from each of the 2n − 1 possible centers (n single-character odd centers and n − 1 between-character even centers), we find the longest palindrome in O(n²) time and O(1) extra space.",
        },
        {
          tag: "code",
          language: "text",
          text: "function longestPalindrome(s):\n    bestStart ← 0\n    bestLen   ← 1\n\n    function expand(l, r):\n        while l ≥ 0 and r < length(s) and s[l] == s[r]:\n            if r − l + 1 > bestLen:\n                bestStart ← l\n                bestLen   ← r − l + 1\n            l ← l − 1\n            r ← r + 1\n\n    for i ← 0 to length(s) − 1:\n        expand(i, i)          // odd-length palindromes centered at s[i]\n        expand(i, i + 1)      // even-length palindromes centered between s[i] and s[i+1]\n\n    return s[bestStart .. bestStart + bestLen − 1]",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Track the best palindrome found so far using only two integers (bestStart, bestLen) instead of slicing substrings inside the loop.",
            "Define helper expand(l, r) which steps l left and r right as long as both stay in bounds and s[l] == s[r].",
            "Whenever the current mirrored window length (r − l + 1) beats bestLen, record bestStart = l and bestLen = r − l + 1.",
            "For every index i from 0 to n − 1, call expand(i, i) to test all odd-length palindromes centered on s[i].",
            "Also call expand(i, i + 1) to test all even-length palindromes centered on the gap between s[i] and s[i + 1].",
            "After checking all 2n − 1 centers, extract the winning substring once at the end.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: 'Trace s = "babad". At i=0: expand(0,0) → "b" (len 1). At i=1: expand(1,1) checks s[1]==\'a\', then s[0]==\'b\' == s[2]==\'b\' → "bab" (bestStart=0, bestLen=3), then stops at l=-1. At i=2: expand(2,2) expands to "aba" (len 3, tie). Remaining centers yield len 1. Final result: "bab" (length 3). Notice how checking both (i, i) and (i, i+1) also catches even palindromes like "bb" in "cbbd".',
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\nusing namespace std;\n\nstring longestPalindrome(const string& strInput) {\n    int n = (int)strInput.size();\n    int bestStart = 0, bestLen = 1;\n    for (int i = 0; i < n; i++) {\n        int left = i, right = i;\n        while (left >= 0 && right < n && strInput[left] == strInput[right]) {\n            if (right - left + 1 > bestLen) {\n                bestLen = right - left + 1;\n                bestStart = left;\n            }\n            left--;\n            right++;\n        }\n        left = i;\n        right = i + 1;\n        while (left >= 0 && right < n && strInput[left] == strInput[right]) {\n            if (right - left + 1 > bestLen) {\n                bestLen = right - left + 1;\n                bestStart = left;\n            }\n            left--;\n            right++;\n        }\n    }\n    return strInput.substr(bestStart, bestLen);\n}\n\nint main() {\n    string strInput = "babad";\n    cout << longestPalindrome(strInput) << endl;\n    return 0;\n}',
        python:
          'def longest_palindrome(strInput: str) -> str:\n    best_start, best_len = 0, 1\n    def expand(l: int, r: int):\n        nonlocal best_start, best_len\n        while l >= 0 and r < len(strInput) and strInput[l] == strInput[r]:\n            l -= 1\n            r += 1\n        if r - l - 1 > best_len:\n            best_len = r - l - 1\n            best_start = l + 1\n    for i in range(len(strInput)):\n        expand(i, i)\n        expand(i, i + 1)\n    return strInput[best_start:best_start + best_len]\n\nprint(longest_palindrome("babad"))',
        java: 'public class LongestPalindrome {\n    public static String longestPalindrome(String strInput) {\n        int bestStart = 0, bestLen = 1, n = strInput.length();\n        for (int i = 0; i < n; i++) {\n            for (int d = 0; d <= 1; d++) {\n                int l = i, r = i + d;\n                while (l >= 0 && r < n && strInput.charAt(l) == strInput.charAt(r)) { l--; r++; }\n                if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1; }\n            }\n        }\n        return strInput.substring(bestStart, bestStart + bestLen);\n    }\n    public static void main(String[] args) {\n        System.out.println(longestPalindrome("babad"));\n    }\n}',
        js: 'function longestPalindrome(strInput) {\n  let bestStart = 0, bestLen = 1;\n  const expand = (l, r) => {\n    while (l >= 0 && r < strInput.length && strInput[l] === strInput[r]) { l--; r++; }\n    if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1; }\n  };\n  for (let i = 0; i < strInput.length; i++) {\n    expand(i, i);\n    expand(i, i + 1);\n  }\n  return strInput.slice(bestStart, bestStart + bestLen);\n}\n\nconsole.log(longestPalindrome("babad"));',
        c: '#include <stdio.h>\n#include <string.h>\n\nvoid longestPalindrome(const char *strInput) {\n    int n = (int)strlen(strInput), bestStart = 0, bestLen = 1;\n    for (int i = 0; i < n; i++) {\n        for (int d = 0; d <= 1; d++) {\n            int l = i, r = i + d;\n            while (l >= 0 && r < n && strInput[l] == strInput[r]) { l--; r++; }\n            if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1; }\n        }\n    }\n    printf("%.*strInput\\n", bestLen, strInput + bestStart);\n}\n\nint main(void) { longestPalindrome("babad"); return 0; }',
        "c#": 'using System;\n\nclass Solution {\n    static string LongestPalindrome(string strInput) {\n        int bestStart = 0, bestLen = 1;\n        for (int i = 0; i < strInput.Length; i++) {\n            for (int d = 0; d <= 1; d++) {\n                int l = i, r = i + d;\n                while (l >= 0 && r < strInput.Length && strInput[l] == strInput[r]) { l--; r++; }\n                if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1; }\n            }\n        }\n        return strInput.Substring(bestStart, bestLen);\n    }\n    static void Main() => Console.WriteLine(LongestPalindrome("babad"));\n}',
        go: 'package main\n\nimport "fmt"\n\nfunc longestPalindrome(strInput string) string {\n    bestStart, bestLen := 0, 1\n    for i := 0; i < len(strInput); i++ {\n        for d := 0; d <= 1; d++ {\n            l, r := i, i+d\n            for l >= 0 && r < len(strInput) && strInput[l] == strInput[r] { l--; r++ }\n            if r-l-1 > bestLen { bestLen = r - l - 1; bestStart = l + 1 }\n        }\n    }\n    return strInput[bestStart : bestStart+bestLen]\n}\n\nfunc main() { fmt.Println(longestPalindrome("babad")) }',
        rust: 'fn longest_palindrome(strInput: &str) -> &str {\n    let b = strInput.as_bytes();\n    let (mut start, mut best) = (0usize, 1usize);\n    for i in 0..b.len() {\n        for d in 0..=1 {\n            let (mut l, mut r) = (i as isize, (i + d) as isize);\n            while l >= 0 && (r as usize) < b.len() && b[l as usize] == b[r as usize] { l -= 1; r += 1; }\n            let len = (r - l - 1) as usize;\n            if len > best { best = len; start = (l + 1) as usize; }\n        }\n    }\n    &strInput[start..start + best]\n}\n\nfn main() { println!("{}", longest_palindrome("babad")); }',
        swift:
          'func longestPalindrome(_ strInput: String) -> String {\n    let a = Array(strInput)\n    var bestStart = 0, bestLen = 1\n    for i in 0..<a.count {\n        for d in 0...1 {\n            var l = i, r = i + d\n            while l >= 0 && r < a.count && a[l] == a[r] { l -= 1; r += 1 }\n            if r - l - 1 > bestLen { bestLen = r - l - 1; bestStart = l + 1 }\n        }\n    }\n    return String(a[bestStart..<(bestStart + bestLen)])\n}\n\nprint(longestPalindrome("babad"))',
        kotlin:
          'fun longestPalindrome(strInput: String): String {\n    var bestStart = 0; var bestLen = 1\n    for (i in strInput.indices) {\n        for (d in 0..1) {\n            var l = i; var r = i + d\n            while (l >= 0 && r < strInput.length && strInput[l] == strInput[r]) { l--; r++ }\n            if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1 }\n        }\n    }\n    return strInput.substring(bestStart, bestStart + bestLen)\n}\n\nfun main() = println(longestPalindrome("babad"))',
        scala:
          'object Main extends App {\n  def longestPalindrome(strInput: String): String = {\n    var bestStart = 0; var bestLen = 1\n    for (i <- strInput.indices; d <- 0 to 1) {\n      var l = i; var r = i + d\n      while (l >= 0 && r < strInput.length && strInput(l) == strInput(r)) { l -= 1; r += 1 }\n      if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1 }\n    }\n    strInput.substring(bestStart, bestStart + bestLen)\n  }\n  println(longestPalindrome("babad"))\n}',
      },
      related: [
        {
          name: "Valid Palindrome",
          href: "/algorithms/strings/palindrome",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
        {
          name: "Longest Common Subsequence",
          href: "/algorithms/dynamic_programming/lcs",
        },
        {
          name: "Edit Distance",
          href: "/algorithms/dynamic_programming/edit-distance",
        },
      ],
    },
    {
      name: "Rabin-Karp Algorithm",
      href: "/algorithms/strings/rabin-karp",
      type: "Medium",
      related: [
        {
          name: "KMP Algorithm",
          href: "/algorithms/strings/kmp",
        },
        {
          name: "Z-Algorithm",
          href: "/algorithms/strings/z-algorithm",
        },
        {
          name: "Design Hashmap",
          href: "/algorithms/hash_maps/design",
        },
        {
          name: "Sliding Window",
          href: "/algorithms/arrays/sliding-window",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Rabin-Karp Algorithm",
        },
        {
          tag: "p",
          text: "Rabin-Karp, developed by Richard Karp and Michael Rabin in 1987, finds occurrences of a pattern within a text using HASHING rather than direct character comparison: compute a hash of the pattern once, then slide a window of the same length across the text, comparing the WINDOW'S HASH against the pattern's hash — only falling back to an actual character-by-character comparison when the hashes match (a 'candidate match' that needs verification, since different strings can occasionally hash to the same value).",
        },
        {
          tag: "p",
          text: "Its key efficiency trick is a ROLLING HASH: rather than recomputing each window's hash from scratch (which would cost O(m) per window, giving O(nm) overall — no better than brute force), the hash of the next window is computed in O(1) from the hash of the current window, by removing the contribution of the character leaving the window and adding the contribution of the character entering it.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Plagiarism detection and duplicate-content finding: hashing chunks of text (or document fingerprinting more generally) is exactly the rolling-hash technique applied at scale",
            "Searching for MULTIPLE patterns simultaneously: Rabin-Karp generalises naturally by computing multiple pattern hashes upfront and checking each text window's hash against all of them, unlike KMP/Z-Algorithm which are more naturally single-pattern algorithms",
            "Any 'find approximate or exact repeated substrings' problem, since the rolling hash technique extends to detecting repeated/duplicated chunks beyond simple single-pattern search",
            "Bioinformatics: approximate genome sequence matching often builds on rolling-hash techniques closely related to Rabin-Karp",
          ],
        },
        {
          tag: "note",
          variant: "warning",
          text: "A hash collision (two different strings producing the same hash value) doesn't cause Rabin-Karp to return a WRONG answer, because every hash match is verified with an actual character comparison before being reported — but frequent collisions DO degrade performance, since each false-positive hash match costs an extra O(m) verification that turns out to be wasted.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n + m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n + m)",
          },
          {
            tag: "p",
            text: "If hash collisions never occur (every hash match is a genuine pattern match, or there are very few false positives), each window comparison costs only O(1) for the hash check, with verification cost only incurred for genuine matches.",
          },
          {
            tag: "ul",
            items: [
              "Pattern hash computation: O(m)",
              "Initial window hash computation: O(m)",
              "n − m + 1 subsequent window hash updates, each O(1) via the rolling hash: O(n)",
              "Total (assuming minimal false-positive verification): O(n + m)",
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
            text: "With a well-chosen hash function (large prime modulus, good base value), the expected number of false-positive hash collisions across the entire text is small — typically O(1) or O(log n) expected total false positives, each costing O(m) to verify and reject, contributing only a lower-order term to the overall bound.",
          },
          {
            tag: "ul",
            items: [
              "O(n) for sliding the window with O(1) rolling hash updates per step",
              "O(m) for the pattern's own hash computation",
              "Expected total verification cost from false positives: typically negligible with a well-designed hash function, keeping the overall average at O(n + m)",
            ],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case — O(nm)",
          },
          {
            tag: "p",
            text: "If the hash function is poorly chosen (or adversarially defeated), EVERY window could produce a hash collision with the pattern, forcing a full O(m) character-by-character verification at every one of the O(n) window positions.",
          },
          {
            tag: "ul",
            items: [
              "Worst case: O(n) window positions × O(m) verification each = O(nm), identical to the naive brute-force bound",
              "This worst case is specifically a hash-quality issue, not a fundamental limitation of the rolling-hash technique itself — using a sufficiently large prime modulus and randomised base value (to defend against adversarially chosen inputs) makes this worst case extremely unlikely in practice",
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
            text: "Only a handful of scalar variables are needed: the pattern's hash, the current window's rolling hash, and the precomputed value used to remove a character's contribution when the window slides.",
          },
          {
            tag: "ul",
            items: ["patternHash, windowHash, and a small number of helper values: O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(1)",
          },
          {
            tag: "p",
            text: "Memory usage never depends on text or pattern length for the core algorithm — it's always exactly a fixed handful of hash-tracking variables, regardless of how many candidate matches are found or verified.",
          },
          {
            tag: "ul",
            items: [
              "No auxiliary array proportional to n or m is needed for the hashing mechanism itself",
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
            text: "Even in the pathological all-collisions worst case (where every window requires full verification), no additional memory beyond the fixed hash-tracking variables is needed — the verification step compares characters directly against the original text and pattern, without needing extra storage.",
          },
          {
            tag: "ul",
            items: [
              "O(1) auxiliary space, identical across all cases — a key structural advantage over KMP's O(m) failure-function table",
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
          text: "function rabinKarpSearch(text, pattern):\n    textLength    ← length(text)\n    patternLength ← length(pattern)\n    if patternLength > textLength: return []\n\n    BASE ← 256; MODULUS ← a large prime (e.g. 1_000_000_007)\n    highOrderTerm ← BASE^(patternLength − 1) mod MODULUS   // removes the leading character's contribution\n\n    patternHash ← polynomialHash(pattern, BASE, MODULUS)\n    windowHash  ← polynomialHash(text[0 .. patternLength − 1], BASE, MODULUS)\n    matchIndices ← empty list\n\n    for i_windowStart from 0 to textLength − patternLength:\n        if windowHash == patternHash:\n            if text[i_windowStart .. i_windowStart + patternLength − 1] == pattern:   // verify to rule out a false-positive collision\n                matchIndices.append(i_windowStart)\n\n        if i_windowStart < textLength − patternLength:\n            // Roll the hash forward: remove text[i_windowStart], add text[i_windowStart + patternLength]\n            windowHash ← (windowHash − text[i_windowStart] * highOrderTerm) * BASE + text[i_windowStart + patternLength]\n            windowHash ← windowHash mod MODULUS\n\n    return matchIndices",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Compute the pattern's hash once, and the FIRST text window's hash (covering text[0..patternLength-1]) using the same polynomial hash formula.",
            "At each window position, compare the window's hash against the pattern's hash. If they DON'T match, the window definitely isn't the pattern — move on immediately with no character comparison needed.",
            "If the hashes DO match, this is only a CANDIDATE match — verify it with an actual character-by-character comparison, since different strings can occasionally collide to the same hash value.",
            "To advance to the next window, compute its hash in O(1) using the rolling-hash update: subtract the outgoing character's weighted contribution, then shift and add the incoming character — avoiding recomputing the entire window's hash from scratch.",
            "Repeat until every possible window position (0 through textLength−patternLength) has been checked.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The algorithm never reports a false match, because every hash match is explicitly verified with a direct character comparison before being added to the results — so correctness (no false positives) is guaranteed regardless of hash quality. The algorithm also never MISSES a true match, because a genuine pattern occurrence always produces an identical hash to the pattern itself (since the hash function is deterministic and computed identically for both), guaranteeing the hash comparison passes and triggers verification at every true match position. The rolling hash update formula is correct because polynomial hashing treats the string as coefficients of a polynomial in BASE — removing the leading term's contribution (subtracting text[i_windowStart] × BASE^(patternLength-1)) and then shifting (multiplying by BASE) and adding the new trailing term (text[i_windowStart+patternLength]) exactly recomputes what the hash of the new window would be if computed from scratch, by the standard algebraic properties of polynomial evaluation.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\n// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and prints each match found.\nvoid searchRabinKarp(const string& text, const string& pattern) {\n    int patternLength = (int)pattern.length();\n    int textLength = (int)text.length();\n\n    const int ALPHABET_SIZE = 256; // number of possible character values\n    const int HASH_MODULUS = 101;  // a small prime used to keep hash values bounded\n\n    int patternHash = 0; // rolling hash of the pattern\n    int windowHash = 0;  // rolling hash of the current text window\n    int highOrderTerm = 1; // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    for (int i = 0; i < patternLength - 1; i++) {\n        highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS;\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for (int i = 0; i < patternLength; i++) {\n        patternHash = (ALPHABET_SIZE * patternHash + pattern[i]) % HASH_MODULUS;\n        windowHash = (ALPHABET_SIZE * windowHash + text[i]) % HASH_MODULUS;\n    }\n\n    // Slide the window across the text, one position at a time.\n    for (int i_windowStart = 0; i_windowStart <= textLength - patternLength; i_windowStart++) {\n        bool hashesMatch = (patternHash == windowHash);\n\n        if (hashesMatch) {\n            // Hash equality is only a CANDIDATE match; verify character by character\n            // to rule out an accidental hash collision.\n            bool isRealMatch = true;\n            for (int j_offset = 0; j_offset < patternLength; j_offset++) {\n                if (text[i_windowStart + j_offset] != pattern[j_offset]) {\n                    isRealMatch = false;\n                    break;\n                }\n            }\n            if (isRealMatch) {\n                cout << "Pattern found at index " << i_windowStart << endl;\n            }\n        }\n\n        // Roll the hash forward to cover the next window, in O(1).\n        if (i_windowStart < textLength - patternLength) {\n            windowHash = (ALPHABET_SIZE * (windowHash - text[i_windowStart] * highOrderTerm)\n                          + text[i_windowStart + patternLength]) % HASH_MODULUS;\n\n            // The modulus operation in C++ can return a negative result;\n            // normalize it back into the range [0, HASH_MODULUS).\n            if (windowHash < 0) {\n                windowHash += HASH_MODULUS;\n            }\n        }\n    }\n}\n\nint main() {\n    // Static demonstration data — deterministic output on every run.\n    string text = "ABCCDDAEFG";\n    string pattern = "CDD";\n\n    cout << "Text: " << text << endl;\n    cout << "Pattern: " << pattern << endl;\n    searchRabinKarp(text, pattern);\n\n    return 0;\n}\n',
        python:
          'def search_rabin_karp(text, pattern):\n    """\n    Finds every starting index of \'pattern\' inside \'text\' using the\n    Rabin-Karp rolling-hash algorithm, and returns the list of matches.\n    """\n    pattern_length = len(pattern)\n    text_length = len(text)\n\n    ALPHABET_SIZE = 256  # number of possible character values\n    HASH_MODULUS = 101   # a small prime used to keep hash values bounded\n\n    pattern_hash = 0   # rolling hash of the pattern\n    window_hash = 0    # rolling hash of the current text window\n    high_order_term = 1  # ALPHABET_SIZE^(pattern_length - 1) % HASH_MODULUS\n\n    # Precompute the value used to "remove" the leading character\n    # of a window when the window slides forward by one position.\n    for _ in range(pattern_length - 1):\n        high_order_term = (high_order_term * ALPHABET_SIZE) % HASH_MODULUS\n\n    # Compute the initial hash of the pattern and of the first text window.\n    for i in range(pattern_length):\n        pattern_hash = (ALPHABET_SIZE * pattern_hash + ord(pattern[i])) % HASH_MODULUS\n        window_hash = (ALPHABET_SIZE * window_hash + ord(text[i])) % HASH_MODULUS\n\n    match_indices = []\n\n    # Slide the window across the text, one position at a time.\n    for window_start in range(text_length - pattern_length + 1):\n        if pattern_hash == window_hash:\n            # Hash equality is only a CANDIDATE match; verify character by\n            # character to rule out an accidental hash collision.\n            candidate_window = text[window_start:window_start + pattern_length]\n            if candidate_window == pattern:\n                match_indices.append(window_start)\n\n        # Roll the hash forward to cover the next window, in O(1).\n        if window_start < text_length - pattern_length:\n            outgoing_char = ord(text[window_start])\n            incoming_char = ord(text[window_start + pattern_length])\n            window_hash = (ALPHABET_SIZE * (window_hash - outgoing_char * high_order_term)\n                           + incoming_char) % HASH_MODULUS\n\n            # Normalize a possible negative result back into [0, HASH_MODULUS).\n            if window_hash < 0:\n                window_hash += HASH_MODULUS\n\n    return match_indices\n\n\ndef main():\n    # Static demonstration data - deterministic output on every run.\n    text = "ABCCDDAEFG"\n    pattern = "CDD"\n\n    print(f"Text: {text}")\n    print(f"Pattern: {pattern}")\n\n    matches = search_rabin_karp(text, pattern)\n    for index in matches:\n        print(f"Pattern found at index {index}")\n\n\nif __name__ == "__main__":\n    main()\n',
        java: 'public class Main {\n\n    // Finds every starting index of \'pattern\' inside \'text\' using the\n    // Rabin-Karp rolling-hash algorithm, and prints each match found.\n    static void searchRabinKarp(String text, String pattern) {\n        int patternLength = pattern.length();\n        int textLength = text.length();\n\n        final int ALPHABET_SIZE = 256; // number of possible character values\n        final int HASH_MODULUS = 101;  // a small prime used to keep hash values bounded\n\n        int patternHash = 0; // rolling hash of the pattern\n        int windowHash = 0;  // rolling hash of the current text window\n        int highOrderTerm = 1; // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n        // Precompute the value used to "remove" the leading character\n        // of a window when the window slides forward by one position.\n        for (int i = 0; i < patternLength - 1; i++) {\n            highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS;\n        }\n\n        // Compute the initial hash of the pattern and of the first text window.\n        for (int i = 0; i < patternLength; i++) {\n            patternHash = (ALPHABET_SIZE * patternHash + pattern.charAt(i)) % HASH_MODULUS;\n            windowHash = (ALPHABET_SIZE * windowHash + text.charAt(i)) % HASH_MODULUS;\n        }\n\n        // Slide the window across the text, one position at a time.\n        for (int i_windowStart = 0; i_windowStart <= textLength - patternLength; i_windowStart++) {\n            if (patternHash == windowHash) {\n                // Hash equality is only a CANDIDATE match; verify character by\n                // character to rule out an accidental hash collision.\n                boolean isRealMatch = true;\n                for (int j_offset = 0; j_offset < patternLength; j_offset++) {\n                    if (text.charAt(i_windowStart + j_offset) != pattern.charAt(j_offset)) {\n                        isRealMatch = false;\n                        break;\n                    }\n                }\n                if (isRealMatch) {\n                    System.out.println("Pattern found at index " + i_windowStart);\n                }\n            }\n\n            // Roll the hash forward to cover the next window, in O(1).\n            if (i_windowStart < textLength - patternLength) {\n                windowHash = (ALPHABET_SIZE * (windowHash - text.charAt(i_windowStart) * highOrderTerm)\n                              + text.charAt(i_windowStart + patternLength)) % HASH_MODULUS;\n\n                if (windowHash < 0) {\n                    windowHash += HASH_MODULUS;\n                }\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        // Static demonstration data — deterministic output on every run.\n        String text = "ABCCDDAEFG";\n        String pattern = "CDD";\n\n        System.out.println("Text: " + text);\n        System.out.println("Pattern: " + pattern);\n        searchRabinKarp(text, pattern);\n    }\n}\n',
        js: '// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and returns the list of matches.\nfunction searchRabinKarp(text, pattern) {\n    const patternLength = pattern.length;\n    const textLength = text.length;\n\n    const ALPHABET_SIZE = 256; // number of possible character values\n    const HASH_MODULUS = 101;  // a small prime used to keep hash values bounded\n\n    let patternHash = 0; // rolling hash of the pattern\n    let windowHash = 0;  // rolling hash of the current text window\n    let highOrderTerm = 1; // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    for (let i = 0; i < patternLength - 1; i++) {\n        highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS;\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for (let i = 0; i < patternLength; i++) {\n        patternHash = (ALPHABET_SIZE * patternHash + pattern.charCodeAt(i)) % HASH_MODULUS;\n        windowHash = (ALPHABET_SIZE * windowHash + text.charCodeAt(i)) % HASH_MODULUS;\n    }\n\n    const matchIndices = [];\n\n    // Slide the window across the text, one position at a time.\n    for (let i_windowStart = 0; i_windowStart <= textLength - patternLength; i_windowStart++) {\n        if (patternHash === windowHash) {\n            // Hash equality is only a CANDIDATE match; verify character by\n            // character to rule out an accidental hash collision.\n            const candidateWindow = text.substring(i_windowStart, i_windowStart + patternLength);\n            if (candidateWindow === pattern) {\n                matchIndices.push(i_windowStart);\n            }\n        }\n\n        // Roll the hash forward to cover the next window, in O(1).\n        if (i_windowStart < textLength - patternLength) {\n            const outgoingChar = text.charCodeAt(i_windowStart);\n            const incomingChar = text.charCodeAt(i_windowStart + patternLength);\n            windowHash = (ALPHABET_SIZE * (windowHash - outgoingChar * highOrderTerm)\n                          + incomingChar) % HASH_MODULUS;\n\n            if (windowHash < 0) {\n                windowHash += HASH_MODULUS;\n            }\n        }\n    }\n\n    return matchIndices;\n}\n\nfunction main() {\n    // Static demonstration data — deterministic output on every run.\n    const text = "ABCCDDAEFG";\n    const pattern = "CDD";\n\n    console.log("Text: " + text);\n    console.log("Pattern: " + pattern);\n\n    const matches = searchRabinKarp(text, pattern);\n    for (const index of matches) {\n        console.log("Pattern found at index " + index);\n    }\n}\n\nmain();\n',
        c: '#include <stdio.h>\n#include <string.h>\n\n// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and prints each match found.\nvoid searchRabinKarp(const char* text, const char* pattern) {\n    int patternLength = (int)strlen(pattern);\n    int textLength = (int)strlen(text);\n\n    const int ALPHABET_SIZE = 256; /* number of possible character values */\n    const int HASH_MODULUS = 101;  /* a small prime used to keep hash values bounded */\n\n    int patternHash = 0; /* rolling hash of the pattern */\n    int windowHash = 0;  /* rolling hash of the current text window */\n    int highOrderTerm = 1; /* ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS */\n\n    /* Precompute the value used to "remove" the leading character\n       of a window when the window slides forward by one position. */\n    for (int i = 0; i < patternLength - 1; i++) {\n        highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS;\n    }\n\n    /* Compute the initial hash of the pattern and of the first text window. */\n    for (int i = 0; i < patternLength; i++) {\n        patternHash = (ALPHABET_SIZE * patternHash + pattern[i]) % HASH_MODULUS;\n        windowHash = (ALPHABET_SIZE * windowHash + text[i]) % HASH_MODULUS;\n    }\n\n    /* Slide the window across the text, one position at a time. */\n    for (int i_windowStart = 0; i_windowStart <= textLength - patternLength; i_windowStart++) {\n        if (patternHash == windowHash) {\n            /* Hash equality is only a CANDIDATE match; verify character by\n               character to rule out an accidental hash collision. */\n            int isRealMatch = 1;\n            for (int j_offset = 0; j_offset < patternLength; j_offset++) {\n                if (text[i_windowStart + j_offset] != pattern[j_offset]) {\n                    isRealMatch = 0;\n                    break;\n                }\n            }\n            if (isRealMatch) {\n                printf("Pattern found at index %d\\n", i_windowStart);\n            }\n        }\n\n        /* Roll the hash forward to cover the next window, in O(1). */\n        if (i_windowStart < textLength - patternLength) {\n            windowHash = (ALPHABET_SIZE * (windowHash - text[i_windowStart] * highOrderTerm)\n                          + text[i_windowStart + patternLength]) % HASH_MODULUS;\n\n            if (windowHash < 0) {\n                windowHash += HASH_MODULUS;\n            }\n        }\n    }\n}\n\nint main() {\n    /* Static demonstration data - deterministic output on every run. */\n    const char* text = "ABCCDDAEFG";\n    const char* pattern = "CDD";\n\n    printf("Text: %s\\n", text);\n    printf("Pattern: %s\\n", pattern);\n    searchRabinKarp(text, pattern);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n\n    // Finds every starting index of \'pattern\' inside \'text\' using the\n    // Rabin-Karp rolling-hash algorithm, and returns the list of matches.\n    static List<int> SearchRabinKarp(string text, string pattern) {\n        int patternLength = pattern.Length;\n        int textLength = text.Length;\n\n        const int ALPHABET_SIZE = 256; // number of possible character values\n        const int HASH_MODULUS = 101;  // a small prime used to keep hash values bounded\n\n        int patternHash = 0; // rolling hash of the pattern\n        int windowHash = 0;  // rolling hash of the current text window\n        int highOrderTerm = 1; // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n        // Precompute the value used to "remove" the leading character\n        // of a window when the window slides forward by one position.\n        for (int i = 0; i < patternLength - 1; i++) {\n            highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS;\n        }\n\n        // Compute the initial hash of the pattern and of the first text window.\n        for (int i = 0; i < patternLength; i++) {\n            patternHash = (ALPHABET_SIZE * patternHash + pattern[i]) % HASH_MODULUS;\n            windowHash = (ALPHABET_SIZE * windowHash + text[i]) % HASH_MODULUS;\n        }\n\n        var matchIndices = new List<int>();\n\n        // Slide the window across the text, one position at a time.\n        for (int i_windowStart = 0; i_windowStart <= textLength - patternLength; i_windowStart++) {\n            if (patternHash == windowHash) {\n                // Hash equality is only a CANDIDATE match; verify character by\n                // character to rule out an accidental hash collision.\n                string candidateWindow = text.Substring(i_windowStart, patternLength);\n                if (candidateWindow == pattern) {\n                    matchIndices.Add(i_windowStart);\n                }\n            }\n\n            // Roll the hash forward to cover the next window, in O(1).\n            if (i_windowStart < textLength - patternLength) {\n                windowHash = (ALPHABET_SIZE * (windowHash - text[i_windowStart] * highOrderTerm)\n                              + text[i_windowStart + patternLength]) % HASH_MODULUS;\n\n                if (windowHash < 0) {\n                    windowHash += HASH_MODULUS;\n                }\n            }\n        }\n\n        return matchIndices;\n    }\n\n    static void Main() {\n        // Static demonstration data — deterministic output on every run.\n        string text = "ABCCDDAEFG";\n        string pattern = "CDD";\n\n        Console.WriteLine("Text: " + text);\n        Console.WriteLine("Pattern: " + pattern);\n\n        List<int> matches = SearchRabinKarp(text, pattern);\n        foreach (int index in matches) {\n            Console.WriteLine("Pattern found at index " + index);\n        }\n    }\n}\n',
        swift:
          'import Foundation\n\n// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and returns the list of matches.\nfunc searchRabinKarp(_ text: String, _ pattern: String) -> [Int] {\n    let textChars = Array(text.utf8)\n    let patternChars = Array(pattern.utf8)\n\n    let patternLength = patternChars.count\n    let textLength = textChars.count\n\n    let ALPHABET_SIZE = 256 // number of possible character values\n    let HASH_MODULUS = 101  // a small prime used to keep hash values bounded\n\n    var patternHash = 0 // rolling hash of the pattern\n    var windowHash = 0  // rolling hash of the current text window\n    var highOrderTerm = 1 // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    if patternLength > 0 {\n        for _ in 0..<(patternLength - 1) {\n            highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS\n        }\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for i in 0..<patternLength {\n        patternHash = (ALPHABET_SIZE * patternHash + Int(patternChars[i])) % HASH_MODULUS\n        windowHash = (ALPHABET_SIZE * windowHash + Int(textChars[i])) % HASH_MODULUS\n    }\n\n    var matchIndices: [Int] = []\n\n    // Slide the window across the text, one position at a time.\n    var i_windowStart = 0\n    while i_windowStart <= textLength - patternLength {\n        if patternHash == windowHash {\n            // Hash equality is only a CANDIDATE match; verify character by\n            // character to rule out an accidental hash collision.\n            var isRealMatch = true\n            for j_offset in 0..<patternLength {\n                if textChars[i_windowStart + j_offset] != patternChars[j_offset] {\n                    isRealMatch = false\n                    break\n                }\n            }\n            if isRealMatch {\n                matchIndices.append(i_windowStart)\n            }\n        }\n\n        // Roll the hash forward to cover the next window, in O(1).\n        if i_windowStart < textLength - patternLength {\n            let outgoingChar = Int(textChars[i_windowStart])\n            let incomingChar = Int(textChars[i_windowStart + patternLength])\n            windowHash = (ALPHABET_SIZE * (windowHash - outgoingChar * highOrderTerm)\n                          + incomingChar) % HASH_MODULUS\n\n            if windowHash < 0 {\n                windowHash += HASH_MODULUS\n            }\n        }\n\n        i_windowStart += 1\n    }\n\n    return matchIndices\n}\n\n// Static demonstration data — deterministic output on every run.\nlet text = "ABCCDDAEFG"\nlet pattern = "CDD"\n\nprint("Text: \\(text)")\nprint("Pattern: \\(pattern)")\n\nlet matches = searchRabinKarp(text, pattern)\nfor index in matches {\n    print("Pattern found at index \\(index)")\n}\n',
        kotlin:
          '// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and returns the list of matches.\nfun searchRabinKarp(text: String, pattern: String): List<Int> {\n    val patternLength = pattern.length\n    val textLength = text.length\n\n    val ALPHABET_SIZE = 256 // number of possible character values\n    val HASH_MODULUS = 101  // a small prime used to keep hash values bounded\n\n    var patternHash = 0 // rolling hash of the pattern\n    var windowHash = 0  // rolling hash of the current text window\n    var highOrderTerm = 1 // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    for (i in 0 until patternLength - 1) {\n        highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for (i in 0 until patternLength) {\n        patternHash = (ALPHABET_SIZE * patternHash + pattern[i].code) % HASH_MODULUS\n        windowHash = (ALPHABET_SIZE * windowHash + text[i].code) % HASH_MODULUS\n    }\n\n    val matchIndices = mutableListOf<Int>()\n\n    // Slide the window across the text, one position at a time.\n    for (i_windowStart in 0..(textLength - patternLength)) {\n        if (patternHash == windowHash) {\n            // Hash equality is only a CANDIDATE match; verify character by\n            // character to rule out an accidental hash collision.\n            val candidateWindow = text.substring(i_windowStart, i_windowStart + patternLength)\n            if (candidateWindow == pattern) {\n                matchIndices.add(i_windowStart)\n            }\n        }\n\n        // Roll the hash forward to cover the next window, in O(1).\n        if (i_windowStart < textLength - patternLength) {\n            val outgoingChar = text[i_windowStart].code\n            val incomingChar = text[i_windowStart + patternLength].code\n            windowHash = (ALPHABET_SIZE * (windowHash - outgoingChar * highOrderTerm)\n                          + incomingChar) % HASH_MODULUS\n\n            if (windowHash < 0) {\n                windowHash += HASH_MODULUS\n            }\n        }\n    }\n\n    return matchIndices\n}\n\nfun main() {\n    // Static demonstration data — deterministic output on every run.\n    val text = "ABCCDDAEFG"\n    val pattern = "CDD"\n\n    println("Text: $text")\n    println("Pattern: $pattern")\n\n    val matches = searchRabinKarp(text, pattern)\n    for (index in matches) {\n        println("Pattern found at index $index")\n    }\n}\n',
        scala:
          'object Main extends App {\n\n  // Finds every starting index of \'pattern\' inside \'text\' using the\n  // Rabin-Karp rolling-hash algorithm, and returns the list of matches.\n  def searchRabinKarp(text: String, pattern: String): List[Int] = {\n    val patternLength = pattern.length\n    val textLength = text.length\n\n    val ALPHABET_SIZE = 256 // number of possible character values\n    val HASH_MODULUS = 101  // a small prime used to keep hash values bounded\n\n    var patternHash = 0 // rolling hash of the pattern\n    var windowHash = 0  // rolling hash of the current text window\n    var highOrderTerm = 1 // ALPHABET_SIZE^(patternLength - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    for (_ <- 0 until patternLength - 1) {\n      highOrderTerm = (highOrderTerm * ALPHABET_SIZE) % HASH_MODULUS\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for (i <- 0 until patternLength) {\n      patternHash = (ALPHABET_SIZE * patternHash + pattern(i).toInt) % HASH_MODULUS\n      windowHash = (ALPHABET_SIZE * windowHash + text(i).toInt) % HASH_MODULUS\n    }\n\n    var matchIndices = List[Int]()\n\n    // Slide the window across the text, one position at a time.\n    for (i_windowStart <- 0 to (textLength - patternLength)) {\n      if (patternHash == windowHash) {\n        // Hash equality is only a CANDIDATE match; verify character by\n        // character to rule out an accidental hash collision.\n        val candidateWindow = text.substring(i_windowStart, i_windowStart + patternLength)\n        if (candidateWindow == pattern) {\n          matchIndices = matchIndices :+ i_windowStart\n        }\n      }\n\n      // Roll the hash forward to cover the next window, in O(1).\n      if (i_windowStart < textLength - patternLength) {\n        val outgoingChar = text(i_windowStart).toInt\n        val incomingChar = text(i_windowStart + patternLength).toInt\n        windowHash = (ALPHABET_SIZE * (windowHash - outgoingChar * highOrderTerm)\n          + incomingChar) % HASH_MODULUS\n\n        if (windowHash < 0) {\n          windowHash += HASH_MODULUS\n        }\n      }\n    }\n\n    matchIndices\n  }\n\n  // Static demonstration data — deterministic output on every run.\n  val text = "ABCCDDAEFG"\n  val pattern = "CDD"\n\n  println(s"Text: $text")\n  println(s"Pattern: $pattern")\n\n  val matches = searchRabinKarp(text, pattern)\n  matches.foreach(index => println(s"Pattern found at index $index"))\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// searchRabinKarp finds every starting index of pattern inside text using\n// the Rabin-Karp rolling-hash algorithm, and returns the list of matches.\nfunc searchRabinKarp(text string, pattern string) []int {\n\tpatternLength := len(pattern)\n\ttextLength := len(text)\n\n\tconst alphabetSize = 256 // number of possible character values\n\tconst hashModulus = 101  // a small prime used to keep hash values bounded\n\n\tpatternHash := 0   // rolling hash of the pattern\n\twindowHash := 0    // rolling hash of the current text window\n\thighOrderTerm := 1 // alphabetSize^(patternLength - 1) % hashModulus\n\n\t// Precompute the value used to "remove" the leading character\n\t// of a window when the window slides forward by one position.\n\tfor i := 0; i < patternLength-1; i++ {\n\t\thighOrderTerm = (highOrderTerm * alphabetSize) % hashModulus\n\t}\n\n\t// Compute the initial hash of the pattern and of the first text window.\n\tfor i := 0; i < patternLength; i++ {\n\t\tpatternHash = (alphabetSize*patternHash + int(pattern[i])) % hashModulus\n\t\twindowHash = (alphabetSize*windowHash + int(text[i])) % hashModulus\n\t}\n\n\tmatchIndices := []int{}\n\n\t// Slide the window across the text, one position at a time.\n\tfor i_windowStart := 0; i_windowStart <= textLength-patternLength; i_windowStart++ {\n\t\tif patternHash == windowHash {\n\t\t\t// Hash equality is only a CANDIDATE match; verify character by\n\t\t\t// character to rule out an accidental hash collision.\n\t\t\tcandidateWindow := text[i_windowStart : i_windowStart+patternLength]\n\t\t\tif candidateWindow == pattern {\n\t\t\t\tmatchIndices = append(matchIndices, i_windowStart)\n\t\t\t}\n\t\t}\n\n\t\t// Roll the hash forward to cover the next window, in O(1).\n\t\tif i_windowStart < textLength-patternLength {\n\t\t\toutgoingChar := int(text[i_windowStart])\n\t\t\tincomingChar := int(text[i_windowStart+patternLength])\n\t\t\twindowHash = (alphabetSize*(windowHash-outgoingChar*highOrderTerm) + incomingChar) % hashModulus\n\n\t\t\tif windowHash < 0 {\n\t\t\t\twindowHash += hashModulus\n\t\t\t}\n\t\t}\n\t}\n\n\treturn matchIndices\n}\n\nfunc main() {\n\t// Static demonstration data - deterministic output on every run.\n\ttext := "ABCCDDAEFG"\n\tpattern := "CDD"\n\n\tfmt.Println("Text:", text)\n\tfmt.Println("Pattern:", pattern)\n\n\tmatches := searchRabinKarp(text, pattern)\n\tfor _, index := range matches {\n\t\tfmt.Println("Pattern found at index", index)\n\t}\n}\n',
        rust: '// Finds every starting index of \'pattern\' inside \'text\' using the\n// Rabin-Karp rolling-hash algorithm, and returns the list of matches.\nfn search_rabin_karp(text: &str, pattern: &str) -> Vec<usize> {\n    let text_bytes = text.as_bytes();\n    let pattern_bytes = pattern.as_bytes();\n\n    let pattern_length = pattern_bytes.len();\n    let text_length = text_bytes.len();\n\n    const ALPHABET_SIZE: i64 = 256; // number of possible character values\n    const HASH_MODULUS: i64 = 101;  // a small prime used to keep hash values bounded\n\n    let mut pattern_hash: i64 = 0; // rolling hash of the pattern\n    let mut window_hash: i64 = 0;  // rolling hash of the current text window\n    let mut high_order_term: i64 = 1; // ALPHABET_SIZE^(pattern_length - 1) % HASH_MODULUS\n\n    // Precompute the value used to "remove" the leading character\n    // of a window when the window slides forward by one position.\n    for _ in 0..pattern_length.saturating_sub(1) {\n        high_order_term = (high_order_term * ALPHABET_SIZE) % HASH_MODULUS;\n    }\n\n    // Compute the initial hash of the pattern and of the first text window.\n    for i in 0..pattern_length {\n        pattern_hash = (ALPHABET_SIZE * pattern_hash + pattern_bytes[i] as i64) % HASH_MODULUS;\n        window_hash = (ALPHABET_SIZE * window_hash + text_bytes[i] as i64) % HASH_MODULUS;\n    }\n\n    let mut match_indices: Vec<usize> = Vec::new();\n\n    if pattern_length == 0 || pattern_length > text_length {\n        return match_indices;\n    }\n\n    // Slide the window across the text, one position at a time.\n    for window_start in 0..=(text_length - pattern_length) {\n        if pattern_hash == window_hash {\n            // Hash equality is only a CANDIDATE match; verify character by\n            // character to rule out an accidental hash collision.\n            let candidate_window = &text_bytes[window_start..window_start + pattern_length];\n            if candidate_window == pattern_bytes {\n                match_indices.push(window_start);\n            }\n        }\n\n        // Roll the hash forward to cover the next window, in O(1).\n        if window_start < text_length - pattern_length {\n            let outgoing_char = text_bytes[window_start] as i64;\n            let incoming_char = text_bytes[window_start + pattern_length] as i64;\n            window_hash = (ALPHABET_SIZE * (window_hash - outgoing_char * high_order_term)\n                + incoming_char) % HASH_MODULUS;\n\n            if window_hash < 0 {\n                window_hash += HASH_MODULUS;\n            }\n        }\n    }\n\n    match_indices\n}\n\nfn main() {\n    // Static demonstration data - deterministic output on every run.\n    let text = "ABCCDDAEFG";\n    let pattern = "CDD";\n\n    println!("Text: {}", text);\n    println!("Pattern: {}", pattern);\n\n    let matches = search_rabin_karp(text, pattern);\n    for index in matches {\n        println!("Pattern found at index {}", index);\n    }\n}\n',
      },
    },
    {
      name: "KMP Algorithm",
      href: "/algorithms/strings/kmp",
      type: "Hard",
      related: [
        {
          name: "Z-Algorithm",
          href: "/algorithms/strings/z-algorithm",
        },
        {
          name: "Rabin-Karp Algorithm",
          href: "/algorithms/strings/rabin-karp",
        },
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
        {
          name: "Longest Common Subsequence",
          href: "/algorithms/dynamic_programming/lcs",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Knuth-Morris-Pratt (KMP) Algorithm",
        },
        {
          tag: "p",
          text: "KMP, developed by Donald Knuth, James Morris, and Vaughan Pratt (published 1977), finds every occurrence of a pattern within a text in genuinely guaranteed O(n + m) time, with no possibility of the O(nm) worst case that Rabin-Karp can fall into under hash collisions. Its key innovation is the FAILURE FUNCTION (also called the 'partial match table' or 'prefix function'): a precomputed array, built from the pattern alone, that tells the algorithm exactly how far to 'skip ahead' after a mismatch, without ever needing to re-examine text characters that are already known to match.",
        },
        {
          tag: "p",
          text: "The failure function for the pattern, at position i, stores the length of the longest proper prefix of pattern[0..i] that is ALSO a suffix of pattern[0..i]. This single piece of information is exactly what's needed to know: 'given that the text matched the pattern up to this point and then failed, what's the longest prefix of the pattern that could still possibly match, without having to start the entire comparison over from scratch?'",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Any single-pattern exact string matching problem where a guaranteed (not just average-case) O(n+m) bound is required — text editors' find functionality, DNA sequence exact-match search, network intrusion detection systems scanning for known signature patterns",
            "Computing the pattern's own internal periodicity/repetition structure (the failure function itself reveals this — useful for problems like 'shortest string whose repetition forms a given string')",
            "As the conceptual foundation that the Z-Algorithm (below) closely parallels — both achieve the same O(n+m) guarantee via a different but related precomputation strategy",
            "Streaming text search, where the text arrives incrementally and re-scanning from the start on every mismatch (as brute force would) is infeasible",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "A common implementation trick: concatenate pattern + a separator character not in the alphabet + text (e.g. 'pattern#text'), then compute the failure function over the WHOLE combined string — every position where the failure function value equals the pattern's length indicates a full match, unifying preprocessing and searching into a single pass.",
        },
      ],
      timeComplexityCalculation: {
        notation: "O(n + m)",
        best: [
          {
            tag: "h2",
            text: "Best Case — O(n + m)",
          },
          {
            tag: "p",
            text: "Both phases — failure function construction and the main text scan — always process their full input regardless of how favourably the pattern or text happens to be arranged, since both phases are structured as single guaranteed linear passes.",
          },
          {
            tag: "ul",
            items: [
              "Failure function construction: O(m), a single pass over the pattern",
              "Text scanning: O(n), a single pass over the text, with the failure function ensuring no character is ever re-compared after a mismatch in a way that exceeds the total bound",
              "Total: O(n + m), unconditionally",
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
            text: "This is one of the cleanest examples of an algorithm where best, average, and worst case are ALL identical — the failure-function-driven skip logic guarantees the text pointer NEVER moves backward, and the pattern pointer's total backward movement across the ENTIRE scan is bounded by its total forward movement, regardless of the specific text or pattern content.",
          },
          {
            tag: "ul",
            items: [
              "The key amortised argument: the pattern-pointer's position can decrease (via failure-function lookups) at most as many times TOTAL as it increased, since it's bounded below by 0 — this caps total work at O(n) for the scan, regardless of how many mismatches occur",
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
            text: "No text or pattern content increases the cost beyond the guaranteed bound — this is KMP's defining advantage over Rabin-Karp: there is NO adversarial input (no pathological hash collisions are even possible, since KMP doesn't use hashing at all) that can degrade it to anything worse than O(n + m).",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(n + m)",
              "This guaranteed bound (not just average-case) is KMP's primary advantage over Rabin-Karp, at the cost of being restricted to single-pattern search and requiring the O(m) failure-function precomputation upfront",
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
            text: "The failure function array always requires exactly one entry per pattern character, regardless of the pattern's specific content.",
          },
          {
            tag: "ul",
            items: ["Failure function array: O(m)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(m)",
          },
          {
            tag: "p",
            text: "Space usage is fixed by pattern length alone, since the failure function's size doesn't depend on the text being searched or how many matches are ultimately found.",
          },
          {
            tag: "ul",
            items: [
              "Same O(m) bound regardless of text length n or the pattern's internal repetition structure",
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
            text: "No pattern content increases space beyond the fixed one-entry-per-character failure function — this is both the floor and ceiling for the algorithm's auxiliary memory footprint, notably independent of the (potentially much larger) text length n.",
          },
          {
            tag: "ul",
            items: [
              "O(m) total, identical across all cases — a meaningful advantage over algorithms requiring O(n) auxiliary space when m ≪ n",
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
          text: "function buildFailureFunction(pattern):\n    patternLength ← length(pattern)\n    failure ← array of size patternLength, all zero\n    prefixLength ← 0                    // length of the previous longest prefix-suffix\n\n    for i from 1 to patternLength − 1:\n        while prefixLength > 0 and pattern[i] != pattern[prefixLength]:\n            prefixLength ← failure[prefixLength − 1]   // fall back to a shorter candidate prefix-suffix\n        if pattern[i] == pattern[prefixLength]:\n            prefixLength ← prefixLength + 1\n        failure[i] ← prefixLength\n\n    return failure\n\nfunction kmpSearch(text, pattern):\n    textLength ← length(text); patternLength ← length(pattern)\n    failure ← buildFailureFunction(pattern)\n    matchIndices ← empty list\n    matchedLength ← 0                   // number of pattern characters currently matched\n\n    for i from 0 to textLength − 1:\n        while matchedLength > 0 and text[i] != pattern[matchedLength]:\n            matchedLength ← failure[matchedLength − 1]   // skip ahead using precomputed knowledge\n        if text[i] == pattern[matchedLength]:\n            matchedLength ← matchedLength + 1\n        if matchedLength == patternLength:\n            matchIndices.append(i − patternLength + 1)   // full match found\n            matchedLength ← failure[matchedLength − 1]    // continue searching for overlapping matches\n\n    return matchIndices",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Build the failure function once, in O(m): failure[i] stores the length of the longest proper prefix of pattern[0..i] that's also a suffix of it — computed incrementally using ALREADY-COMPUTED failure values for shorter prefixes, exactly like a 1D dynamic program.",
            "Scan the text once, maintaining matchedLength = the number of pattern characters currently matched in a row.",
            "On a mismatch (text[i] != pattern[matchedLength]) with matchedLength > 0, don't restart from matchedLength=0 — instead, jump matchedLength back to failure[matchedLength-1], the longest prefix of the pattern that could STILL be a valid partial match given everything matched so far, then retry the comparison.",
            "On a match, advance matchedLength by one — one more pattern character has been successfully matched in sequence.",
            "If matchedLength ever reaches patternLength (the full pattern length), a complete match has been found ending at position i — record it, then set matchedLength to failure[matchedLength-1] to continue searching for any further (possibly overlapping) matches without losing the progress already made.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The failure function correctly captures 'how much of the pattern is reusable' after a mismatch because of the following invariant: if pattern[0..matchedLength-1] matched text ending just before the mismatch, and failure[matchedLength-1] = k, then pattern[0..k-1] is GUARANTEED to also be a suffix of what was just matched in the text (since it's defined as a suffix of pattern[0..matchedLength-1], which IS what was just matched) — meaning the text already contains a valid match for pattern[0..k-1] ending at the current text position, so resuming comparison from pattern[k] (rather than pattern[0]) is provably safe and loses no possible match. The amortised O(n) bound for the main scan follows because i (the text pointer) only ever increases, while matchedLength only decreases via failure-function lookups — and since matchedLength is always bounded between 0 and its current value, the total decrease across the ENTIRE scan can never exceed the total increase, capping total work at O(n) despite the apparent nested-loop structure.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\n// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failureFunction[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nvector<int> computeFailureFunction(const string& pattern) {\n    int patternLength = (int)pattern.length();\n    vector<int> failureFunction(patternLength, 0);\n\n    int prefixLength = 0; // length of the previous longest prefix-suffix match\n\n    for (int i = 1; i < patternLength; i++) {\n        // Fall back to shorter candidate prefixes while the characters don\'t match.\n        while (prefixLength > 0 && pattern[i] != pattern[prefixLength]) {\n            prefixLength = failureFunction[prefixLength - 1];\n        }\n\n        // Extend the match if the current characters agree.\n        if (pattern[i] == pattern[prefixLength]) {\n            prefixLength++;\n        }\n\n        failureFunction[i] = prefixLength;\n    }\n\n    return failureFunction;\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and prints\n// the starting index of each match found.\nvoid kmpSearch(const string& text, const string& pattern) {\n    int textLength = (int)text.length();\n    int patternLength = (int)pattern.length();\n\n    vector<int> failureFunction = computeFailureFunction(pattern);\n\n    int matchedLength = 0; // number of pattern characters currently matched in a row\n\n    for (int i = 0; i < textLength; i++) {\n        // Fall back using the failure function while characters disagree.\n        while (matchedLength > 0 && text[i] != pattern[matchedLength]) {\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n\n        // Extend the current match if the characters agree.\n        if (text[i] == pattern[matchedLength]) {\n            matchedLength++;\n        }\n\n        // A full match has been found when the matched length equals\n        // the pattern\'s full length.\n        if (matchedLength == patternLength) {\n            int matchStartIndex = i - patternLength + 1;\n            cout << "Pattern found at index " << matchStartIndex << endl;\n\n            // Continue searching for further (possibly overlapping) matches\n            // without losing the progress already recorded by the failure function.\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n    }\n}\n\nint main() {\n    // Static demonstration data — deterministic output on every run.\n    string text = "ABABDABACDABABCABAB";\n    string pattern = "ABABCABAB";\n\n    cout << "Text: " << text << endl;\n    cout << "Pattern: " << pattern << endl;\n    kmpSearch(text, pattern);\n\n    return 0;\n}\n',
        python:
          'def compute_failure_function(pattern):\n    """\n    Builds the KMP "failure function" (also called the prefix function)\n    for \'pattern\'. failure_function[i] stores the length of the longest\n    proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\n    """\n    pattern_length = len(pattern)\n    failure_function = [0] * pattern_length\n\n    prefix_length = 0  # length of the previous longest prefix-suffix match\n\n    for i in range(1, pattern_length):\n        # Fall back to shorter candidate prefixes while the characters don\'t match.\n        while prefix_length > 0 and pattern[i] != pattern[prefix_length]:\n            prefix_length = failure_function[prefix_length - 1]\n\n        # Extend the match if the current characters agree.\n        if pattern[i] == pattern[prefix_length]:\n            prefix_length += 1\n\n        failure_function[i] = prefix_length\n\n    return failure_function\n\n\ndef kmp_search(text, pattern):\n    """\n    Searches \'text\' for every occurrence of \'pattern\' using the failure\n    function to skip ahead intelligently after a mismatch, and returns\n    the list of starting indices where matches were found.\n    """\n    text_length = len(text)\n    pattern_length = len(pattern)\n\n    failure_function = compute_failure_function(pattern)\n    match_indices = []\n\n    matched_length = 0  # number of pattern characters currently matched in a row\n\n    for i in range(text_length):\n        # Fall back using the failure function while characters disagree.\n        while matched_length > 0 and text[i] != pattern[matched_length]:\n            matched_length = failure_function[matched_length - 1]\n\n        # Extend the current match if the characters agree.\n        if text[i] == pattern[matched_length]:\n            matched_length += 1\n\n        # A full match has been found when the matched length equals\n        # the pattern\'s full length.\n        if matched_length == pattern_length:\n            match_start_index = i - pattern_length + 1\n            match_indices.append(match_start_index)\n\n            # Continue searching for further (possibly overlapping) matches\n            # without losing the progress already recorded by the failure function.\n            matched_length = failure_function[matched_length - 1]\n\n    return match_indices\n\n\ndef main():\n    # Static demonstration data - deterministic output on every run.\n    text = "ABABDABACDABABCABAB"\n    pattern = "ABABCABAB"\n\n    print(f"Text: {text}")\n    print(f"Pattern: {pattern}")\n\n    matches = kmp_search(text, pattern)\n    for index in matches:\n        print(f"Pattern found at index {index}")\n\n\nif __name__ == "__main__":\n    main()\n',
        java: 'import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    // Builds the KMP "failure function" (also called the prefix function)\n    // for \'pattern\'. failureFunction[i] stores the length of the longest\n    // proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\n    static int[] computeFailureFunction(String pattern) {\n        int patternLength = pattern.length();\n        int[] failureFunction = new int[patternLength];\n\n        int prefixLength = 0; // length of the previous longest prefix-suffix match\n\n        for (int i = 1; i < patternLength; i++) {\n            // Fall back to shorter candidate prefixes while the characters don\'t match.\n            while (prefixLength > 0 && pattern.charAt(i) != pattern.charAt(prefixLength)) {\n                prefixLength = failureFunction[prefixLength - 1];\n            }\n\n            // Extend the match if the current characters agree.\n            if (pattern.charAt(i) == pattern.charAt(prefixLength)) {\n                prefixLength++;\n            }\n\n            failureFunction[i] = prefixLength;\n        }\n\n        return failureFunction;\n    }\n\n    // Searches \'text\' for every occurrence of \'pattern\' using the failure\n    // function to skip ahead intelligently after a mismatch, and returns\n    // the list of starting indices where matches were found.\n    static List<Integer> kmpSearch(String text, String pattern) {\n        int textLength = text.length();\n        int patternLength = pattern.length();\n\n        int[] failureFunction = computeFailureFunction(pattern);\n        List<Integer> matchIndices = new ArrayList<>();\n\n        int matchedLength = 0; // number of pattern characters currently matched in a row\n\n        for (int i = 0; i < textLength; i++) {\n            // Fall back using the failure function while characters disagree.\n            while (matchedLength > 0 && text.charAt(i) != pattern.charAt(matchedLength)) {\n                matchedLength = failureFunction[matchedLength - 1];\n            }\n\n            // Extend the current match if the characters agree.\n            if (text.charAt(i) == pattern.charAt(matchedLength)) {\n                matchedLength++;\n            }\n\n            // A full match has been found when the matched length equals\n            // the pattern\'s full length.\n            if (matchedLength == patternLength) {\n                int matchStartIndex = i - patternLength + 1;\n                matchIndices.add(matchStartIndex);\n\n                // Continue searching for further (possibly overlapping) matches\n                // without losing the progress already recorded by the failure function.\n                matchedLength = failureFunction[matchedLength - 1];\n            }\n        }\n\n        return matchIndices;\n    }\n\n    public static void main(String[] args) {\n        // Static demonstration data — deterministic output on every run.\n        String text = "ABABDABACDABABCABAB";\n        String pattern = "ABABCABAB";\n\n        System.out.println("Text: " + text);\n        System.out.println("Pattern: " + pattern);\n\n        List<Integer> matches = kmpSearch(text, pattern);\n        for (int index : matches) {\n            System.out.println("Pattern found at index " + index);\n        }\n    }\n}\n',
        js: '// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failureFunction[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nfunction computeFailureFunction(pattern) {\n    const patternLength = pattern.length;\n    const failureFunction = new Array(patternLength).fill(0);\n\n    let prefixLength = 0; // length of the previous longest prefix-suffix match\n\n    for (let i = 1; i < patternLength; i++) {\n        // Fall back to shorter candidate prefixes while the characters don\'t match.\n        while (prefixLength > 0 && pattern[i] !== pattern[prefixLength]) {\n            prefixLength = failureFunction[prefixLength - 1];\n        }\n\n        // Extend the match if the current characters agree.\n        if (pattern[i] === pattern[prefixLength]) {\n            prefixLength++;\n        }\n\n        failureFunction[i] = prefixLength;\n    }\n\n    return failureFunction;\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and returns\n// the list of starting indices where matches were found.\nfunction kmpSearch(text, pattern) {\n    const textLength = text.length;\n    const patternLength = pattern.length;\n\n    const failureFunction = computeFailureFunction(pattern);\n    const matchIndices = [];\n\n    let matchedLength = 0; // number of pattern characters currently matched in a row\n\n    for (let i = 0; i < textLength; i++) {\n        // Fall back using the failure function while characters disagree.\n        while (matchedLength > 0 && text[i] !== pattern[matchedLength]) {\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n\n        // Extend the current match if the characters agree.\n        if (text[i] === pattern[matchedLength]) {\n            matchedLength++;\n        }\n\n        // A full match has been found when the matched length equals\n        // the pattern\'s full length.\n        if (matchedLength === patternLength) {\n            const matchStartIndex = i - patternLength + 1;\n            matchIndices.push(matchStartIndex);\n\n            // Continue searching for further (possibly overlapping) matches\n            // without losing the progress already recorded by the failure function.\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n    }\n\n    return matchIndices;\n}\n\nfunction main() {\n    // Static demonstration data — deterministic output on every run.\n    const text = "ABABDABACDABABCABAB";\n    const pattern = "ABABCABAB";\n\n    console.log("Text: " + text);\n    console.log("Pattern: " + pattern);\n\n    const matches = kmpSearch(text, pattern);\n    for (const index of matches) {\n        console.log("Pattern found at index " + index);\n    }\n}\n\nmain();\n',
        c: '#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n\n// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failureFunction[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nvoid computeFailureFunction(const char* pattern, int patternLength, int* failureFunction) {\n    failureFunction[0] = 0;\n    int prefixLength = 0; /* length of the previous longest prefix-suffix match */\n\n    for (int i = 1; i < patternLength; i++) {\n        /* Fall back to shorter candidate prefixes while the characters don\'t match. */\n        while (prefixLength > 0 && pattern[i] != pattern[prefixLength]) {\n            prefixLength = failureFunction[prefixLength - 1];\n        }\n\n        /* Extend the match if the current characters agree. */\n        if (pattern[i] == pattern[prefixLength]) {\n            prefixLength++;\n        }\n\n        failureFunction[i] = prefixLength;\n    }\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and prints\n// the starting index of each match found.\nvoid kmpSearch(const char* text, const char* pattern) {\n    int textLength = (int)strlen(text);\n    int patternLength = (int)strlen(pattern);\n\n    int* failureFunction = (int*)malloc(patternLength * sizeof(int));\n    computeFailureFunction(pattern, patternLength, failureFunction);\n\n    int matchedLength = 0; /* number of pattern characters currently matched in a row */\n\n    for (int i = 0; i < textLength; i++) {\n        /* Fall back using the failure function while characters disagree. */\n        while (matchedLength > 0 && text[i] != pattern[matchedLength]) {\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n\n        /* Extend the current match if the characters agree. */\n        if (text[i] == pattern[matchedLength]) {\n            matchedLength++;\n        }\n\n        /* A full match has been found when the matched length equals\n           the pattern\'s full length. */\n        if (matchedLength == patternLength) {\n            int matchStartIndex = i - patternLength + 1;\n            printf("Pattern found at index %d\\n", matchStartIndex);\n\n            /* Continue searching for further (possibly overlapping) matches\n               without losing the progress already recorded by the failure function. */\n            matchedLength = failureFunction[matchedLength - 1];\n        }\n    }\n\n    free(failureFunction);\n}\n\nint main() {\n    /* Static demonstration data - deterministic output on every run. */\n    const char* text = "ABABDABACDABABCABAB";\n    const char* pattern = "ABABCABAB";\n\n    printf("Text: %s\\n", text);\n    printf("Pattern: %s\\n", pattern);\n    kmpSearch(text, pattern);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n\n    // Builds the KMP "failure function" (also called the prefix function)\n    // for \'pattern\'. failureFunction[i] stores the length of the longest\n    // proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\n    static int[] ComputeFailureFunction(string pattern) {\n        int patternLength = pattern.Length;\n        int[] failureFunction = new int[patternLength];\n\n        int prefixLength = 0; // length of the previous longest prefix-suffix match\n\n        for (int i = 1; i < patternLength; i++) {\n            // Fall back to shorter candidate prefixes while the characters don\'t match.\n            while (prefixLength > 0 && pattern[i] != pattern[prefixLength]) {\n                prefixLength = failureFunction[prefixLength - 1];\n            }\n\n            // Extend the match if the current characters agree.\n            if (pattern[i] == pattern[prefixLength]) {\n                prefixLength++;\n            }\n\n            failureFunction[i] = prefixLength;\n        }\n\n        return failureFunction;\n    }\n\n    // Searches \'text\' for every occurrence of \'pattern\' using the failure\n    // function to skip ahead intelligently after a mismatch, and returns\n    // the list of starting indices where matches were found.\n    static List<int> KmpSearch(string text, string pattern) {\n        int textLength = text.Length;\n        int patternLength = pattern.Length;\n\n        int[] failureFunction = ComputeFailureFunction(pattern);\n        var matchIndices = new List<int>();\n\n        int matchedLength = 0; // number of pattern characters currently matched in a row\n\n        for (int i = 0; i < textLength; i++) {\n            // Fall back using the failure function while characters disagree.\n            while (matchedLength > 0 && text[i] != pattern[matchedLength]) {\n                matchedLength = failureFunction[matchedLength - 1];\n            }\n\n            // Extend the current match if the characters agree.\n            if (text[i] == pattern[matchedLength]) {\n                matchedLength++;\n            }\n\n            // A full match has been found when the matched length equals\n            // the pattern\'s full length.\n            if (matchedLength == patternLength) {\n                int matchStartIndex = i - patternLength + 1;\n                matchIndices.Add(matchStartIndex);\n\n                // Continue searching for further (possibly overlapping) matches\n                // without losing the progress already recorded by the failure function.\n                matchedLength = failureFunction[matchedLength - 1];\n            }\n        }\n\n        return matchIndices;\n    }\n\n    static void Main() {\n        // Static demonstration data — deterministic output on every run.\n        string text = "ABABDABACDABABCABAB";\n        string pattern = "ABABCABAB";\n\n        Console.WriteLine("Text: " + text);\n        Console.WriteLine("Pattern: " + pattern);\n\n        List<int> matches = KmpSearch(text, pattern);\n        foreach (int index in matches) {\n            Console.WriteLine("Pattern found at index " + index);\n        }\n    }\n}\n',
        swift:
          'import Foundation\n\n// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failureFunction[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nfunc computeFailureFunction(_ pattern: [Character]) -> [Int] {\n    let patternLength = pattern.count\n    var failureFunction = [Int](repeating: 0, count: patternLength)\n\n    var prefixLength = 0 // length of the previous longest prefix-suffix match\n\n    if patternLength == 0 { return failureFunction }\n\n    var i = 1\n    while i < patternLength {\n        // Fall back to shorter candidate prefixes while the characters don\'t match.\n        while prefixLength > 0 && pattern[i] != pattern[prefixLength] {\n            prefixLength = failureFunction[prefixLength - 1]\n        }\n\n        // Extend the match if the current characters agree.\n        if pattern[i] == pattern[prefixLength] {\n            prefixLength += 1\n        }\n\n        failureFunction[i] = prefixLength\n        i += 1\n    }\n\n    return failureFunction\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and returns\n// the list of starting indices where matches were found.\nfunc kmpSearch(_ text: String, _ pattern: String) -> [Int] {\n    let textChars = Array(text)\n    let patternChars = Array(pattern)\n\n    let textLength = textChars.count\n    let patternLength = patternChars.count\n\n    let failureFunction = computeFailureFunction(patternChars)\n    var matchIndices: [Int] = []\n\n    var matchedLength = 0 // number of pattern characters currently matched in a row\n\n    for i in 0..<textLength {\n        // Fall back using the failure function while characters disagree.\n        while matchedLength > 0 && textChars[i] != patternChars[matchedLength] {\n            matchedLength = failureFunction[matchedLength - 1]\n        }\n\n        // Extend the current match if the characters agree.\n        if textChars[i] == patternChars[matchedLength] {\n            matchedLength += 1\n        }\n\n        // A full match has been found when the matched length equals\n        // the pattern\'s full length.\n        if matchedLength == patternLength {\n            let matchStartIndex = i - patternLength + 1\n            matchIndices.append(matchStartIndex)\n\n            // Continue searching for further (possibly overlapping) matches\n            // without losing the progress already recorded by the failure function.\n            matchedLength = failureFunction[matchedLength - 1]\n        }\n    }\n\n    return matchIndices\n}\n\n// Static demonstration data — deterministic output on every run.\nlet text = "ABABDABACDABABCABAB"\nlet pattern = "ABABCABAB"\n\nprint("Text: \\(text)")\nprint("Pattern: \\(pattern)")\n\nlet matches = kmpSearch(text, pattern)\nfor index in matches {\n    print("Pattern found at index \\(index)")\n}\n',
        kotlin:
          '// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failureFunction[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nfun computeFailureFunction(pattern: String): IntArray {\n    val patternLength = pattern.length\n    val failureFunction = IntArray(patternLength)\n\n    var prefixLength = 0 // length of the previous longest prefix-suffix match\n\n    for (i in 1 until patternLength) {\n        // Fall back to shorter candidate prefixes while the characters don\'t match.\n        while (prefixLength > 0 && pattern[i] != pattern[prefixLength]) {\n            prefixLength = failureFunction[prefixLength - 1]\n        }\n\n        // Extend the match if the current characters agree.\n        if (pattern[i] == pattern[prefixLength]) {\n            prefixLength++\n        }\n\n        failureFunction[i] = prefixLength\n    }\n\n    return failureFunction\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and returns\n// the list of starting indices where matches were found.\nfun kmpSearch(text: String, pattern: String): List<Int> {\n    val textLength = text.length\n    val patternLength = pattern.length\n\n    val failureFunction = computeFailureFunction(pattern)\n    val matchIndices = mutableListOf<Int>()\n\n    var matchedLength = 0 // number of pattern characters currently matched in a row\n\n    for (i in 0 until textLength) {\n        // Fall back using the failure function while characters disagree.\n        while (matchedLength > 0 && text[i] != pattern[matchedLength]) {\n            matchedLength = failureFunction[matchedLength - 1]\n        }\n\n        // Extend the current match if the characters agree.\n        if (text[i] == pattern[matchedLength]) {\n            matchedLength++\n        }\n\n        // A full match has been found when the matched length equals\n        // the pattern\'s full length.\n        if (matchedLength == patternLength) {\n            val matchStartIndex = i - patternLength + 1\n            matchIndices.add(matchStartIndex)\n\n            // Continue searching for further (possibly overlapping) matches\n            // without losing the progress already recorded by the failure function.\n            matchedLength = failureFunction[matchedLength - 1]\n        }\n    }\n\n    return matchIndices\n}\n\nfun main() {\n    // Static demonstration data — deterministic output on every run.\n    val text = "ABABDABACDABABCABAB"\n    val pattern = "ABABCABAB"\n\n    println("Text: $text")\n    println("Pattern: $pattern")\n\n    val matches = kmpSearch(text, pattern)\n    for (index in matches) {\n        println("Pattern found at index $index")\n    }\n}\n',
        scala:
          'object Main extends App {\n\n  // Builds the KMP "failure function" (also called the prefix function)\n  // for \'pattern\'. failureFunction(i) stores the length of the longest\n  // proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\n  def computeFailureFunction(pattern: String): Array[Int] = {\n    val patternLength = pattern.length\n    val failureFunction = new Array[Int](patternLength)\n\n    var prefixLength = 0 // length of the previous longest prefix-suffix match\n\n    for (i <- 1 until patternLength) {\n      // Fall back to shorter candidate prefixes while the characters don\'t match.\n      while (prefixLength > 0 && pattern(i) != pattern(prefixLength)) {\n        prefixLength = failureFunction(prefixLength - 1)\n      }\n\n      // Extend the match if the current characters agree.\n      if (pattern(i) == pattern(prefixLength)) {\n        prefixLength += 1\n      }\n\n      failureFunction(i) = prefixLength\n    }\n\n    failureFunction\n  }\n\n  // Searches \'text\' for every occurrence of \'pattern\' using the failure\n  // function to skip ahead intelligently after a mismatch, and returns\n  // the list of starting indices where matches were found.\n  def kmpSearch(text: String, pattern: String): List[Int] = {\n    val textLength = text.length\n    val patternLength = pattern.length\n\n    val failureFunction = computeFailureFunction(pattern)\n    var matchIndices = List[Int]()\n\n    var matchedLength = 0 // number of pattern characters currently matched in a row\n\n    for (i <- 0 until textLength) {\n      // Fall back using the failure function while characters disagree.\n      while (matchedLength > 0 && text(i) != pattern(matchedLength)) {\n        matchedLength = failureFunction(matchedLength - 1)\n      }\n\n      // Extend the current match if the characters agree.\n      if (text(i) == pattern(matchedLength)) {\n        matchedLength += 1\n      }\n\n      // A full match has been found when the matched length equals\n      // the pattern\'s full length.\n      if (matchedLength == patternLength) {\n        val matchStartIndex = i - patternLength + 1\n        matchIndices = matchIndices :+ matchStartIndex\n\n        // Continue searching for further (possibly overlapping) matches\n        // without losing the progress already recorded by the failure function.\n        matchedLength = failureFunction(matchedLength - 1)\n      }\n    }\n\n    matchIndices\n  }\n\n  // Static demonstration data — deterministic output on every run.\n  val text = "ABABDABACDABABCABAB"\n  val pattern = "ABABCABAB"\n\n  println(s"Text: $text")\n  println(s"Pattern: $pattern")\n\n  val matches = kmpSearch(text, pattern)\n  matches.foreach(index => println(s"Pattern found at index $index"))\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// computeFailureFunction builds the KMP "failure function" (also called\n// the prefix function) for pattern. failureFunction[i] stores the length\n// of the longest proper prefix of pattern[0..i] that is also a suffix\n// of pattern[0..i].\nfunc computeFailureFunction(pattern string) []int {\n\tpatternLength := len(pattern)\n\tfailureFunction := make([]int, patternLength)\n\n\tprefixLength := 0 // length of the previous longest prefix-suffix match\n\n\tfor i := 1; i < patternLength; i++ {\n\t\t// Fall back to shorter candidate prefixes while the characters don\'t match.\n\t\tfor prefixLength > 0 && pattern[i] != pattern[prefixLength] {\n\t\t\tprefixLength = failureFunction[prefixLength-1]\n\t\t}\n\n\t\t// Extend the match if the current characters agree.\n\t\tif pattern[i] == pattern[prefixLength] {\n\t\t\tprefixLength++\n\t\t}\n\n\t\tfailureFunction[i] = prefixLength\n\t}\n\n\treturn failureFunction\n}\n\n// kmpSearch searches text for every occurrence of pattern using the\n// failure function to skip ahead intelligently after a mismatch, and\n// returns the list of starting indices where matches were found.\nfunc kmpSearch(text string, pattern string) []int {\n\ttextLength := len(text)\n\tpatternLength := len(pattern)\n\n\tfailureFunction := computeFailureFunction(pattern)\n\tmatchIndices := []int{}\n\n\tmatchedLength := 0 // number of pattern characters currently matched in a row\n\n\tfor i := 0; i < textLength; i++ {\n\t\t// Fall back using the failure function while characters disagree.\n\t\tfor matchedLength > 0 && text[i] != pattern[matchedLength] {\n\t\t\tmatchedLength = failureFunction[matchedLength-1]\n\t\t}\n\n\t\t// Extend the current match if the characters agree.\n\t\tif text[i] == pattern[matchedLength] {\n\t\t\tmatchedLength++\n\t\t}\n\n\t\t// A full match has been found when the matched length equals\n\t\t// the pattern\'s full length.\n\t\tif matchedLength == patternLength {\n\t\t\tmatchStartIndex := i - patternLength + 1\n\t\t\tmatchIndices = append(matchIndices, matchStartIndex)\n\n\t\t\t// Continue searching for further (possibly overlapping) matches\n\t\t\t// without losing the progress already recorded by the failure function.\n\t\t\tmatchedLength = failureFunction[matchedLength-1]\n\t\t}\n\t}\n\n\treturn matchIndices\n}\n\nfunc main() {\n\t// Static demonstration data - deterministic output on every run.\n\ttext := "ABABDABACDABABCABAB"\n\tpattern := "ABABCABAB"\n\n\tfmt.Println("Text:", text)\n\tfmt.Println("Pattern:", pattern)\n\n\tmatches := kmpSearch(text, pattern)\n\tfor _, index := range matches {\n\t\tfmt.Println("Pattern found at index", index)\n\t}\n}\n',
        rust: '// Builds the KMP "failure function" (also called the prefix function)\n// for \'pattern\'. failure_function[i] stores the length of the longest\n// proper prefix of pattern[0..i] that is also a suffix of pattern[0..i].\nfn compute_failure_function(pattern: &[u8]) -> Vec<usize> {\n    let pattern_length = pattern.len();\n    let mut failure_function = vec![0usize; pattern_length];\n\n    let mut prefix_length: usize = 0; // length of the previous longest prefix-suffix match\n\n    let mut i = 1;\n    while i < pattern_length {\n        // Fall back to shorter candidate prefixes while the characters don\'t match.\n        while prefix_length > 0 && pattern[i] != pattern[prefix_length] {\n            prefix_length = failure_function[prefix_length - 1];\n        }\n\n        // Extend the match if the current characters agree.\n        if pattern[i] == pattern[prefix_length] {\n            prefix_length += 1;\n        }\n\n        failure_function[i] = prefix_length;\n        i += 1;\n    }\n\n    failure_function\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' using the failure\n// function to skip ahead intelligently after a mismatch, and returns\n// the list of starting indices where matches were found.\nfn kmp_search(text: &str, pattern: &str) -> Vec<usize> {\n    let text_bytes = text.as_bytes();\n    let pattern_bytes = pattern.as_bytes();\n\n    let text_length = text_bytes.len();\n    let pattern_length = pattern_bytes.len();\n\n    if pattern_length == 0 {\n        return Vec::new();\n    }\n\n    let failure_function = compute_failure_function(pattern_bytes);\n    let mut match_indices: Vec<usize> = Vec::new();\n\n    let mut matched_length: usize = 0; // number of pattern characters currently matched in a row\n\n    for i in 0..text_length {\n        // Fall back using the failure function while characters disagree.\n        while matched_length > 0 && text_bytes[i] != pattern_bytes[matched_length] {\n            matched_length = failure_function[matched_length - 1];\n        }\n\n        // Extend the current match if the characters agree.\n        if text_bytes[i] == pattern_bytes[matched_length] {\n            matched_length += 1;\n        }\n\n        // A full match has been found when the matched length equals\n        // the pattern\'s full length.\n        if matched_length == pattern_length {\n            let match_start_index = i - pattern_length + 1;\n            match_indices.push(match_start_index);\n\n            // Continue searching for further (possibly overlapping) matches\n            // without losing the progress already recorded by the failure function.\n            matched_length = failure_function[matched_length - 1];\n        }\n    }\n\n    match_indices\n}\n\nfn main() {\n    // Static demonstration data - deterministic output on every run.\n    let text = "ABABDABACDABABCABAB";\n    let pattern = "ABABCABAB";\n\n    println!("Text: {}", text);\n    println!("Pattern: {}", pattern);\n\n    let matches = kmp_search(text, pattern);\n    for index in matches {\n        println!("Pattern found at index {}", index);\n    }\n}\n',
      },
    },
    {
      name: "Z-Algorithm",
      href: "/algorithms/strings/z-algorithm",
      type: "Hard",
      related: [
        {
          name: "KMP Algorithm",
          href: "/algorithms/strings/kmp",
        },
        {
          name: "Rabin-Karp Algorithm",
          href: "/algorithms/strings/rabin-karp",
        },
        {
          name: "Longest Palindromic Substring",
          href: "/algorithms/strings/longest-palindromic-substring",
        },
        {
          name: "Implement Trie",
          href: "/algorithms/tries/implementation",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Z-Algorithm",
        },
        {
          tag: "p",
          text: "The Z-Algorithm computes, for every position i in a string, the length of the longest substring starting at i that matches a PREFIX of the entire string — this array of values is called the Z-array. Once computed (in O(n) for a string of length n), it can be used directly for pattern matching by concatenating pattern + separator + text and checking which positions in the Z-array equal the pattern's length, exactly indicating a full match.",
        },
        {
          tag: "p",
          text: "Like KMP, its efficiency comes from REUSING previously computed information rather than restarting comparisons from scratch — but where KMP's failure function looks at prefix-suffix relationships WITHIN the pattern alone, the Z-array directly compares every position against the string's OWN PREFIX, maintaining a 'Z-box' (the rightmost window known to match the prefix) to avoid redundant character comparisons whenever a new position falls within an already-explored Z-box.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Single-pattern exact string matching, as a direct alternative to KMP, achieving the identical O(n+m) guaranteed bound via a different (some find more intuitive) precomputation strategy",
            "Finding all positions where a string repeats itself, or computing the string's periodicity structure — the Z-array directly exposes this information at every position",
            "Counting distinct substrings, or solving certain string-compression-related problems, where the Z-array's prefix-matching information is directly useful beyond simple pattern search",
            "As an alternative worth knowing alongside KMP specifically because some learners and some specific follow-up problems find the Z-array's direct 'prefix-matching length at every position' framing more natural to reason about than KMP's prefix-suffix failure function",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The Z-array's very first entry, Z[0], is conventionally left undefined or set to 0 (or sometimes n) by definition, since 'comparing the string's prefix against itself starting at position 0' is a degenerate/trivial case usually excluded from the algorithm's core logic.",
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
            text: "Computing the full Z-array always requires determining a value for every position in the string — there's no early-exit shortcut, since every position's Z-value potentially contributes to the final pattern-matching result.",
          },
          {
            tag: "ul",
            items: [
              "n positions, each assigned a Z-value: O(n) positions visited",
              "The Z-box optimisation ensures that even in the best case, no character comparison is wasted — every comparison either extends the current match or is skipped using already-known information",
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
            text: "This is the same amortised-analysis style argument as KMP: the Z-box's right boundary only ever moves forward (never backward) across the ENTIRE algorithm's execution, which caps the total number of character comparisons performed by direct matching at O(n), regardless of how many times the Z-box itself is updated or reused.",
          },
          {
            tag: "ul",
            items: [
              "Total forward movement of the Z-box's right boundary across the whole algorithm: bounded by n",
              "Each position's Z-value computation does O(1) amortised work: either directly reusing a previously computed value (when fully inside an existing Z-box) or extending the Z-box with new character comparisons (whose total cost across the whole algorithm is bounded by the box's total forward movement)",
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
            text: "No string content increases the cost beyond the amortised linear bound — this is KMP's same guarantee, achieved via a different (Z-box-based, rather than failure-function-based) bookkeeping mechanism.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(n), or O(n + m) when used for pattern matching via the pattern+separator+text concatenation trick",
              "Like KMP, this is a GUARANTEED bound, with no adversarial input capable of degrading it, unlike Rabin-Karp's hash-collision-dependent worst case",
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
            text: "The Z-array itself always requires exactly one entry per character of the (possibly concatenated, for pattern matching) string, regardless of the string's specific content.",
          },
          {
            tag: "ul",
            items: [
              "Z-array: O(n), where n is the length of the string being processed (or pattern + separator + text combined, for pattern-matching use)",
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
            text: "Space usage is fixed by the input length alone, since the Z-array's size doesn't depend on the string's internal repetition structure or content.",
          },
          {
            tag: "ul",
            items: [
              "Same O(n) bound regardless of how many positions have a nonzero (matching) Z-value",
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
            text: "No string content increases space beyond the fixed one-entry-per-position Z-array — this is both the floor and ceiling for the algorithm's memory footprint.",
          },
          {
            tag: "ul",
            items: [
              "O(n) total, identical across all cases — note this is larger than KMP's O(m) when used purely for pattern matching, since the Z-array (in the standard concatenation-based usage) spans the COMBINED pattern+separator+text length, not just the pattern alone",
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
          text: "function computeZArray(strInput):\n    stringLength ← length(strInput)\n    zValues ← array of size stringLength, all zero\n    j_BoxLeft ← 0; i_BoxRight ← 0          // current Z-box boundaries [j_BoxLeft, i_BoxRight)\n\n    for i from 1 to stringLength − 1:\n        if i < i_BoxRight:\n            // i is inside the current Z-box — reuse previously computed info\n            zValues[i] ← min(i_BoxRight − i, zValues[i − j_BoxLeft])\n\n        // Try to extend the match beyond what's currently known\n        while i + zValues[i] < stringLength and strInput[zValues[i]] == strInput[i + zValues[i]]:\n            zValues[i] ← zValues[i] + 1\n\n        // Update the Z-box if this match extends further right than before\n        if i + zValues[i] > i_BoxRight:\n            j_BoxLeft ← i\n            i_BoxRight ← i + zValues[i]\n\n    return zValues\n\nfunction zSearch(text, pattern):\n    combinedString ← pattern + '#' + text       // '#' must not appear in either string\n    zValues ← computeZArray(combinedString)\n    matchIndices ← empty list\n\n    for i from length(pattern) + 1 to length(combinedString) − 1:\n        if zValues[i] == length(pattern):\n            matchIndices.append(i − length(pattern) − 1)    // convert to a position in 'text'\n\n    return matchIndices",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a 'Z-box': the range [j_BoxLeft, i_BoxRight) representing the rightmost-extending substring discovered so far that matches the string's own prefix.",
            "For each position i, if it falls WITHIN the current Z-box, its Z-value can be partially inferred from the already-computed Z-value at the MIRRORED position (i − j_BoxLeft) within the prefix — bounded by how much of the box remains (i_BoxRight − i), since the match can't be guaranteed to extend beyond the box's known boundary without further checking.",
            "After this initial inference (or starting from 0 if outside any Z-box), try to EXTEND the match further by directly comparing characters beyond what's currently known/guaranteed.",
            "If this extension pushes the match further right than the current Z-box's boundary, update the Z-box to reflect this new, further-reaching match.",
            "For pattern matching specifically: concatenate pattern + a separator character (guaranteed not to appear in either string) + text, compute the Z-array of this combined string, and any position (within the text portion) where the Z-value equals the pattern's length indicates exactly where a full pattern match occurs.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The Z-box-based shortcut is correct because of a key property of prefix-matching: if position i falls within an existing Z-box [j_BoxLeft, i_BoxRight) known to match the prefix, then the substring starting at i is GUARANTEED to match the prefix for AT LEAST min(i_BoxRight − i, zValues[i − j_BoxLeft]) characters — this follows because the substring at i, by virtue of being inside the Z-box, is itself a copy of the corresponding substring starting at (i − j_BoxLeft) in the prefix, so whatever the prefix matches starting at (i − j_BoxLeft) is mirrored exactly at i, UP TO the point where the Z-box's own boundary might cut off that guarantee. The subsequent direct-comparison extension step correctly verifies and extends beyond this guaranteed minimum where possible. The amortised O(n) bound follows because the Z-box's right boundary, i_BoxRight, only ever moves forward across the algorithm's entire execution — every direct character comparison performed during the extension step either successfully extends i_BoxRight further (contributing to its bounded total forward movement) or fails immediately (costing only O(1) and ending that position's extension attempt), so total comparison work across the whole algorithm is provably bounded by O(n).",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\n// Computes the Z-array of 'strInput'. zValues[i] is the length of the\n// longest substring starting at index i that matches a prefix of the\n// entire string. zValues[0] is left as 0 by convention (a degenerate case).\nvector<int> computeZArray(const string& strInput) {\n    int stringLength = (int)strInput.length();\n    vector<int> zValues(stringLength, 0);\n\n    int j_BoxLeft = 0;   // left boundary of the current Z-box\n    int i_BoxRight = 0;  // right boundary (exclusive) of the current Z-box\n\n    for (int i = 1; i < stringLength; i++) {\n        if (i < i_BoxRight) {\n            // 'i' is inside the current Z-box, so we can reuse the\n            // already-computed value from the mirrored prefix position.\n            zValues[i] = min(i_BoxRight - i, zValues[i - j_BoxLeft]);\n        }\n\n        // Attempt to extend the match beyond what is currently guaranteed.\n        while (i + zValues[i] < stringLength &&\n               strInput[zValues[i]] == strInput[i + zValues[i]]) {\n            zValues[i]++;\n        }\n\n        // If this match extends further right than the current box,\n        // update the box to reflect the new, further-reaching match.\n        if (i + zValues[i] > i_BoxRight) {\n            j_BoxLeft = i;\n            i_BoxRight = i + zValues[i];\n        }\n    }\n\n    return zValues;\n}\n\n// Searches 'text' for every occurrence of 'pattern' by building the\n// Z-array of the concatenated string pattern + '#' + text, and prints\n// the index of each match found within 'text'.\nvoid zSearch(const string& text, const string& pattern) {\n    string combinedString = pattern + \"#\" + text;\n    vector<int> zValues = computeZArray(combinedString);\n\n    int patternLength = (int)pattern.length();\n    int combinedLength = (int)combinedString.length();\n\n    for (int i = patternLength + 1; i < combinedLength; i++) {\n        if (zValues[i] == patternLength) {\n            int matchIndexInText = i - patternLength - 1;\n            cout << \"Pattern found at index \" << matchIndexInText << endl;\n        }\n    }\n}\n\nint main() {\n    // Static demonstration data — deterministic output on every run.\n    string text = \"AABAACAADAABAABA\";\n    string pattern = \"AABA\";\n\n    cout << \"Text: \" << text << endl;\n    cout << \"Pattern: \" << pattern << endl;\n    zSearch(text, pattern);\n\n    return 0;\n}\n",
        python:
          'def compute_z_array(input_string):\n    """\n    Computes the Z-array of \'input_string\'. z_values[i] is the length of\n    the longest substring starting at index i that matches a prefix of\n    the entire string. z_values[0] is left as 0 by convention.\n    """\n    string_length = len(input_string)\n    z_values = [0] * string_length\n\n    box_left = 0   # left boundary of the current Z-box\n    box_right = 0  # right boundary (exclusive) of the current Z-box\n\n    for i in range(1, string_length):\n        if i < box_right:\n            # \'i\' is inside the current Z-box, so we can reuse the\n            # already-computed value from the mirrored prefix position.\n            z_values[i] = min(box_right - i, z_values[i - box_left])\n\n        # Attempt to extend the match beyond what is currently guaranteed.\n        while (i + z_values[i] < string_length and\n               input_string[z_values[i]] == input_string[i + z_values[i]]):\n            z_values[i] += 1\n\n        # If this match extends further right than the current box,\n        # update the box to reflect the new, further-reaching match.\n        if i + z_values[i] > box_right:\n            box_left = i\n            box_right = i + z_values[i]\n\n    return z_values\n\n\ndef z_search(text, pattern):\n    """\n    Searches \'text\' for every occurrence of \'pattern\' by building the\n    Z-array of the concatenated string pattern + \'#\' + text, and returns\n    the list of match indices found within \'text\'.\n    """\n    combined_string = pattern + "#" + text\n    z_values = compute_z_array(combined_string)\n\n    pattern_length = len(pattern)\n    combined_length = len(combined_string)\n\n    match_indices = []\n    for i in range(pattern_length + 1, combined_length):\n        if z_values[i] == pattern_length:\n            match_index_in_text = i - pattern_length - 1\n            match_indices.append(match_index_in_text)\n\n    return match_indices\n\n\ndef main():\n    # Static demonstration data - deterministic output on every run.\n    text = "AABAACAADAABAABA"\n    pattern = "AABA"\n\n    print(f"Text: {text}")\n    print(f"Pattern: {pattern}")\n\n    matches = z_search(text, pattern)\n    for index in matches:\n        print(f"Pattern found at index {index}")\n\n\nif __name__ == "__main__":\n    main()\n',
        java: "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    // Computes the Z-array of 'strInput'. zValues[i] is the length of the\n    // longest substring starting at index i that matches a prefix of the\n    // entire string. zValues[0] is left as 0 by convention.\n    static int[] computeZArray(String strInput) {\n        int stringLength = strInput.length();\n        int[] zValues = new int[stringLength];\n\n        int j_BoxLeft = 0;   // left boundary of the current Z-box\n        int i_BoxRight = 0;  // right boundary (exclusive) of the current Z-box\n\n        for (int i = 1; i < stringLength; i++) {\n            if (i < i_BoxRight) {\n                // 'i' is inside the current Z-box, so we can reuse the\n                // already-computed value from the mirrored prefix position.\n                zValues[i] = Math.min(i_BoxRight - i, zValues[i - j_BoxLeft]);\n            }\n\n            // Attempt to extend the match beyond what is currently guaranteed.\n            while (i + zValues[i] < stringLength &&\n                   strInput.charAt(zValues[i]) == strInput.charAt(i + zValues[i])) {\n                zValues[i]++;\n            }\n\n            // If this match extends further right than the current box,\n            // update the box to reflect the new, further-reaching match.\n            if (i + zValues[i] > i_BoxRight) {\n                j_BoxLeft = i;\n                i_BoxRight = i + zValues[i];\n            }\n        }\n\n        return zValues;\n    }\n\n    // Searches 'text' for every occurrence of 'pattern' by building the\n    // Z-array of the concatenated string pattern + '#' + text, and returns\n    // the list of match indices found within 'text'.\n    static List<Integer> zSearch(String text, String pattern) {\n        String combinedString = pattern + \"#\" + text;\n        int[] zValues = computeZArray(combinedString);\n\n        int patternLength = pattern.length();\n        int combinedLength = combinedString.length();\n\n        List<Integer> matchIndices = new ArrayList<>();\n        for (int i = patternLength + 1; i < combinedLength; i++) {\n            if (zValues[i] == patternLength) {\n                int matchIndexInText = i - patternLength - 1;\n                matchIndices.add(matchIndexInText);\n            }\n        }\n\n        return matchIndices;\n    }\n\n    public static void main(String[] args) {\n        // Static demonstration data — deterministic output on every run.\n        String text = \"AABAACAADAABAABA\";\n        String pattern = \"AABA\";\n\n        System.out.println(\"Text: \" + text);\n        System.out.println(\"Pattern: \" + pattern);\n\n        List<Integer> matches = zSearch(text, pattern);\n        for (int index : matches) {\n            System.out.println(\"Pattern found at index \" + index);\n        }\n    }\n}\n",
        js: "// Computes the Z-array of 'strInput'. zValues[i] is the length of the\n// longest substring starting at index i that matches a prefix of the\n// entire string. zValues[0] is left as 0 by convention.\nfunction computeZArray(strInput) {\n    const stringLength = strInput.length;\n    const zValues = new Array(stringLength).fill(0);\n\n    let j_BoxLeft = 0;  // left boundary of the current Z-box\n    let i_BoxRight = 0; // right boundary (exclusive) of the current Z-box\n\n    for (let i = 1; i < stringLength; i++) {\n        if (i < i_BoxRight) {\n            // 'i' is inside the current Z-box, so we can reuse the\n            // already-computed value from the mirrored prefix position.\n            zValues[i] = Math.min(i_BoxRight - i, zValues[i - j_BoxLeft]);\n        }\n\n        // Attempt to extend the match beyond what is currently guaranteed.\n        while (i + zValues[i] < stringLength &&\n               strInput[zValues[i]] === strInput[i + zValues[i]]) {\n            zValues[i]++;\n        }\n\n        // If this match extends further right than the current box,\n        // update the box to reflect the new, further-reaching match.\n        if (i + zValues[i] > i_BoxRight) {\n            j_BoxLeft = i;\n            i_BoxRight = i + zValues[i];\n        }\n    }\n\n    return zValues;\n}\n\n// Searches 'text' for every occurrence of 'pattern' by building the\n// Z-array of the concatenated string pattern + '#' + text, and returns\n// the list of match indices found within 'text'.\nfunction zSearch(text, pattern) {\n    const combinedString = pattern + \"#\" + text;\n    const zValues = computeZArray(combinedString);\n\n    const patternLength = pattern.length;\n    const combinedLength = combinedString.length;\n\n    const matchIndices = [];\n    for (let i = patternLength + 1; i < combinedLength; i++) {\n        if (zValues[i] === patternLength) {\n            const matchIndexInText = i - patternLength - 1;\n            matchIndices.push(matchIndexInText);\n        }\n    }\n\n    return matchIndices;\n}\n\nfunction main() {\n    // Static demonstration data — deterministic output on every run.\n    const text = \"AABAACAADAABAABA\";\n    const pattern = \"AABA\";\n\n    console.log(\"Text: \" + text);\n    console.log(\"Pattern: \" + pattern);\n\n    const matches = zSearch(text, pattern);\n    for (const index of matches) {\n        console.log(\"Pattern found at index \" + index);\n    }\n}\n\nmain();\n",
        c: "#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n\n// Computes the Z-array of 'strInput' into 'zValues'. zValues[i] is the\n// length of the longest substring starting at index i that matches a\n// prefix of the entire string. zValues[0] is left as 0 by convention.\nvoid computeZArray(const char* strInput, int stringLength, int* zValues) {\n    for (int i = 0; i < stringLength; i++) {\n        zValues[i] = 0;\n    }\n\n    int j_BoxLeft = 0;  /* left boundary of the current Z-box */\n    int i_BoxRight = 0; /* right boundary (exclusive) of the current Z-box */\n\n    for (int i = 1; i < stringLength; i++) {\n        if (i < i_BoxRight) {\n            /* 'i' is inside the current Z-box, so we can reuse the\n               already-computed value from the mirrored prefix position. */\n            int remainingBoxWidth = i_BoxRight - i;\n            int mirroredValue = zValues[i - j_BoxLeft];\n            zValues[i] = (remainingBoxWidth < mirroredValue) ? remainingBoxWidth : mirroredValue;\n        }\n\n        /* Attempt to extend the match beyond what is currently guaranteed. */\n        while (i + zValues[i] < stringLength &&\n               strInput[zValues[i]] == strInput[i + zValues[i]]) {\n            zValues[i]++;\n        }\n\n        /* If this match extends further right than the current box,\n           update the box to reflect the new, further-reaching match. */\n        if (i + zValues[i] > i_BoxRight) {\n            j_BoxLeft = i;\n            i_BoxRight = i + zValues[i];\n        }\n    }\n}\n\n// Searches 'text' for every occurrence of 'pattern' by building the\n// Z-array of the concatenated string pattern + '#' + text, and prints\n// the index of each match found within 'text'.\nvoid zSearch(const char* text, const char* pattern) {\n    int textLength = (int)strlen(text);\n    int patternLength = (int)strlen(pattern);\n    int combinedLength = patternLength + 1 + textLength;\n\n    char* combinedString = (char*)malloc((combinedLength + 1) * sizeof(char));\n    snprintf(combinedString, combinedLength + 1, \"%s#%s\", pattern, text);\n\n    int* zValues = (int*)malloc(combinedLength * sizeof(int));\n    computeZArray(combinedString, combinedLength, zValues);\n\n    for (int i = patternLength + 1; i < combinedLength; i++) {\n        if (zValues[i] == patternLength) {\n            int matchIndexInText = i - patternLength - 1;\n            printf(\"Pattern found at index %d\\n\", matchIndexInText);\n        }\n    }\n\n    free(combinedString);\n    free(zValues);\n}\n\nint main() {\n    /* Static demonstration data - deterministic output on every run. */\n    const char* text = \"AABAACAADAABAABA\";\n    const char* pattern = \"AABA\";\n\n    printf(\"Text: %s\\n\", text);\n    printf(\"Pattern: %s\\n\", pattern);\n    zSearch(text, pattern);\n\n    return 0;\n}\n",
        "c#": "using System;\nusing System.Collections.Generic;\n\nclass Program {\n\n    // Computes the Z-array of 'strInput'. zValues[i] is the length of the\n    // longest substring starting at index i that matches a prefix of the\n    // entire string. zValues[0] is left as 0 by convention.\n    static int[] ComputeZArray(string strInput) {\n        int stringLength = strInput.Length;\n        int[] zValues = new int[stringLength];\n\n        int j_BoxLeft = 0;  // left boundary of the current Z-box\n        int i_BoxRight = 0; // right boundary (exclusive) of the current Z-box\n\n        for (int i = 1; i < stringLength; i++) {\n            if (i < i_BoxRight) {\n                // 'i' is inside the current Z-box, so we can reuse the\n                // already-computed value from the mirrored prefix position.\n                zValues[i] = Math.Min(i_BoxRight - i, zValues[i - j_BoxLeft]);\n            }\n\n            // Attempt to extend the match beyond what is currently guaranteed.\n            while (i + zValues[i] < stringLength &&\n                   strInput[zValues[i]] == strInput[i + zValues[i]]) {\n                zValues[i]++;\n            }\n\n            // If this match extends further right than the current box,\n            // update the box to reflect the new, further-reaching match.\n            if (i + zValues[i] > i_BoxRight) {\n                j_BoxLeft = i;\n                i_BoxRight = i + zValues[i];\n            }\n        }\n\n        return zValues;\n    }\n\n    // Searches 'text' for every occurrence of 'pattern' by building the\n    // Z-array of the concatenated string pattern + '#' + text, and returns\n    // the list of match indices found within 'text'.\n    static List<int> ZSearch(string text, string pattern) {\n        string combinedString = pattern + \"#\" + text;\n        int[] zValues = ComputeZArray(combinedString);\n\n        int patternLength = pattern.Length;\n        int combinedLength = combinedString.Length;\n\n        var matchIndices = new List<int>();\n        for (int i = patternLength + 1; i < combinedLength; i++) {\n            if (zValues[i] == patternLength) {\n                int matchIndexInText = i - patternLength - 1;\n                matchIndices.Add(matchIndexInText);\n            }\n        }\n\n        return matchIndices;\n    }\n\n    static void Main() {\n        // Static demonstration data — deterministic output on every run.\n        string text = \"AABAACAADAABAABA\";\n        string pattern = \"AABA\";\n\n        Console.WriteLine(\"Text: \" + text);\n        Console.WriteLine(\"Pattern: \" + pattern);\n\n        List<int> matches = ZSearch(text, pattern);\n        foreach (int index in matches) {\n            Console.WriteLine(\"Pattern found at index \" + index);\n        }\n    }\n}\n",
        swift:
          "import Foundation\n\n// Computes the Z-array of 'strInput'. zValues[i] is the length of the\n// longest substring starting at index i that matches a prefix of the\n// entire string. zValues[0] is left as 0 by convention.\nfunc computeZArray(_ strInput: [Character]) -> [Int] {\n    let stringLength = strInput.count\n    var zValues = [Int](repeating: 0, count: stringLength)\n\n    var j_BoxLeft = 0  // left boundary of the current Z-box\n    var i_BoxRight = 0 // right boundary (exclusive) of the current Z-box\n\n    var i = 1\n    while i < stringLength {\n        if i < i_BoxRight {\n            // 'i' is inside the current Z-box, so we can reuse the\n            // already-computed value from the mirrored prefix position.\n            zValues[i] = min(i_BoxRight - i, zValues[i - j_BoxLeft])\n        }\n\n        // Attempt to extend the match beyond what is currently guaranteed.\n        while i + zValues[i] < stringLength &&\n              strInput[zValues[i]] == strInput[i + zValues[i]] {\n            zValues[i] += 1\n        }\n\n        // If this match extends further right than the current box,\n        // update the box to reflect the new, further-reaching match.\n        if i + zValues[i] > i_BoxRight {\n            j_BoxLeft = i\n            i_BoxRight = i + zValues[i]\n        }\n\n        i += 1\n    }\n\n    return zValues\n}\n\n// Searches 'text' for every occurrence of 'pattern' by building the\n// Z-array of the concatenated string pattern + '#' + text, and returns\n// the list of match indices found within 'text'.\nfunc zSearch(_ text: String, _ pattern: String) -> [Int] {\n    let combinedString = Array(pattern + \"#\" + text)\n    let zValues = computeZArray(combinedString)\n\n    let patternLength = pattern.count\n    let combinedLength = combinedString.count\n\n    var matchIndices: [Int] = []\n    var i = patternLength + 1\n    while i < combinedLength {\n        if zValues[i] == patternLength {\n            let matchIndexInText = i - patternLength - 1\n            matchIndices.append(matchIndexInText)\n        }\n        i += 1\n    }\n\n    return matchIndices\n}\n\n// Static demonstration data — deterministic output on every run.\nlet text = \"AABAACAADAABAABA\"\nlet pattern = \"AABA\"\n\nprint(\"Text: \\(text)\")\nprint(\"Pattern: \\(pattern)\")\n\nlet matches = zSearch(text, pattern)\nfor index in matches {\n    print(\"Pattern found at index \\(index)\")\n}\n",
        kotlin:
          "// Computes the Z-array of 'strInput'. zValues[i] is the length of the\n// longest substring starting at index i that matches a prefix of the\n// entire string. zValues[0] is left as 0 by convention.\nfun computeZArray(strInput: String): IntArray {\n    val stringLength = strInput.length\n    val zValues = IntArray(stringLength)\n\n    var j_BoxLeft = 0  // left boundary of the current Z-box\n    var i_BoxRight = 0 // right boundary (exclusive) of the current Z-box\n\n    for (i in 1 until stringLength) {\n        if (i < i_BoxRight) {\n            // 'i' is inside the current Z-box, so we can reuse the\n            // already-computed value from the mirrored prefix position.\n            zValues[i] = minOf(i_BoxRight - i, zValues[i - j_BoxLeft])\n        }\n\n        // Attempt to extend the match beyond what is currently guaranteed.\n        while (i + zValues[i] < stringLength &&\n               strInput[zValues[i]] == strInput[i + zValues[i]]) {\n            zValues[i]++\n        }\n\n        // If this match extends further right than the current box,\n        // update the box to reflect the new, further-reaching match.\n        if (i + zValues[i] > i_BoxRight) {\n            j_BoxLeft = i\n            i_BoxRight = i + zValues[i]\n        }\n    }\n\n    return zValues\n}\n\n// Searches 'text' for every occurrence of 'pattern' by building the\n// Z-array of the concatenated string pattern + '#' + text, and returns\n// the list of match indices found within 'text'.\nfun zSearch(text: String, pattern: String): List<Int> {\n    val combinedString = \"$pattern#$text\"\n    val zValues = computeZArray(combinedString)\n\n    val patternLength = pattern.length\n    val combinedLength = combinedString.length\n\n    val matchIndices = mutableListOf<Int>()\n    for (i in (patternLength + 1) until combinedLength) {\n        if (zValues[i] == patternLength) {\n            val matchIndexInText = i - patternLength - 1\n            matchIndices.add(matchIndexInText)\n        }\n    }\n\n    return matchIndices\n}\n\nfun main() {\n    // Static demonstration data — deterministic output on every run.\n    val text = \"AABAACAADAABAABA\"\n    val pattern = \"AABA\"\n\n    println(\"Text: $text\")\n    println(\"Pattern: $pattern\")\n\n    val matches = zSearch(text, pattern)\n    for (index in matches) {\n        println(\"Pattern found at index $index\")\n    }\n}\n",
        scala:
          "object Main extends App {\n\n  // Computes the Z-array of 'strInput'. zValues(i) is the length of the\n  // longest substring starting at index i that matches a prefix of the\n  // entire string. zValues(0) is left as 0 by convention.\n  def computeZArray(strInput: String): Array[Int] = {\n    val stringLength = strInput.length\n    val zValues = new Array[Int](stringLength)\n\n    var j_BoxLeft = 0  // left boundary of the current Z-box\n    var i_BoxRight = 0 // right boundary (exclusive) of the current Z-box\n\n    for (i <- 1 until stringLength) {\n      if (i < i_BoxRight) {\n        // 'i' is inside the current Z-box, so we can reuse the\n        // already-computed value from the mirrored prefix position.\n        zValues(i) = math.min(i_BoxRight - i, zValues(i - j_BoxLeft))\n      }\n\n      // Attempt to extend the match beyond what is currently guaranteed.\n      while (i + zValues(i) < stringLength &&\n             strInput(zValues(i)) == strInput(i + zValues(i))) {\n        zValues(i) += 1\n      }\n\n      // If this match extends further right than the current box,\n      // update the box to reflect the new, further-reaching match.\n      if (i + zValues(i) > i_BoxRight) {\n        j_BoxLeft = i\n        i_BoxRight = i + zValues(i)\n      }\n    }\n\n    zValues\n  }\n\n  // Searches 'text' for every occurrence of 'pattern' by building the\n  // Z-array of the concatenated string pattern + '#' + text, and returns\n  // the list of match indices found within 'text'.\n  def zSearch(text: String, pattern: String): List[Int] = {\n    val combinedString = pattern + \"#\" + text\n    val zValues = computeZArray(combinedString)\n\n    val patternLength = pattern.length\n    val combinedLength = combinedString.length\n\n    var matchIndices = List[Int]()\n    for (i <- (patternLength + 1) until combinedLength) {\n      if (zValues(i) == patternLength) {\n        val matchIndexInText = i - patternLength - 1\n        matchIndices = matchIndices :+ matchIndexInText\n      }\n    }\n\n    matchIndices\n  }\n\n  // Static demonstration data — deterministic output on every run.\n  val text = \"AABAACAADAABAABA\"\n  val pattern = \"AABA\"\n\n  println(s\"Text: $text\")\n  println(s\"Pattern: $pattern\")\n\n  val matches = zSearch(text, pattern)\n  matches.foreach(index => println(s\"Pattern found at index $index\"))\n}\n",
        go: 'package main\n\nimport "fmt"\n\n// computeZArray computes the Z-array of strInput. zValues[i] is the\n// length of the longest substring starting at index i that matches a\n// prefix of the entire string. zValues[0] is left as 0 by convention.\nfunc computeZArray(strInput string) []int {\n\tstringLength := len(strInput)\n\tzValues := make([]int, stringLength)\n\n\tj_BoxLeft := 0  // left boundary of the current Z-box\n\ti_BoxRight := 0 // right boundary (exclusive) of the current Z-box\n\n\tfor i := 1; i < stringLength; i++ {\n\t\tif i < i_BoxRight {\n\t\t\t// i is inside the current Z-box, so we can reuse the\n\t\t\t// already-computed value from the mirrored prefix position.\n\t\t\tremainingBoxWidth := i_BoxRight - i\n\t\t\tmirroredValue := zValues[i-j_BoxLeft]\n\t\t\tif remainingBoxWidth < mirroredValue {\n\t\t\t\tzValues[i] = remainingBoxWidth\n\t\t\t} else {\n\t\t\t\tzValues[i] = mirroredValue\n\t\t\t}\n\t\t}\n\n\t\t// Attempt to extend the match beyond what is currently guaranteed.\n\t\tfor i+zValues[i] < stringLength && strInput[zValues[i]] == strInput[i+zValues[i]] {\n\t\t\tzValues[i]++\n\t\t}\n\n\t\t// If this match extends further right than the current box,\n\t\t// update the box to reflect the new, further-reaching match.\n\t\tif i+zValues[i] > i_BoxRight {\n\t\t\tj_BoxLeft = i\n\t\t\ti_BoxRight = i + zValues[i]\n\t\t}\n\t}\n\n\treturn zValues\n}\n\n// zSearch searches text for every occurrence of pattern by building the\n// Z-array of the concatenated string pattern + "#" + text, and returns\n// the list of match indices found within text.\nfunc zSearch(text string, pattern string) []int {\n\tcombinedString := pattern + "#" + text\n\tzValues := computeZArray(combinedString)\n\n\tpatternLength := len(pattern)\n\tcombinedLength := len(combinedString)\n\n\tmatchIndices := []int{}\n\tfor i := patternLength + 1; i < combinedLength; i++ {\n\t\tif zValues[i] == patternLength {\n\t\t\tmatchIndexInText := i - patternLength - 1\n\t\t\tmatchIndices = append(matchIndices, matchIndexInText)\n\t\t}\n\t}\n\n\treturn matchIndices\n}\n\nfunc main() {\n\t// Static demonstration data - deterministic output on every run.\n\ttext := "AABAACAADAABAABA"\n\tpattern := "AABA"\n\n\tfmt.Println("Text:", text)\n\tfmt.Println("Pattern:", pattern)\n\n\tmatches := zSearch(text, pattern)\n\tfor _, index := range matches {\n\t\tfmt.Println("Pattern found at index", index)\n\t}\n}\n',
        rust: '// Computes the Z-array of \'input_string\'. z_values[i] is the length of\n// the longest substring starting at index i that matches a prefix of\n// the entire string. z_values[0] is left as 0 by convention.\nfn compute_z_array(input_string: &[u8]) -> Vec<usize> {\n    let string_length = input_string.len();\n    let mut z_values = vec![0usize; string_length];\n\n    let mut box_left: usize = 0;  // left boundary of the current Z-box\n    let mut box_right: usize = 0; // right boundary (exclusive) of the current Z-box\n\n    let mut i = 1;\n    while i < string_length {\n        if i < box_right {\n            // \'i\' is inside the current Z-box, so we can reuse the\n            // already-computed value from the mirrored prefix position.\n            let remaining_box_width = box_right - i;\n            let mirrored_value = z_values[i - box_left];\n            z_values[i] = remaining_box_width.min(mirrored_value);\n        }\n\n        // Attempt to extend the match beyond what is currently guaranteed.\n        while i + z_values[i] < string_length\n            && input_string[z_values[i]] == input_string[i + z_values[i]]\n        {\n            z_values[i] += 1;\n        }\n\n        // If this match extends further right than the current box,\n        // update the box to reflect the new, further-reaching match.\n        if i + z_values[i] > box_right {\n            box_left = i;\n            box_right = i + z_values[i];\n        }\n\n        i += 1;\n    }\n\n    z_values\n}\n\n// Searches \'text\' for every occurrence of \'pattern\' by building the\n// Z-array of the concatenated string pattern + "#" + text, and returns\n// the list of match indices found within \'text\'.\nfn z_search(text: &str, pattern: &str) -> Vec<usize> {\n    let combined_string = format!("{}#{}", pattern, text);\n    let combined_bytes = combined_string.as_bytes();\n    let z_values = compute_z_array(combined_bytes);\n\n    let pattern_length = pattern.len();\n    let combined_length = combined_bytes.len();\n\n    let mut match_indices: Vec<usize> = Vec::new();\n    for i in (pattern_length + 1)..combined_length {\n        if z_values[i] == pattern_length {\n            let match_index_in_text = i - pattern_length - 1;\n            match_indices.push(match_index_in_text);\n        }\n    }\n\n    match_indices\n}\n\nfn main() {\n    // Static demonstration data - deterministic output on every run.\n    let text = "AABAACAADAABAABA";\n    let pattern = "AABA";\n\n    println!("Text: {}", text);\n    println!("Pattern: {}", pattern);\n\n    let matches = z_search(text, pattern);\n    for index in matches {\n        println!("Pattern found at index {}", index);\n    }\n}\n',
      },
    },
  ],
  desc: "KMP, Rabin-Karp, Z-algorithm, trie patterns",
  complexity: "O(n + m)",
  featured: true,
};

export default STRINGS_SECTION;

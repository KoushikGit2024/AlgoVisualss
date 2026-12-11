const STACKS_SECTION = {
  name: "Stacks",
  href: "/algorithms/stacks",
  iconId: "Stack",
  hoverIconId: "Stack",
  about: [
    {
      tag: "h1",
      text: "Stacks",
    },
    {
      tag: "p",
      text: "Picture a spring-loaded stack of cafeteria trays: you can only put a fresh tray on top (push) and take the top tray off (pop)—Last-In, First-Out (LIFO). That simple rule mirrors how humans and computers handle nested work: every time you open a bracket, call a function, or hit Undo in an editor, the newest unfinished task must finish before you return to the one beneath it.",
    },
    {
      tag: "p",
      text: "Beyond matching brackets and evaluating postfix math (RPN), the real superpower of stacks in algorithms is the Monotonic Stack. By keeping elements on the stack in strictly increasing or decreasing order, you can answer 'what is the next greater/smaller element for every item in an array?' in a single O(n) pass—solving tough problems like Largest Rectangle in Histogram effortlessly.",
    },
    {
      tag: "h2",
      text: "Stacks roadmap (Beginner → Advanced)",
    },
    {
      tag: "table",
      headers: ["Algorithm / Pattern", "Difficulty", "Core Idea", "Time", "Space"],
      rows: [
        [
          "[Valid Parentheses](/algorithms/stacks/valid-parentheses)",
          "Easy",
          "Push opening brackets and match each closing bracket against the stack top",
          "O(n)",
          "O(n)",
        ],
        [
          "[Min Stack](/algorithms/stacks/min-stack)",
          "Medium",
          "Track the running minimum alongside each element for O(1) getMin",
          "O(1)",
          "O(n)",
        ],
        [
          "[Evaluate Reverse Polish Notation](/algorithms/stacks/eval-rpn)",
          "Medium",
          "Push numbers and pop two operands on each postfix operator",
          "O(n)",
          "O(n)",
        ],
        [
          "[Next Greater Element](/algorithms/stacks/next-greater)",
          "Medium",
          "Use a decreasing stack to resolve each element's next larger neighbor in O(n)",
          "O(n)",
          "O(n)",
        ],
        [
          "[Monotonic Stack](/algorithms/stacks/monotonic)",
          "Medium",
          "Maintain a strictly ordered stack to answer nearest smaller/greater queries in O(n)",
          "O(n)",
          "O(n)",
        ],
        [
          "[Largest Rectangle in Histogram](/algorithms/stacks/histogram)",
          "Hard",
          "Pop taller bars to compute the widest rectangle each bar can form in O(n)",
          "O(n)",
          "O(n)",
        ],
      ],
    },
    {
      tag: "note",
      variant: "tip",
      text: "Whenever a problem asks for the nearest greater/smaller element to the left or right, think Monotonic Stack immediately—every element is pushed and popped at most once, guaranteeing O(n).",
    },
  ],
  items: [
    {
      name: "Valid Parentheses",
      href: "/algorithms/stacks/valid-parentheses",
      type: "Easy",
      related: [
        {
          name: "Evaluate Reverse Polish Notation",
          href: "/algorithms/stacks/eval-rpn",
        },
        {
          name: "Min Stack",
          href: "/algorithms/stacks/min-stack",
        },
        {
          name: "Valid Palindrome",
          href: "/algorithms/strings/palindrome",
        },
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Valid Parentheses",
        },
        {
          tag: "p",
          text: "Given a string containing only bracket characters — (), {}, [] — Valid Parentheses determines whether every opening bracket has a matching closing bracket of the SAME type, in the correct nested order. '({[]})' is valid; '([)]' is not, even though it has equal counts of every bracket type, because the closing order doesn't respect proper nesting.",
        },
        {
          tag: "p",
          text: "This is the canonical 'most recent unmatched thing must be resolved first' problem, and it's the simplest possible illustration of why a stack — not just a counter — is needed: a counter alone can verify equal counts of opens and closes, but only a stack can verify the correct NESTING order, since it remembers WHICH type of bracket was most recently opened.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Validating balanced/nested syntax: code brackets, HTML/XML tags, JSON/expression structure",
            "Any 'does this sequence of opens and closes nest correctly' question — the exact same pattern, regardless of the specific symbols involved",
            "As a building block before evaluating or parsing an expression that contains nested groupings (calculator implementations, compilers)",
            "A natural warm-up problem for the more general monotonic-stack family of techniques covered elsewhere in this section",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "A common trick to simplify the matching logic: push the EXPECTED closing bracket (not the opening one) onto the stack when you see an opener — then a closing bracket is valid exactly when it equals stack.pop(), with no separate lookup table needed at comparison time.",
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
            text: "Even if the string is invalid and could theoretically be rejected partway through, a single full pass examining every character is still required in general to detect most invalidity conditions correctly — though an early mismatch can trigger immediate rejection.",
          },
          {
            tag: "ul",
            items: [
              "Each character is examined exactly once: O(n)",
              "An immediate mismatch (e.g. the very first character is a closing bracket with an empty stack) can short-circuit and reject in O(1), but this is a favourable-input case, not the general bound",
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
            text: "Every character triggers exactly one O(1) operation — either a push (opening bracket) or a pop-and-compare (closing bracket) — regardless of the specific bracket types or nesting depth involved.",
          },
          {
            tag: "ul",
            items: [
              "n characters × O(1) work each = O(n)",
              "No input distribution changes this fixed per-character cost",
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
            text: "No string configuration increases the cost beyond examining every character once — even a perfectly valid, maximally nested string (e.g. n/2 opens followed by n/2 matching closes) still requires exactly n character examinations.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average: O(n)",
              "This matches the trivial lower bound: validating a string of length n requires examining every character at least once",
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
            text: "If the string consists entirely of immediately-matching pairs (e.g. '()()()'), the stack never holds more than one element at a time, since each opener is immediately resolved by its closer before the next opener arrives.",
          },
          {
            tag: "ul",
            items: ["Stack depth stays at most 1 throughout: O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "For typical nested input, the stack can grow proportionally to the nesting depth, which in the average case is some fraction of the total string length.",
          },
          {
            tag: "ul",
            items: [
              "Stack holds up to O(n) unmatched openers at its deepest point, depending on the specific nesting pattern",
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
            text: "A string consisting of n/2 consecutive opening brackets followed by n/2 closing brackets (maximal nesting depth) pushes every opener onto the stack before any popping begins.",
          },
          {
            tag: "ul",
            items: [
              "Maximum stack depth: O(n), when the entire first half of the string is openers",
              "This is the standard worst case for any bracket-matching/nesting-depth problem",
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
          text: "function isValidParentheses(strPars):\n    stkOpener ← empty stack\n    closingToOpening ← { ')': '(', ']': '[', '}': '{' }\n\n    for character in strPars:\n        if character in \"([{\":\n            push(stkOpener, character)\n        else:                              // character is a closing bracket\n            if stkOpener is empty:\n                return false               // nothing to match against\n            topOpener ← pop(stkOpener)\n            if topOpener != closingToOpening[character]:\n                return false               // wrong type of opener\n\n    return stkOpener is empty            // true only if every opener was matched",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Scan the string left to right, one character at a time.",
            "Whenever an opening bracket is encountered, push it onto the stack — it's now 'waiting' to be matched.",
            "Whenever a closing bracket is encountered, check if the stack is empty (meaning there's no opener to match it against — invalid) and otherwise pop the top of the stack and verify it's the corresponding opener type for this closer.",
            "If at any point a mismatch or an empty-stack-pop is encountered, the string is immediately invalid.",
            "After processing every character, the string is valid if and only if the stack is completely empty — any remaining unmatched openers mean the string is invalid (e.g. '(()').",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The stack correctly models the 'most recently opened, not-yet-closed' bracket at every point, because a valid nesting structure REQUIRES that the most recently opened bracket be the next one closed (this is exactly the definition of properly nested/balanced brackets — you cannot close an outer bracket while an inner one remains open). Checking that each closing bracket matches the top of the stack directly enforces this LIFO matching requirement. The final empty-stack check correctly catches the case of unmatched openers (which would otherwise be silently ignored if we only checked closers against pops), and the empty-stack-on-pop check correctly catches the case of an unmatched closer with nothing left to match against.",
        },
      ],
      codes: {
        "c++":
          "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\n// Returns true if every opening bracket in strPars has a matching closing bracket\n// of the same type, correctly nested.\nbool isValidParentheses(const string& strPars) {\n    vector<char> stkOpener;\n\n    for (char character : strPars) {\n        if (character == '(' || character == '{' || character == '[') {\n            // Opening bracket: remember it, waiting to be matched later.\n            stkOpener.push_back(character);\n            continue;\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        if (stkOpener.empty()) {\n            return false;\n        }\n\n        char topOpener = stkOpener.back();\n\n        if (character == ')' && topOpener != '(') return false;\n        if (character == '}' && topOpener != '{') return false;\n        if (character == ']' && topOpener != '[') return false;\n\n        // Matched correctly: the most recent opener has now been closed.\n        stkOpener.pop_back();\n    }\n\n    // Valid only if every opener found a matching closer.\n    return stkOpener.empty();\n}\n\nint main() {\n    string strPars = \"{[()]}\";\n\n    cout << \"String: \" << strPars << endl;\n    cout << (isValidParentheses(strPars) ? \"Valid Parentheses\" : \"Invalid Parentheses\") << endl;\n\n    return 0;\n}\n",
        python:
          'def is_valid_parentheses(strPars):\n    """Return True if every opening bracket in strPars has a matching closing\n    bracket of the same type, correctly nested.\n    """\n    opener_stack = []\n    closing_to_opening = {\')\': \'(\', \']\': \'[\', \'}\': \'{\'}\n\n    for character in strPars:\n        if character in "([{":\n            # Opening bracket: remember it, waiting to be matched later.\n            opener_stack.append(character)\n            continue\n\n        # Character is a closing bracket. If nothing is waiting to be\n        # matched, this closer is definitely invalid.\n        if not opener_stack:\n            return False\n\n        top_opener = opener_stack.pop()\n        if top_opener != closing_to_opening[character]:\n            return False\n\n    # Valid only if every opener found a matching closer.\n    return len(opener_stack) == 0\n\n\nif __name__ == "__main__":\n    strPars = "{[()]}"\n\n    print(f"String: {strPars}")\n    print("Valid Parentheses" if is_valid_parentheses(strPars) else "Invalid Parentheses")\n',
        java: "import java.util.ArrayDeque;\nimport java.util.Deque;\nimport java.util.Map;\n\npublic class Main {\n\n    // Returns true if every opening bracket in strPars has a matching closing\n    // bracket of the same type, correctly nested.\n    static boolean isValidParentheses(String strPars) {\n        Deque<Character> stkOpener = new ArrayDeque<>();\n        Map<Character, Character> closingToOpening = Map.of(\n            ')', '(',\n            ']', '[',\n            '}', '{'\n        );\n\n        for (char character : strPars.toCharArray()) {\n            if (character == '(' || character == '{' || character == '[') {\n                // Opening bracket: remember it, waiting to be matched later.\n                stkOpener.push(character);\n                continue;\n            }\n\n            // Character is a closing bracket. If nothing is waiting to be\n            // matched, this closer is definitely invalid.\n            if (stkOpener.isEmpty()) {\n                return false;\n            }\n\n            char topOpener = stkOpener.pop();\n            if (topOpener != closingToOpening.get(character)) {\n                return false;\n            }\n        }\n\n        // Valid only if every opener found a matching closer.\n        return stkOpener.isEmpty();\n    }\n\n    public static void main(String[] args) {\n        String strPars = \"{[()]}\";\n\n        System.out.println(\"String: \" + strPars);\n        System.out.println(isValidParentheses(strPars) ? \"Valid Parentheses\" : \"Invalid Parentheses\");\n    }\n}\n",
        js: '// Returns true if every opening bracket in strPars has a matching closing\n// bracket of the same type, correctly nested.\nfunction isValidParentheses(strPars) {\n    const stkOpener = [];\n    const closingToOpening = { ")": "(", "]": "[", "}": "{" };\n\n    for (const character of strPars) {\n        if (character === "(" || character === "{" || character === "[") {\n            // Opening bracket: remember it, waiting to be matched later.\n            stkOpener.push(character);\n            continue;\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        if (stkOpener.length === 0) {\n            return false;\n        }\n\n        const topOpener = stkOpener.pop();\n        if (topOpener !== closingToOpening[character]) {\n            return false;\n        }\n    }\n\n    // Valid only if every opener found a matching closer.\n    return stkOpener.length === 0;\n}\n\nconst strPars = "{[()]}";\n\nconsole.log(`String: ${strPars}`);\nconsole.log(isValidParentheses(strPars) ? "Valid Parentheses" : "Invalid Parentheses");\n',
        c: "#include <stdio.h>\n#include <string.h>\n\n#define MAX_LENGTH 1024\n\n// Returns 1 if every opening bracket in strPars has a matching closing bracket\n// of the same type, correctly nested; otherwise returns 0.\nint isValidParentheses(const char* strPars) {\n    char stkOpener[MAX_LENGTH];\n    int stackTop = -1; // index of the top element; -1 means empty\n\n    for (int i = 0; strPars[i] != '\\0'; i++) {\n        char character = strPars[i];\n\n        if (character == '(' || character == '{' || character == '[') {\n            // Opening bracket: remember it, waiting to be matched later.\n            stackTop++;\n            stkOpener[stackTop] = character;\n            continue;\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        if (stackTop == -1) {\n            return 0;\n        }\n\n        char topOpener = stkOpener[stackTop];\n        stackTop--; // pop\n\n        if (character == ')' && topOpener != '(') return 0;\n        if (character == '}' && topOpener != '{') return 0;\n        if (character == ']' && topOpener != '[') return 0;\n    }\n\n    // Valid only if every opener found a matching closer.\n    return stackTop == -1;\n}\n\nint main() {\n    const char* strPars = \"{[()]}\";\n\n    printf(\"String: %s\\n\", strPars);\n    printf(\"%s\\n\", isValidParentheses(strPars) ? \"Valid Parentheses\" : \"Invalid Parentheses\");\n\n    return 0;\n}\n",
        "c#": "using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // Returns true if every opening bracket in strPars has a matching closing\n    // bracket of the same type, correctly nested.\n    static bool IsValidParentheses(string strPars) {\n        var stkOpener = new Stack<char>();\n        var closingToOpening = new Dictionary<char, char> {\n            [')'] = '(',\n            [']'] = '[',\n            ['}'] = '{'\n        };\n\n        foreach (char character in strPars) {\n            if (character == '(' || character == '{' || character == '[') {\n                // Opening bracket: remember it, waiting to be matched later.\n                stkOpener.Push(character);\n                continue;\n            }\n\n            // Character is a closing bracket. If nothing is waiting to be\n            // matched, this closer is definitely invalid.\n            if (stkOpener.Count == 0) {\n                return false;\n            }\n\n            char topOpener = stkOpener.Pop();\n            if (topOpener != closingToOpening[character]) {\n                return false;\n            }\n        }\n\n        // Valid only if every opener found a matching closer.\n        return stkOpener.Count == 0;\n    }\n\n    static void Main() {\n        string strPars = \"{[()]}\";\n\n        Console.WriteLine($\"String: {strPars}\");\n        Console.WriteLine(IsValidParentheses(strPars) ? \"Valid Parentheses\" : \"Invalid Parentheses\");\n    }\n}\n",
        swift:
          'import Foundation\n\n// Returns true if every opening bracket in strPars has a matching closing\n// bracket of the same type, correctly nested.\nfunc isValidParentheses(_ strPars: String) -> Bool {\n    var stkOpener: [Character] = []\n    let closingToOpening: [Character: Character] = [")": "(", "]": "[", "}": "{"]\n\n    for character in strPars {\n        if character == "(" || character == "{" || character == "[" {\n            // Opening bracket: remember it, waiting to be matched later.\n            stkOpener.append(character)\n            continue\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        guard let topOpener = stkOpener.popLast() else {\n            return false\n        }\n\n        if topOpener != closingToOpening[character] {\n            return false\n        }\n    }\n\n    // Valid only if every opener found a matching closer.\n    return stkOpener.isEmpty\n}\n\nlet strPars = "{[()]}"\n\nprint("String: \\(strPars)")\nprint(isValidParentheses(strPars) ? "Valid Parentheses" : "Invalid Parentheses")\n',
        kotlin:
          "fun isValidParentheses(strPars: String): Boolean {\n    val stkOpener = ArrayDeque<Char>()\n    val closingToOpening = mapOf(')' to '(', ']' to '[', '}' to '{')\n\n    for (character in strPars) {\n        if (character == '(' || character == '{' || character == '[') {\n            // Opening bracket: remember it, waiting to be matched later.\n            stkOpener.addLast(character)\n            continue\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        if (stkOpener.isEmpty()) {\n            return false\n        }\n\n        val topOpener = stkOpener.removeLast()\n        if (topOpener != closingToOpening[character]) {\n            return false\n        }\n    }\n\n    // Valid only if every opener found a matching closer.\n    return stkOpener.isEmpty()\n}\n\nfun main() {\n    val strPars = \"{[()]}\"\n\n    println(\"String: $strPars\")\n    println(if (isValidParentheses(strPars)) \"Valid Parentheses\" else \"Invalid Parentheses\")\n}\n",
        scala:
          "object Main extends App {\n    // Returns true if every opening bracket in strPars has a matching closing\n    // bracket of the same type, correctly nested.\n    def isValidParentheses(strPars: String): Boolean = {\n        val stkOpener = scala.collection.mutable.Stack[Char]()\n        val closingToOpening = Map(')' -> '(', ']' -> '[', '}' -> '{')\n\n        for (character <- strPars) {\n            if (character == '(' || character == '{' || character == '[') {\n                // Opening bracket: remember it, waiting to be matched later.\n                stkOpener.push(character)\n            } else {\n                // Character is a closing bracket. If nothing is waiting to\n                // be matched, this closer is definitely invalid.\n                if (stkOpener.isEmpty) return false\n\n                val topOpener = stkOpener.pop()\n                if (topOpener != closingToOpening(character)) return false\n            }\n        }\n\n        // Valid only if every opener found a matching closer.\n        stkOpener.isEmpty\n    }\n\n    val strPars = \"{[()]}\"\n\n    println(s\"String: $strPars\")\n    println(if (isValidParentheses(strPars)) \"Valid Parentheses\" else \"Invalid Parentheses\")\n}\n",
        go: "package main\n\nimport \"fmt\"\n\n// isValidParentheses returns true if every opening bracket in strPars has a\n// matching closing bracket of the same type, correctly nested.\nfunc isValidParentheses(strPars string) bool {\n    stkOpener := []rune{}\n    closingToOpening := map[rune]rune{')': '(', ']': '[', '}': '{'}\n\n    for _, character := range strPars {\n        if character == '(' || character == '{' || character == '[' {\n            // Opening bracket: remember it, waiting to be matched later.\n            stkOpener = append(stkOpener, character)\n            continue\n        }\n\n        // Character is a closing bracket. If nothing is waiting to be\n        // matched, this closer is definitely invalid.\n        if len(stkOpener) == 0 {\n            return false\n        }\n\n        topOpener := stkOpener[len(stkOpener)-1]\n        stkOpener = stkOpener[:len(stkOpener)-1]\n\n        if topOpener != closingToOpening[character] {\n            return false\n        }\n    }\n\n    // Valid only if every opener found a matching closer.\n    return len(stkOpener) == 0\n}\n\nfunc main() {\n    strPars := \"{[()]}\"\n\n    fmt.Printf(\"String: %s\\n\", strPars)\n    if isValidParentheses(strPars) {\n        fmt.Println(\"Valid Parentheses\")\n    } else {\n        fmt.Println(\"Invalid Parentheses\")\n    }\n}\n",
        rust: "// Returns true if every opening bracket in strPars has a matching closing\n// bracket of the same type, correctly nested.\nfn is_valid_parentheses(strPars: &str) -> bool {\n    let mut opener_stack: Vec<char> = Vec::new();\n\n    for character in strPars.chars() {\n        match character {\n            '(' | '{' | '[' => {\n                // Opening bracket: remember it, waiting to be matched later.\n                opener_stack.push(character);\n            }\n            ')' | '}' | ']' => {\n                // Character is a closing bracket. If nothing is waiting to\n                // be matched, this closer is definitely invalid.\n                let expected_opener = match character {\n                    ')' => '(',\n                    '}' => '{',\n                    ']' => '[',\n                    _ => unreachable!(),\n                };\n\n                match opener_stack.pop() {\n                    Some(top_opener) if top_opener == expected_opener => {}\n                    _ => return false,\n                }\n            }\n            _ => {}\n        }\n    }\n\n    // Valid only if every opener found a matching closer.\n    opener_stack.is_empty()\n}\n\nfn main() {\n    let strPars = \"{[()]}\";\n\n    println!(\"String: {}\", strPars);\n    println!(\"{}\", if is_valid_parentheses(strPars) { \"Valid Parentheses\" } else { \"Invalid Parentheses\" });\n}\n",
      },
    },
    {
      name: "Min Stack",
      href: "/algorithms/stacks/min-stack",
      type: "Medium",
      related: [
        {
          name: "Valid Parentheses",
          href: "/algorithms/stacks/valid-parentheses",
        },
        {
          name: "Evaluate Reverse Polish Notation",
          href: "/algorithms/stacks/eval-rpn",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Min Stack",
        },
        {
          tag: "p",
          text: "Min Stack is a stack augmented to support retrieving the minimum element currently in the stack in O(1) time, in addition to the standard O(1) push and pop. The naive approach — scanning the whole stack to find the minimum on demand — is O(n) per query, defeating the purpose; the elegant solution tracks the running minimum incrementally as elements are pushed and popped.",
        },
        {
          tag: "p",
          text: "The standard technique uses a second, auxiliary stack that tracks the minimum value at EVERY point in the main stack's history — so popping the main stack and popping the auxiliary stack together always keeps the auxiliary stack's top correctly reflecting the minimum of whatever remains in the main stack.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Any 'design a stack that also supports O(1) getMin()' (or getMax()) interview question — the auxiliary-stack technique is the canonical solution",
            "As a stepping stone to harder problems like 'Max Stack with O(1) popMax' or evaluating expressions where the running min/max must be tracked alongside the actual computation",
            "Sliding window minimum/maximum problems sometimes use TWO Min/Max Stacks together (one for each 'half' of the window) to achieve O(1) amortised window-min queries",
            "Real-time monitoring/logging systems tracking a running minimum (or maximum) over a stream of push/pop-style events",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "A space-optimised variant only pushes onto the auxiliary stack when the new value is ≤ the current minimum (rather than on every push) — this trades a slightly more complex pop condition for better average-case space usage, while keeping the same O(1) time guarantee.",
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
            text: "Every operation — push, pop, top, and getMin — performs a fixed, constant number of stack operations regardless of how many elements are currently stored or what their values are.",
          },
          {
            tag: "ul",
            items: [
              "push: O(1) — push onto main stack, push onto auxiliary stack",
              "pop: O(1) — pop from both stacks",
              "getMin: O(1) — simply peek the top of the auxiliary stack",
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
            text: "Every operation performs the same fixed number of constant-time sub-operations regardless of the values pushed or the stack's current size — there's no value-dependent branching that changes the operation count.",
          },
          {
            tag: "ul",
            items: [
              "All four operations (push, pop, top, getMin) remain strictly O(1), regardless of stack depth or value distribution",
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
            text: "No sequence of push/pop operations or value distribution increases any operation's cost beyond a fixed constant — this is one of the cleanest examples of a data structure with genuinely uniform O(1) behaviour across all cases.",
          },
          {
            tag: "ul",
            items: [
              "All operations: O(1), identical across best, average, and worst case — there is no degenerate input for this design",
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
            text: "Storing n elements in the main stack always requires O(n) space for the data itself, plus the auxiliary minimum-tracking stack adds proportional overhead.",
          },
          {
            tag: "ul",
            items: ["Main stack: O(n)", "Auxiliary min stack (always-push variant): O(n)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "With the space-optimised variant (only pushing to the auxiliary stack when a new minimum is found), the auxiliary stack's size depends on how often new minimums occur — for randomly ordered pushes, this is typically much smaller than n.",
          },
          {
            tag: "ul",
            items: [
              "Main stack: O(n) always",
              "Optimised auxiliary stack: expected O(log n) for random insertion order (related to the expected number of left-to-right minima in a random permutation), though still O(n) in the worst case",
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
            text: "If elements are pushed in strictly decreasing order, every single push sets a new minimum, so even the optimised auxiliary stack grows to match the main stack's full size.",
          },
          {
            tag: "ul",
            items: [
              "Main stack: O(n)",
              "Auxiliary stack (worst case, strictly decreasing pushes): O(n) — every push is a new minimum",
              "Total: O(n), the standard bound regardless of which auxiliary-stack variant is used",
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
          text: "class MinStack:\n    stackMain ← empty stack\n    stackMinTracking ← empty stack\n\n    function push(value):\n        push(stackMain, value)\n        if stackMinTracking is empty or value <= top(stackMinTracking):\n            push(stackMinTracking, value)\n        else:\n            push(stackMinTracking, top(stackMinTracking))   // duplicate current min\n\n    function pop():\n        pop(stackMain)\n        pop(stackMinTracking)\n\n    function top():\n        return top(stackMain)\n\n    function getMin():\n        return top(stackMinTracking)",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain two stacks in perfect lockstep: stackMain holds the actual data, and stackMinTracking holds, at every position, what the minimum of the main stack was AT THE TIME that position's element was pushed.",
            "On push: always push the new value onto stackMain. For stackMinTracking, push the new value if it's a new minimum (≤ the current top of stackMinTracking), otherwise push a DUPLICATE of the current minimum — this keeps both stacks exactly the same height at all times.",
            "On pop: pop from both stacks simultaneously — since they're always the same height, this correctly 'rewinds' the minimum tracking back to whatever it was before the popped element was pushed.",
            "getMin simply peeks the top of stackMinTracking, which by construction always holds the current minimum of everything still in stackMain.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Invariant: at every point, stackMinTracking.top() equals the minimum value among all elements currently in stackMain. This holds by induction on the sequence of operations: initially (both stacks empty) it holds vacuously. On push, the new stackMinTracking top is set to min(new value, previous stackMinTracking top) — exactly the new overall minimum after adding the new value. On pop, since both stacks are popped together, stackMinTracking's new top correctly reverts to whatever the minimum was immediately before the just-removed element was pushed — which is, by the same invariant applied one step earlier, exactly the correct minimum of the now-smaller stackMain.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\n// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nstruct MinStack {\n    vector<int> stackMain;\n    vector<int> stackMinTracking;\n\n    void push(int value) {\n        stackMain.push_back(value);\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        if (stackMinTracking.empty() || value <= stackMinTracking.back()) {\n            stackMinTracking.push_back(value);\n        } else {\n            stackMinTracking.push_back(stackMinTracking.back());\n        }\n    }\n\n    void pop() {\n        if (stackMain.empty()) return;\n        stackMain.pop_back();\n        stackMinTracking.pop_back();\n    }\n\n    int top() {\n        if (stackMain.empty()) return -1; // sentinel meaning "empty"\n        return stackMain.back();\n    }\n\n    int getMin() {\n        if (stackMinTracking.empty()) return -1; // sentinel meaning "empty"\n        return stackMinTracking.back();\n    }\n};\n\nvoid printState(MinStack& stack) {\n    cout << "Top: " << stack.top() << ", Min: " << stack.getMin() << endl;\n}\n\nint main() {\n    MinStack stack;\n\n    stack.push(5);\n    stack.push(2);\n    stack.push(8);\n    stack.push(1);\n    stack.push(4);\n    printState(stack); // Top: 4, Min: 1\n\n    stack.pop(); // removes 4\n    printState(stack); // Top: 1, Min: 1\n\n    stack.pop(); // removes 1\n    printState(stack); // Top: 8, Min: 2\n\n    return 0;\n}\n',
        python:
          'class MinStack:\n    """A stack that also supports retrieving its minimum element in O(1),\n    achieved by maintaining a second stack that tracks the running minimum\n    in lockstep with the main stack.\n    """\n\n    def __init__(self):\n        self.main_stack = []\n        self.min_tracking_stack = []\n\n    def push(self, value):\n        self.main_stack.append(value)\n\n        # Keep min_tracking_stack the same height as main_stack: push the\n        # new running minimum (which may be a duplicate of the previous one).\n        if not self.min_tracking_stack or value <= self.min_tracking_stack[-1]:\n            self.min_tracking_stack.append(value)\n        else:\n            self.min_tracking_stack.append(self.min_tracking_stack[-1])\n\n    def pop(self):\n        if not self.main_stack:\n            return\n        self.main_stack.pop()\n        self.min_tracking_stack.pop()\n\n    def top(self):\n        if not self.main_stack:\n            return -1  # sentinel meaning "empty"\n        return self.main_stack[-1]\n\n    def get_min(self):\n        if not self.min_tracking_stack:\n            return -1  # sentinel meaning "empty"\n        return self.min_tracking_stack[-1]\n\n\ndef print_state(stack):\n    print(f"Top: {stack.top()}, Min: {stack.get_min()}")\n\n\nif __name__ == "__main__":\n    stack = MinStack()\n\n    stack.push(5)\n    stack.push(2)\n    stack.push(8)\n    stack.push(1)\n    stack.push(4)\n    print_state(stack)  # Top: 4, Min: 1\n\n    stack.pop()  # removes 4\n    print_state(stack)  # Top: 1, Min: 1\n\n    stack.pop()  # removes 1\n    print_state(stack)  # Top: 8, Min: 2\n',
        java: 'import java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class Main {\n\n    // A stack that also supports retrieving its minimum element in O(1),\n    // achieved by maintaining a second stack that tracks the running\n    // minimum in lockstep with the main stack.\n    static class MinStack {\n        private final Deque<Integer> stackMain = new ArrayDeque<>();\n        private final Deque<Integer> stackMinTracking = new ArrayDeque<>();\n\n        void push(int value) {\n            stackMain.push(value);\n\n            // Keep stackMinTracking the same height as stackMain: push the\n            // new running minimum (which may be a duplicate of the previous one).\n            if (stackMinTracking.isEmpty() || value <= stackMinTracking.peek()) {\n                stackMinTracking.push(value);\n            } else {\n                stackMinTracking.push(stackMinTracking.peek());\n            }\n        }\n\n        void pop() {\n            if (stackMain.isEmpty()) return;\n            stackMain.pop();\n            stackMinTracking.pop();\n        }\n\n        int top() {\n            if (stackMain.isEmpty()) return -1; // sentinel meaning "empty"\n            return stackMain.peek();\n        }\n\n        int getMin() {\n            if (stackMinTracking.isEmpty()) return -1; // sentinel meaning "empty"\n            return stackMinTracking.peek();\n        }\n    }\n\n    static void printState(MinStack stack) {\n        System.out.println("Top: " + stack.top() + ", Min: " + stack.getMin());\n    }\n\n    public static void main(String[] args) {\n        MinStack stack = new MinStack();\n\n        stack.push(5);\n        stack.push(2);\n        stack.push(8);\n        stack.push(1);\n        stack.push(4);\n        printState(stack); // Top: 4, Min: 1\n\n        stack.pop(); // removes 4\n        printState(stack); // Top: 1, Min: 1\n\n        stack.pop(); // removes 1\n        printState(stack); // Top: 8, Min: 2\n    }\n}\n',
        js: '// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nclass MinStack {\n    constructor() {\n        this.stackMain = [];\n        this.stackMinTracking = [];\n    }\n\n    push(value) {\n        this.stackMain.push(value);\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        if (this.stackMinTracking.length === 0 || value <= this.stackMinTracking[this.stackMinTracking.length - 1]) {\n            this.stackMinTracking.push(value);\n        } else {\n            this.stackMinTracking.push(this.stackMinTracking[this.stackMinTracking.length - 1]);\n        }\n    }\n\n    pop() {\n        if (this.stackMain.length === 0) return;\n        this.stackMain.pop();\n        this.stackMinTracking.pop();\n    }\n\n    top() {\n        if (this.stackMain.length === 0) return -1; // sentinel meaning "empty"\n        return this.stackMain[this.stackMain.length - 1];\n    }\n\n    getMin() {\n        if (this.stackMinTracking.length === 0) return -1; // sentinel meaning "empty"\n        return this.stackMinTracking[this.stackMinTracking.length - 1];\n    }\n}\n\nfunction printState(stack) {\n    console.log(`Top: ${stack.top()}, Min: ${stack.getMin()}`);\n}\n\nconst stack = new MinStack();\n\nstack.push(5);\nstack.push(2);\nstack.push(8);\nstack.push(1);\nstack.push(4);\nprintState(stack); // Top: 4, Min: 1\n\nstack.pop(); // removes 4\nprintState(stack); // Top: 1, Min: 1\n\nstack.pop(); // removes 1\nprintState(stack); // Top: 8, Min: 2\n',
        c: '#include <stdio.h>\n\n#define MAX_CAPACITY 1024\n\n// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\ntypedef struct {\n    int stackMain[MAX_CAPACITY];\n    int stackMinTracking[MAX_CAPACITY];\n    int size;\n} MinStack;\n\nvoid initMinStack(MinStack* stack) {\n    stack->size = 0;\n}\n\nvoid minStackPush(MinStack* stack, int value) {\n    stack->stackMain[stack->size] = value;\n\n    // Keep stackMinTracking the same height as stackMain: push the new\n    // running minimum (which may be a duplicate of the previous one).\n    if (stack->size == 0 || value <= stack->stackMinTracking[stack->size - 1]) {\n        stack->stackMinTracking[stack->size] = value;\n    } else {\n        stack->stackMinTracking[stack->size] = stack->stackMinTracking[stack->size - 1];\n    }\n\n    stack->size++;\n}\n\nvoid minStackPop(MinStack* stack) {\n    if (stack->size == 0) return;\n    stack->size--;\n}\n\nint minStackTop(MinStack* stack) {\n    if (stack->size == 0) return -1; // sentinel meaning "empty"\n    return stack->stackMain[stack->size - 1];\n}\n\nint minStackGetMin(MinStack* stack) {\n    if (stack->size == 0) return -1; // sentinel meaning "empty"\n    return stack->stackMinTracking[stack->size - 1];\n}\n\nvoid printState(MinStack* stack) {\n    printf("Top: %d, Min: %d\\n", minStackTop(stack), minStackGetMin(stack));\n}\n\nint main() {\n    MinStack stack;\n    initMinStack(&stack);\n\n    minStackPush(&stack, 5);\n    minStackPush(&stack, 2);\n    minStackPush(&stack, 8);\n    minStackPush(&stack, 1);\n    minStackPush(&stack, 4);\n    printState(&stack); // Top: 4, Min: 1\n\n    minStackPop(&stack); // removes 4\n    printState(&stack); // Top: 1, Min: 1\n\n    minStackPop(&stack); // removes 1\n    printState(&stack); // Top: 8, Min: 2\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\n// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nclass MinStack {\n    private readonly Stack<int> stackMain = new();\n    private readonly Stack<int> stackMinTracking = new();\n\n    public void Push(int value) {\n        stackMain.Push(value);\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        if (stackMinTracking.Count == 0 || value <= stackMinTracking.Peek()) {\n            stackMinTracking.Push(value);\n        } else {\n            stackMinTracking.Push(stackMinTracking.Peek());\n        }\n    }\n\n    public void Pop() {\n        if (stackMain.Count == 0) return;\n        stackMain.Pop();\n        stackMinTracking.Pop();\n    }\n\n    public int Top() {\n        if (stackMain.Count == 0) return -1; // sentinel meaning "empty"\n        return stackMain.Peek();\n    }\n\n    public int GetMin() {\n        if (stackMinTracking.Count == 0) return -1; // sentinel meaning "empty"\n        return stackMinTracking.Peek();\n    }\n}\n\nclass Program {\n    static void PrintState(MinStack stack) {\n        Console.WriteLine($"Top: {stack.Top()}, Min: {stack.GetMin()}");\n    }\n\n    static void Main() {\n        var stack = new MinStack();\n\n        stack.Push(5);\n        stack.Push(2);\n        stack.Push(8);\n        stack.Push(1);\n        stack.Push(4);\n        PrintState(stack); // Top: 4, Min: 1\n\n        stack.Pop(); // removes 4\n        PrintState(stack); // Top: 1, Min: 1\n\n        stack.Pop(); // removes 1\n        PrintState(stack); // Top: 8, Min: 2\n    }\n}\n',
        swift:
          'import Foundation\n\n// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nfinal class MinStack {\n    private var stackMain: [Int] = []\n    private var stackMinTracking: [Int] = []\n\n    func push(_ value: Int) {\n        stackMain.append(value)\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        if let currentMin = stackMinTracking.last, value > currentMin {\n            stackMinTracking.append(currentMin)\n        } else {\n            stackMinTracking.append(value)\n        }\n    }\n\n    func pop() {\n        guard !stackMain.isEmpty else { return }\n        stackMain.removeLast()\n        stackMinTracking.removeLast()\n    }\n\n    func top() -> Int {\n        return stackMain.last ?? -1 // sentinel meaning "empty"\n    }\n\n    func getMin() -> Int {\n        return stackMinTracking.last ?? -1 // sentinel meaning "empty"\n    }\n}\n\nfunc printState(_ stack: MinStack) {\n    print("Top: \\(stack.top()), Min: \\(stack.getMin())")\n}\n\nlet stack = MinStack()\n\nstack.push(5)\nstack.push(2)\nstack.push(8)\nstack.push(1)\nstack.push(4)\nprintState(stack) // Top: 4, Min: 1\n\nstack.pop() // removes 4\nprintState(stack) // Top: 1, Min: 1\n\nstack.pop() // removes 1\nprintState(stack) // Top: 8, Min: 2\n',
        kotlin:
          '// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nclass MinStack {\n    private val stackMain = ArrayDeque<Int>()\n    private val stackMinTracking = ArrayDeque<Int>()\n\n    fun push(value: Int) {\n        stackMain.addLast(value)\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        val currentMin = stackMinTracking.lastOrNull()\n        if (currentMin == null || value <= currentMin) {\n            stackMinTracking.addLast(value)\n        } else {\n            stackMinTracking.addLast(currentMin)\n        }\n    }\n\n    fun pop() {\n        if (stackMain.isEmpty()) return\n        stackMain.removeLast()\n        stackMinTracking.removeLast()\n    }\n\n    fun top(): Int = stackMain.lastOrNull() ?: -1 // sentinel meaning "empty"\n\n    fun getMin(): Int = stackMinTracking.lastOrNull() ?: -1 // sentinel meaning "empty"\n}\n\nfun printState(stack: MinStack) {\n    println("Top: ${stack.top()}, Min: ${stack.getMin()}")\n}\n\nfun main() {\n    val stack = MinStack()\n\n    stack.push(5)\n    stack.push(2)\n    stack.push(8)\n    stack.push(1)\n    stack.push(4)\n    printState(stack) // Top: 4, Min: 1\n\n    stack.pop() // removes 4\n    printState(stack) // Top: 1, Min: 1\n\n    stack.pop() // removes 1\n    printState(stack) // Top: 8, Min: 2\n}\n',
        scala:
          'import scala.collection.mutable\n\n// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nclass MinStack {\n    private val stackMain = mutable.Stack[Int]()\n    private val stackMinTracking = mutable.Stack[Int]()\n\n    def push(value: Int): Unit = {\n        stackMain.push(value)\n\n        // Keep stackMinTracking the same height as stackMain: push the new\n        // running minimum (which may be a duplicate of the previous one).\n        if (stackMinTracking.isEmpty || value <= stackMinTracking.top) {\n            stackMinTracking.push(value)\n        } else {\n            stackMinTracking.push(stackMinTracking.top)\n        }\n    }\n\n    def pop(): Unit = {\n        if (stackMain.isEmpty) return\n        stackMain.pop()\n        stackMinTracking.pop()\n    }\n\n    def top(): Int = if (stackMain.isEmpty) -1 else stackMain.top // -1: "empty"\n\n    def getMin(): Int = if (stackMinTracking.isEmpty) -1 else stackMinTracking.top // -1: "empty"\n}\n\nobject Main extends App {\n    def printState(stack: MinStack): Unit = {\n        println(s"Top: ${stack.top()}, Min: ${stack.getMin()}")\n    }\n\n    val stack = new MinStack()\n\n    stack.push(5)\n    stack.push(2)\n    stack.push(8)\n    stack.push(1)\n    stack.push(4)\n    printState(stack) // Top: 4, Min: 1\n\n    stack.pop() // removes 4\n    printState(stack) // Top: 1, Min: 1\n\n    stack.pop() // removes 1\n    printState(stack) // Top: 8, Min: 2\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// MinStack is a stack that also supports retrieving its minimum element in\n// O(1), achieved by maintaining a second stack that tracks the running\n// minimum in lockstep with the main stack.\ntype MinStack struct {\n    stackMain         []int\n    stackMinTracking  []int\n}\n\nfunc newMinStack() *MinStack {\n    return &MinStack{stackMain: []int{}, stackMinTracking: []int{}}\n}\n\nfunc (stack *MinStack) Push(value int) {\n    stack.stackMain = append(stack.stackMain, value)\n\n    // Keep stackMinTracking the same height as stackMain: push the new\n    // running minimum (which may be a duplicate of the previous one).\n    if len(stack.stackMinTracking) == 0 || value <= stack.stackMinTracking[len(stack.stackMinTracking)-1] {\n        stack.stackMinTracking = append(stack.stackMinTracking, value)\n    } else {\n        currentMin := stack.stackMinTracking[len(stack.stackMinTracking)-1]\n        stack.stackMinTracking = append(stack.stackMinTracking, currentMin)\n    }\n}\n\nfunc (stack *MinStack) Pop() {\n    if len(stack.stackMain) == 0 {\n        return\n    }\n    stack.stackMain = stack.stackMain[:len(stack.stackMain)-1]\n    stack.stackMinTracking = stack.stackMinTracking[:len(stack.stackMinTracking)-1]\n}\n\nfunc (stack *MinStack) Top() int {\n    if len(stack.stackMain) == 0 {\n        return -1 // sentinel meaning "empty"\n    }\n    return stack.stackMain[len(stack.stackMain)-1]\n}\n\nfunc (stack *MinStack) GetMin() int {\n    if len(stack.stackMinTracking) == 0 {\n        return -1 // sentinel meaning "empty"\n    }\n    return stack.stackMinTracking[len(stack.stackMinTracking)-1]\n}\n\nfunc printState(stack *MinStack) {\n    fmt.Printf("Top: %d, Min: %d\\n", stack.Top(), stack.GetMin())\n}\n\nfunc main() {\n    stack := newMinStack()\n\n    stack.Push(5)\n    stack.Push(2)\n    stack.Push(8)\n    stack.Push(1)\n    stack.Push(4)\n    printState(stack) // Top: 4, Min: 1\n\n    stack.Pop() // removes 4\n    printState(stack) // Top: 1, Min: 1\n\n    stack.Pop() // removes 1\n    printState(stack) // Top: 8, Min: 2\n}\n',
        rust: '// A stack that also supports retrieving its minimum element in O(1),\n// achieved by maintaining a second stack that tracks the running minimum\n// in lockstep with the main stack.\nstruct MinStack {\n    main_stack: Vec<i32>,\n    min_tracking_stack: Vec<i32>,\n}\n\nimpl MinStack {\n    fn new() -> Self {\n        MinStack { main_stack: Vec::new(), min_tracking_stack: Vec::new() }\n    }\n\n    fn push(&mut self, value: i32) {\n        self.main_stack.push(value);\n\n        // Keep min_tracking_stack the same height as main_stack: push the\n        // new running minimum (which may be a duplicate of the previous one).\n        let new_min = match self.min_tracking_stack.last() {\n            Some(&current_min) if current_min < value => current_min,\n            _ => value,\n        };\n        self.min_tracking_stack.push(new_min);\n    }\n\n    fn pop(&mut self) {\n        if self.main_stack.is_empty() {\n            return;\n        }\n        self.main_stack.pop();\n        self.min_tracking_stack.pop();\n    }\n\n    fn top(&self) -> i32 {\n        *self.main_stack.last().unwrap_or(&-1) // sentinel meaning "empty"\n    }\n\n    fn get_min(&self) -> i32 {\n        *self.min_tracking_stack.last().unwrap_or(&-1) // sentinel meaning "empty"\n    }\n}\n\nfn print_state(stack: &MinStack) {\n    println!("Top: {}, Min: {}", stack.top(), stack.get_min());\n}\n\nfn main() {\n    let mut stack = MinStack::new();\n\n    stack.push(5);\n    stack.push(2);\n    stack.push(8);\n    stack.push(1);\n    stack.push(4);\n    print_state(&stack); // Top: 4, Min: 1\n\n    stack.pop(); // removes 4\n    print_state(&stack); // Top: 1, Min: 1\n\n    stack.pop(); // removes 1\n    print_state(&stack); // Top: 8, Min: 2\n}\n',
      },
    },
    {
      name: "Evaluate Reverse Polish Notation",
      href: "/algorithms/stacks/eval-rpn",
      type: "Medium",
      about: [
        {
          tag: "h1",
          text: "Evaluate Reverse Polish Notation",
        },
        {
          tag: "p",
          text: "In everyday math we write '(2 + 1) * 3' and rely on parentheses and precedence rules to know what happens first. Reverse Polish Notation (postfix notation) flips that around: you write '2 1 + 3 *'—operands come first, and the operator immediately follows the two numbers it acts on. No parentheses are ever needed.",
        },
        {
          tag: "p",
          text: "A stack makes evaluating postfix expressions effortless. Every time you see a number, push it onto the stack. Every time you see an operator (+, -, *, /), pop the top two numbers—remembering that the first popped value is the RIGHT operand—compute the result, and push it right back onto the stack.",
        },
        {
          tag: "h2",
          text: "Why it matters in real systems",
        },
        {
          tag: "ul",
          items: [
            "Stack-based virtual machines (JVM bytecode, WebAssembly, Python's CPython VM) evaluate expressions in postfix order.",
            "Eliminates ambiguity from operator precedence and nested parentheses in a single linear pass.",
            "Watch operand order on subtraction and division: pop b first, then a, and compute a - b or a / b.",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "Always pop the right operand (b) before the left operand (a) for non-commutative operators like '-' and '/'.",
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
            text: "Every token in the expression must be read once to evaluate the final result.",
          },
          {
            tag: "ul",
            items: [
              "Each number triggers 1 O(1) push",
              "Each operator triggers 2 O(1) pops, 1 O(1) arithmetic op, and 1 O(1) push",
              "Total work is strictly Θ(n)",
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
            text: "A valid RPN expression of n tokens has (n + 1) / 2 operands and (n − 1) / 2 operators, each handled in O(1) time.",
          },
          {
            tag: "ul",
            items: [
              "Single left-to-right pass over all n tokens",
              "Every stack operation is O(1) → O(n) total",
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
            text: "Even deeply nested expressions (all operands first, all operators at the end) perform the exact same O(1) work per token.",
          },
          {
            tag: "ul",
            items: ["No backtracking or precedence re-scanning required", "Worst-case time: O(n)"],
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
            text: "When operators appear immediately after every pair of operands (e.g., 1 2 + 3 + 4 +), the stack depth never exceeds 2.",
          },
          {
            tag: "ul",
            items: [
              "Stack oscillates between size 1 and size 2",
              "O(1) peak auxiliary memory for left-associative chains",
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
            text: "For general balanced expression trees, the stack holds pending operands proportional to the active nesting depth, bounded by O(n).",
          },
          {
            tag: "ul",
            items: [
              "Each operand occupies one integer slot on the stack",
              "Auxiliary space grows linearly with pending operands: O(n)",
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
            text: "If all (n + 1) / 2 numeric operands appear before all (n − 1) / 2 operators (right-heavy tree), every operand sits on the stack simultaneously.",
          },
          {
            tag: "ul",
            items: ["Peak stack size: (n + 1) / 2 elements", "Worst-case auxiliary space: O(n)"],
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
          text: "In Reverse Polish (postfix) Notation, every operator immediately follows its two operands. A single stack naturally stores pending operands in LIFO order so the two most recent values are always ready when an operator arrives.",
        },
        {
          tag: "code",
          language: "text",
          text: 'function evalRPN(tokens):\n    stack ← empty stack\n\n    for token in tokens:\n        if token is one of {"+", "-", "*", "/"}:\n            b ← stack.pop()                  // right-hand operand popped FIRST\n            a ← stack.pop()                  // left-hand operand popped SECOND\n            result ← apply(a, token, b)      // division truncates toward zero\n            stack.push(result)\n        else:\n            stack.push(parseInt(token))\n\n    return stack.top()',
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Create an empty operand stack and scan tokens strictly from left to right.",
            'Whenever token is an integer literal (including negative numbers like "-11"), parse it and push it onto the stack.',
            "Whenever token is a binary operator (+, -, *, /), pop the top element as the RIGHT operand b, then pop the next element as the LEFT operand a.",
            "Preserve operand order carefully: non-commutative operators compute a − b and trunc(a / b), NEVER b − a or b / a.",
            "Push the computed result back onto the stack so outer expressions can consume it as an operand.",
            "Once all tokens are processed, a valid RPN expression leaves exactly one value on the stack — return it.",
          ],
        },
        {
          tag: "h2",
          text: "Worked trace",
        },
        {
          tag: "p",
          text: 'Trace tokens = ["2", "1", "+", "3", "*"]. Push 2 → [2]. Push 1 → [2, 1]. See "+": pop b=1, a=2, push 2+1=3 → [3]. Push 3 → [3, 3]. See "*": pop b=3, a=3, push 3*3=9 → [9]. Loop ends and returns 9, matching (2 + 1) * 3 without needing parentheses or precedence tables.',
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint evalRPN(const vector<string>& arrTokens) {\n    stack<int> stk;\n    for (int i = 0; i < (int)arrTokens.size(); i++) {\n        string token = arrTokens[i];\n        if (token == "+" || token == "-" || token == "*" || token == "/") {\n            int b = stk.top(); stk.pop();\n            int a = stk.top(); stk.pop();\n            if (token == "+") stk.push(a + b);\n            else if (token == "-") stk.push(a - b);\n            else if (token == "*") stk.push(a * b);\n            else stk.push(a / b);\n        } else {\n            stk.push(stoi(token));\n        }\n    }\n    return stk.top();\n}\n\nint main() {\n    vector<string> arrTokens = {"2", "1", "+", "3", "*"};\n    cout << "Result: " << evalRPN(arrTokens) << endl;\n    return 0;\n}',
        python:
          'def eval_rpn(arrTokens: list[str]) -> int:\n    stk = []\n    for t in arrTokens:\n        if t in {"+", "-", "*", "/"}:\n            b, a = stk.pop(), stk.pop()\n            if t == "+": stk.append(a + b)\n            elif t == "-": stk.append(a - b)\n            elif t == "*": stk.append(a * b)\n            else: stk.append(int(a / b))\n        else:\n            stk.append(int(t))\n    return stk[-1]\n\nprint("Result:", eval_rpn(["2", "1", "+", "3", "*"]))',
        java: 'import java.util.*;\n\npublic class EvalRPN {\n    public static int evalRPN(String[] arrTokens) {\n        Deque<Integer> stk = new ArrayDeque<>();\n        for (String t : arrTokens) {\n            if ("+-*/".contains(t) && t.length() == 1) {\n                int b = stk.pop(), a = stk.pop();\n                if (t.equals("+")) stk.push(a + b);\n                else if (t.equals("-")) stk.push(a - b);\n                else if (t.equals("*")) stk.push(a * b);\n                else stk.push(a / b);\n            } else {\n                stk.push(Integer.parseInt(t));\n            }\n        }\n        return stk.pop();\n    }\n    public static void main(String[] args) {\n        System.out.println("Result: " + evalRPN(new String[]{"2", "1", "+", "3", "*"}));\n    }\n}',
        js: 'function evalRPN(arrTokens) {\n  const stk = [];\n  for (const t of arrTokens) {\n    if (t === "+" || t === "-" || t === "*" || t === "/") {\n      const b = stk.pop(), a = stk.pop();\n      if (t === "+") stk.push(a + b);\n      else if (t === "-") stk.push(a - b);\n      else if (t === "*") stk.push(a * b);\n      else stk.push(Math.trunc(a / b));\n    } else {\n      stk.push(Number(t));\n    }\n  }\n  return stk[0];\n}\n\nconsole.log("Result:", evalRPN(["2", "1", "+", "3", "*"]));',
        c: "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint evalRPN(const char *arrTokens[], int n) {\n    int stk[256], top = 0;\n    for (int i = 0; i < n; i++) {\n        const char *t = arrTokens[i];\n        if (strlen(t) == 1 && (t[0] == '+' || t[0] == '-' || t[0] == '*' || t[0] == '/')) {\n            int b = stk[--top], a = stk[--top];\n            if (t[0] == '+') stk[top++] = a + b;\n            else if (t[0] == '-') stk[top++] = a - b;\n            else if (t[0] == '*') stk[top++] = a * b;\n            else stk[top++] = a / b;\n        } else {\n            stk[top++] = atoi(t);\n        }\n    }\n    return stk[0];\n}\n\nint main(void) {\n    const char *arrTokens[] = {\"2\", \"1\", \"+\", \"3\", \"*\"};\n    printf(\"Result: %d\\n\", evalRPN(arrTokens, 5));\n    return 0;\n}",
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Solution {\n    static int EvalRPN(string[] arrTokens) {\n        var stk = new Stack<int>();\n        foreach (var t in arrTokens) {\n            if (t is "+" or "-" or "*" or "/") {\n                int b = stk.Pop(), a = stk.Pop();\n                stk.Push(t switch { "+" => a + b, "-" => a - b, "*" => a * b, _ => a / b });\n            } else stk.Push(int.Parse(t));\n        }\n        return stk.Pop();\n    }\n    static void Main() => Console.WriteLine("Result: " + EvalRPN(new[]{"2","1","+","3","*"}));\n}',
        go: 'package main\n\nimport (\n    "fmt"\n    "strconv"\n)\n\nfunc evalRPN(arrTokens []string) int {\n    stk := []int{}\n    for _, t := range arrTokens {\n        switch t {\n        case "+", "-", "*", "/":\n            b, a := stk[len(stk)-1], stk[len(stk)-2]\n            stk = stk[:len(stk)-2]\n            if t == "+" { stk = append(stk, a+b) } else if t == "-" { stk = append(stk, a-b) } else if t == "*" { stk = append(stk, a*b) } else { stk = append(stk, a/b) }\n        default:\n            v, _ := strconv.Atoi(t)\n            stk = append(stk, v)\n        }\n    }\n    return stk[0]\n}\n\nfunc main() { fmt.Println("Result:", evalRPN([]string{"2", "1", "+", "3", "*"})) }',
        rust: 'fn eval_rpn(arrTokens: &[&str]) -> i32 {\n    let mut stk: Vec<i32> = Vec::new();\n    for &t in arrTokens {\n        match t {\n            "+" | "-" | "*" | "/" => {\n                let b = stk.pop().unwrap();\n                let a = stk.pop().unwrap();\n                stk.push(match t { "+" => a + b, "-" => a - b, "*" => a * b, _ => a / b });\n            }\n            _ => stk.push(t.parse().unwrap()),\n        }\n    }\n    stk[0]\n}\n\nfn main() { println!("Result: {}", eval_rpn(&["2", "1", "+", "3", "*"])); }',
        swift:
          'func evalRPN(_ arrTokens: [String]) -> Int {\n    var stk: [Int] = []\n    for t in arrTokens {\n        if ["+", "-", "*", "/"].contains(t) {\n            let b = stk.removeLast(), a = stk.removeLast()\n            switch t {\n            case "+": stk.append(a + b)\n            case "-": stk.append(a - b)\n            case "*": stk.append(a * b)\n            default: stk.append(a / b)\n            }\n        } else { stk.append(Int(t)!) }\n    }\n    return stk[0]\n}\n\nprint("Result:", evalRPN(["2", "1", "+", "3", "*"]))',
        kotlin:
          'fun evalRPN(arrTokens: Array<String>): Int {\n    val stk = ArrayDeque<Int>()\n    for (t in arrTokens) {\n        when (t) {\n            "+", "-", "*", "/" -> {\n                val b = stk.removeLast(); val a = stk.removeLast()\n                stk.addLast(when (t) { "+" -> a + b; "-" -> a - b; "*" -> a * b; else -> a / b })\n            }\n            else -> stk.addLast(t.toInt())\n        }\n    }\n    return stk.last()\n}\n\nfun main() = println("Result: ${evalRPN(arrayOf("2", "1", "+", "3", "*"))}")',
        scala:
          'import scala.collection.mutable.ArrayDeque\n\nobject Main extends App {\n  def evalRPN(arrTokens: Array[String]): Int = {\n    val stk = ArrayDeque[Int]()\n    for (t <- arrTokens) {\n      t match {\n        case "+" | "-" | "*" | "/" =>\n          val b = stk.removeLast(); val a = stk.removeLast()\n          stk.append(t match { case "+" => a + b; case "-" => a - b; case "*" => a * b; case _ => a / b })\n        case _ => stk.append(t.toInt)\n      }\n    }\n    stk.last\n  }\n  println("Result: " + evalRPN(Array("2", "1", "+", "3", "*")))\n}',
      },
      related: [
        {
          name: "Valid Parentheses",
          href: "/algorithms/stacks/valid-parentheses",
        },
        {
          name: "Min Stack",
          href: "/algorithms/stacks/min-stack",
        },
        {
          name: "Tree Traversals",
          href: "/algorithms/trees/traversals",
        },
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
      ],
    },
    {
      name: "Next Greater Element",
      href: "/algorithms/stacks/next-greater",
      type: "Medium",
      related: [
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
        {
          name: "Largest Rectangle in Histogram",
          href: "/algorithms/stacks/histogram",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Min Stack",
          href: "/algorithms/stacks/min-stack",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Next Greater Element",
        },
        {
          tag: "p",
          text: "For every element in an array, the Next Greater Element problem asks: what is the first element to its right that is strictly greater than it (or -1/none if no such element exists)? The naive brute-force approach checks every later element for every position, costing O(n²) — a monotonic stack solves it in a single O(n) pass.",
        },
        {
          tag: "p",
          text: "The key insight: process elements left to right, maintaining a stack of indices whose 'next greater element' hasn't been found yet. When a new element arrives that's larger than the stack's top, it IS the next-greater-element for every index it pops off the stack — because those popped elements were all waiting for exactly this: the first larger value to their right.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Any 'for each element, find the next/previous greater/smaller element' phrasing — this is the single strongest pattern-recognition signal for a monotonic stack",
            "Daily Temperatures (find how many days until a warmer temperature) is the exact same algorithm with indices instead of values",
            "Stock span problems (how many consecutive previous days had a price ≤ today's) use the mirror-image pattern (previous smaller/greater, scanning left to right but looking backward)",
            "As the conceptual foundation before Largest Rectangle in Histogram, which is itself built from two Next-Greater/Smaller-style passes",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The monotonic stack here is decreasing from bottom to top — it only ever holds elements for which a 'next greater' hasn't been found yet, and the moment a bigger element shows up, it resolves (pops) every smaller element still waiting.",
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
            text: "Every element must be pushed onto the stack at least once to be considered — there's no shortcut even for the most favourable arrangement, since the algorithm must still confirm each element's next-greater status.",
          },
          {
            tag: "ul",
            items: [
              "n elements, each pushed exactly once: O(n)",
              "Best case still requires the full pass to correctly resolve every element",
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
            text: "This is the key amortised-analysis argument: although there's a nested-looking while-loop inside the main for-loop (popping elements off the stack), every single element is pushed exactly once and popped at most once across the ENTIRE algorithm, regardless of how the pops are distributed across iterations.",
          },
          {
            tag: "ul",
            items: [
              "Total pushes across the whole algorithm: exactly n (one per element)",
              "Total pops across the whole algorithm: at most n (an element can't be popped more than once, since once popped it's never pushed again)",
              "Combined: O(n) + O(n) = O(n), not O(n²) — despite the inner while-loop's appearance",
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
            text: "Even in the input that causes the MOST popping in a single iteration (e.g. a strictly decreasing sequence followed by one large value, which pops everything at once), the total work across the whole algorithm is still bounded by the same amortised argument.",
          },
          {
            tag: "ul",
            items: [
              "A single iteration CAN pop up to O(n) elements (e.g. processing the large final element in a mostly-decreasing array), but this is still accounted for within the total budget of n pushes and n pops across the whole run",
              "Worst case: O(n), identical to best/average — this is the defining characteristic of amortised analysis for monotonic stacks",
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
            text: "If the array is in strictly DECREASING order, every new element immediately becomes the new stack top without ever popping anything, but the stack itself still grows to hold all n elements by the end (with no next-greater found for any of them).",
          },
          {
            tag: "ul",
            items: [
              "This scenario actually maximises stack size, not minimises it — true best-case space (minimal stack depth) occurs for a strictly INCREASING array, where every new element immediately resolves and pops the previous one, keeping the stack at depth 1: O(1)",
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
            text: "The output array (storing the next-greater result for every position) always requires O(n) space regardless of input order, and the stack itself can grow up to O(n) depending on the specific arrangement.",
          },
          {
            tag: "ul",
            items: [
              "Output array: O(n), always required",
              "Stack: up to O(n), depending on how many elements remain unresolved at any point during the scan",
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
            text: "A strictly decreasing array (before any final large value, if any) causes every element to be pushed without being popped, growing the stack to its maximum possible size.",
          },
          {
            tag: "ul",
            items: [
              "Stack: up to O(n) in the worst case (e.g. an entirely strictly-decreasing array, where nothing ever gets resolved)",
              "Output array: O(n)",
              "Total: O(n)",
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
          text: "function nextGreaterElement(nums):\n    n ← length(nums)\n    result ← array of size n, filled with −1\n    stackPendingIndex ← empty stack            // stores INDICES, not values\n\n    for i from 0 to n − 1:\n        while stackPendingIndex is not empty and nums[top(stackPendingIndex)] < nums[i]:\n            resolvedIndex ← pop(stackPendingIndex)\n            result[resolvedIndex] ← nums[i]     // nums[i] is the next greater element for resolvedIndex\n\n        push(stackPendingIndex, i)\n\n    return result                               // any index left on the stack has no next greater element",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a stack of INDICES (not values), representing elements that are still 'waiting' for their next-greater-element to appear.",
            "For each new element nums[i], check if it's larger than the value at the index currently on top of the stack.",
            "While that's true, pop the stack — the just-popped index has found its answer: nums[i] is its next greater element. Record this in the result array.",
            "Continue popping while the new element keeps beating the (new) stack top, since one large element can resolve many smaller waiting elements at once.",
            "Once the stack top is no longer smaller than nums[i] (or the stack is empty), push i onto the stack — it's now waiting for ITS next greater element.",
            "After processing all elements, any index still left on the stack never found a next greater element, correctly leaving its result entry as -1 (the initialised default).",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "Stack invariant: at every point, the indices on the stack form a sequence with strictly decreasing values from bottom to top — every element on the stack is genuinely still waiting, because if a larger element had already appeared to its right, it would have been popped and resolved already. When processing nums[i], any index resolvedIndex popped off the stack is correctly resolved because nums[i] is, by construction, the FIRST element to resolvedIndex's right that exceeds nums[resolvedIndex] — every index between resolvedIndex and i (if any) was either already popped before resolvedIndex (meaning it was smaller than something even closer to resolvedIndex, contradicting being 'between' — actually meaning those were already resolved and removed) or simply never violated the monotonic decreasing order, meaning none of them exceeded nums[resolvedIndex] either. This guarantees the very first popping element encountered while scanning left-to-right is indeed the correct, FIRST next-greater element.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\n// For each element in nums, returns the first element to its right that is\n// strictly greater than it, or -1 if no such element exists.\nvector<int> nextGreaterElement(const vector<int>& nums) {\n    int n = (int)nums.size();\n    vector<int> result(n, -1);\n    vector<int> stackPendingIndex; // indices whose next-greater is not yet found\n\n    for (int i = 0; i < n; i++) {\n        // The new value resolves every smaller pending index it beats.\n        while (!stackPendingIndex.empty() && nums[stackPendingIndex.back()] < nums[i]) {\n            int resolvedIndex = stackPendingIndex.back();\n            stackPendingIndex.pop_back();\n            result[resolvedIndex] = nums[i];\n        }\n\n        stackPendingIndex.push_back(i);\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    return result;\n}\n\nint main() {\n    vector<int> nums = {2, 1, 2, 4, 3};\n\n    vector<int> result = nextGreaterElement(nums);\n\n    cout << "Nums:               ";\n    for (int value : nums) cout << value << " ";\n    cout << endl;\n\n    cout << "Next Greater Element: ";\n    for (int value : result) cout << value << " ";\n    cout << endl;\n\n    return 0;\n}\n',
        python:
          'def next_greater_element(nums):\n    """Return, for each element in nums, the first element to its right that\n    is strictly greater than it, or -1 if no such element exists.\n    """\n    n = len(nums)\n    result = [-1] * n\n    pending_index_stack = []  # indices whose next-greater is not yet found\n\n    for i in range(n):\n        # The new value resolves every smaller pending index it beats.\n        while pending_index_stack and nums[pending_index_stack[-1]] < nums[i]:\n            resolved_index = pending_index_stack.pop()\n            result[resolved_index] = nums[i]\n\n        pending_index_stack.append(i)\n\n    # Any index still on the stack has no next greater element (stays -1).\n    return result\n\n\nif __name__ == "__main__":\n    nums = [2, 1, 2, 4, 3]\n\n    result = next_greater_element(nums)\n\n    print("Nums:                ", nums)\n    print("Next Greater Element:", result)\n',
        java: 'import java.util.ArrayDeque;\nimport java.util.Arrays;\nimport java.util.Deque;\n\npublic class Main {\n\n    // For each element in nums, returns the first element to its right that\n    // is strictly greater than it, or -1 if no such element exists.\n    static int[] nextGreaterElement(int[] nums) {\n        int n = nums.length;\n        int[] result = new int[n];\n        Arrays.fill(result, -1);\n\n        Deque<Integer> stackPendingIndex = new ArrayDeque<>(); // indices whose next-greater is not yet found\n\n        for (int i = 0; i < n; i++) {\n            // The new value resolves every smaller pending index it beats.\n            while (!stackPendingIndex.isEmpty() && nums[stackPendingIndex.peek()] < nums[i]) {\n                int resolvedIndex = stackPendingIndex.pop();\n                result[resolvedIndex] = nums[i];\n            }\n\n            stackPendingIndex.push(i);\n        }\n\n        // Any index still on the stack has no next greater element (stays -1).\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = { 2, 1, 2, 4, 3 };\n\n        int[] result = nextGreaterElement(nums);\n\n        System.out.println("Nums:                 " + Arrays.toString(nums));\n        System.out.println("Next Greater Element: " + Arrays.toString(result));\n    }\n}\n',
        js: '// For each element in nums, returns the first element to its right that is\n// strictly greater than it, or -1 if no such element exists.\nfunction nextGreaterElement(nums) {\n    const n = nums.length;\n    const result = new Array(n).fill(-1);\n    const stackPendingIndex = []; // indices whose next-greater is not yet found\n\n    for (let i = 0; i < n; i++) {\n        // The new value resolves every smaller pending index it beats.\n        while (\n            stackPendingIndex.length > 0 &&\n            nums[stackPendingIndex[stackPendingIndex.length - 1]] < nums[i]\n        ) {\n            const resolvedIndex = stackPendingIndex.pop();\n            result[resolvedIndex] = nums[i];\n        }\n\n        stackPendingIndex.push(i);\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    return result;\n}\n\nconst nums = [2, 1, 2, 4, 3];\n\nconst result = nextGreaterElement(nums);\n\nconsole.log("Nums:                ", nums);\nconsole.log("Next Greater Element:", result);\n',
        c: '#include <stdio.h>\n\n#define MAX_LENGTH 1024\n\n// For each element in nums, writes into result the first element to its\n// right that is strictly greater than it, or -1 if no such element exists.\nvoid nextGreaterElement(int* nums, int n, int* result) {\n    int stackPendingIndex[MAX_LENGTH];\n    int stackTop = -1; // index of the top element; -1 means empty\n\n    for (int i = 0; i < n; i++) result[i] = -1;\n\n    for (int i = 0; i < n; i++) {\n        // The new value resolves every smaller pending index it beats.\n        while (stackTop != -1 && nums[stackPendingIndex[stackTop]] < nums[i]) {\n            int resolvedIndex = stackPendingIndex[stackTop];\n            stackTop--; // pop\n            result[resolvedIndex] = nums[i];\n        }\n\n        stackTop++;\n        stackPendingIndex[stackTop] = i;\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n}\n\nint main() {\n    int nums[] = {2, 1, 2, 4, 3};\n    int n = 5;\n    int result[5];\n\n    nextGreaterElement(nums, n, result);\n\n    printf("Nums:                 ");\n    for (int i = 0; i < n; i++) printf("%d ", nums[i]);\n    printf("\\n");\n\n    printf("Next Greater Element: ");\n    for (int i = 0; i < n; i++) printf("%d ", result[i]);\n    printf("\\n");\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // For each element in nums, returns the first element to its right that\n    // is strictly greater than it, or -1 if no such element exists.\n    static int[] NextGreaterElement(int[] nums) {\n        int n = nums.Length;\n        int[] result = new int[n];\n        Array.Fill(result, -1);\n\n        var stackPendingIndex = new Stack<int>(); // indices whose next-greater is not yet found\n\n        for (int i = 0; i < n; i++) {\n            // The new value resolves every smaller pending index it beats.\n            while (stackPendingIndex.Count > 0 && nums[stackPendingIndex.Peek()] < nums[i]) {\n                int resolvedIndex = stackPendingIndex.Pop();\n                result[resolvedIndex] = nums[i];\n            }\n\n            stackPendingIndex.Push(i);\n        }\n\n        // Any index still on the stack has no next greater element (stays -1).\n        return result;\n    }\n\n    static void Main() {\n        int[] nums = { 2, 1, 2, 4, 3 };\n\n        int[] result = NextGreaterElement(nums);\n\n        Console.WriteLine("Nums:                 " + string.Join(" ", nums));\n        Console.WriteLine("Next Greater Element: " + string.Join(" ", result));\n    }\n}\n',
        swift:
          'import Foundation\n\n// For each element in nums, returns the first element to its right that is\n// strictly greater than it, or -1 if no such element exists.\nfunc nextGreaterElement(_ nums: [Int]) -> [Int] {\n    let n = nums.count\n    var result = Array(repeating: -1, count: n)\n    var stackPendingIndex: [Int] = [] // indices whose next-greater is not yet found\n\n    for i in 0..<n {\n        // The new value resolves every smaller pending index it beats.\n        while let topIndex = stackPendingIndex.last, nums[topIndex] < nums[i] {\n            stackPendingIndex.removeLast()\n            result[topIndex] = nums[i]\n        }\n\n        stackPendingIndex.append(i)\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    return result\n}\n\nlet nums = [2, 1, 2, 4, 3]\n\nlet result = nextGreaterElement(nums)\n\nprint("Nums:                ", nums)\nprint("Next Greater Element:", result)\n',
        kotlin:
          'fun nextGreaterElement(nums: IntArray): IntArray {\n    val n = nums.size\n    val result = IntArray(n) { -1 }\n    val stackPendingIndex = ArrayDeque<Int>() // indices whose next-greater is not yet found\n\n    for (i in 0 until n) {\n        // The new value resolves every smaller pending index it beats.\n        while (stackPendingIndex.isNotEmpty() && nums[stackPendingIndex.last()] < nums[i]) {\n            val resolvedIndex = stackPendingIndex.removeLast()\n            result[resolvedIndex] = nums[i]\n        }\n\n        stackPendingIndex.addLast(i)\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    return result\n}\n\nfun main() {\n    val nums = intArrayOf(2, 1, 2, 4, 3)\n\n    val result = nextGreaterElement(nums)\n\n    println("Nums:                 ${nums.joinToString(" ")}")\n    println("Next Greater Element: ${result.joinToString(" ")}")\n}\n',
        scala:
          'object Main extends App {\n    // For each element in nums, returns the first element to its right that\n    // is strictly greater than it, or -1 if no such element exists.\n    def nextGreaterElement(nums: Array[Int]): Array[Int] = {\n        val n = nums.length\n        val result = Array.fill(n)(-1)\n        val stackPendingIndex = scala.collection.mutable.Stack[Int]() // indices whose next-greater is not yet found\n\n        for (i <- 0 until n) {\n            // The new value resolves every smaller pending index it beats.\n            while (stackPendingIndex.nonEmpty && nums(stackPendingIndex.top) < nums(i)) {\n                val resolvedIndex = stackPendingIndex.pop()\n                result(resolvedIndex) = nums(i)\n            }\n\n            stackPendingIndex.push(i)\n        }\n\n        // Any index still on the stack has no next greater element (stays -1).\n        result\n    }\n\n    val nums = Array(2, 1, 2, 4, 3)\n\n    val result = nextGreaterElement(nums)\n\n    println(s"Nums:                 ${nums.mkString(" ")}")\n    println(s"Next Greater Element: ${result.mkString(" ")}")\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// nextGreaterElement returns, for each element in nums, the first element\n// to its right that is strictly greater than it, or -1 if no such element\n// exists.\nfunc nextGreaterElement(nums []int) []int {\n    n := len(nums)\n    result := make([]int, n)\n    for i := range result {\n        result[i] = -1\n    }\n\n    stackPendingIndex := []int{} // indices whose next-greater is not yet found\n\n    for i := 0; i < n; i++ {\n        // The new value resolves every smaller pending index it beats.\n        for len(stackPendingIndex) > 0 && nums[stackPendingIndex[len(stackPendingIndex)-1]] < nums[i] {\n            resolvedIndex := stackPendingIndex[len(stackPendingIndex)-1]\n            stackPendingIndex = stackPendingIndex[:len(stackPendingIndex)-1]\n            result[resolvedIndex] = nums[i]\n        }\n\n        stackPendingIndex = append(stackPendingIndex, i)\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    return result\n}\n\nfunc main() {\n    nums := []int{2, 1, 2, 4, 3}\n\n    result := nextGreaterElement(nums)\n\n    fmt.Println("Nums:                ", nums)\n    fmt.Println("Next Greater Element:", result)\n}\n',
        rust: '// For each element in nums, returns the first element to its right that is\n// strictly greater than it, or -1 if no such element exists.\nfn next_greater_element(nums: &[i32]) -> Vec<i32> {\n    let n = nums.len();\n    let mut result = vec![-1; n];\n    let mut pending_index_stack: Vec<usize> = Vec::new(); // indices whose next-greater is not yet found\n\n    for i in 0..n {\n        // The new value resolves every smaller pending index it beats.\n        while let Some(&top_index) = pending_index_stack.last() {\n            if nums[top_index] < nums[i] {\n                pending_index_stack.pop();\n                result[top_index] = nums[i];\n            } else {\n                break;\n            }\n        }\n\n        pending_index_stack.push(i);\n    }\n\n    // Any index still on the stack has no next greater element (stays -1).\n    result\n}\n\nfn main() {\n    let nums = vec![2, 1, 2, 4, 3];\n\n    let result = next_greater_element(&nums);\n\n    println!("Nums:                 {:?}", nums);\n    println!("Next Greater Element: {:?}", result);\n}\n',
      },
    },
    {
      name: "Monotonic Stack",
      href: "/algorithms/stacks/monotonic",
      type: "Medium",
      related: [
        {
          name: "Next Greater Element",
          href: "/algorithms/stacks/next-greater",
        },
        {
          name: "Largest Rectangle in Histogram",
          href: "/algorithms/stacks/histogram",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Valid Parentheses",
          href: "/algorithms/stacks/valid-parentheses",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Monotonic Stack",
        },
        {
          tag: "p",
          text: "A monotonic stack is a stack maintained so that its elements are always in strictly increasing OR strictly decreasing order from bottom to top — enforced by popping any elements that would violate that order before pushing a new one. It's less a single named algorithm and more a general TECHNIQUE that underlies Next Greater Element, Largest Rectangle in Histogram, Trapping Rain Water, and a wide family of 'find the nearest element satisfying some ordering condition' problems.",
        },
        {
          tag: "p",
          text: "Its power comes from a simple amortised-analysis fact: even though popping looks like it could create nested-loop O(n²) behaviour, every single element is pushed exactly once and popped AT MOST once across the algorithm's entire run, no matter how the pops are distributed — guaranteeing O(n) total work regardless of how 'busy' any individual iteration's popping looks.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "Any 'next/previous greater/smaller element' problem — the signature use case",
            "Computing, for every position, the boundaries of the largest rectangle/range that position can 'see' in both directions (histogram, trapping rain water)",
            "Removing elements to form the smallest/largest possible result under an ordering constraint (e.g. 'remove k digits to form the smallest number')",
            "Sliding window maximum/minimum problems, which use a monotonic DEQUE (a close cousin — see the Queues section) rather than a plain monotonic stack",
          ],
        },
        {
          tag: "table",
          headers: ["Stack Direction", "What It Finds", "Pop Condition"],
          rows: [
            [
              "Decreasing (top is smallest)",
              "Next GREATER element to the right",
              "Pop while new element > stack top's value",
            ],
            [
              "Increasing (top is largest)",
              "Next SMALLER element to the right",
              "Pop while new element < stack top's value",
            ],
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "The single recurring template across every monotonic stack problem: for each new element, pop everything from the stack that the new element 'invalidates' or 'resolves', processing each popped element exactly once, then push the new element.",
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
            text: "Every element must be pushed onto the stack at least once, regardless of how favourable the input arrangement is — there's no structural shortcut to avoid visiting every element.",
          },
          {
            tag: "ul",
            items: [
              "n elements, each pushed exactly once: O(n)",
              "This holds even for the input arrangement that minimises total popping work",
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
            text: "This is the amortised-analysis argument that defines the entire technique: regardless of how pops are distributed across iterations (some iterations might pop many elements, others might pop none), the TOTAL number of pops across the whole algorithm can never exceed the total number of pushes, which is exactly n.",
          },
          {
            tag: "ul",
            items: [
              "Total pushes across the whole run: exactly n",
              "Total pops across the whole run: at most n (each element, once popped, is gone forever and never pushed again)",
              "Sum of all per-iteration work: O(n) + O(n) = O(n), regardless of the specific pop distribution pattern",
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
            text: "Even the input arrangement that concentrates the MOST popping into a single iteration (e.g. a long monotonic run suddenly broken by one extreme value, popping everything at once) doesn't break the O(n) bound, since the amortised argument accounts for ALL pops across the entire run, not per-iteration.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average exactly: O(n)",
              "This O(n) bound is what makes monotonic stack techniques dramatically faster than the O(n²) brute-force 'compare every pair' approach they typically replace",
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
            text: "If every new element immediately resolves and pops the previous stack top (e.g. a strictly monotonic input matching the 'opposite' direction of what's being tracked), the stack never grows beyond depth 1.",
          },
          {
            tag: "ul",
            items: ["Stack depth stays at most 1 throughout: O(1)"],
          },
        ],
        average: [
          {
            tag: "h2",
            text: "Average Case Space — O(n)",
          },
          {
            tag: "p",
            text: "For typical input, the stack holds a varying number of 'still waiting to be resolved' elements at any given point, which can range up to O(n) depending on the specific value arrangement.",
          },
          {
            tag: "ul",
            items: ["Stack: up to O(n) at its deepest point, depending on input distribution"],
          },
        ],
        worst: [
          {
            tag: "h2",
            text: "Worst Case Space — O(n)",
          },
          {
            tag: "p",
            text: "If the input is already monotonic in the 'wrong' direction (never triggering any pops, e.g. strictly decreasing input when looking for next-greater), every element remains on the stack simultaneously by the end.",
          },
          {
            tag: "ul",
            items: [
              "Stack: up to O(n), when no element ever gets resolved/popped before the scan completes",
              "Plus an O(n) output/result array in most applications of this technique",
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
          text: "Generic template — finding, for each index, the nearest index to its left with a SMALLER value (a 'previous smaller element' monotonic increasing stack):",
        },
        {
          tag: "code",
          language: "text",
          text: 'function previousSmallerElement(nums):\n    n ← length(nums)\n    result ← array of size n, filled with −1\n    stackCandidateIndex ← empty stack             // increasing stack of indices\n\n    for i from 0 to n − 1:\n        while stackCandidateIndex is not empty and nums[top(stackCandidateIndex)] >= nums[i]:\n            pop(stackCandidateIndex)               // these can never be a "previous smaller" for anything later either\n\n        if stackCandidateIndex is not empty:\n            result[i] ← nums[top(stackCandidateIndex)]\n\n        push(stackCandidateIndex, i)\n\n    return result',
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a stack of indices kept in strictly increasing order of VALUE from bottom to top — the stack only ever holds 'candidates' that could still be a valid previous-smaller-element answer for some future index.",
            "Before processing index i, pop off every stack index whose value is ≥ nums[i] — those values can never be the 'previous smaller element' for index i (since nums[i] itself is smaller or equal), and crucially, they can never be the answer for ANY future index either, since nums[i] is now strictly closer and at least as small.",
            "Once the stack is correctly 'cleaned' (everything remaining is genuinely smaller than nums[i]), whatever remains on top — if anything — is exactly the nearest smaller element to i's left.",
            "Record that answer (or leave -1 if the stack is empty, meaning no smaller element exists to the left), then push i onto the stack as a new candidate for future indices.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "The crucial correctness argument is WHY popped elements can be safely discarded forever, not just for the current index: if nums[top(stackCandidateIndex)] ≥ nums[i], then for any future index k > i, nums[i] is BOTH closer to k than the popped element AND at least as small — so the popped element could never be the correct (nearest) answer for k either, since nums[i] would always be preferred. This means discarding it permanently loses no correctness. After this cleanup, the stack's new top (if it exists) is, by the maintained increasing-stack invariant, guaranteed to be both smaller than nums[i] and the closest such index to i's left among all currently-valid candidates — exactly the definition of the previous smaller element.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\n// For each index i, finds the nearest index to its left whose value is\n// strictly smaller than nums[i], using a monotonic (increasing) stack.\nvector<int> previousSmallerElement(const vector<int>& nums) {\n    int n = (int)nums.size();\n    vector<int> result(n, -1);\n    vector<int> stackCandidateIndex; // strictly increasing stack of indices\n\n    for (int i = 0; i < n; i++) {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while (!stackCandidateIndex.empty() && nums[stackCandidateIndex.back()] >= nums[i]) {\n            stackCandidateIndex.pop_back();\n        }\n\n        if (!stackCandidateIndex.empty()) {\n            result[i] = nums[stackCandidateIndex.back()];\n        }\n\n        stackCandidateIndex.push_back(i);\n    }\n\n    return result;\n}\n\nint main() {\n    vector<int> nums = {5, 3, 7, 2, 6, 1, 4};\n\n    vector<int> result = previousSmallerElement(nums);\n\n    cout << "Nums:                    ";\n    for (int value : nums) cout << value << " ";\n    cout << endl;\n\n    cout << "Previous Smaller Element: ";\n    for (int value : result) cout << value << " ";\n    cout << endl;\n\n    return 0;\n}\n',
        python:
          'def previous_smaller_element(nums):\n    """For each index, find the nearest index to its left whose value is\n    strictly smaller than nums[i], using a monotonic (increasing) stack.\n    """\n    n = len(nums)\n    result = [-1] * n\n    candidate_index_stack = []  # strictly increasing stack of indices\n\n    for i in range(n):\n        # Discard candidates that can never be a valid answer for i or\n        # anything after it, since nums[i] is closer and at least as small.\n        while candidate_index_stack and nums[candidate_index_stack[-1]] >= nums[i]:\n            candidate_index_stack.pop()\n\n        if candidate_index_stack:\n            result[i] = nums[candidate_index_stack[-1]]\n\n        candidate_index_stack.append(i)\n\n    return result\n\n\nif __name__ == "__main__":\n    nums = [5, 3, 7, 2, 6, 1, 4]\n\n    result = previous_smaller_element(nums)\n\n    print("Nums:                    ", nums)\n    print("Previous Smaller Element:", result)\n',
        java: 'import java.util.ArrayDeque;\nimport java.util.Arrays;\nimport java.util.Deque;\n\npublic class Main {\n\n    // For each index, finds the nearest index to its left whose value is\n    // strictly smaller than nums[i], using a monotonic (increasing) stack.\n    static int[] previousSmallerElement(int[] nums) {\n        int n = nums.length;\n        int[] result = new int[n];\n        Arrays.fill(result, -1);\n\n        Deque<Integer> stackCandidateIndex = new ArrayDeque<>(); // strictly increasing stack of indices\n\n        for (int i = 0; i < n; i++) {\n            // Discard candidates that can never be a valid answer for i or\n            // anything after it, since nums[i] is closer and at least as small.\n            while (!stackCandidateIndex.isEmpty() && nums[stackCandidateIndex.peek()] >= nums[i]) {\n                stackCandidateIndex.pop();\n            }\n\n            if (!stackCandidateIndex.isEmpty()) {\n                result[i] = nums[stackCandidateIndex.peek()];\n            }\n\n            stackCandidateIndex.push(i);\n        }\n\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = { 5, 3, 7, 2, 6, 1, 4 };\n\n        int[] result = previousSmallerElement(nums);\n\n        System.out.println("Nums:                     " + Arrays.toString(nums));\n        System.out.println("Previous Smaller Element: " + Arrays.toString(result));\n    }\n}\n',
        js: '// For each index, finds the nearest index to its left whose value is\n// strictly smaller than nums[i], using a monotonic (increasing) stack.\nfunction previousSmallerElement(nums) {\n    const n = nums.length;\n    const result = new Array(n).fill(-1);\n    const stackCandidateIndex = []; // strictly increasing stack of indices\n\n    for (let i = 0; i < n; i++) {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while (\n            stackCandidateIndex.length > 0 &&\n            nums[stackCandidateIndex[stackCandidateIndex.length - 1]] >= nums[i]\n        ) {\n            stackCandidateIndex.pop();\n        }\n\n        if (stackCandidateIndex.length > 0) {\n            result[i] = nums[stackCandidateIndex[stackCandidateIndex.length - 1]];\n        }\n\n        stackCandidateIndex.push(i);\n    }\n\n    return result;\n}\n\nconst nums = [5, 3, 7, 2, 6, 1, 4];\n\nconst result = previousSmallerElement(nums);\n\nconsole.log("Nums:                    ", nums);\nconsole.log("Previous Smaller Element:", result);\n',
        c: '#include <stdio.h>\n\n#define MAX_LENGTH 1024\n\n// For each index, writes into result the nearest index to its left whose\n// value is strictly smaller than nums[i], using a monotonic (increasing)\n// stack.\nvoid previousSmallerElement(int* nums, int n, int* result) {\n    int stackCandidateIndex[MAX_LENGTH]; // strictly increasing stack of indices\n    int stackTop = -1; // index of the top element; -1 means empty\n\n    for (int i = 0; i < n; i++) result[i] = -1;\n\n    for (int i = 0; i < n; i++) {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while (stackTop != -1 && nums[stackCandidateIndex[stackTop]] >= nums[i]) {\n            stackTop--; // pop\n        }\n\n        if (stackTop != -1) {\n            result[i] = nums[stackCandidateIndex[stackTop]];\n        }\n\n        stackTop++;\n        stackCandidateIndex[stackTop] = i;\n    }\n}\n\nint main() {\n    int nums[] = {5, 3, 7, 2, 6, 1, 4};\n    int n = 7;\n    int result[7];\n\n    previousSmallerElement(nums, n, result);\n\n    printf("Nums:                     ");\n    for (int i = 0; i < n; i++) printf("%d ", nums[i]);\n    printf("\\n");\n\n    printf("Previous Smaller Element: ");\n    for (int i = 0; i < n; i++) printf("%d ", result[i]);\n    printf("\\n");\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // For each index, finds the nearest index to its left whose value is\n    // strictly smaller than nums[i], using a monotonic (increasing) stack.\n    static int[] PreviousSmallerElement(int[] nums) {\n        int n = nums.Length;\n        int[] result = new int[n];\n        Array.Fill(result, -1);\n\n        var stackCandidateIndex = new Stack<int>(); // strictly increasing stack of indices\n\n        for (int i = 0; i < n; i++) {\n            // Discard candidates that can never be a valid answer for i or\n            // anything after it, since nums[i] is closer and at least as small.\n            while (stackCandidateIndex.Count > 0 && nums[stackCandidateIndex.Peek()] >= nums[i]) {\n                stackCandidateIndex.Pop();\n            }\n\n            if (stackCandidateIndex.Count > 0) {\n                result[i] = nums[stackCandidateIndex.Peek()];\n            }\n\n            stackCandidateIndex.Push(i);\n        }\n\n        return result;\n    }\n\n    static void Main() {\n        int[] nums = { 5, 3, 7, 2, 6, 1, 4 };\n\n        int[] result = PreviousSmallerElement(nums);\n\n        Console.WriteLine("Nums:                     " + string.Join(" ", nums));\n        Console.WriteLine("Previous Smaller Element: " + string.Join(" ", result));\n    }\n}\n',
        swift:
          'import Foundation\n\n// For each index, finds the nearest index to its left whose value is\n// strictly smaller than nums[i], using a monotonic (increasing) stack.\nfunc previousSmallerElement(_ nums: [Int]) -> [Int] {\n    let n = nums.count\n    var result = Array(repeating: -1, count: n)\n    var stackCandidateIndex: [Int] = [] // strictly increasing stack of indices\n\n    for i in 0..<n {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while let topIndex = stackCandidateIndex.last, nums[topIndex] >= nums[i] {\n            stackCandidateIndex.removeLast()\n        }\n\n        if let topIndex = stackCandidateIndex.last {\n            result[i] = nums[topIndex]\n        }\n\n        stackCandidateIndex.append(i)\n    }\n\n    return result\n}\n\nlet nums = [5, 3, 7, 2, 6, 1, 4]\n\nlet result = previousSmallerElement(nums)\n\nprint("Nums:                    ", nums)\nprint("Previous Smaller Element:", result)\n',
        kotlin:
          'fun previousSmallerElement(nums: IntArray): IntArray {\n    val n = nums.size\n    val result = IntArray(n) { -1 }\n    val stackCandidateIndex = ArrayDeque<Int>() // strictly increasing stack of indices\n\n    for (i in 0 until n) {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while (stackCandidateIndex.isNotEmpty() && nums[stackCandidateIndex.last()] >= nums[i]) {\n            stackCandidateIndex.removeLast()\n        }\n\n        if (stackCandidateIndex.isNotEmpty()) {\n            result[i] = nums[stackCandidateIndex.last()]\n        }\n\n        stackCandidateIndex.addLast(i)\n    }\n\n    return result\n}\n\nfun main() {\n    val nums = intArrayOf(5, 3, 7, 2, 6, 1, 4)\n\n    val result = previousSmallerElement(nums)\n\n    println("Nums:                     ${nums.joinToString(" ")}")\n    println("Previous Smaller Element: ${result.joinToString(" ")}")\n}\n',
        scala:
          'object Main extends App {\n    // For each index, finds the nearest index to its left whose value is\n    // strictly smaller than nums(i), using a monotonic (increasing) stack.\n    def previousSmallerElement(nums: Array[Int]): Array[Int] = {\n        val n = nums.length\n        val result = Array.fill(n)(-1)\n        val stackCandidateIndex = scala.collection.mutable.Stack[Int]() // strictly increasing stack of indices\n\n        for (i <- 0 until n) {\n            // Discard candidates that can never be a valid answer for i or\n            // anything after it, since nums(i) is closer and at least as small.\n            while (stackCandidateIndex.nonEmpty && nums(stackCandidateIndex.top) >= nums(i)) {\n                stackCandidateIndex.pop()\n            }\n\n            if (stackCandidateIndex.nonEmpty) {\n                result(i) = nums(stackCandidateIndex.top)\n            }\n\n            stackCandidateIndex.push(i)\n        }\n\n        result\n    }\n\n    val nums = Array(5, 3, 7, 2, 6, 1, 4)\n\n    val result = previousSmallerElement(nums)\n\n    println(s"Nums:                     ${nums.mkString(" ")}")\n    println(s"Previous Smaller Element: ${result.mkString(" ")}")\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// previousSmallerElement finds, for each index, the nearest index to its\n// left whose value is strictly smaller than nums[i], using a monotonic\n// (increasing) stack.\nfunc previousSmallerElement(nums []int) []int {\n    n := len(nums)\n    result := make([]int, n)\n    for i := range result {\n        result[i] = -1\n    }\n\n    stackCandidateIndex := []int{} // strictly increasing stack of indices\n\n    for i := 0; i < n; i++ {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        for len(stackCandidateIndex) > 0 && nums[stackCandidateIndex[len(stackCandidateIndex)-1]] >= nums[i] {\n            stackCandidateIndex = stackCandidateIndex[:len(stackCandidateIndex)-1]\n        }\n\n        if len(stackCandidateIndex) > 0 {\n            result[i] = nums[stackCandidateIndex[len(stackCandidateIndex)-1]]\n        }\n\n        stackCandidateIndex = append(stackCandidateIndex, i)\n    }\n\n    return result\n}\n\nfunc main() {\n    nums := []int{5, 3, 7, 2, 6, 1, 4}\n\n    result := previousSmallerElement(nums)\n\n    fmt.Println("Nums:                    ", nums)\n    fmt.Println("Previous Smaller Element:", result)\n}\n',
        rust: '// For each index, finds the nearest index to its left whose value is\n// strictly smaller than nums[i], using a monotonic (increasing) stack.\nfn previous_smaller_element(nums: &[i32]) -> Vec<i32> {\n    let n = nums.len();\n    let mut result = vec![-1; n];\n    let mut candidate_index_stack: Vec<usize> = Vec::new(); // strictly increasing stack of indices\n\n    for i in 0..n {\n        // Discard candidates that can never be a valid answer for i or\n        // anything after it, since nums[i] is closer and at least as small.\n        while let Some(&top_index) = candidate_index_stack.last() {\n            if nums[top_index] >= nums[i] {\n                candidate_index_stack.pop();\n            } else {\n                break;\n            }\n        }\n\n        if let Some(&top_index) = candidate_index_stack.last() {\n            result[i] = nums[top_index];\n        }\n\n        candidate_index_stack.push(i);\n    }\n\n    result\n}\n\nfn main() {\n    let nums = vec![5, 3, 7, 2, 6, 1, 4];\n\n    let result = previous_smaller_element(&nums);\n\n    println!("Nums:                     {:?}", nums);\n    println!("Previous Smaller Element: {:?}", result);\n}\n',
      },
    },
    {
      name: "Largest Rectangle in Histogram",
      href: "/algorithms/stacks/histogram",
      type: "Hard",
      related: [
        {
          name: "Monotonic Stack",
          href: "/algorithms/stacks/monotonic",
        },
        {
          name: "Next Greater Element",
          href: "/algorithms/stacks/next-greater",
        },
        {
          name: "Sliding Window Maximum",
          href: "/algorithms/queues/sliding-window-max",
        },
        {
          name: "Two Pointers",
          href: "/algorithms/arrays/two-pointers",
        },
      ],
      about: [
        {
          tag: "h1",
          text: "Largest Rectangle in Histogram",
        },
        {
          tag: "p",
          text: "Given an array representing the heights of adjacent bars in a histogram (each bar has width 1), this problem asks for the area of the largest rectangle that can be formed using one or more contiguous bars. The rectangle's height is constrained by the SHORTEST bar within its chosen contiguous range, since a rectangle can't extend above any bar shorter than itself within its span.",
        },
        {
          tag: "p",
          text: "The brute-force approach checks every possible contiguous range and finds its limiting (minimum) height, costing O(n²) or worse. The monotonic stack solution achieves O(n) by recognising that for every bar, the maximum rectangle USING THAT BAR AS THE LIMITING HEIGHT is fully determined by how far it can extend left and right before hitting a SHORTER bar — exactly a 'previous smaller element' and 'next smaller element' query for every position.",
        },
        {
          tag: "h2",
          text: "When to reach for it",
        },
        {
          tag: "ul",
          items: [
            "The literal histogram-area problem, and its 2D extension 'Maximal Rectangle' (find the largest all-1s rectangle in a binary matrix, solved by treating each row as a histogram and reusing this exact algorithm)",
            "Any 'find the largest contiguous region constrained by a minimum/limiting value' problem — the height-limited-by-shortest-bar pattern generalises surprisingly widely",
            "Trapping Rain Water is a closely related problem (also solvable with a monotonic stack, though the recurrence differs since it's bounded on both sides simultaneously rather than seeking a single limiting minimum)",
            "Demonstrates the deepest practical use of the monotonic stack technique in this section — a genuinely 'Hard'-rated synthesis of the simpler next-greater/smaller patterns",
          ],
        },
        {
          tag: "note",
          variant: "tip",
          text: "A common trick to avoid special-casing leftover bars still on the stack at the end: append a sentinel bar of height 0 to the end of the input — this guarantees every remaining bar on the stack gets popped and processed during the final iterations, with no separate cleanup loop needed.",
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
            text: "Every bar must be pushed onto the stack at least once to be considered as a potential limiting height for some rectangle — there's no shortcut even for the most favourable height arrangement.",
          },
          {
            tag: "ul",
            items: [
              "n bars, each pushed exactly once: O(n)",
              "Best case still requires the full single pass to correctly compute every bar's maximal rectangle",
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
            text: "Identical amortised argument to the general monotonic stack pattern: every bar is pushed exactly once and popped at most once across the entire algorithm, regardless of how pops are distributed across iterations.",
          },
          {
            tag: "ul",
            items: [
              "Total pushes: exactly n",
              "Total pops: at most n",
              "Combined: O(n), despite the inner while-loop's nested-looking structure",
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
            text: "Even the input arrangement causing the most popping in a single iteration (e.g. a strictly increasing sequence of heights followed by a single very short bar, popping everything at once) doesn't break the amortised O(n) bound.",
          },
          {
            tag: "ul",
            items: [
              "Worst case matches best/average: O(n)",
              "This is a dramatic improvement over the O(n²) (or O(n³) for the most naive version) brute-force approach of checking every possible contiguous range directly",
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
            text: "If heights are strictly decreasing, every new bar immediately triggers processing of the previous bar (since it's now shorter than what came before), keeping the stack from growing significantly.",
          },
          {
            tag: "ul",
            items: [
              "For strictly decreasing input, the stack stays shallow throughout: close to O(1) at any given moment, though area calculations still happen on every pop",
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
            text: "For typical height arrangements, the stack holds a varying number of 'still relevant' bar indices at any point, which can range up to O(n) depending on the specific height pattern.",
          },
          {
            tag: "ul",
            items: [
              "Stack: up to O(n) at its deepest point, depending on the heights array's structure",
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
            text: "If heights are strictly increasing (a 'staircase' shape), every bar remains on the stack simultaneously until the very end, since no shorter bar ever appears to trigger popping.",
          },
          {
            tag: "ul",
            items: [
              "Stack: up to O(n), when heights are in strictly increasing order (e.g. [1, 2, 3, 4, 5]), since nothing gets popped until the scan ends",
              "This is the same structural worst case as the general monotonic stack pattern",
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
          text: "function largestRectangleArea(heights):\n    stackBarIndex ← empty stack               // increasing stack of indices\n    maxArea ← 0\n    extendedHeights ← heights + [0]            // sentinel: forces final cleanup\n\n    for i from 0 to length(extendedHeights) − 1:\n        while stackBarIndex is not empty and extendedHeights[top(stackBarIndex)] > extendedHeights[i]:\n            barHeight ← extendedHeights[pop(stackBarIndex)]\n            // width = distance between the new stack top (exclusive)\n            // and current index i (exclusive)\n            barWidth ← i if stackBarIndex is empty else i − top(stackBarIndex) − 1\n            maxArea ← max(maxArea, barHeight * barWidth)\n\n        push(stackBarIndex, i)\n\n    return maxArea",
        },
        {
          tag: "h2",
          text: "Step-by-step reasoning",
        },
        {
          tag: "ol",
          items: [
            "Maintain a stack of indices with strictly increasing heights from bottom to top — every index on the stack represents a bar that COULD still be the limiting (shortest) height for some not-yet-determined rectangle extending further right.",
            "When a new, shorter bar at index i is encountered, it means every taller bar currently on the stack can no longer extend any further right — their rectangle's right boundary is now fixed at i.",
            "Pop each such taller bar and compute the area of the rectangle where IT is the limiting height: the height is the popped bar's own height, and the width spans from just after the new stack top (its left boundary — the nearest shorter bar to its left) to just before i (its right boundary — the nearest shorter bar to its right, which is i itself).",
            "Update the running maximum area with each computed rectangle.",
            "After processing all (real) bars, append a sentinel height-0 bar to force every remaining bar on the stack to be popped and processed, since a height-0 bar is guaranteed shorter than anything still waiting.",
          ],
        },
        {
          tag: "h2",
          text: "Why it's correct",
        },
        {
          tag: "p",
          text: "For each bar, the largest rectangle using that bar as the limiting (minimum) height extends exactly as far left as the nearest strictly-shorter bar to its left, and exactly as far right as the nearest strictly-shorter bar to its right — any further in either direction would include a shorter bar, which would make THAT bar (not the original) the true limiting height instead. The monotonic stack correctly identifies both boundaries simultaneously: when a bar is popped because a new shorter bar i arrived, i is by construction its nearest-strictly-shorter-bar-to-the-right (the first one encountered while scanning rightward), and the new stack top after popping is, by the maintained increasing-stack invariant, its nearest-strictly-shorter-bar-to-the-left. Since every bar is eventually popped exactly once (guaranteed by the height-0 sentinel) and its true maximal rectangle is computed at exactly that moment, the algorithm is guaranteed to consider the optimal rectangle for every possible limiting bar, and therefore finds the true global maximum.",
        },
      ],
      codes: {
        "c++":
          '#include <iostream>\n#include <vector>\nusing namespace std;\n\n// Returns the area of the largest rectangle that can be formed from\n// contiguous bars in the histogram represented by heights.\nint largestRectangleArea(const vector<int>& heights) {\n    vector<int> stackBarIndex; // strictly increasing stack of indices\n    int maxArea = 0;\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == heights.size() forces every remaining stack entry to be\n    // popped and processed, with no separate cleanup loop needed.\n    for (int i = 0; i <= (int)heights.size(); i++) {\n        int currentHeight = (i == (int)heights.size()) ? 0 : heights[i];\n\n        while (!stackBarIndex.empty() && heights[stackBarIndex.back()] > currentHeight) {\n            int barHeight = heights[stackBarIndex.back()];\n            stackBarIndex.pop_back();\n\n            int barWidth = stackBarIndex.empty() ? i : i - stackBarIndex.back() - 1;\n            maxArea = max(maxArea, barHeight * barWidth);\n        }\n\n        stackBarIndex.push_back(i);\n    }\n\n    return maxArea;\n}\n\nint main() {\n    vector<int> heights = {2, 1, 5, 6, 2, 3};\n\n    int result = largestRectangleArea(heights);\n    cout << "Largest Rectangle Area: " << result << endl;\n\n    return 0;\n}\n',
        python:
          'def largest_rectangle_area(heights):\n    """Return the area of the largest rectangle that can be formed from\n    contiguous bars in the histogram represented by heights.\n    """\n    bar_index_stack = []  # strictly increasing stack of indices\n    max_area = 0\n\n    # Iterate one step past the real bars; the implicit height-0 "bar" at\n    # index == len(heights) forces every remaining stack entry to be popped\n    # and processed, with no separate cleanup loop needed.\n    for i in range(len(heights) + 1):\n        current_height = 0 if i == len(heights) else heights[i]\n\n        while bar_index_stack and heights[bar_index_stack[-1]] > current_height:\n            bar_height = heights[bar_index_stack.pop()]\n            bar_width = i if not bar_index_stack else i - bar_index_stack[-1] - 1\n            max_area = max(max_area, bar_height * bar_width)\n\n        bar_index_stack.append(i)\n\n    return max_area\n\n\nif __name__ == "__main__":\n    heights = [2, 1, 5, 6, 2, 3]\n\n    result = largest_rectangle_area(heights)\n    print(f"Largest Rectangle Area: {result}")\n',
        java: 'import java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class Main {\n\n    // Returns the area of the largest rectangle that can be formed from\n    // contiguous bars in the histogram represented by heights.\n    static int largestRectangleArea(int[] heights) {\n        Deque<Integer> stackBarIndex = new ArrayDeque<>(); // strictly increasing stack of indices\n        int maxArea = 0;\n\n        // Iterate one step past the real bars; the implicit height-0 "bar"\n        // at index == heights.length forces every remaining stack entry to\n        // be popped and processed, with no separate cleanup loop needed.\n        for (int i = 0; i <= heights.length; i++) {\n            int currentHeight = (i == heights.length) ? 0 : heights[i];\n\n            while (!stackBarIndex.isEmpty() && heights[stackBarIndex.peek()] > currentHeight) {\n                int barHeight = heights[stackBarIndex.pop()];\n                int barWidth = stackBarIndex.isEmpty() ? i : i - stackBarIndex.peek() - 1;\n                maxArea = Math.max(maxArea, barHeight * barWidth);\n            }\n\n            stackBarIndex.push(i);\n        }\n\n        return maxArea;\n    }\n\n    public static void main(String[] args) {\n        int[] heights = { 2, 1, 5, 6, 2, 3 };\n\n        int result = largestRectangleArea(heights);\n        System.out.println("Largest Rectangle Area: " + result);\n    }\n}\n',
        js: '// Returns the area of the largest rectangle that can be formed from\n// contiguous bars in the histogram represented by heights.\nfunction largestRectangleArea(heights) {\n    const stackBarIndex = []; // strictly increasing stack of indices\n    let maxArea = 0;\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == heights.length forces every remaining stack entry to be\n    // popped and processed, with no separate cleanup loop needed.\n    for (let i = 0; i <= heights.length; i++) {\n        const currentHeight = i === heights.length ? 0 : heights[i];\n\n        while (\n            stackBarIndex.length > 0 &&\n            heights[stackBarIndex[stackBarIndex.length - 1]] > currentHeight\n        ) {\n            const barHeight = heights[stackBarIndex.pop()];\n            const barWidth =\n                stackBarIndex.length === 0 ? i : i - stackBarIndex[stackBarIndex.length - 1] - 1;\n            maxArea = Math.max(maxArea, barHeight * barWidth);\n        }\n\n        stackBarIndex.push(i);\n    }\n\n    return maxArea;\n}\n\nconst heights = [2, 1, 5, 6, 2, 3];\n\nconst result = largestRectangleArea(heights);\nconsole.log(`Largest Rectangle Area: ${result}`);\n',
        c: '#include <stdio.h>\n\n#define MAX_LENGTH 1024\n\n// Returns the area of the largest rectangle that can be formed from\n// contiguous bars in the histogram represented by heights.\nint largestRectangleArea(int* heights, int n) {\n    int stackBarIndex[MAX_LENGTH + 1]; // strictly increasing stack of indices\n    int stackTop = -1; // index of the top element; -1 means empty\n    int maxArea = 0;\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == n forces every remaining stack entry to be popped and\n    // processed, with no separate cleanup loop needed.\n    for (int i = 0; i <= n; i++) {\n        int currentHeight = (i == n) ? 0 : heights[i];\n\n        while (stackTop != -1 && heights[stackBarIndex[stackTop]] > currentHeight) {\n            int barHeight = heights[stackBarIndex[stackTop]];\n            stackTop--; // pop\n\n            int barWidth = (stackTop == -1) ? i : i - stackBarIndex[stackTop] - 1;\n            int area = barHeight * barWidth;\n            if (area > maxArea) maxArea = area;\n        }\n\n        stackTop++;\n        stackBarIndex[stackTop] = i;\n    }\n\n    return maxArea;\n}\n\nint main() {\n    int heights[] = {2, 1, 5, 6, 2, 3};\n    int n = 6;\n\n    int result = largestRectangleArea(heights, n);\n    printf("Largest Rectangle Area: %d\\n", result);\n\n    return 0;\n}\n',
        "c#": 'using System;\nusing System.Collections.Generic;\n\nclass Program {\n    // Returns the area of the largest rectangle that can be formed from\n    // contiguous bars in the histogram represented by heights.\n    static int LargestRectangleArea(int[] heights) {\n        var stackBarIndex = new Stack<int>(); // strictly increasing stack of indices\n        int maxArea = 0;\n\n        // Iterate one step past the real bars; the implicit height-0 "bar"\n        // at index == heights.Length forces every remaining stack entry to\n        // be popped and processed, with no separate cleanup loop needed.\n        for (int i = 0; i <= heights.Length; i++) {\n            int currentHeight = (i == heights.Length) ? 0 : heights[i];\n\n            while (stackBarIndex.Count > 0 && heights[stackBarIndex.Peek()] > currentHeight) {\n                int barHeight = heights[stackBarIndex.Pop()];\n                int barWidth = stackBarIndex.Count == 0 ? i : i - stackBarIndex.Peek() - 1;\n                maxArea = Math.Max(maxArea, barHeight * barWidth);\n            }\n\n            stackBarIndex.Push(i);\n        }\n\n        return maxArea;\n    }\n\n    static void Main() {\n        int[] heights = { 2, 1, 5, 6, 2, 3 };\n\n        int result = LargestRectangleArea(heights);\n        Console.WriteLine($"Largest Rectangle Area: {result}");\n    }\n}\n',
        swift:
          'import Foundation\n\n// Returns the area of the largest rectangle that can be formed from\n// contiguous bars in the histogram represented by heights.\nfunc largestRectangleArea(_ heights: [Int]) -> Int {\n    var stackBarIndex: [Int] = [] // strictly increasing stack of indices\n    var maxArea = 0\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == heights.count forces every remaining stack entry to be\n    // popped and processed, with no separate cleanup loop needed.\n    for i in 0...heights.count {\n        let currentHeight = (i == heights.count) ? 0 : heights[i]\n\n        while let topIndex = stackBarIndex.last, heights[topIndex] > currentHeight {\n            let barHeight = heights[topIndex]\n            stackBarIndex.removeLast()\n\n            let barWidth = stackBarIndex.isEmpty ? i : i - stackBarIndex.last! - 1\n            maxArea = max(maxArea, barHeight * barWidth)\n        }\n\n        stackBarIndex.append(i)\n    }\n\n    return maxArea\n}\n\nlet heights = [2, 1, 5, 6, 2, 3]\n\nlet result = largestRectangleArea(heights)\nprint("Largest Rectangle Area: \\(result)")\n',
        kotlin:
          'fun largestRectangleArea(heights: IntArray): Int {\n    val stackBarIndex = ArrayDeque<Int>() // strictly increasing stack of indices\n    var maxArea = 0\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == heights.size forces every remaining stack entry to be\n    // popped and processed, with no separate cleanup loop needed.\n    for (i in 0..heights.size) {\n        val currentHeight = if (i == heights.size) 0 else heights[i]\n\n        while (stackBarIndex.isNotEmpty() && heights[stackBarIndex.last()] > currentHeight) {\n            val barHeight = heights[stackBarIndex.removeLast()]\n            val barWidth = if (stackBarIndex.isEmpty()) i else i - stackBarIndex.last() - 1\n            maxArea = maxOf(maxArea, barHeight * barWidth)\n        }\n\n        stackBarIndex.addLast(i)\n    }\n\n    return maxArea\n}\n\nfun main() {\n    val heights = intArrayOf(2, 1, 5, 6, 2, 3)\n\n    val result = largestRectangleArea(heights)\n    println("Largest Rectangle Area: $result")\n}\n',
        scala:
          'object Main extends App {\n    // Returns the area of the largest rectangle that can be formed from\n    // contiguous bars in the histogram represented by heights.\n    def largestRectangleArea(heights: Array[Int]): Int = {\n        val stackBarIndex = scala.collection.mutable.Stack[Int]() // strictly increasing stack of indices\n        var maxArea = 0\n\n        // Iterate one step past the real bars; the implicit height-0 "bar"\n        // at index == heights.length forces every remaining stack entry to\n        // be popped and processed, with no separate cleanup loop needed.\n        for (i <- 0 to heights.length) {\n            val currentHeight = if (i == heights.length) 0 else heights(i)\n\n            while (stackBarIndex.nonEmpty && heights(stackBarIndex.top) > currentHeight) {\n                val barHeight = heights(stackBarIndex.pop())\n                val barWidth = if (stackBarIndex.isEmpty) i else i - stackBarIndex.top - 1\n                maxArea = math.max(maxArea, barHeight * barWidth)\n            }\n\n            stackBarIndex.push(i)\n        }\n\n        maxArea\n    }\n\n    val heights = Array(2, 1, 5, 6, 2, 3)\n\n    val result = largestRectangleArea(heights)\n    println(s"Largest Rectangle Area: $result")\n}\n',
        go: 'package main\n\nimport "fmt"\n\n// largestRectangleArea returns the area of the largest rectangle that can\n// be formed from contiguous bars in the histogram represented by heights.\nfunc largestRectangleArea(heights []int) int {\n    stackBarIndex := []int{} // strictly increasing stack of indices\n    maxArea := 0\n    n := len(heights)\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == n forces every remaining stack entry to be popped and\n    // processed, with no separate cleanup loop needed.\n    for i := 0; i <= n; i++ {\n        currentHeight := 0\n        if i < n {\n            currentHeight = heights[i]\n        }\n\n        for len(stackBarIndex) > 0 && heights[stackBarIndex[len(stackBarIndex)-1]] > currentHeight {\n            barHeight := heights[stackBarIndex[len(stackBarIndex)-1]]\n            stackBarIndex = stackBarIndex[:len(stackBarIndex)-1]\n\n            barWidth := i\n            if len(stackBarIndex) > 0 {\n                barWidth = i - stackBarIndex[len(stackBarIndex)-1] - 1\n            }\n\n            area := barHeight * barWidth\n            if area > maxArea {\n                maxArea = area\n            }\n        }\n\n        stackBarIndex = append(stackBarIndex, i)\n    }\n\n    return maxArea\n}\n\nfunc main() {\n    heights := []int{2, 1, 5, 6, 2, 3}\n\n    result := largestRectangleArea(heights)\n    fmt.Printf("Largest Rectangle Area: %d\\n", result)\n}\n',
        rust: '// Returns the area of the largest rectangle that can be formed from\n// contiguous bars in the histogram represented by heights.\nfn largest_rectangle_area(heights: &[i32]) -> i32 {\n    let mut bar_index_stack: Vec<usize> = Vec::new(); // strictly increasing stack of indices\n    let mut max_area = 0;\n    let n = heights.len();\n\n    // Iterate one step past the real bars; the implicit height-0 "bar" at\n    // index == n forces every remaining stack entry to be popped and\n    // processed, with no separate cleanup loop needed.\n    for i in 0..=n {\n        let current_height = if i == n { 0 } else { heights[i] };\n\n        while let Some(&top_index) = bar_index_stack.last() {\n            if heights[top_index] > current_height {\n                let bar_height = heights[top_index];\n                bar_index_stack.pop();\n\n                let bar_width = match bar_index_stack.last() {\n                    Some(&newTopIndex) => (i - newTopIndex - 1) as i32,\n                    None => i as i32,\n                };\n\n                max_area = max_area.max(bar_height * bar_width);\n            } else {\n                break;\n            }\n        }\n\n        bar_index_stack.push(i);\n    }\n\n    max_area\n}\n\nfn main() {\n    let heights = vec![2, 1, 5, 6, 2, 3];\n\n    let result = largest_rectangle_area(&heights);\n    println!("Largest Rectangle Area: {}", result);\n}\n',
      },
    },
  ],
  desc: "Monotonic stack, bracket matching, next greater",
  complexity: "O(n)",
  featured: true,
};

export default STACKS_SECTION;

import { useState } from "react";
import Editor from "@monaco-editor/react";
import DashboardLayout from "../../layouts/DashboardLayout";

import {
  FaCheckCircle,
  FaClock,
  FaCode,
  FaFire,
  FaPlay,
  FaRobot,
  FaTimesCircle,
} from "react-icons/fa";

import "./Coding.css";

const problems = [
  {
    id: 1,
    title: "Add Two Numbers",
    difficulty: "Easy",
    description: "Write a program that adds two numbers and prints the result.",
    expectedOutput: "30",
    hint: "Use the addition operator and print the final answer.",
    starterCodes: {
      javascript: `function solution(a, b) {
  return a + b;
}

console.log(solution(10, 20));`,

      python: `def solution(a, b):
    return a + b

print(solution(10, 20))`,

      c: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 20;

    printf("%d", a + b);

    return 0;
}`,

      cpp: `#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 20;

    cout << a + b;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 20;

        System.out.println(a + b);
    }
}`,
    },
  },
  {
    id: 2,
    title: "Reverse a String",
    difficulty: "Easy",
    description: "Write a program that reverses the string 'hello'.",
    expectedOutput: "olleh",
    hint: "Read the string from the last character to the first character.",
    starterCodes: {
      javascript: `function solution(text) {
  return text.split("").reverse().join("");
}

console.log(solution("hello"));`,

      python: `def solution(text):
    return text[::-1]

print(solution("hello"))`,

      c: `#include <stdio.h>
#include <string.h>

int main() {
    char text[] = "hello";
    int length = strlen(text);

    for (int i = length - 1; i >= 0; i--) {
        printf("%c", text[i]);
    }

    return 0;
}`,

      cpp: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    string text = "hello";

    reverse(text.begin(), text.end());

    cout << text;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        String text = "hello";

        String reversed =
            new StringBuilder(text).reverse().toString();

        System.out.println(reversed);
    }
}`,
    },
  },
  {
    id: 3,
    title: "Find Maximum Number",
    difficulty: "Easy",
    description: "Find the maximum number from [10, 25, 7, 42, 18].",
    expectedOutput: "42",
    hint: "Compare each number and store the current maximum.",
    starterCodes: {
      javascript: `const numbers = [10, 25, 7, 42, 18];

console.log(Math.max(...numbers));`,

      python: `numbers = [10, 25, 7, 42, 18]

print(max(numbers))`,

      c: `#include <stdio.h>

int main() {
    int numbers[] = {10, 25, 7, 42, 18};
    int size = 5;
    int maximum = numbers[0];

    for (int i = 1; i < size; i++) {
        if (numbers[i] > maximum) {
            maximum = numbers[i];
        }
    }

    printf("%d", maximum);

    return 0;
}`,

      cpp: `#include <iostream>
using namespace std;

int main() {
    int numbers[] = {10, 25, 7, 42, 18};
    int maximum = numbers[0];

    for (int number : numbers) {
        if (number > maximum) {
            maximum = number;
        }
    }

    cout << maximum;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 25, 7, 42, 18};
        int maximum = numbers[0];

        for (int number : numbers) {
            if (number > maximum) {
                maximum = number;
            }
        }

        System.out.println(maximum);
    }
}`,
    },
  },
  {
    id: 4,
    title: "Check Palindrome",
    difficulty: "Easy",
    description: "Check whether the word 'madam' is a palindrome.",
    expectedOutput: "Palindrome",
    hint: "Reverse the word and compare it with the original word.",
    starterCodes: {
      javascript: `function solution(text) {
  const reversed = text.split("").reverse().join("");

  return text === reversed
    ? "Palindrome"
    : "Not Palindrome";
}

console.log(solution("madam"));`,

      python: `def solution(text):
    if text == text[::-1]:
        return "Palindrome"

    return "Not Palindrome"

print(solution("madam"))`,

      c: `#include <stdio.h>
#include <string.h>

int main() {
    char text[] = "madam";
    int left = 0;
    int right = strlen(text) - 1;
    int palindrome = 1;

    while (left < right) {
        if (text[left] != text[right]) {
            palindrome = 0;
            break;
        }

        left++;
        right--;
    }

    printf("%s", palindrome ? "Palindrome" : "Not Palindrome");

    return 0;
}`,

      cpp: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    string text = "madam";
    string reversed = text;

    reverse(reversed.begin(), reversed.end());

    cout << (
        text == reversed
            ? "Palindrome"
            : "Not Palindrome"
    );

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        String text = "madam";

        String reversed =
            new StringBuilder(text).reverse().toString();

        System.out.println(
            text.equals(reversed)
                ? "Palindrome"
                : "Not Palindrome"
        );
    }
}`,
    },
  },
  {
    id: 5,
    title: "Count Vowels",
    difficulty: "Easy",
    description: "Count the number of vowels in the word 'education'.",
    expectedOutput: "5",
    hint: "Check each character against a, e, i, o and u.",
    starterCodes: {
      javascript: `function solution(text) {
  const vowels = "aeiou";
  let count = 0;

  for (const character of text.toLowerCase()) {
    if (vowels.includes(character)) {
      count++;
    }
  }

  return count;
}

console.log(solution("education"));`,

      python: `def solution(text):
    vowels = "aeiou"
    count = 0

    for character in text.lower():
        if character in vowels:
            count += 1

    return count

print(solution("education"))`,

      c: `#include <stdio.h>

int main() {
    char text[] = "education";
    int count = 0;

    for (int i = 0; text[i] != '\\0'; i++) {
        char character = text[i];

        if (
            character == 'a' ||
            character == 'e' ||
            character == 'i' ||
            character == 'o' ||
            character == 'u'
        ) {
            count++;
        }
    }

    printf("%d", count);

    return 0;
}`,

      cpp: `#include <iostream>
using namespace std;

int main() {
    string text = "education";
    string vowels = "aeiou";
    int count = 0;

    for (char character : text) {
        if (vowels.find(character) != string::npos) {
            count++;
        }
    }

    cout << count;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        String text = "education";
        String vowels = "aeiou";
        int count = 0;

        for (char character : text.toCharArray()) {
            if (vowels.indexOf(character) != -1) {
                count++;
            }
        }

        System.out.println(count);
    }
}`,
    },
  },
  {
    id: 6,
    title: "Factorial of a Number",
    difficulty: "Medium",
    description: "Find the factorial of 5.",
    expectedOutput: "120",
    hint: "Multiply all numbers from 1 to the given number.",
    starterCodes: {
      javascript: `function solution(number) {
  let factorial = 1;

  for (let i = 1; i <= number; i++) {
    factorial *= i;
  }

  return factorial;
}

console.log(solution(5));`,

      python: `def solution(number):
    factorial = 1

    for value in range(1, number + 1):
        factorial *= value

    return factorial

print(solution(5))`,

      c: `#include <stdio.h>

int main() {
    int number = 5;
    int factorial = 1;

    for (int i = 1; i <= number; i++) {
        factorial *= i;
    }

    printf("%d", factorial);

    return 0;
}`,

      cpp: `#include <iostream>
using namespace std;

int main() {
    int number = 5;
    int factorial = 1;

    for (int i = 1; i <= number; i++) {
        factorial *= i;
    }

    cout << factorial;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        int number = 5;
        int factorial = 1;

        for (int i = 1; i <= number; i++) {
            factorial *= i;
        }

        System.out.println(factorial);
    }
}`,
    },
  },
  {
    id: 7,
    title: "Fibonacci Series",
    difficulty: "Medium",
    description: "Print the first 7 Fibonacci numbers.",
    expectedOutput: "0 1 1 2 3 5 8",
    hint: "Each number is the sum of the previous two numbers.",
    starterCodes: {
      javascript: `function solution(count) {
  const result = [];
  let first = 0;
  let second = 1;

  for (let i = 0; i < count; i++) {
    result.push(first);

    const next = first + second;
    first = second;
    second = next;
  }

  return result.join(" ");
}

console.log(solution(7));`,

      python: `def solution(count):
    result = []
    first = 0
    second = 1

    for _ in range(count):
        result.append(first)
        first, second = second, first + second

    return " ".join(map(str, result))

print(solution(7))`,

      c: `#include <stdio.h>

int main() {
    int count = 7;
    int first = 0;
    int second = 1;

    for (int i = 0; i < count; i++) {
        printf("%d", first);

        if (i < count - 1) {
            printf(" ");
        }

        int next = first + second;
        first = second;
        second = next;
    }

    return 0;
}`,

      cpp: `#include <iostream>
using namespace std;

int main() {
    int count = 7;
    int first = 0;
    int second = 1;

    for (int i = 0; i < count; i++) {
        cout << first;

        if (i < count - 1) {
            cout << " ";
        }

        int next = first + second;
        first = second;
        second = next;
    }

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        int count = 7;
        int first = 0;
        int second = 1;

        for (int i = 0; i < count; i++) {
            System.out.print(first);

            if (i < count - 1) {
                System.out.print(" ");
            }

            int next = first + second;
            first = second;
            second = next;
        }
    }
}`,
    },
  },
  {
    id: 8,
    title: "Remove Duplicates",
    difficulty: "Medium",
    description: "Remove duplicate values from [1, 2, 2, 3, 4, 4, 5].",
    expectedOutput: "1 2 3 4 5",
    hint: "Use a set or maintain a list of unique values.",
    starterCodes: {
      javascript: `const numbers = [1, 2, 2, 3, 4, 4, 5];

const unique = [...new Set(numbers)];

console.log(unique.join(" "));`,

      python: `numbers = [1, 2, 2, 3, 4, 4, 5]

unique = list(dict.fromkeys(numbers))

print(*unique)`,

      c: `#include <stdio.h>

int main() {
    int numbers[] = {1, 2, 2, 3, 4, 4, 5};
    int size = 7;

    for (int i = 0; i < size; i++) {
        int duplicate = 0;

        for (int j = 0; j < i; j++) {
            if (numbers[i] == numbers[j]) {
                duplicate = 1;
                break;
            }
        }

        if (!duplicate) {
            printf("%d", numbers[i]);

            if (numbers[i] != 5) {
                printf(" ");
            }
        }
    }

    return 0;
}`,

      cpp: `#include <iostream>
#include <set>
using namespace std;

int main() {
    int numbers[] = {1, 2, 2, 3, 4, 4, 5};

    set<int> unique(numbers, numbers + 7);

    int index = 0;

    for (int number : unique) {
        cout << number;

        if (index < unique.size() - 1) {
            cout << " ";
        }

        index++;
    }

    return 0;
}`,

      java: `import java.util.LinkedHashSet;

public class Main {
    public static void main(String[] args) {
        int[] numbers = {1, 2, 2, 3, 4, 4, 5};

        LinkedHashSet<Integer> unique =
            new LinkedHashSet<>();

        for (int number : numbers) {
            unique.add(number);
        }

        int index = 0;

        for (int number : unique) {
            System.out.print(number);

            if (index < unique.size() - 1) {
                System.out.print(" ");
            }

            index++;
        }
    }
}`,
    },
  },
  {
    id: 9,
    title: "Second Largest Number",
    difficulty: "Medium",
    description: "Find the second largest number in [12, 35, 1, 10, 34, 1].",
    expectedOutput: "34",
    hint: "Track the largest and second largest values separately.",
    starterCodes: {
      javascript: `function solution(numbers) {
  const unique = [...new Set(numbers)];

  unique.sort((a, b) => b - a);

  return unique[1];
}

console.log(solution([12, 35, 1, 10, 34, 1]));`,

      python: `def solution(numbers):
    unique = sorted(set(numbers), reverse=True)

    return unique[1]

print(solution([12, 35, 1, 10, 34, 1]))`,

      c: `#include <stdio.h>
#include <limits.h>

int main() {
    int numbers[] = {12, 35, 1, 10, 34, 1};
    int size = 6;

    int largest = INT_MIN;
    int second = INT_MIN;

    for (int i = 0; i < size; i++) {
        if (numbers[i] > largest) {
            second = largest;
            largest = numbers[i];
        } else if (
            numbers[i] > second &&
            numbers[i] != largest
        ) {
            second = numbers[i];
        }
    }

    printf("%d", second);

    return 0;
}`,

      cpp: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int numbers[] = {12, 35, 1, 10, 34, 1};

    int largest = INT_MIN;
    int second = INT_MIN;

    for (int number : numbers) {
        if (number > largest) {
            second = largest;
            largest = number;
        } else if (
            number > second &&
            number != largest
        ) {
            second = number;
        }
    }

    cout << second;

    return 0;
}`,

      java: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {
            12, 35, 1, 10, 34, 1
        };

        int largest = Integer.MIN_VALUE;
        int second = Integer.MIN_VALUE;

        for (int number : numbers) {
            if (number > largest) {
                second = largest;
                largest = number;
            } else if (
                number > second &&
                number != largest
            ) {
                second = number;
            }
        }

        System.out.println(second);
    }
}`,
    },
  },
  {
    id: 10,
    title: "Valid Parentheses",
    difficulty: "Hard",
    description: "Check whether the brackets ()[]{} are valid.",
    expectedOutput: "Valid",
    hint: "Use a stack and match every closing bracket.",
    starterCodes: {
      javascript: `function solution(text) {
  const stack = [];

  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  for (const character of text) {
    if ("([{".includes(character)) {
      stack.push(character);
    } else {
      if (stack.pop() !== pairs[character]) {
        return "Invalid";
      }
    }
  }

  return stack.length === 0
    ? "Valid"
    : "Invalid";
}

console.log(solution("()[]{}"));`,

      python: `def solution(text):
    stack = []

    pairs = {
        ")": "(",
        "]": "[",
        "}": "{",
    }

    for character in text:
        if character in "([{":
            stack.append(character)
        else:
            if not stack:
                return "Invalid"

            if stack.pop() != pairs[character]:
                return "Invalid"

    return "Valid" if not stack else "Invalid"

print(solution("()[]{}"))`,

      c: `#include <stdio.h>
#include <string.h>

int main() {
    char text[] = "()[]{}";
    char stack[100];

    int top = -1;
    int valid = 1;

    for (int i = 0; i < strlen(text); i++) {
        char character = text[i];

        if (
            character == '(' ||
            character == '[' ||
            character == '{'
        ) {
            stack[++top] = character;
        } else {
            if (top == -1) {
                valid = 0;
                break;
            }

            char opening = stack[top--];

            if (
                (character == ')' && opening != '(') ||
                (character == ']' && opening != '[') ||
                (character == '}' && opening != '{')
            ) {
                valid = 0;
                break;
            }
        }
    }

    if (top != -1) {
        valid = 0;
    }

    printf("%s", valid ? "Valid" : "Invalid");

    return 0;
}`,

      cpp: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    string text = "()[]{}";
    stack<char> brackets;

    bool valid = true;

    for (char character : text) {
        if (
            character == '(' ||
            character == '[' ||
            character == '{'
        ) {
            brackets.push(character);
        } else {
            if (brackets.empty()) {
                valid = false;
                break;
            }

            char opening = brackets.top();
            brackets.pop();

            if (
                (character == ')' && opening != '(') ||
                (character == ']' && opening != '[') ||
                (character == '}' && opening != '{')
            ) {
                valid = false;
                break;
            }
        }
    }

    if (!brackets.empty()) {
        valid = false;
    }

    cout << (valid ? "Valid" : "Invalid");

    return 0;
}`,

      java: `import java.util.Stack;

public class Main {
    public static void main(String[] args) {
        String text = "()[]{}";

        Stack<Character> stack =
            new Stack<>();

        boolean valid = true;

        for (char character : text.toCharArray()) {
            if (
                character == '(' ||
                character == '[' ||
                character == '{'
            ) {
                stack.push(character);
            } else {
                if (stack.isEmpty()) {
                    valid = false;
                    break;
                }

                char opening = stack.pop();

                if (
                    (character == ')' && opening != '(') ||
                    (character == ']' && opening != '[') ||
                    (character == '}' && opening != '{')
                ) {
                    valid = false;
                    break;
                }
            }
        }

        if (!stack.isEmpty()) {
            valid = false;
        }

        System.out.println(valid ? "Valid" : "Invalid");
    }
}`,
    },
  },
];

const languageLabels = {
  javascript: "JavaScript",
  python: "Python",
  c: "C",
  cpp: "C++",
  java: "Java",
};

const monacoLanguages = {
  javascript: "javascript",
  python: "python",
  c: "c",
  cpp: "cpp",
  java: "java",
};

export default function Coding() {
  const [selectedProblem, setSelectedProblem] = useState(problems[0]);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(problems[0].starterCodes.javascript);

  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");
  const [runtime, setRuntime] = useState("");
  const [loading, setLoading] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState([]);

  const normalizeOutput = (value) => {
    return String(value ?? "")
      .replace(/\r\n/g, "\n")
      .trim();
  };

  const handleProblemChange = (problem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCodes[language]);
    setStdin("");
    setOutput("");
    setStatus("");
    setRuntime("");
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(selectedProblem.starterCodes[newLanguage]);
    setOutput("");
    setStatus("");
    setRuntime("");
  };

  const runCode = async () => {
    try {
      setLoading(true);
      setOutput("Running code...");
      setStatus("");
      setRuntime("");

      const response = await fetch("http://127.0.0.1:8000/api/coding/run/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          language,
          stdin,
        }),
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error("Backend returned an invalid response.");
      }

      console.log("Run code response:", data);

      const finalOutput = normalizeOutput(data.output);
      const expectedOutput = normalizeOutput(selectedProblem.expectedOutput);

      setRuntime(data.time || "");

      if (!response.ok || !data.success) {
        const executionError =
          normalizeOutput(data.error) ||
          normalizeOutput(data.stderr) ||
          finalOutput ||
          "Execution failed.";

        setOutput(executionError);
        setStatus("Execution Error");
        return;
      }

      setOutput(finalOutput || "Program completed, but nothing was printed.");

      if (finalOutput === expectedOutput) {
        setStatus("Accepted");

        setSolvedProblems((previous) =>
          previous.includes(selectedProblem.id)
            ? previous
            : [...previous, selectedProblem.id],
        );
      } else {
        setStatus("Wrong Answer");
      }
    } catch (error) {
      console.error("Coding API error:", error);
      setOutput(error.message);
      setStatus("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="coding-page">
        <header className="coding-header">
          <div>
            <p className="coding-label">CODING PRACTICE</p>

            <h1>Multi-Language Coding Platform</h1>

            <span>
              Practice JavaScript, Python, C, C++ and Java using the Docker code
              runner.
            </span>
          </div>

          <div className="coding-summary">
            <div>
              <FaFire />

              <span>
                <strong>15 Days</strong>
                Coding Streak
              </span>
            </div>

            <div>
              <FaCheckCircle />

              <span>
                <strong>
                  {solvedProblems.length}/{problems.length}
                </strong>
                Solved
              </span>
            </div>
          </div>
        </header>

        <div className="coding-workspace">
          <aside className="coding-question-sidebar">
            <div className="question-sidebar-header">
              <h2>Problems</h2>
              <span>{problems.length}</span>
            </div>

            <div className="coding-problem-list">
              {problems.map((problem) => (
                <button
                  type="button"
                  key={problem.id}
                  className={
                    selectedProblem.id === problem.id
                      ? "coding-problem-item active"
                      : "coding-problem-item"
                  }
                  onClick={() => handleProblemChange(problem)}
                >
                  <span className="problem-number">
                    {solvedProblems.includes(problem.id) ? (
                      <FaCheckCircle />
                    ) : (
                      problem.id
                    )}
                  </span>

                  <div>
                    <h4>{problem.title}</h4>

                    <p className={problem.difficulty.toLowerCase()}>
                      {problem.difficulty}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <main className="coding-content">
            <section className="coding-problem-details">
              <div className="problem-details-header">
                <div>
                  <span
                    className={`difficulty-badge ${selectedProblem.difficulty.toLowerCase()}`}
                  >
                    {selectedProblem.difficulty}
                  </span>

                  <h2>
                    {selectedProblem.id}. {selectedProblem.title}
                  </h2>
                </div>

                <div className="problem-language">
                  <label htmlFor="language">Language</label>

                  <select
                    id="language"
                    value={language}
                    onChange={(event) =>
                      handleLanguageChange(event.target.value)
                    }
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="c">C</option>
                    <option value="cpp">C++</option>
                    <option value="java">Java</option>
                  </select>
                </div>
              </div>

              <p className="problem-description">
                {selectedProblem.description}
              </p>

              <div className="problem-information-grid">
                <div className="expected-output-box">
                  <h3>Expected Output</h3>
                  <pre>{selectedProblem.expectedOutput}</pre>
                </div>

                <div className="ai-hint-box">
                  <FaRobot />

                  <div>
                    <h3>AI Hint</h3>
                    <p>{selectedProblem.hint}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="coding-editor-card">
              <div className="coding-editor-toolbar">
                <h2>
                  <FaCode />
                  {languageLabels[language]} Editor
                </h2>

                <button
                  type="button"
                  className="run-code-button"
                  onClick={runCode}
                  disabled={loading}
                >
                  <FaPlay />
                  {loading ? "Running..." : "Run Code"}
                </button>
              </div>

              <div className="monaco-editor-wrapper">
                <Editor
                  height="460px"
                  theme="vs-dark"
                  language={monacoLanguages[language]}
                  value={code}
                  onChange={(value) => setCode(value || "")}
                  options={{
                    automaticLayout: true,
                    fontSize: 15,
                    lineHeight: 24,
                    minimap: {
                      enabled: false,
                    },
                    wordWrap: "on",
                    scrollBeyondLastLine: false,
                    padding: {
                      top: 16,
                      bottom: 16,
                    },
                  }}
                />
              </div>

              <div className="custom-input-section">
                <label htmlFor="stdin">Custom Input</label>

                <textarea
                  id="stdin"
                  value={stdin}
                  onChange={(event) => setStdin(event.target.value)}
                  placeholder="Optional custom input..."
                />
              </div>
            </section>

            <section className="coding-output-card">
              <div className="output-header">
                <h2>Output</h2>

                {runtime && (
                  <span>
                    <FaClock />
                    {runtime}
                  </span>
                )}
              </div>

              <div
                className={`output-console ${
                  status === "Accepted" ? "accepted" : status ? "failed" : ""
                }`}
              >
                {status && (
                  <div className="output-status">
                    {status === "Accepted" ? (
                      <FaCheckCircle />
                    ) : (
                      <FaTimesCircle />
                    )}

                    <strong>{status}</strong>
                  </div>
                )}

                <pre>{output || "Click Run Code to view the output."}</pre>

                {status === "Wrong Answer" && (
                  <div className="expected-result">
                    <span>Expected:</span>

                    <strong>{selectedProblem.expectedOutput}</strong>
                  </div>
                )}
              </div>
            </section>
          </main>
        </div>
      </div>
    </DashboardLayout>
  );
}

// Creates a folder for a new problem with one file per language:
//   npm run new -- 2 add-two-numbers medium js py cpp
const fs = require("fs");
const path = require("path");

const languages = {
  js:    { name: "JavaScript", file: "solution.js" },
  ts:    { name: "TypeScript", file: "solution.ts" },
  py:    { name: "Python", file: "solution.py" },
  java:  { name: "Java", file: "Solution.java" },
  cs:    { name: "C#", file: "Solution.cs" },
  go:    { name: "Go", file: "solution.go" },
  kt:    { name: "Kotlin", file: "Solution.kt" },
  swift: { name: "Swift", file: "Solution.swift" },
  dart:  { name: "Dart", file: "solution.dart" },
  php:   { name: "PHP", file: "solution.php" },
  rb:    { name: "Ruby", file: "solution.rb" },
  rs:    { name: "Rust", file: "solution.rs" },
  scala: { name: "Scala", file: "Solution.scala" },
  ex:    { name: "Elixir", file: "solution.ex" },
  erl:   { name: "Erlang", file: "solution.erl" },
  rkt:   { name: "Racket", file: "solution.rkt" },
  c:     { name: "C", file: "solution.c" },
  cpp:   { name: "C++", file: "solution.cpp" },
};

const [number, slug, difficulty = "easy", ...chosen] = process.argv.slice(2);
if (!number || !slug) {
  console.log("Usage: npm run new -- <number> <slug> <easy|medium|hard> [language codes, see README]");
  process.exit(1);
}

const unknown = chosen.filter((code) => !languages[code]);
if (unknown.length) {
  console.log("Unknown language:", unknown.join(", "), "| use:", Object.keys(languages).join(" "));
  process.exit(1);
}
const codes = chosen.length ? chosen : ["js"];

const id = String(number).padStart(4, "0");
const folder = path.join(__dirname, "..", "problems", `${id}-${slug}`);
fs.mkdirSync(folder, { recursive: true });

const title = slug
  .split("-")
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");
const level = difficulty[0].toUpperCase() + difficulty.slice(1);

const readme = path.join(folder, "README.md");
if (!fs.existsSync(readme)) {
  fs.writeFileSync(
    readme,
    `# ${number}. ${title}

**Difficulty:** ${level} · [Problem on LeetCode](https://leetcode.com/problems/${slug}/)

## Idea

<!-- How I solved it, in 2-3 sentences -->

## Complexity

- Time: O(?)
- Space: O(?)

## What I learned

<!-- Anything new: a trick, a language feature, a mistake -->
`,
  );
}

// Existing files are never overwritten, so the same command can add a new language later
for (const code of codes) {
  const file = path.join(folder, languages[code].file);
  if (fs.existsSync(file)) {
    console.log("Skipped (already there):", languages[code].file);
    continue;
  }
  fs.writeFileSync(file, "");
  console.log("Created", path.relative(process.cwd(), file));
}

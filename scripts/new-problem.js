// Creates a folder for a new problem:
//   npm run new -- 2 add-two-numbers easy|medium|hard
const fs = require("fs");
const path = require("path");

const [number, slug, difficulty = "easy"] = process.argv.slice(2);
if (!number || !slug) {
  console.log("Usage: npm run new -- <number> <slug> [easy|medium|hard]");
  process.exit(1);
}

const id = String(number).padStart(4, "0");
const folder = path.join(__dirname, "..", "problems", `${id}-${slug}`);
if (fs.existsSync(folder)) {
  console.log("Already exists:", folder);
  process.exit(1);
}

const title = slug
  .split("-")
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");
const functionName = slug.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const level = difficulty[0].toUpperCase() + difficulty.slice(1);

fs.mkdirSync(folder, { recursive: true });

fs.writeFileSync(
  path.join(folder, "README.md"),
  `# ${number}. ${title}

**Difficulty:** ${level} · [Problem on LeetCode](https://leetcode.com/problems/${slug}/)

## Idea

<!-- How I solved it, in 2-3 sentences -->

## Complexity

- Time: O(?)
- Space: O(?)
`,
);

fs.writeFileSync(
  path.join(folder, "solution.js"),
  `function ${functionName}() {
  // write the solution here
}

module.exports = { ${functionName} };
`,
);

fs.writeFileSync(
  path.join(folder, "solution.test.js"),
  `const test = require("node:test");
const assert = require("node:assert");
const { ${functionName} } = require("./solution");

test("example 1", () => {
  // assert.deepStrictEqual(${functionName}(input), expected);
});
`,
);

console.log("Created", path.relative(process.cwd(), folder));

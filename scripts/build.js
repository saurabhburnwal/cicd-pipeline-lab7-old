// Builds the website into dist/: index.html (fine table) and build.json (build details).
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { calculateFine, FIRST_WEEK_RATE, LATER_RATE, MAX_FINE } = require("../src/fine");
const pkg = require("../package.json");

function shortCommit() {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "none";
  }
}

const build = {
  version: pkg.version,
  deployedBy: process.env.DEPLOYED_BY || "local build",
  commit: shortCommit(),
  builtAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }),
};

const rows = [1, 3, 7, 10, 15, 30, 60]
  .map((d) => `        <tr><td>${d}</td><td>Rs ${calculateFine(d)}</td></tr>`)
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Library Fine Calculator</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #eef2f5; color: #1f2933; margin: 0; }
    main { max-width: 560px; margin: 48px auto; background: #fff; border-radius: 10px; padding: 32px 40px; box-shadow: 0 2px 10px rgba(0,0,0,.08); }
    h1 { margin: 0 0 4px; font-size: 28px; }
    .sub { margin: 0 0 16px; color: #52606d; }
    .rules { margin: 0 0 24px; padding: 12px 12px 12px 32px; background: #fff8e1; border-radius: 6px; line-height: 1.7; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #e4e7eb; }
    th { background: #f5f7fa; }
    .build { margin-top: 28px; padding: 12px 16px; background: #e3f8ec; border-left: 4px solid #1f9d55; font-size: 14px; line-height: 1.6; }
  </style>
</head>
<body>
  <main>
    <h1>Library Fine Calculator</h1>
    <p class="sub">Fine charged for returning a book late</p>
    <ul class="rules">
      <li>Rs ${FIRST_WEEK_RATE} per day for the first 7 days</li>
      <li>Rs ${LATER_RATE} per day after the first week</li>
      <li>The fine never goes above Rs ${MAX_FINE}</li>
    </ul>
    <table>
      <thead><tr><th>Days late</th><th>Fine</th></tr></thead>
      <tbody>
${rows}
      </tbody>
    </table>
    <div class="build">
      <b>Version:</b> ${build.version}<br>
      <b>Deployed by:</b> ${build.deployedBy}<br>
      <b>Commit:</b> ${build.commit} &nbsp; <b>Built:</b> ${build.builtAt}
    </div>
  </main>
</body>
</html>
`;

const dist = path.join(__dirname, "..", "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
fs.writeFileSync(path.join(dist, "index.html"), html);
fs.writeFileSync(path.join(dist, "build.json"), JSON.stringify(build, null, 2) + "\n");
console.log(`Built dist/ for version ${build.version} (${build.deployedBy}, commit ${build.commit})`);

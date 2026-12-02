// Serves the built website, a health check and a small fine API.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { calculateFine } = require("./fine");

const PORT = process.env.PORT || 3000;
const dist = path.join(__dirname, "..", "dist");
const page = fs.readFileSync(path.join(dist, "index.html"));
const build = JSON.parse(fs.readFileSync(path.join(dist, "build.json"), "utf8"));

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body) + "\n");
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/health") {
    return sendJson(res, 200, { status: "ok", ...build });
  }

  if (url.pathname === "/api/fine") {
    const days = Number(url.searchParams.get("days"));
    try {
      return sendJson(res, 200, { daysLate: days, fine: calculateFine(days) });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(page);
}).listen(PORT, () => {
  console.log(`Library fine app ${build.version} running on port ${PORT}`);
});

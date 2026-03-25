const http = require("http");
const PORT = 3000;
http.createServer((req, res) => {
  res.writeHead(200, {"Content-Type": "text/plain"});
  res.end("CI/CD Pipeline Fully Automated!");
}).listen(PORT, "0.0.0.0", () => console.log("Server running on port " + PORT));

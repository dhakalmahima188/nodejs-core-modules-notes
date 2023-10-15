const http = require("http");
const fs = require("fs");
const dotenv = require("dotenv");

// Load environment variables from the .env file
dotenv.config();
const port = process.env.PORT || 8082;
const server = http.createServer((req, res) => {
  res.statusCode = 200;

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>Homepage: Mahima Dhakal</h1>");
  } else if (req.url === "/about") {
    res.end("<h1>About: Mahima Dhakal</h1>");
  } else if (req.url === "/check") {
    const data = fs.readFileSync("./templates/index.html");
    res.end(data);
  } else {
    res.statusCode = 400;
    res.end("<h1>Not Found</h1>");
  }
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

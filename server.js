const http = require("http");
const fs = require("fs");
const file = "./users.json";
function read() {
  return JSON.parse(fs.readFileSync(file));
}

function write(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
const server = http.createServer((req, res) => {
  // GET all
  if (req.method === "GET" && req.url === "/user") {
    return res.end(JSON.stringify(read()));
  }
  // GET by id
  if (req.method === "GET" && req.url.startsWith("/user/")) {
    const id = req.url.split("/")[2];
    const user = read().find(u => u.id == id);
    return res.end(JSON.stringify(user || {}));
  }
  // POST
  if (req.method === "POST" && req.url === "/user") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const newUser = JSON.parse(body);
      let users = read();
      if (users.find(u => u.email === newUser.email)) {
        return res.end("Email exists");
        }
      newUser.id = Date.now();
      users.push(newUser);
      write(users);

      res.end("Added");
    });
  }
  // PATCH
  if (req.method === "PATCH" && req.url.startsWith("/user/")) {
    const id = req.url.split("/")[2];
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const updates = JSON.parse(body);
      let users = read();
      users = users.map(u => u.id == id ? { ...u, ...updates } : u);
      write(users);
      res.end("Updated");
    });
  }
  // DELETE
  if (req.method === "DELETE" && req.url.startsWith("/user/")) {
    const id = req.url.split("/")[2];
    let users = read();
    users = users.filter(u => u.id != id);
    write(users);
    res.end("Deleted");
  }
  res.end("Not Found");
});
server.listen(3000, () => console.log("Running on 3000"));
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

// 1. read chunks
function readChunks(filePath) {
  const stream = fs.createReadStream(filePath, "utf-8");
  stream.on("data", chunk => console.log(chunk));
}

// 2. copy file
function copyFile(src, dest) {
  fs.createReadStream(src).pipe(fs.createWriteStream(dest));
}

// 3. compress
function compress(src, dest) {
  pipeline(
    fs.createReadStream(src),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) console.log("Error");
      else console.log("Done");
    }
  );
}
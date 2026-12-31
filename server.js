const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "public");
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".ico":"image/x-icon"};
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent((req.url || "/").split("?")[0]);
  if (pathname === "/api/health") {
    res.writeHead(200,{"content-type":"application/json","cache-control":"no-store"});
    return res.end(JSON.stringify({ok:true,app:"WebLens Studio",status:"live",region:"singapore"}));
  }
  const requested = pathname === "/" ? "index.html" : pathname === "/admin" || pathname === "/admin/" ? "admin.html" : pathname.replace(/^\/+/, "");
  const file = path.resolve(root, requested);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file,(err,data) => {
    if (err) { res.writeHead(404,{"content-type":"text/plain; charset=utf-8"}); return res.end("Not found"); }
    res.writeHead(200,{"content-type":mime[path.extname(file)] || "application/octet-stream","x-content-type-options":"nosniff","cache-control":"no-cache"});
    res.end(data);
  });
});
const port = Number(process.env.PORT || 3000);
server.listen(port,"0.0.0.0",()=>console.log("WebLens Studio listening on",port));

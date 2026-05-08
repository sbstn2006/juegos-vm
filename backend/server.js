const http = require("http");

const juegos = [
  { id: 1, nombre: "Minecraft" },
  { id: 2, nombre: "Fortnite" },
  { id: 3, nombre: "FIFA 25" },
  { id: 4, nombre: "GTA V" },
  { id: 5, nombre: "Valorant" },
];

const server = http.createServer((req, res) => {

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Endpoint API
  if (req.method === "GET" && req.url === "/juegos") {

    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify(juegos));
    return;
  }

  // 404
  res.writeHead(404);
  res.end("Ruta no encontrada");
});

server.listen(3000, () => {
  console.log("Backend en http://localhost:3000");
});
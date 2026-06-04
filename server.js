const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.static(__dirname));

let db;

function connectDatabase() {
  db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "grapesjs_odev"
  });

  db.connect((err) => {
    if (err) {
      console.log("MySQL hazır değil, tekrar deneniyor...");
      setTimeout(connectDatabase, 3000);
    } else {
      console.log("MySQL bağlantısı başarılı");
    }
  });
}

connectDatabase();

app.post("/save", (req, res) => {
  const { html, css, data } = req.body;

  const fullHtml = `
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Kaydedilen Sayfa</title>
<style>
${css}
</style>
</head>
<body>
${html}
</body>
</html>
`;

  if (!fs.existsSync("pages")) {
    fs.mkdirSync("pages");
  }

  fs.writeFileSync(path.join("pages", "saved-page.html"), fullHtml);

  db.query(
    "INSERT INTO pages (html, css, data) VALUES (?, ?, ?)",
    [html, css, JSON.stringify(data)],
    (err) => {
      if (err) {
        console.log(err);
        res.json({
          success: false,
          message: "Kayıt başarısız"
        });
      } else {
        res.json({
          success: true,
          message: "Tasarım başarıyla kaydedildi"
        });
      }
    }
  );
});

app.listen(3000, () => {
  console.log("Sunucu çalışıyor:");
  console.log("http://localhost:3000");
});
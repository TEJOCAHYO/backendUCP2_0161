require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const v1Routes = require("./routes/v1");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", v1Routes);

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "API TernakKU berjalan normal",
  });
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Koneksi MySQL berhasil.");
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log("Tabel Account & Hewan berhasil disinkronisasi.");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal terhubung ke database:", err);
  });

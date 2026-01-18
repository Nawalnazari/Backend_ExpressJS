import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server sedang berjalan di http://localhost:${PORT}`);
  console.log(`📡 API sedia untuk digunakan oleh React Native app anda!`);
});

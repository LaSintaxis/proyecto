// backend/config/db.js
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log("🧾 [db.js] MONGODB_URI cargado desde .env:", process.env.MONGODB_URI);

module.exports = {
  url: process.env.MONGODB_URI || "mongodb://54.205.137.30:27017/pangea1"
};

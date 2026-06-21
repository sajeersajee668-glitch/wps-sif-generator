const path = require("path");
require("dotenv").config();

const APP_PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, "..", "..", "uploads");
const OUTPUT_DIR = process.env.OUTPUT_DIR || path.join(__dirname, "..", "..", "outputs");
const LOG_DIR = process.env.LOG_DIR || path.join(__dirname, "..", "..", "logs");

module.exports = { APP_PORT, UPLOAD_DIR, OUTPUT_DIR, LOG_DIR };

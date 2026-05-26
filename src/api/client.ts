import "dotenv/config";
import axios from "axios";

const API_KEY = process.env.API_KEY;
const BASE_URL = process.env.BASE_URL;

if (!API_KEY) {
  throw new Error("Missing API_KEY");
}

if (!BASE_URL) {
  throw new Error("Missing BASE_URL");
}

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
  },
  timeout: 10000,
});
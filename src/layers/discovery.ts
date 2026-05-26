import { api } from "../api/client.js";

const endpoints = [
  "/api/v1/key",
  "/api/v1/keys",
  "/api/v1/decryption-key",
  "/api/v1/decrypt",
  "/api/v1/challenge",
  "/api/v1/session",
  "/api/v1/config",
  "/api/v1/meta",
  "/api/v1/info",
];

export async function discoverEndpoints() {

  for (const endpoint of endpoints) {

    try {

      const response = await api.get(endpoint);

      console.log("\nSUCCESS:", endpoint);

      console.log(response.status);

      console.log(response.data);

    } catch (error: any) {

      console.log("\nFAILED:", endpoint);

      console.log(
        "Status:",
        error.response?.status
      );

      console.log(
        "Data:",
        error.response?.data
      );
    }
  }
}
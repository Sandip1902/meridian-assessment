import { api } from "./api/client.js";

async function main() {
  try {
    const response = await api.get("/api/v1/dataset");

    console.log(response.data);

  } catch (error: any) {
    console.log(error.response?.data || error.message);
  }
}

main();
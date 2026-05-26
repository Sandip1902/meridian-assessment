import { api } from "../api/client.js";

export async function probeStats() {

  try {

    const response = await api.get(
      "/api/v1/stats"
    );

    console.log(
      "\nSTATUS:\n"
    );

    console.log(response.status);

    console.log(
      "\nHEADERS:\n"
    );

    console.log(response.headers);

    console.log(
      "\nDATA:\n"
    );

    console.log(response.data);

  } catch (error: any) {

    console.log(
      error.response?.data
    );
  }
}
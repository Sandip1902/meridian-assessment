import { api } from "../api/client.js";

export async function probeSubmit() {

  try {

    const response = await api.post(
      "/api/v1/submit",
      {
        type: "test",
        value: "test"
      }
    );

    console.log(
      "Status:",
      response.status
    );

    console.log(response.data);

  } catch (error: any) {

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
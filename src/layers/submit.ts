import { api } from "../api/client.js";

export async function submitLayer1() {

  try {

    const response = await api.post(
      "/api/v1/submit",
      {
        type: "content_hash",
        value:
          "654c31af2f7b57bdace166b0df0ed9af24479e5a81f8e0fddb2d067553126d41",
        notes:
          "SHA256 over concatenated Base64-decoded dataset bytes in retrieval order."
      }
    );

    console.log(
      "SUCCESS:"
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
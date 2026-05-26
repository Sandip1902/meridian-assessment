import { api } from "../api/client.js";

export async function submitRepo() {

  try {

    const response = await api.post(
      "/api/v1/submit",
      {
        type: "repo",

        value:
          "https://github.com/YOUR_USERNAME/meridian-assessment",

        notes:
          "Final repository containing protocol investigation, integrity analysis, batch retrieval tooling, and Layer 4 findings."
      }
    );

    console.log("SUCCESS:");

    console.log(response.data);

  } catch (error: any) {

    console.log(
      error.response?.data
    );
  }
}
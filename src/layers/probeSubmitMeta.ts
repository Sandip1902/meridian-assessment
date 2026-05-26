import { api } from "../api/client.js";

export async function probeSubmitMeta() {

  try {

    const response = await api.options(
      "/api/v1/submit"
    );

    console.log(
      "STATUS:",
      response.status
    );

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
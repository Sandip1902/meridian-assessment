import { api } from "../api/client.js";

export async function submitLayer1() {

  try {

    const response = await api.post(
      "/api/v1/submit",
      {
        type: "repo",

        value:
          "ewmEWowejCalH9Z1jPbRWlOdti2yyJ620fCUz5/dn7o=",

        notes:
          "SHA256 base64 digest over canonical JSON serialization of the fully retrieved ordered dataset after discovering additional accessible records beyond the initially assumed range boundary."
      }
    );

    console.log("SUCCESS:");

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
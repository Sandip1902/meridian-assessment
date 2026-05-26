import { api } from "../api/client.js";

export async function probeRange() {

    const ranges = [
        "0-99",
        "100-199",
        "200-299",
        "300-399",
        "400-499",
        "500-595"
      ];
  for (const range of ranges) {

    try {

      const response = await api.get(
        "/api/v1/dataset",
        {
          params: {
            batch: true,
            range,
          },
        }
      );

      console.log(
        `\nSUCCESS ${range}\n`
      );

      console.log(
        "Count:",
        response.data.data?.length
      );

      console.log(
        response.data
      );

    } catch (error: any) {

      console.log(
        `\nFAILED ${range}\n`
      );

      console.log(
        error.response?.status
      );

      console.log(
        error.response?.data
      );
    }
  }
}
import fs from "fs";
import { api } from "../api/client.js";
import { sleep } from "../utils/retry.js";

export async function fetchDatasetBatch() {

  const allData: string[] = [];

  const ranges = [
    "0-99",
    "100-199",
    "200-299",
    "300-399",
    "400-499",
    "500-549",
  ];

  for (const range of ranges) {

    try {

      console.log(`Fetching range ${range}`);

      const response = await api.get(
        "/api/v1/dataset",
        {
          params: {
            batch: true,
            range,
          },
        }
      );

      const body = response.data;

      console.log(
        `Received ${body.count} records`
      );

      allData.push(...body.data);

    } catch (error: any) {

      if (error.response?.status === 429) {

        const retryAfter =
          error.response.data.retry_after || 1;

        console.log(
          `Rate limited. Waiting ${retryAfter}s`
        );

        await sleep(retryAfter * 1000);

        continue;
      }

      throw error;
    }
  }

  fs.writeFileSync(
    "data/dataset.json",
    JSON.stringify(allData, null, 2)
  );

  console.log(
    `Saved ${allData.length} records`
  );

  return allData;
}
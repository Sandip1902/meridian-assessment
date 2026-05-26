import fs from "fs";
import { api } from "../api/client.js";
import { sleep } from "../utils/retry.js";

export async function fetchDatasetBatch() {

  const allData: string[] = [];
  const etags: string[] = [];
  const allResponses: any[] = [];

  const ranges = [
    "0-99",
    "100-199",
    "200-299",
    "300-399",
    "400-499",
    "500-549",
  ];

  for (const range of ranges) {

    let success = false;

    while (!success) {

      try {

        console.log(`Fetching ${range}`);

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
            `ETag for ${range}:`,
            response.headers.etag,
            etags.push(response.headers.etag)
          );
          fs.writeFileSync(
            "data/etags.json",
            JSON.stringify(etags, null, 2)
          );
          allResponses.push(response.data);
          
          allData.push(
            ...response.data.data
          );

        success = true;

      } catch (error: any) {

        if (
          error.response?.status === 429
        ) {

          const retryAfter =
            error.response.data.retry_after || 1;

          console.log(
            `Retrying in ${retryAfter}s`
          );

          await sleep(
            retryAfter * 1000
          );

        } else {

          throw error;
        }
      }
    }
  }

  // Extracted dataset only
  fs.writeFileSync(
    "data/dataset.json",
    JSON.stringify(allData, null, 2)
  );

  // Full transport responses
  fs.writeFileSync(
    "data/dataset-full.json",
    JSON.stringify(allResponses, null, 2)
  );

  console.log(
    `Saved ${allData.length} records`
  );

  return allData;
}
import fs from "fs";
import { api } from "../api/client.js";
import { sleep } from "../utils/retry.js";

export async function fetchDataset() {
  let page = 1;
  let hasMore = true;

  const allData: string[] = [];

  while (hasMore) {
    try {
      console.log(`Fetching page ${page}...`);

      const response = await api.get(
        "/api/v1/dataset",
        {
          params: { page },
        }
      );

      const body = response.data;

      allData.push(...body.data);

      hasMore = body.has_more;

      console.log(
        `Collected: ${allData.length}`
      );

      page++;

    } catch (error: any) {

      // RATE LIMIT HANDLING
      if (error.response?.status === 429) {

        const retryAfter =
          error.response.data.retry_after || 1;

        console.log(
          `Rate limited. Waiting ${retryAfter}s...`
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

  console.log("Dataset saved.");

  return allData;
}
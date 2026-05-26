import { api } from "../api/client.js";

export async function probeDataset() {

  const tests = [
    {
      label: "invalid range format",
      params: {
        batch: true,
        range: "abc",
      },
    },
    {
      label: "negative range",
      params: {
        batch: true,
        range: "-1-10",
      },
    },
    {
      label: "huge range",
      params: {
        batch: true,
        range: "0-9999",
      },
    },
    {
      label: "missing range",
      params: {
        batch: true,
      },
    },
    {
      label: "page_size max test",
      params: {
        page_size: 999,
      },
    },
  ];

  for (const test of tests) {

    try {

      console.log(`\nTEST: ${test.label}`);

      const response = await api.get(
        "/api/v1/dataset",
        {
          params: test.params,
        }
      );

      console.log("Status:", response.status);

      console.log(response.data);

    } catch (error: any) {

      console.log("Status:",
        error.response?.status
      );

      console.log("Data:",
        error.response?.data
      );
    }
  }
}
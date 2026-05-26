import fs from "fs";

export function inspectDataset() {

  const raw = fs.readFileSync(
    "data/dataset.json",
    "utf-8"
  );

  const data: string[] = JSON.parse(raw);

  console.log("Total records:", data.length);

  const unique = new Set(data);

  console.log("Unique records:", unique.size);

  console.log(
    "Duplicates:",
    data.length - unique.size
  );

  console.log("\nFirst record:\n");

  console.log(data[0]);

  console.log("\nLength:", data[0].length);
}
 

export function inspectDecodedRecord() {

  const raw = fs.readFileSync(
    "data/dataset.json",
    "utf-8"
  );

  const data: string[] = JSON.parse(raw);

  const first = data[0];

  // BASE64 DECODE
  const buffer = Buffer.from(first, "base64");

  console.log("Decoded byte length:");
  console.log(buffer.length);

  console.log("\nFirst 32 bytes:\n");

  console.log(buffer.subarray(0, 32));

  console.log("\nUTF8 preview:\n");

  console.log(buffer.toString("utf8"));
}
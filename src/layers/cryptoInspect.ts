import fs from "fs";

export function inspectCipherStructure() {

  const raw = fs.readFileSync(
    "data/dataset.json",
    "utf8"
  );

  const data: string[] = JSON.parse(raw);

  const first = Buffer.from(
    data[0],
    "base64"
  );

  console.log(
    "Decoded Length:",
    first.length
  );

  console.log("\nFirst 64 bytes:\n");

  console.log(first);

  console.log("\nHex Preview:\n");

  console.log(
    first.toString("hex")
  );

  console.log("\n16-byte blocks:\n");

  for (let i = 0; i < first.length; i += 16) {

    const block = first.subarray(i, i + 16);

    console.log(
      `[${i}-${i+15}]`,
      block.toString("hex")
    );
  }
}
import crypto from "crypto";
import fs from "fs";

export function computeHashes() {

  const raw = fs.readFileSync(
    "data/dataset.json",
    "utf8"
  );

  const data: string[] = JSON.parse(raw);

  // 1. RAW FILE HASH
  const rawFileHash = crypto
    .createHash("sha256")
    .update(raw)
    .digest("hex");

  console.log("\nRAW FILE HASH:\n");

  console.log(rawFileHash);

  // 2. CONCAT BASE64 HASH
  const joinedBase64 = data.join("");

  const joinedHash = crypto
    .createHash("sha256")
    .update(joinedBase64)
    .digest("hex");

  console.log("\nJOINED BASE64 HASH:\n");

  console.log(joinedHash);

  // 3. CONCAT DECODED BYTES HASH
  const combinedBuffer = Buffer.concat(
    data.map((x) =>
      Buffer.from(x, "base64")
    )
  );

  const binaryHash = crypto
    .createHash("sha256")
    .update(combinedBuffer)
    .digest("hex");

  console.log("\nCOMBINED BINARY HASH:\n");

  console.log(binaryHash);

  console.log(
    "\nCombined bytes:",
    combinedBuffer.length
  );
}
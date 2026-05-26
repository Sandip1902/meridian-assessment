import crypto from "crypto";
import fs from "fs";

function printHash(
    label: string,
    algorithm: string,
    input: string | Buffer
  ) {
  
    const hex = crypto
      .createHash(algorithm)
      .update(input)
      .digest("hex");
  
    const base64 = crypto
      .createHash(algorithm)
      .update(input)
      .digest("base64");
  
    console.log(`\n${label} (${algorithm} HEX):\n`);
  
    console.log(hex);
  
    console.log(`\n${label} (${algorithm} BASE64):\n`);
  
    console.log(base64);
  }  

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

  // 4. NEWLINE JOINED
const newlineHash = crypto
.createHash("sha256")
.update(data.join("\n"))
.digest("hex");

console.log("\nNEWLINE HASH:\n");

console.log(newlineHash);

// 5. JSON ARRAY HASH
const jsonArrayHash = crypto
.createHash("sha256")
.update(JSON.stringify(data))
.digest("hex");

console.log("\nJSON ARRAY HASH:\n");

console.log(jsonArrayHash);

// 6. COMMA JOINED
const commaHash = crypto
.createHash("sha256")
.update(data.join(","))
.digest("hex");

console.log("\nCOMMA HASH:\n");

console.log(commaHash);
printHash(
  "JSON ARRAY",
  "sha256",
  JSON.stringify(data)
);

printHash(
  "JSON ARRAY",
  "sha512",
  JSON.stringify(data)
);

printHash(
  "JOINED BASE64",
  "sha256",
  data.join("")
);

printHash(
  "JOINED BASE64",
  "sha512",
  data.join("")
);

const fullRaw = fs.readFileSync(
    "data/dataset-full.json",
    "utf8"
  );
  
  const fullResponseHash = crypto
  .createHash("sha256")
  .update(fullRaw)
  .digest("hex");

console.log("\nFULL RESPONSE HASH:\n");

console.log(fullResponseHash);

const fullResponseBase64 = crypto
  .createHash("sha256")
  .update(fullRaw)
  .digest("base64");

console.log("\nFULL RESPONSE HASH BASE64:\n");

console.log(fullResponseBase64);
const etagRaw = fs.readFileSync(
    "data/etags.json",
    "utf8"
  );
  
  const etags: string[] = JSON.parse(etagRaw);
  
  const joinedEtags = etags.join("");
  
  const etagHash = crypto
    .createHash("sha256")
    .update(joinedEtags)
    .digest("hex");
  
  console.log("\nETAG HASH:\n");
  
  console.log(etagHash);
  
  const etagBase64 = crypto
    .createHash("sha256")
    .update(joinedEtags)
    .digest("base64");
  
  console.log("\nETAG HASH BASE64:\n");
  
  console.log(etagBase64);
  console.log(
    "\nCombined bytes:",
    combinedBuffer.length
  );
}
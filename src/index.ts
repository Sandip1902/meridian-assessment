import { computeHashes }
from "./utils/hashing.js";

import { submitRepo } from "./layers/submit.js";
async function main() {

    submitRepo();
}

main();
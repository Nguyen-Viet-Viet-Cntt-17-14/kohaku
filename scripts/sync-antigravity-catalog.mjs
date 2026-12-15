import { execFileSync } from "node:child_process";

execFileSync("python", ["scripts/build-catalog-and-packages.py"], {
  stdio: "inherit",
});

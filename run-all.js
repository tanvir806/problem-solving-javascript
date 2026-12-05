const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.join(__dirname, "src");
const files = fs
  .readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) =>
    fs
      .readdirSync(path.join(root, d.name))
      .filter((f) => /^\d{2}-.*\.js$/.test(f))
      .map((f) => d.name + "/" + f)
  )
  .sort((a, b) => path.basename(a).localeCompare(path.basename(b)));

let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, [path.join(root, file)], { encoding: "utf8" });
  const ok = result.status === 0;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${file}`);
  if (!ok) console.log(result.stderr);
}

console.log(`\n${files.length - failed}/${files.length} files ran successfully`);
process.exit(failed ? 1 : 0);

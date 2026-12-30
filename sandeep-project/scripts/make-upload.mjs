// Copies only what GitHub and Render need into `sandeep-project/`.
// Run `npm run upload-folder` again after changing the site.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

const target = "sandeep-project";
const wanted = [
  "src", "public", "scripts", ".gitignore", "README.md", "eslint.config.mjs",
  "jsconfig.json", "next.config.mjs", "package.json", "package-lock.json", "render.yaml",
];

rmSync(target, { recursive: true, force: true });
mkdirSync(target);
for (const name of wanted) if (existsSync(name)) cpSync(name, `${target}/${name}`, { recursive: true });
console.log(`Ready: upload the ${target} folder`);

// Captures the live apps into public/projects/. CodeGuard runs inside VS Code: save codeguard.png there by hand.
import { execSync } from "node:child_process";
for (const [name, url] of [["mockmate","https://mock-mate-blue.vercel.app/"],["querypilot","https://query-pilot-rust.vercel.app/"]]) {
  execSync(`npx -y playwright@1.55.0 screenshot --viewport-size=1440,900 --wait-for-timeout=4000 ${url} public/projects/${name}.png`, { stdio: "inherit" });
}

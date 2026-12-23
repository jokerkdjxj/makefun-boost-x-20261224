// Boost X daily entry, 2026-12-24.
// Reads POSTS.json next to this file and prints a small digest of the
// quote posts published for today's make.fun bounty round.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type PostList = { posts: string[] };

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as PostList;

const statusId = (url: string): string => {
  const tail = url.replace(/\/+$/, "").split("/").pop() ?? "";
  return /^\d+$/.test(tail) ? tail : "unknown";
};

console.log("make.fun Boost X - 2026-12-24");
console.log(`posts recorded: ${data.posts.length}`);
data.posts.forEach((url, index) => {
  console.log(`${index + 1}. ${url} (status ${statusId(url)})`);
});
if (data.posts.length === 0) {
  console.log("no posts yet; first quote is on its way");
} else {
  const unique = new Set(data.posts).size;
  console.log(`unique posts: ${unique} of ${data.posts.length}`);
}

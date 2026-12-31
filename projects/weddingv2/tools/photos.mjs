// Photos of Eric and Emma. This repository is public, so they are not in it. They are in
// a private Cloudflare R2 bucket, and photos.json has the checksum of each.
//
//   node tools/photos.mjs pull   fetch the ones this machine does not have
//   node tools/photos.mjs push   upload the ones in apps/web/src/assets/photos
//
// `pnpm run deploy` pulls first. It stops when a photo cannot be fetched, so the site is
// never published without it. Signs in the way the deploy does: with
// CLOUDFLARE_API_TOKEN, or else as the templar-labs Alchemy profile.

import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createCloudflareApi } from "alchemy/cloudflare";

const directory = new URL("../apps/web/src/assets/photos/", import.meta.url);
const manifestFile = new URL("../photos.json", import.meta.url);
const manifest = JSON.parse(await readFile(manifestFile, "utf8"));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function local(name) {
  try {
    return await readFile(new URL(name, directory));
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

async function check(response, doing) {
  if (!response.ok) {
    throw new Error(`Cannot ${doing}: HTTP ${response.status} ${await response.text()}`);
  }
  return response;
}

async function buckets() {
  const api = await createCloudflareApi({ profile: "templar-labs" });
  const path = `/accounts/${api.accountId}/r2/buckets`;
  return { api, path, object: (name) => `${path}/${manifest.bucket}/objects/${name}` };
}

async function pull() {
  const missing = [];
  for (const [name, checksum] of Object.entries(manifest.photos)) {
    const bytes = await local(name);
    if (!bytes || sha256(bytes) !== checksum) {
      missing.push([name, checksum]);
    }
  }
  if (missing.length === 0) {
    console.log("Every photo is here.");
    return;
  }
  const { api, object } = await buckets();
  await mkdir(directory, { recursive: true });
  await Promise.all(
    missing.map(async ([name, checksum]) => {
      const response = await check(await api.get(object(name)), `fetch ${name}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (sha256(bytes) !== checksum) {
        throw new Error(`${name} in the bucket is not the one in photos.json. Push it again.`);
      }
      await writeFile(new URL(name, directory), bytes);
      console.log(`Fetched ${name}.`);
    }),
  );
}

async function push() {
  const names = (await readdir(directory)).filter((name) => name.endsWith(".webp"));
  const { api, path, object } = await buckets();
  const bucket = await api.get(`${path}/${manifest.bucket}`);
  if (bucket.status === 404) {
    await check(await api.post(path, { name: manifest.bucket }), "create the bucket");
    console.log(`Created the private bucket ${manifest.bucket}.`);
  } else {
    await check(bucket, "read the bucket");
  }
  const photos = {};
  for (const name of names.toSorted()) {
    const bytes = await local(name);
    const headers = { "Content-Type": "image/webp" };
    await check(await api.put(object(name), bytes, { headers }), `upload ${name}`);
    photos[name] = sha256(bytes);
    console.log(`Uploaded ${name}.`);
  }
  await writeFile(manifestFile, `${JSON.stringify({ ...manifest, photos }, null, 2)}\n`);
}

const commands = { pull, push };
const command = commands[process.argv[2]];
if (!command) {
  console.error("usage: node tools/photos.mjs pull|push");
  process.exit(1);
}
await command();

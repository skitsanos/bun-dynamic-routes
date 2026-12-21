// Bun's bundler reports duplicate keys and recognizes tsconfig.json as JSONC.
// Keep the build in memory so checking configuration never writes artifacts.
const entrypoints = await Array.fromAsync(new Bun.Glob('*.json').scan('.'));
const {success, logs} = await Bun.build({entrypoints, throw: false});
for (const log of logs) console.error(log);
if (!success || logs.length) process.exit(1);
console.log(`Checked ${entrypoints.length} root JSON files`);

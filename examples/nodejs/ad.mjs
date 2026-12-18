// Bazoš Ad API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node ad.mjs

const params = new URLSearchParams({
  "query": "https://auto.bazos.cz/inzerat/227906542/vw-sharan-20tdi-110kw-manual-7-mist-tazne-vyhrev-navigace.php",
});

const response = await fetch(`https://api.piloterr.com/v2/bazos/ad?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));

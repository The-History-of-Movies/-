
globalThis.gnStaticMode = true;

(() => {
  const endpoints = Object.freeze([
    "wss://fern.best/wisp",
    "wss://anura.pro/",
    "wss://wisp.webmc.xyz/",
    "wss://a.sngdu.com/m/",
    "wss://a.ixl.college/m/",
    "wss://d1xlxx9t2mhzk9.cloudfront.net/thing/"
  ]);

  globalThis.gnWispEndpoints = endpoints;
  globalThis.gnWispEndpoint = endpoints[0];

  globalThis.gnOpenWisp = async function openWisp(createClient) {
    for (const endpoint of endpoints) {
      let client, timer, accepted = false;

      try {
        client = createClient(endpoint);

        const timeout = new Promise((_, reject) => {
          timer = setTimeout(
            () => reject(new Error('Wisp handshake timed out.')),
            5000
          );
        });

        await Promise.race([client.ready, timeout]);

        if (!client.closed) {
          accepted = true;
          return { client, endpoint };
        }
      } catch {} finally {
        clearTimeout(timer);
        if (!accepted) client?.close();
      }
    }

    throw new Error('Could not connect to any Wisp server.');
  };
})();

(() => {
  const base = typeof document === 'undefined'
    ? new URL('./', self.location.href)
    : new URL('../', document.currentScript.src);

  globalThis.gnStaticBase = base.href;
  globalThis.gnStaticURL = value =>
    new URL(value.replace(/^\/+/, ''), base).href;
})();

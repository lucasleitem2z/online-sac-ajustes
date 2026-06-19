import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });

import { startServer } from "@agencia/m2z-client-api";

startServer({
  siteId: process.env.SITE_ID ?? process.env.NEXT_PUBLIC_SITE_ID,
}).catch((err) => {
  console.error(err);
  process.exit(1);
});

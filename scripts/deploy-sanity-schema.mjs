/**
 * Deploy schema sitePage no Sanity do cliente.
 * Rode: pnpm sanity:deploy-schema
 */
import { createClient } from "next-sanity";

const projectId = process.env.SANITY_PROJECT_ID ?? "11d1ovkh";
const token = process.env.SANITY_WRITE_TOKEN ?? process.env.SANITY_API_TOKEN;
const dataset = process.env.SANITY_DATASET ?? "production";

if (!token) {
  console.error("Defina SANITY_WRITE_TOKEN ou SANITY_API_TOKEN");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

const sitePageSchema = {
  name: "sitePage",
  title: "Página do site",
  type: "document",
  fields: [
    { name: "siteId", title: "Site ID", type: "string" },
    { name: "slug", title: "Slug", type: "string" },
    {
      name: "snapshot",
      title: "Conteúdo (JSON)",
      type: "json",
      description: "Snapshot serializado — gerenciado pela API M2Z.",
    },
    { name: "publishedAt", title: "Publicado em", type: "datetime" },
  ],
};

async function main() {
  try {
    await client.request({
      uri: `/schemas/${dataset}`,
      method: "PUT",
      body: { types: [sitePageSchema] },
    });
    console.log("✓ Schema sitePage deployado no Sanity");
  } catch (error) {
    console.error("Falha ao deployar schema:", error);
    process.exit(1);
  }
}

main();

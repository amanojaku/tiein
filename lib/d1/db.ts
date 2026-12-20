import { getCloudflareContext } from "@opennextjs/cloudflare";

export const getDb = async () => {
  const { env } = await getCloudflareContext({ async: true });
  return env.tiein_db;
};

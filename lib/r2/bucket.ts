import { getCloudflareContext } from "@opennextjs/cloudflare";

export const getImageBucket = async () => {
  const { env } = await getCloudflareContext({ async: true });
  return env.tiein_images;
};

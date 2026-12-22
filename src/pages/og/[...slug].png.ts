import type { APIRoute } from "astro";
import { getPages, previewSlug, type Page } from "../../lib/pages";
import { renderPreview } from "../../lib/preview";

export async function getStaticPaths() {
  return (await getPages()).map((page) => ({
    params: { slug: previewSlug(page) },
    props: { page },
  }));
}

export const GET: APIRoute<{ page: Page }> = async ({ props }) => {
  const png = await renderPreview(props.page);
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};

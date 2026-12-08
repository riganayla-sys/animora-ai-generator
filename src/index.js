
const corsHeaders = {
  "Access-Control-Allow-Origin": "https://unique-parfait-fffc40.netlify.app",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/generate-image") {
      return Response.json({
        service: "Animora AI",
        status: "active",
        endpoint: "/generate-image"
      });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Gunakan metode POST untuk membuat gambar." },
        { status: 405, headers: corsHeaders }
      );
    }

    try {
      const body = await request.json();
      const prompt = typeof body.prompt === "string"
        ? body.prompt.trim()
        : "";

      if (!prompt) {
        return Response.json(
          { error: "Prompt belum diisi." },
          { status: 400, headers: corsHeaders }
        );
      }

      const result = await env.AI.run(
        "@cf/black-forest-labs/flux-1-schnell",
        {
          prompt: prompt,
          steps: 4
        }
      );

      return Response.json(
        {
          success: true,
          image: result.image,
          mimeType: "image/jpeg"
        },
        { headers: corsHeaders }
      );

    } catch (error) {
      return Response.json(
        {
          success: false,
          error: String(error.message || error)
        },
        { status: 500, headers: corsHeaders }
      );
    }
  }
};

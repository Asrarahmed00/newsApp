export async function GET(request) {
  const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;  
  if (!API_KEY) {
    return new Response(JSON.stringify({ error: "API key is missing" }), {
      status: 500,
    });
  }
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "general";
  const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== "ok") {
      return new Response(JSON.stringify({ error: "Failed to fetch news" }), {
        status: 500,
      });
    }
    console.log("data", data);
    return new Response(JSON.stringify(data.sources), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}
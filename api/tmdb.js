export default async function handler(req, res) {
  const { path, ...params } = req.query;

  // only allow the two things MFlix needs
  if (!/^(search\/movie|movie\/\d+)$/.test(path || "")) {
    return res.status(400).json({ error: "Invalid path" });
  }

  const url = new URL(`https://api.themoviedb.org/3/${path}`);
  url.search = new URLSearchParams(params).toString();

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch {
    res.status(502).json({ error: "Could not reach TMDB" });
  }
}
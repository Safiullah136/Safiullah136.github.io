const slugify = t => t
  .toLowerCase()
  .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const el = document.getElementById("post");
const slug = location.pathname.split("/").filter(Boolean).pop();

(async () => {
  try {
    const posts = await (await fetch("/blog/posts/posts.json")).json();
    const meta = posts.find(p => (p.slug || slugify(p.title)) === slug);
    if (!meta) throw new Error("not found");

    const res = await fetch(`/blog/posts/${slug}.md`);
    if (!res.ok) throw new Error(res.status);
    const md = await res.text();

    document.title = `${meta.title} | Muhammad Safiullah Memon`;

    const date = new Date(meta.date + "T00:00:00").toLocaleDateString("en-US",
      { year: "numeric", month: "short", day: "numeric" });

    el.innerHTML =
      `<h1></h1><time datetime="${meta.date}">${date}</time>` +
      DOMPurify.sanitize(marked.parse(md));
    el.querySelector("h1").textContent = meta.title;
  } catch {
    el.innerHTML = "<h1>Post not found</h1><p><a href='/blog/'>Back to blog</a></p>";
  }
})();
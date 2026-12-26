function youtubeResource(url) {
  if (url.hostname === "youtu.be") return ["video", url.pathname.slice(1)];
  if (!["www.youtube.com", "youtube.com", "m.youtube.com"].includes(url.hostname)) return [];
  if (url.pathname === "/watch") return ["video", url.searchParams.get("v")];
  if (url.pathname === "/playlist") return ["playlist", url.searchParams.get("list")];
  return [];
}

async function loadPlaylistCover(button, id) {
  const endpoint = new URL("https://www.youtube.com/oembed");
  endpoint.searchParams.set("url", "https://www.youtube.com/playlist?list=" + id);
  endpoint.searchParams.set("format", "json");
  try {
    const response = await fetch(endpoint);
    if (!response.ok) return;
    const { thumbnail_url } = await response.json();
    if (!thumbnail_url) return;
    const image = new Image();
    image.alt = "";
    image.src = thumbnail_url;
    await image.decode();
    button.prepend(image);
    button.classList.remove("compact-playlist");
  } catch {
    // Keep the compact play button when YouTube blocks metadata or thumbnails.
  }
}

for (const link of document.querySelectorAll(".md-content li a[href]")) {
  const [kind, id] = youtubeResource(new URL(link.href));
  if (!id || !/^[\w-]+$/.test(id)) continue;

  const title = link.textContent.trim();
  const button = document.createElement("button");
  button.className = "video-preview";
  button.type = "button";
  button.setAttribute("aria-label", "Play " + title);
  if (kind === "video") {
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    button.append(image);
  } else {
    button.classList.add("compact-playlist");
    loadPlaylistCover(button, id);
  }
  const label = document.createElement("span");
  label.textContent = kind === "playlist" ? "▶ Play playlist" : "▶ Play video";
  button.append(label);
  button.onclick = () => {
    const player = document.createElement("iframe");
    player.title = title;
    player.className = "video-preview";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    const path = kind === "playlist" ? "videoseries?list=" + id + "&" : id + "?";
    player.src = "https://www.youtube-nocookie.com/embed/" + path + "autoplay=1";
    button.replaceWith(player);
  };
  link.closest("li").append(button);
}

// Keep the cover and a working Shorts link until someone chooses to play.
for (const cover of document.querySelectorAll(".short-cover")) {
  const details = cover.closest("details");
  if (details) {
    const container = cover.parentElement;
    details.addEventListener("toggle", () => {
      // Unload the POV when the viewer folds it away.
      if (!details.open) container.replaceChildren(cover);
    });
  }
  cover.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();

    const player = document.createElement("iframe");
    const id = cover.pathname.split("/").pop();
    player.src = "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1&autoplay=1";
    player.title = cover.getAttribute("aria-label");
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    cover.replaceWith(player);
    player.focus({ preventScroll: true });
  });
}

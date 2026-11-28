/** Playlist order and news helpers. No network. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SituationFeed = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const RANK = { live: 0, spacex: 1, analyst: 2, explainer: 3, podcast: 4 };

  function orderPlaylist(items) {
    return (items || []).slice().sort((a, b) => {
      const live = (b.live === true) - (a.live === true);
      if (live) return live;
      return (RANK[a.category] == null ? 9 : RANK[a.category]) - (RANK[b.category] == null ? 9 : RANK[b.category]);
    });
  }

  function openingItem(items) {
    const ordered = orderPlaylist(items).filter((item) => item.youtube_id);
    return ordered[0] || null;
  }

  return { orderPlaylist, openingItem, RANK };
});

const search = document.getElementById("recipe-search");
const status = document.getElementById("search-status");
const groups = [...document.querySelectorAll("[data-group]")];

// Let "creme brulee" find “crème brûlée” as well.
const normalize = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

search.closest(".search").hidden = false;
search.addEventListener("input", () => {
  const query = normalize(search.value.trim());
  const terms = query.split(/\s+/);
  let matches = 0;
  for (const group of groups) {
    let groupMatches = 0;
    for (const item of group.querySelectorAll("[data-recipe]")) {
      const text = normalize(item.textContent);
      item.hidden = !terms.every(term => text.includes(term));
      groupMatches += Number(!item.hidden);
    }
    group.hidden = groupMatches === 0;
    matches += groupMatches;
  }
  status.hidden = !query;
  status.textContent = matches === 0 ? "No recipes match that search." : `${matches} recipe${matches === 1 ? "" : "s"} found.`;
});

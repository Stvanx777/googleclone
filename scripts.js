const input = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const luckyBtn = document.getElementById("luckyBtn");

function search() {
  const query = input.value.trim();
  if (query !== "") {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
}

searchBtn.addEventListener("click", search);
luckyBtn.addEventListener("click", search);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    search();
  }
});

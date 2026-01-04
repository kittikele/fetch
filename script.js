function fetching(id) {
  fetch(`https://surveys-5jvt.onrender.com/api/books/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      megjelenites(data || null); 
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
      megjelenites(null); 
    });
}

function megjelenites(data) {
  document.getElementById("id").textContent = data ? "Sorszám: " + data.id : "";
  document.getElementById("title").textContent = data ? "Cím: " + data.title : "";
  document.getElementById("author").textContent = data ? "Író: " + data.author : "";
  document.getElementById("year").textContent = data ? "Év: " + data.year : "";
}

function kereses() {
  let id = document.getElementById("userID").value;
  const hibaElem = document.getElementById("hiba");

  if (!id) {
    hibaElem.textContent = "Kérlek, adj meg egy számot!";
    megjelenites(null);
    return;
  }

  hibaElem.textContent = "";
  fetching(id);
}
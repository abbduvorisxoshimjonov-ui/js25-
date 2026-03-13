const modeBtn = document.getElementById("darkBtn");
const list = document.querySelector(".list");
const countries_inp = document.querySelector(".countries_inp");

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

async function getData() {
  try {
    let response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags",
    );
    let data = await response.json();

    function countries(countries) {
      list.innerHTML = "";
      countries.forEach((country) => {
        const div = document.createElement("div");
        div.classList.add("card");

        const img = document.createElement("img");
        img.src = country.flags.png;
        div.appendChild(img);
        img.classList.add("card_img");

        const h2 = document.createElement("h2");
        h2.innerText = country.name.common;
        div.appendChild(h2);
        h2.classList.add("card_title");

        list.appendChild(div);
      });
    }
    countries(data);

    countries_inp.addEventListener("input", () => {
      let filterlanganShaharlar = data.filter((country) => {
        let city = country.name.common.toLowerCase();
        return city.includes(countries_inp.value.toLowerCase());
      });

      countries(filterlanganShaharlar);
    });
  } catch (error) {
    console.log("Xatolik", error);
  }
}

getData();

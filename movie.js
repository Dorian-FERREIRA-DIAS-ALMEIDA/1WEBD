const div = document.querySelector('#film')

async function film() {
    const param = new URLSearchParams(location.search)
    const id = param.get("id")
    const summary = await fetch('https://www.omdbapi.com/?apikey=ca62fdeb&i=' + id + '&plot=short')
    const json = await summary.json()
    const film = document.createElement("p")
    div.appendChild(film)
    film.innerHTML = json.Plot
    console.log(id)
    console.log(json)
}

film()
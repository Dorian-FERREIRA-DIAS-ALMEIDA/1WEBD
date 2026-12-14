const div = document.querySelector('#film')

async function film() {
    const param = new URLSearchParams(location.search)
    const id = param.get("id")
    const summary = await fetch('https://www.omdbapi.com/?apikey=ca62fdeb&i=' + id + '&plot=full')
    const json = await summary.json()
    const film = document.querySelector('#summary')
    const image = document.querySelector('#image')
    image.src = json.Poster
    div.appendChild(film)
    film.innerHTML = json.Plot
    console.log(json)
}

film()
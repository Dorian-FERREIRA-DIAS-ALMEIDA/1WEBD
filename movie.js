const div = document.querySelector('#film')

async function film() {
    const param = new URLSearchParams(location.search)
    const id = param.get("id")
    const film = await fetch('https://www.omdbapi.com/?apikey=ca62fdeb&i=' + id + '&plot=full')
    const json = await film.json()
    const summary = document.querySelector('#summary')
    const image = document.querySelector('#image')
    const genre = document.querySelector('#genre')
    const acteurs = document.querySelector('#acteurs')
    const ratings = document.querySelector('#ratings')
    const release = document.querySelector('#release')
    summary.innerHTML = json.Plot
    image.src = json.Poster
    genre.innerHTML = 'Genre : ' + json.Type
    acteurs.innerHTML = 'Acteurs : ' + json.Actors
    for (let i = 0; i < json.Ratings.length; i++) {
        const p = document.createElement('p')
        p.innerHTML = json.Ratings[i].Source + ' : ' + json.Ratings[i].Value
        ratings.appendChild(p)
    }
    release.innerHTML ='Date de sortie : ' + json.Released
    console.log(json)
}

film()
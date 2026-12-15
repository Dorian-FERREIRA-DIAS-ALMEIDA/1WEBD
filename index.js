const omdb ='https://www.omdbapi.com/?apikey=ca62fdeb&i='
const body = document.querySelector('#main')
const liste = document.querySelector('#new')
let page = 1

const violette_id = 'tt29122074'
const doomsday_id = 'tt21357150'
const dune_id = 'tt31378509'
const reze_id = 'tt30472557'

const violette = document.querySelector('#violette')
const doomsday = document.querySelector('#doom')
const dune = document.querySelector('#dune')
const reze = document.querySelector('#reze')

async function tendance(id, div) {
    const film = await(await fetch(omdb + id)).json()

    const img = document.createElement("img")
    const a = document.createElement("a")
    const resume = document.createElement("p")

    a.textContent = film.Title
    a.href = 'movie.html?id=' + id
    a.style.textDecoration= "none"
    a.style.color='aliceblue'

    img.src = film.Poster
    resume.innerHTML = film.Plot
    div.appendChild(a)
    div.appendChild(img)
    div.appendChild(resume)
}

tendance(violette_id, violette)
tendance(doomsday_id, doomsday)
tendance(dune_id, dune)
tendance(reze_id, reze)

const bouton = document.querySelector('#button')

bouton.addEventListener('click', async function() {
    page += 1
    current = await (await fetch('https://www.omdbapi.com/?apikey=ca62fdeb&y=2024&s=space&page=' + page)).json()
    for (let i = 0; i < 8; i++) {
        const div = document.createElement("div")
        div.classList.add('div')
        const img = document.createElement("img")
        img.src = current.Search[i].Poster
        img.alt = 'Poster'
        const p = document.createElement("p")
        const a = document.createElement("a")
        a.href = 'movie.html?id=' + current.Search[i].imdbID
        a.innerHTML = current.Search[i].Title
        a.style.textDecoration= "none"
        a.style.color='aliceblue'
        p.appendChild(a)
        div.appendChild(p)
        div.appendChild(img)
        liste.appendChild(div)
    }
})
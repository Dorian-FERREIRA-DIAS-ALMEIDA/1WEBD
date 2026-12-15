const omdb ='https://www.omdbapi.com/?apikey=ca62fdeb&s='
const body = document.querySelector('#main')
const form = document.querySelector('#form')
const input = document.querySelector('#input')
const liste = document.querySelector('#liste')
const bouton = document.querySelector('#button')
body.appendChild(bouton)
let compteur = 0
let page = 1
let current = null
let response = null
bouton.innerHTML = 'Afficher plus'

async function affiche() {
    if (response === "True") {
        current = await (await fetch(omdb + input.value + '&page=' + page)).json()
        for (let i = 0; i < 4; i++) {
            const div = document.createElement("div")
            div.classList.add('div')
            const img = document.createElement("img")
            img.src = current.Search[compteur].Poster
            img.alt = 'Poster introuvable'
            const p = document.createElement("p")
            const a = document.createElement("a")
            a.href = 'movie.html?id=' + current.Search[compteur].imdbID
            a.innerHTML = current.Search[compteur].Title
            a.style.textDecoration= "none"
            a.style.color='aliceblue'
            p.appendChild(a)
            div.appendChild(p)
            div.appendChild(img)
            liste.appendChild(div)
            compteur += 1
        }
    }
}

form.addEventListener('input', async function(event) {
    event.preventDefault()
    compteur = 0
    page = 1
    const film = await fetch(omdb + input.value + '&page=' + page)
    current = await film.json()
    response = current.Response
    liste.replaceChildren()
    await affiche()
})

bouton.addEventListener('click', async function() {
    page += 1
    compteur = 0
    await affiche()
})

form.addEventListener('submit', function(event) {
    event.preventDefault()
})
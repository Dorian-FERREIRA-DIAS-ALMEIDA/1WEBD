const ombd ='https://www.omdbapi.com/?apikey=ca62fdeb&'
const body = document.querySelector('body')
const form = document.querySelector('#form')
const input = document.querySelector('#input')
const liste = document.querySelector('#liste')

form.addEventListener('submit', async function(event) {
    event.preventDefault()
    const film = await fetch(ombd + 's=' + input.value)
    const json = await film.json()
    liste.replaceChildren()
    for (let i = 0; i < 10; i++) {
        const li = document.createElement("li")
        liste.appendChild(li)
        const a = document.createElement("a")
        a.href = 'movie.html?id=' + json.Search[i].imdbID
        a.innerHTML = json.Search[i].Title
        li.appendChild(a)
        console.log(json.Search[i])
    }
})
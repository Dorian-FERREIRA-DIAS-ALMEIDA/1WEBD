const ombd ='https://www.omdbapi.com/?apikey=ca62fdeb&s='
const body = document.querySelector('body')
const test = document.querySelector('#test')
const input = document.querySelector('#input')
const liste = document.querySelector('#liste')

test.addEventListener('submit', async function(event) {
    event.preventDefault()
    const film = await fetch(ombd + input.value)
    const json = await film.json()
    liste.replaceChildren()
    for (let i = 0; i < 10; i++) {
        const li = document.createElement("li")
        liste.appendChild(li)
        const a = document.createElement()
        li.textContent = json.Search[i].
        console.log(json.Search[i])
    }
})
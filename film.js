const ombd = 'https://www.omdbapi.com/?apikey=ca62fdeb&s='
const body = document.querySelector('body')
const test = document.querySelector('#test')
const input = document.querySelector('#input')

test.addEventListener('submit', function(endive) {
    endive.preventDefault()
    console.log(input.value)
})
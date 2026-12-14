const param = new URLSearchParams(location.search)
const id = param.get("id")
const summary = 'https://www.omdbapi.com/?apikey=ca62fdeb&t=' + 'tt1399103' + '&plot=short'
console.log(summary)
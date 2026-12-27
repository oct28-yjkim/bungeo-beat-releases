const snow = document.getElementById("snow")
for (let i = 0; i < 42; i++) {
  const dot = document.createElement("i")
  dot.style.cssText = `left:${i*17.81%100}%;--size:${2+i%4}px;--delay:-${i*1.73%11}s;--duration:${7+i%6}s`
  snow.append(dot)
}

const strip = document.getElementById("strip")
const pattern = ["J","F","F",null,"J","F",null,"J","F",null,"J","J",null,"F","J",null]
pattern.forEach((key,i) => {
  if (!key) return
  const fish = document.createElement("span")
  const [body, light, shadow] = key === "F" ?
    ["#ff706d","#ffbf98","#c94259"] : ["#59e3e2","#abfff6","#2a96b4"]
  fish.className = "fish"
  fish.style.left = (100*i/16) + "%"
  fish.innerHTML = `<svg viewBox="0 0 30 20" shape-rendering="crispEdges">
  <path fill="#100d22" d="M0 7h2V5h3V3h5V2h4V0h6v3h3v3h2v-1h2V4h3v12h-4v-1h-3v2h-3v2h-9v-1H6v-2H3v-2H1v-2H0z"/>
  <path fill="${shadow}" d="M1 8h2V6h3V4h7V2h6v2h3v2h2v2h2V6h3v3h-1v3h1v3h-2v-1h-2v-2h-2v2h-2v2h-3v1H8v-2H4v-2H2v-2H1z"/>
  <path fill="${body}" d="M1 8h2V6h3V4h7V2h6v2h3v2h2v2h2V6h3v3h-2v2h1v2h-2v-2h-3v2h-3v2H8v-1H4v-2H2v-2H1z"/>
  <path fill="${light}" d="M2 8h2V6h3V4h11v1H8v2H5v2H2zM5 13h5v1H5z"/>
  <path fill="#140f29" d="M6 8h3v3H6z"/><path fill="white" d="M6 8h1v1H6z"/></svg><b>${key}</b>`
  strip.append(fish)
})

const movie = document.getElementById("movie")
document.getElementById("watch").addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  movie.play().catch(() => movie.focus({preventScroll:true}))
})

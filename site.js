const snow = document.getElementById("snow")
for (let i = 0; i < 42; i++) {
  const dot = document.createElement("i")
  dot.style.cssText = `left:${i*17.81%100}%;--size:${2+i%4}px;--delay:-${i*1.73%11}s;--duration:${7+i%6}s`
  snow.append(dot)
}

const strip = document.getElementById("strip")
const pattern = ["J","D","F",null,"SP","J",null,"K","D",null,"F","SP",null,"J","K",null]
const colors = {
  D: ["#bb95ff","#e7d0ff","#7654ab"],
  F: ["#ff706d","#ffbf98","#c94259"],
  SP: ["#ffcb55","#ffeda6","#db8737"],
  J: ["#59e3e2","#abfff6","#2a96b4"],
  K: ["#9de781","#cffff1","#55a040"]
}
pattern.forEach((key,i) => {
  if (!key) return
  const fish = document.createElement("span")
  const [body, light, shadow] = colors[key]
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
const touch = document.getElementById("touch-movie")
const songs = [...document.querySelectorAll("[data-at]")]
const pc = document.getElementById("pc")
const mobile = document.getElementById("mobile")
const pcLink = document.getElementById("pc-link")
const mobileLink = document.getElementById("mobile-link")

function showVideo(onPhone) {
  const inactive = onPhone ? movie : touch
  inactive.pause()
  pc.hidden = onPhone
  mobile.hidden = !onPhone
  const [active, other] = onPhone ? [mobileLink, pcLink] : [pcLink, mobileLink]
  active.setAttribute("aria-current", "true")
  other.removeAttribute("aria-current")
}
function play(video) {
  video.play().catch(() => {
    if (video.closest("[hidden]") === null) video.focus({preventScroll:true})
  })
}
function unmodified(event) {
  return !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey
}
showVideo(location.hash === "#android")
window.addEventListener("hashchange", () => {
  if (["#android","#play"].includes(location.hash)) showVideo(location.hash === "#android")
})
for (const link of [pcLink, mobileLink]) {
  link.addEventListener("click", event => {
    if (unmodified(event)) showVideo(link === mobileLink)
  })
}
document.getElementById("watch").addEventListener("click", event => {
  if (!unmodified(event)) return
  showVideo(false)
  play(movie)
})
for (const link of songs) {
  link.addEventListener("click", event => {
    if (!unmodified(event)) return
    event.preventDefault()
    movie.currentTime = Number(link.dataset.at)
    play(movie)
    if (movie.getBoundingClientRect().top < 0) movie.scrollIntoView({block:"start"})
  })
}
function highlightSong() {
  const t = movie.currentTime
  const active = t >= 106.23 ? null : songs.filter(link => Number(link.dataset.at) <= t).pop()
  for (const link of songs) {
    if (link === active) link.setAttribute("aria-current","time")
    else link.removeAttribute("aria-current")
  }
}
movie.addEventListener("timeupdate",highlightSong)
movie.addEventListener("seeked",highlightSong)

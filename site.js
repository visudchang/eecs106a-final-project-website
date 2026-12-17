const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? 'Close' : 'Menu'
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
nav.onclick = () => toggleMenu(false)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
const sections = [...document.querySelectorAll('section')]
function highlight() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const active = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 120).pop()
  for (const link of nav.links || nav.querySelectorAll('a')) {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlight, {passive:true})
highlight()

const diagram = document.querySelector('.diagram')
const choices = diagram.querySelectorAll('button')
function draw(rows) {
  let cups = '', id = 0
  for (let col=0; col<rows; col++) {
    for (let level=0; level<=col; level++) {
      const x = 160 + (col - (rows-1+level)/2)*71
      const y = 146 + ((rows-1)/2-level)*68
      cups += `<g transform="translate(${x} ${y})">
        <path d="M-23 -32H23L33 32H-33Z" fill="${level===col ? '#ac3819':'#142e38'}"/>
        <path d="M-32 26H32" stroke="#fff" opacity=".65"/>
        <text y="7" fill="white" font-size="21" font-family="monospace" text-anchor="middle">${++id}</text></g>`
    }
  }
  diagram.querySelector('svg').innerHTML = cups
  choices.forEach((button,i) => button.setAttribute('aria-pressed', i+2===rows))
  diagram.querySelector('figcaption').textContent = `Robot view · ${rows} levels · ${rows*68} mm tall · Numbers show placement order`
}
choices.forEach((button,i) => button.onclick = () => draw(i+2))
draw(4)
const video = document.querySelector('video')
video.onloadedmetadata = () => video.hidden = false
video.onerror = () => video.hidden = true
video.src = 'assets/videos/demo.mp4'

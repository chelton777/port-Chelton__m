// c:\Users\Walk\walk portifolio\CheltonMahoze.Portifolio\public\static-portfolio\main.js
var themeToggle = document.getElementById('themeToggle')
var menuToggle = document.getElementById('menuToggle')
var nav = document.getElementById('nav')
var contactForm = document.getElementById('contactForm')
var formStatus = document.getElementById('formStatus')

function applySavedTheme() {
  var saved = localStorage.getItem('theme') || 'light'
  document.documentElement.setAttribute('data-theme', saved)
}
applySavedTheme()

themeToggle.addEventListener('click', function () {
  var current = document.documentElement.getAttribute('data-theme')
  var next = current === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  localStorage.setItem('theme', next)
})

menuToggle.addEventListener('click', function () {
  nav.classList.toggle('open')
})

Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
  a.addEventListener('click', function (e) {
    var id = a.getAttribute('href').slice(1)
    var el = document.getElementById(id)
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      nav.classList.remove('open')
    }
  })
})

contactForm.addEventListener('submit', function (e) {
  e.preventDefault()
  var data = new FormData(contactForm)
  var nome = data.get('nome')
  formStatus.textContent = 'Obrigado, ' + nome + '. Sua mensagem foi enviada.'
  contactForm.reset()
})
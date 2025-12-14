//Selecting pop box pop overlay buuton
let popoverlay = document.querySelector('.pop-overlay')
let popbox = document.querySelector('.pop-box')
let addpopbtn = document.getElementById('add-pop')

addpopbtn.addEventListener('click', function(){
    popoverlay.style.display = 'none'
    popbox.style.display = 'block'
})

//Selecting cancel button

let cancelpop = document.getElementById('cancel')

cancelpop.addEventListener('click', function(event){
    event.preventDefault()
    popoverlay.style.display = 'none'
    popoverlay.style.display = 'none'
})

//Selecting container, add, book-title-input, book-author-input, book-des-input

let container = document.querySelector('.container')
let addbook = document.getElementById("add")
let booktitleinput = document.getElementById('book-title-input')
let bookauthorinput = document.getElementById('book-author-input')
let bookdesinput = document.getElementById('book-des-input')

addbook.addEventListener('click', function(event){
    event.preventDefault()
    let div = document.createElement('div')
    div.setAttribute('class','book-container')
    div.innerHTML = `<h2${booktitleinput.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <p>${bookdesinput.value}</p>
    <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popoverlay.style.display = 'none'
    popbox.style.display = 'none'
})

function deletebook(event){
    event.target.parentElement.remove()
}
const images =  document.querySelectorAll("img")
const wrapper = document.getElementById("wrapper")
const imgWraper = document.getElementById('fullImg')
const close = document.querySelector('span')



const openModel = (pic) => {
    wrapper.style.display  = 'flex'
    imgWraper.src = pic;
} 
images.forEach((img, index) => {
   img.addEventListener("click", () => {
        openModel(`img/img${index}.jpg`)
    })
})


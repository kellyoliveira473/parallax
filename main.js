let ondas1 =document.getElementById('onda1')
let ondas2 =document.getElementById('onda2')
let ondas3 =document.getElementById('onda3')
let ondas4 =document.getElementById('onda4')
window.addEventListener('scroll',function(){
    let rolagemPos= window.scrollY
    ondas1.style.backgroundPositionX = 400 + rolagemPos * 7 + 'px'
    ondas2.style.backgroundPositionX = 300 + rolagemPos * -4 + 'px'
    ondas3.style.backgroundPositionX = 200 + rolagemPos * 2 + 'px'
    ondas4.style.backgroundPositionX = 100 + rolagemPos *-2 + 'px'
})

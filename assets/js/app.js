const cl = console.log;

const accohead = document.querySelectorAll('.accoheading')


function onaccoheadHandler(eve){
    eve.target.classList.remove('active')

    let activeState = eve.target.className;


    if(document.querySelector('.accoheading.active')){
        document.querySelector('.accoheading.active').classList.remove('active')
    }
    eve.target.classList.add('active')

    if(activeState.includes('active')){
        eve.target.classList.remove('active')
    }else{
        eve.target.classList.add('active')
    }
}



accohead.forEach(h =>{
    h.addEventListener('click', onaccoheadHandler)
})
















let toggle_bar = document.querySelector(".nav-header");

let sidebar = document.querySelector(".sidebar");

toggle_bar.addEventListener("click", function(){
    if(toggle_bar.firstElementChild.classList.contains("fa-bars"))
    {
        toggle_bar.firstElementChild.classList.replace("fa-bars","fa-times");
    }
    else
    {
        toggle_bar.firstElementChild.classList.replace("fa-times","fa-bars");
    }
   sidebar.classList.toggle("sidebaractive")
})



// -------------------------------------------------


//-----------------------------------------------

let toggle = document.getElementById('toggleDark');
let body = document.querySelector('body');
toggle.addEventListener('click' , function(){
    this.classList.toggle('fa-moon');
    if(this.classList.toggle('toggleDark')){
        body.style.backgroundColor = '#010921';
        body.style.color = 'white';
        body.style.transition ='2s';
    
    }else{
        body.style.background = 'white' ;
        body.style.color = '#3a4468';
        body.style.transition ='2s';
    }
})

// ------------------------------------------

let addchart = document.querySelector("#parent")

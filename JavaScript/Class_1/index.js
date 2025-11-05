const parentdiv = document.querySelector(".container");

parentdiv.addEventListener('click',function(e){
    console.log("e.target",e.target.class)
    console.log("e.currentTarget",e.currentTarget.class)
})

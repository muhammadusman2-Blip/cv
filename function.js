// function img(){
//     let result=document.getElementById("picture").classList.toggle("hide")
//     console.log(result)

// }
function image(){
    let result=document.getElementById("img-hiden");
    result.classList.toggle("hide")
    
}
function Detail(){
    let found=document.getElementById("details");
    found.classList.toggle("hide")
}
function Contect(){
    let text=document.getElementById("text").value;
    let emai=document.getElementById("email").value;
    let dat=document.getElementById("date").value;
    // let hid=document.getElementById("hid");
    // hid.classList.toggle("hide")

    if(text==""){
        alert("pleas fill you name filed")
    }
    else if(emai==""){
        alert("pleas fill you email filed")

    }
    else if(dat==""){
        alert("pleas fill your date")
    }
    else if(text=="" ||emai=="" ||dat==""){
        alert("pleas fill form")
    }
    else{
        alert("thank you fill form")
    }
} 

function flo(){
    let found=document.getElementById("hid");
    found.classList.toggle("hide")
    // document.getElementById("hideform").className="hide"
}
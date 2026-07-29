console.log("hello world")
var head =
 document.getElementById("head1");
var btn =
 document.getElementById("firstBtn");

function domMan(){
    head.innerText=" Welcome to Javascript",
    

    }
head.style.color="red";


}
btn.addEventListener("click",domMan);
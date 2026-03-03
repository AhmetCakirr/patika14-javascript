let ulDOM = document.querySelector("#list")
loadLi()

let close = document.getElementsByClassName("close");

for (let i = 0; i < close.length; i++) {
  close[i].onclick = function () {
    var div = this.parentElement;
    div.style.display = "none";
  };
}

ulDOM.addEventListener("click", function(e){
    if (e.target.tagName == "LI"){
        e.target.classList.toggle("checked")
    }
})


function newElement(){
    const TEXT = document.querySelector("#task")
    let success = document.querySelector("#liveToast1")
    let fail = document.querySelector("#liveToast2")
    if(TEXT.value){
        additem(TEXT.value)
        TEXT.value =""
        success.classList.replace("hide","show")
        setTimeout(function(){success.classList.replace("show","hide")}, 2000)
        let storage = []
        let value = document.querySelectorAll("li")
        for(i = 0; i<value.length; i++){
            storage.push(value[i].innerHTML)
            localStorage.setItem("listItems", JSON.stringify(storage))
        }

    }
    else{
        fail.classList.replace("hide","show")      
        setTimeout(function(){fail.classList.replace("show","hide")}, 2000)
    }


    for (let i = 0; i < close.length; i++) {
        close[i].onclick = function () {
            let hide = this.parentElement;
            hide.style.display = "none";
         };
        }
  
}

function additem(text){
    let liDOM = document.createElement("li")
    liDOM.innerHTML = `${text} <span class="close" id="close">x</span>`
    ulDOM.append(liDOM)
}

function loadLi(){
    let loadStorage = JSON.parse(localStorage.getItem("listItems") || [])
    for(let i = 0; i<loadStorage.length; i++){
        let liDOM = document.createElement("li")
        liDOM.innerHTML = loadStorage[i]
        ulDOM.append(liDOM)
    }
    
}






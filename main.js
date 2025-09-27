function reload(){
  document.getElementById('iFrameID').contentWindow.location.reload(true);
}
function home(){
  document.getElementById("iFrameID").src="https://aidanhoocodehsme-10457452.codehs.me/NewOld/home.html"; 
  document.getElementById("addressText").textContent="https://aidanhoocodehsme-10457452.codehs.me/NewOld/home.html";
}
function searchButton(){
  document.getElementById("iFrameID").src="https://www.google.com/webhp?igu=1&gws_rd=ssl"; 
  document.getElementById("addressText").textContent="https://www.google.com/";
}
function printPage(){
    window.print()
}

function bio(){
  document.getElementById("iFrameID").src="https://aidanhoocodehsme-10457452.codehs.me/NewOld/bio.html"; 
  document.getElementById("addressText").textContent="https://aidanhoocodehsme-10457452.codehs.me/NewOld/bio.html";
}
function projects(){
  document.getElementById("iFrameID").src="https://aidanhoocodehsme-10457452.codehs.me/NewOld/projects.html"; 
  document.getElementById("addressText").textContent="https://aidanhoocodehsme-10457452.codehs.me/NewOld/projects.html";
}
function todolist(){
  document.getElementById("iFrameID").src="https://aidanhoocodehsme-10457452.codehs.me/NewOld/todolist.html"; 
  document.getElementById("addressText").textContent="https://aidanhoocodehsme-10457452.codehs.me/NewOld/todolist.html";
}
function webapp(){
  
}
function chatroom(){
  
}
function firebase(){
  
}
function racingApp(){
  document.getElementById("iFrameID").src="https://aidanhoocodehsme-10457452.codehs.me/NewOld/racingApp.html"; 
  document.getElementById("addressText").textContent="https://aidanhoocodehsme-10457452.codehs.me/NewOld/racingApp.html";
}
/*This makes me sad, two functions just to change the damn icon. too bad!*/
function hoverBackColor(){
    document.getElementById("BackIcon").src="https://codehs.com/uploads/02e2e4bcd9126491755c421419a9a277"
}
function hoverBackDark(){
    document.getElementById("BackIcon").src="https://codehs.com/uploads/8bb2a26e8d418d6a9c5fd42c9521ac89"
}

function hoverForwColor(){
    document.getElementById("ForwIcon").src="https://codehs.com/uploads/80ece38dcd67351998686dd4ad9d7a51"
}
function hoverForwDark(){
    document.getElementById("ForwIcon").src="https://codehs.com/uploads/42da0e2adfd69b27bc9d8a26c04ba816"
}
function demarrer(){
    let mois = document.getElementById("m")
    let m = new Date().getMonth()
    const liste = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

  mois.innerHTML = liste[m] + new Date().getFullYear()
}
function change(){
    lis= ["jupiter.jpg","lune.jpg","mars.jpg","nebuleuse.jpg"]
    document.getElementById('a').src = lis[Math.round(Math.random()*3)] 
}
n=0
function deviner(){
    
    console.log(document.getElementById("inp").value + ".jpg")
     console.log(document.getElementById('a').src.substring(document.getElementById('a').src.lastIndexOf("/"),))
    if ((document.getElementById("inp").value + ".jpg").toUpperCase().trim() ==document.getElementById('a').src.substring(document.getElementById('a').src.lastIndexOf("/")+1,).toUpperCase()){
        document.getElementById('a').style.width = "200px"
        document.getElementById('a').style.height = "200px"
        document.getElementById('out').innerHTML = "Bravo ! C'est bien:..."
        document.getElementById('out').style.color = 'green'}
    else{
        n=n+1
        document.getElementById('a').style.width = "40px"
        document.getElementById('a').style.height = "40px"
        document.getElementById('out').innerHTML = "faux ! il reste " + String(3-n) +" essais"
        document.getElementById('out').style.color = 'red'
        document.getElementById("inp").value = ""
    }
    if (n==3){
        document.getElementById("inp").disabled = true
    }
    
}

function generer(){
    t1=[]
    t2=[]
    for (let i= 0;i<5;i++){
        let s=0
        let ch=""
        for (let j = 0 ;j<3,j++){
            ch = ch + 
        }
    }

}
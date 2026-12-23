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
    let s =0
    let somme = 0
    for (let i= 0;i<5;i++){
        somme=0
        t1[i] = ""
        t2[i] = 0
        for (let j= 0;j<6;j++){
            s=Math.round(Math.random())    
            
            switch (s){
                case 0:
                    t1[i]+=String.fromCharCode(Math.round(Math.random()*25)+65)
                    break
                    
                case 1:
                    
                    t1[i]+=String(Math.round(Math.random()*9))
                    t2[i]+=Number(t1[i][j])
                    console.log(t1[i][j])
                    break
        }}}
        console.log(t1)
        console.log(t2)
        document.getElementById("out").innerHTML = t1[Math.round(Math.random()*4)]
}
x=0
function verifier(){
    n=0
    while (n<5 && t1[n]!=document.getElementById("out").value){
        n++
    }
    console.log(t1[n])
    console.log(t2[n])
    if (t2[n]!=document.getElementById("result").value){
        x++
    if (x==3){
        document.getElementById("Vérifier").disabled = true
    }
    }
}
    


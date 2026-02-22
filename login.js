
let email = document.getElementById("email");
let mot = document.getElementById("mot");
let bt = document.getElementById("btn1")
  let  url = "jeux.html"
function verifier(){
    if(email.value == ''){
        alert('veillez entrer votre email');
    }
    if(mot.value == ''){
        alert('veillez saisir votre mot de passe');
    }
    else{
       // alert('votre compte a été crée avec success 🎉')
        bt.addEventListener("click",() =>{
            window.location.href="jeux.html";
        });
        
    }
    

}

let nom = document.getElementById("name");
let email = document.getElementById("email");
let mot = document.getElementById("mot");
let bt = document.getElementById("btn1")
function verifier(){
    if(nom.value == ''){
        
        alert( 'veillez saisir votre nom');
    }
    if(email.value == ''){
        alert('veillez entrer votre email');
    }
    if(mot.value == ''){
        alert('veillez saisir votre mot de passe');
    }
    else{
        //alert('votre compte a été crée avec success 🎉')
        bt.addEventListener("click",()=>{
       window.location.href="jeux.html";
    });
        
    }
    

}


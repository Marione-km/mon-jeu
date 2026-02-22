 let emojie = ['💻','🖱️ + 👆','🔌 + 🔋' ,'🖥️ + 👀','🌐 + 🖥️',
               '🔐 + 🔑','🧠 + 💾','🤖','🐞 + ❌','🗄️ + 📊',
                '👨‍💻 + ⌨️','🐍','🐘','⚛️','🔢 + 🧮','▶️ + 💻',
                '🧪 + ✅','❌ + 🔢','🌐 + 📄','🖼️','🎨 + 🌐'];





 let mots= ['ordinateur','cliquer','alimentation','ecran','internet',
            'mot de passe','mémoire','intelligence artificielle','bug',
            'base de données','coder','python','php','react', 'variable','exécuter',
            'test','NaN','HTML','<img>','CSS'];





 let zonep = document.getElementById('zone_de_proposition');
 let zones= document.getElementById('texte');
 let scor= document.querySelector('.score span');
 let btn= document.getElementById('bt4');


function afficherresultat( score, nbremoji){
let afficherscore = `${score} / ${nbremoji}`
scor.innerText = afficherscore
}

 
function emoji(proposition){  
zonep.innerText=proposition;
}


function lancerjeu(){

let score=0;
let i=0;
 emoji(emojie[i])

btn.addEventListener("click", function(){
    if(zones.value == mots[i]){
    score++;
}

i++;
zones.value = ''
afficherresultat(score,i)

if(emojie[i] === undefined){
 emoji("le jeu est fini  🎮🏁 ")
 btn.disabled = true;   
}

else{
 emoji(emojie[i])
}


})
afficherresultat(score,i)
}
lancerjeu()


/*function aide(){
    let btnaide = document.getElementById('bt3');
    btnaide.addEventListener("click",function(){

       let parent= document.createElement('div')
       let fils1= document.createElement('h2')
       let fils2= document.createElement('p')
       let fils3= document.createComment('h2')
       
       fils1.textContent= "comment fonctionne émoji🔍?"
       fils2.textContent= "le jeux comporte deux grandes parties : du niveau 1 au niveau 10 , "
                            "les emojis qui vous seront donneés vous utilisérez le vocabulaire de l'informatique génerale pour donner vos réponses "
                            "du niveau 11 au niveau 21 vous utiliser le vocabulaire de la programmation pour donner vos réponses"
       
    fils3.textContent="A VOUS DE JOUER 😊!"


      parent.appendChild(fils1)
      parent.appendChild(fils2)
       
    })
}
aide()*/

    let btnaide = document.getElementById('bt3');
    let div = document.getElementById('di3');
    let span = document.getElementById("ferm");
    
    btnaide.onclick=()=>{
    div.style.display="flex";

};

span.onclick=()=>{
div.style.display="none";
};


window.onclick=(event)=>{
    if (event.target==div) {
      div.style.display="none" ; 
    };
};

























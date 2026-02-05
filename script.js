// Navigation
function go(n){
  document.querySelectorAll('.screen').forEach(s=>{
    s.classList.remove('active');
  });
  document.getElementById('q'+n).classList.add('active');
}

// Yes buttons
function yes(){
  go(2);
}
function yes2(){
  go(3);
}

// No buttons logic (first click)
function no(btn){
  btn.innerText = "Sochlo… 😏";
  btn.onclick = function(){
    btn.innerText = "Ab sochlo… 😏"; // second click text
    btn.onclick = function(){
      yes(); // third click → next screen
    }
  }
}

function no2(btn){
  btn.innerText = "Sochlo… 😏";
  btn.onclick = function(){
    btn.innerText = "Ab sochlo… 😏";
    btn.onclick = function(){
      yes2();
    }
  }
}

// Floating chocolates
setInterval(()=>{
  const choco = document.createElement('div');
  choco.className = 'choco';
  choco.style.left = Math.random() * window.innerWidth + 'px';
  choco.style.fontSize = (18 + Math.random()*12)+'px';
  choco.innerText = '🍫';
  choco.style.animationDuration = (4 + Math.random()*3)+'s';
  document.body.appendChild(choco);
  setTimeout(()=>{choco.remove()},7000);
},400);

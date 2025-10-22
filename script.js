
document.addEventListener('DOMContentLoaded', function(){
  var btn = document.getElementById('enter-btn');
  if(btn){
    btn.addEventListener('click', function(){ window.location.href = 'primera_unidad.html'; });
  }
  try{
    var q = document.getElementById('qr-img');
    if(q){
      q.src = 'https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=' + encodeURIComponent('https://izhamargarcia92.github.io/TechnoVibes/') + '&chld=L|1';
    }
  }catch(e){console.warn(e)}
});

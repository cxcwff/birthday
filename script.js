const btn = document.getElementById('btn');
const fw = document.getElementById('firework');

btn.onclick = function(){
    fw.classList.remove('hide');
    btn.innerText = "属于你的漫天烟花✨";
    createFirework();
}

function createFirework(){
    setInterval(()=>{
        let span = document.createElement('span');
        span.style.position = "absolute";
        span.style.left = Math.random()*100 + "%";
        span.style.top = Math.random()*100 + "%";
        span.style.fontSize = Math.random()*24 + 12 + "px";
        span.style.color = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
        span.innerText = "🎈";
        fw.appendChild(span);
        setTimeout(()=>span.remove(),4000);
    },180);
}

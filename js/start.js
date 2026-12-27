shell();
// фон и мягкая прокрутка колесом
const Wall=wallBg();if(!Wall)root.classList.add('flat');addEventListener('resize',()=>Wall?.resize());
let wy=0;
const back=dt=>{if(!Wall||document.hidden||root.classList.contains('reading'))return false;const H=innerHeight;for(const e of $$('.film,.bookS')){const r=Lay.get(e);if(r.top<=0&&r.bottom>=H&&!(e.id==='helm'&&+($('.veil')?.style.opacity||1)<.99))return false}const y=scrollY,m=y!==wy;wy=y;return Wall.draw(dt,y,m)};
wheelGlide();forever.push(back);document.addEventListener('visibilitychange',kick);kick();addEventListener('hashchange',go);go();

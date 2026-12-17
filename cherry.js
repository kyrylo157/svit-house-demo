const cherry=$('#cherry'), docks=[...document.querySelectorAll('.dock')]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let landed,flight,frame
function jump(target,force=false){
 const old=cherry.getBoundingClientRect(),box=target.getBoundingClientRect()
 const changed=target!==landed
 if(!changed&&!force)return
 const first=!landed
 landed=target
 flight?.cancel()
 Object.assign(cherry.style,{left:box.left+scrollX+'px',top:box.top+scrollY+'px',width:box.width+'px',visibility:'visible'})
 if(reduced.matches)return
 const dx=first?0:old.left-box.left,dy=first?-48:Math.min(innerHeight,Math.max(-old.height,old.top))-box.top
 const angle=dx>0?-14:14
 flight=cherry.animate([
 {transform:'translate('+dx+'px,'+dy+'px) scale(1.14,.83)',easing:'cubic-bezier(.2,.65,.45,1)'},
 {transform:'translate('+dx*.55+'px,'+(Math.min(0,dy)-60)+'px) rotate('+angle+'deg) scale(.95,1.08)',offset:.44,easing:'cubic-bezier(.5,0,.85,.45)'},
 {transform:'scale(1.17,.78)',offset:.79},
 {transform:'scale(.96,1.07)',offset:.91},
 {transform:'none'}],{duration:changed?690:510})
}
function place(){
 frame=0
 const distance=d=>{const r=d.getBoundingClientRect();return Math.abs(r.top+r.height/2-innerHeight*.43)}
 const best=docks.reduce((a,b)=>distance(a)<distance(b)?a:b)
 if(landed&&distance(landed)<distance(best)+28)return
 jump(best)
}
function align(){landed=null;place()}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(place)},{passive:true})
addEventListener('resize',align)
cherry.onclick=()=>jump(landed,true)
const palette=[['#cc2351','#ecaf88'],['#56221f','#a96246'],['#efae14','#c4bb68'],['#5c3688','#cfafd9']]
flavors.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.className='choice'
 b.innerHTML='<span class="slice" style="--fruit:'+palette[i][0]+';--sponge:'+palette[i][1]+'"></span>'+name
 b.setAttribute('aria-pressed',i===0)
 b.onclick=()=>{
  flavor.selectedIndex=i
  for(const button of $('.choices').children)button.setAttribute('aria-pressed',button===b)
  update()
  place()
  jump(landed,true)
 }
 $('.choices').append(b)
})
for(const el of [design,$('#plus'),$('#minus'),$('#cover')])el.addEventListener(el.tagName==='SELECT'?'change':'click',()=>jump($('.bill'),true))
$('#pick').addEventListener('click',()=>jump($('.title .dock'),true))
for(const id of ['#prev','#next'])$(id).addEventListener('click',()=>jump($('.gallery'),true))
place()
document.fonts.ready.then(align)
addEventListener('load',align)
new ResizeObserver(()=>{if(!landed)return;const r=landed.getBoundingClientRect();cherry.style.top=r.top+scrollY+'px';cherry.style.left=r.left+scrollX+'px'}).observe(document.querySelector('main'))

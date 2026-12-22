const $=selector=>document.querySelector(selector)
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
if($(".hero")){
$('.mini').innerHTML=[['Doanh nghiệp số','Hóa đơn · ký số · hợp đồng',4],['Chính quyền số','Một cửa điện tử',6],['AI · Cloud · 5G','Công nghệ mới',11]].map(([name,text,id],i)=>`<a href="${paths['c'+id]}">${tile(categories[id][1],i)}<span>${name}<small>${text}</small></span></a>`).join('')
$('#giai-phap').innerHTML=solutions.map(([id,name,text],i)=>`<a href="${paths['c'+id]}">${photo(i)}<span class="info"><small>${categories[id][0]}</small><b>${name}</b><p>${text}</p><span class="link">Xem ${count(id)} →</span></span></a>`).join('')
$('.eco').innerHTML=ecosystem.map(([name,img,text],i)=>`${actionLink('e'+i,`${tile(img,i)}<b>PTQ ${name}</b><p>${text}</p><span class="link">Khám phá →</span>`)}`).join('')
$('.cats').innerHTML=categories.map(([name,img],i)=>`<a href="${paths['c'+i]}">${tile(img,i)}<b>${name}</b><small>${count(i)}</small></a>`).join('')
const routeCard = ([title,img],i) => `<a href="${paths['r'+i]}">${tile(img,i)}<b>${title}<small>Giải pháp</small></b></a>`
$('.routes').innerHTML = routes.map(routeCard).join('')
$('.videos').innerHTML = Array.from(clips, ([id,name]) =>
 `<button data-action="v${id}">${photo(id+4).replace('</span>', '<span class="tag">'+icon('play')+'</span></span>')}<span class="info"><b>${name} · 3 bước thực hiện</b><small>00:21 · Xem video</small></span></button>`).join('')
$('.lessons').innerHTML = lessonCards()
$('.stories').innerHTML = articles.map(([tag,title,intro],i) =>
 `<a href="${paths['a'+i]}"><small>${tag}</small><b>${title}</b><p>${intro}</p><span class="link">Đọc bài viết →</span></a>`).join('')
function productPhoto(id){
 const badge = clips.has(id) ? '<span class="tag">'+icon('square-play')+' Có video</span>' : ''
 return photo(id+4).replace('</span>',badge+'</span>')
}
$('.products').innerHTML=products.map(([name],i)=>`<a href="${paths['p'+i]}">${productPhoto(i)}<span class="info"><b>${name}</b>${details(i)}${price(i)}</span></a>`).join('')
}
const dialog=$('dialog'),nav=$('nav')
let saved=[]
try{
 const stored=JSON.parse(localStorage.getItem('ptq.saved')||'[]')
 saved=stored.map(id=>typeof id==='number'?'p'+id:id).filter(id=>topics.some(t=>t.id===id))
}catch{}
function update(){
 $('.saved b').textContent=saved.length
 document.querySelectorAll('[data-save]').forEach(btn=>{
  const active=saved.includes(btn.dataset.save)
  btn.setAttribute('aria-pressed',String(active))
  btn.innerHTML=icon('heart')+(active?' Bỏ yêu thích':' Lưu yêu thích')
 })
}
update()
function show(title,html){
 $('#content').innerHTML='<h2>'+title+'</h2>'+html
 if(!dialog.open)dialog.showModal()
 else $('.close').focus({preventScroll:true})
 dialog.scrollTop=0
}
const item=(key,text)=>actionLink(key,text+' →','item')
const contact='<div class="row"><a class="btn red" href="tel:0989444486">Gọi 0989 444 486</a><button class="btn blue" data-action="tammi">Kết nối Tammi</button></div>'
const openTammi='<a class="btn red" href="https://api.tammi.vn/user/qr/Nmd8YLRWWJ_h" target="_blank" rel="noopener noreferrer">Mở Tammi</a>'
function tammi(){
 show('Kết nối Tammi',`<div class="tammi">
  <div class="tammi-card">
   <strong>Phạm Thanh Quang</strong>
   <span>0989 444 486</span>
   <img src="/files/tammi-qr.svg" width="270" height="270" alt="Mã QR kết nối Tammi của Phạm Thanh Quang">
  </div>
  <p>Quét mã QR hoặc nhấn “Mở Tammi” để kết nối.</p>
  <div class="row">${openTammi}<a class="btn blue" href="tel:0989444486">Gọi ngay</a></div>
  <button id="copy-phone">Sao chép số điện thoại</button>
  <p role="status"></p>
 </div>`)
 $('#copy-phone').onclick=async()=>{
  const status=$('dialog [role=status]')
  try{await navigator.clipboard.writeText('0989444486');status.textContent='Đã sao chép số điện thoại.'}
  catch{status.textContent='Hãy chọn số 0989444486 và nhấn Sao chép.'}
 }
}
function consult(topic=''){
 show('Đăng ký tư vấn',`<p>Điền nhu cầu để soạn tin cho Quang. Bạn sẽ xem lại và tự gửi tin qua Tammi.</p>
 <form class="request">
 <label>Họ và tên<input required maxlength="80" autocomplete="name" name="customer"></label>
 <label>Điện thoại<input type="tel" autocomplete="tel" name="phone" required pattern="[+0-9 ]{9,18}" maxlength="18" placeholder="0989 444 486"></label>
 <label>Nhu cầu tư vấn<textarea required maxlength="500" name="topic" placeholder="Sản phẩm, số lượng hoặc thời gian tiện liên hệ"></textarea></label>
 <button class="btn red">Soạn tin tư vấn →</button></form>`)
 $('.request textarea').value = topic
 $('.request').onsubmit = event=>{
  event.preventDefault()
  const data = new FormData(event.target)
  const msg = `Chào anh Quang, tôi là ${data.get('customer').trim()}. Số điện thoại ${data.get('phone')}. Tôi cần tư vấn về ${data.get('topic').trim()}.`
  show('Gửi yêu cầu qua Tammi',`<p>Sao chép nội dung rồi nhấn “Mở Tammi”. Dán tin nhắn vào cuộc trò chuyện với Phạm Thanh Quang (0989 444 486) rồi nhấn Gửi.</p>
   <textarea id="message" aria-label="Tin nhắn"></textarea>
   <div class="row"><button class="btn blue" id="copy">Sao chép</button>${openTammi}</div>
   <p role="status"></p>`)
  $('#message').value=msg
  $('#copy').onclick=async()=>{
   const status=$('dialog [role=status]')
   $('#message').select()
   try{await navigator.clipboard.writeText($('#message').value);status.textContent='Đã sao chép. Bạn có thể mở Tammi và gửi tin.'}
   catch{status.textContent='Hãy chọn Sao chép trên thiết bị để lưu nội dung đã bôi đen.'}
  }
 }
}
const directory = {
 all:categories.map(([title,img],i)=>['c'+i,title,img]),
 solutions:routes.map(([title,img],i)=>['r'+i,title,img]),
 ai:lessons.map(([title,img],i)=>['l'+i,title,img]),
 consult:[['contact','Đăng ký tư vấn','calendar'],['help','Trợ lý tư vấn','message-square-more'],['#lien-he','Thông tin liên hệ','phone']]
}
function openPanel(key){
 if(paths[key])return location.assign(paths[key])
 const i=Number(key.slice(1))
 if(key==='tammi')return tammi()
 if(key==='close')return dialog.close()
 if(key==='contact'||key==='e3')return consult($('main').dataset.subject||'')
 if(key==='help')return show('Bạn muốn làm gì?',
  item('c4','Phát hành hóa đơn hoặc ký hợp đồng')+item('c1','Lắp đặt Internet và WiFi')+
  item('c5','Số hóa cửa hàng')+item('e1','Ứng dụng AI')+item('solutions','Tìm giải pháp khác')+contact)
 if(key[0]==='v' && clips.has(i)){
  return show(products[i][0],`<video controls playsinline autoplay muted aria-label="${clips.get(i)}"><source src="/media/${clips.get(i)}.mp4" type="video/mp4"></video>`+item('p'+i,'Chi tiết sản phẩm'))
 }
 if(key==='saved')return show('Sản phẩm yêu thích',saved.length?saved.map(id=>item(id,topics.find(t=>t.id===id).title)).join(''):'<p>Mở một sản phẩm nổi bật và chọn “Lưu yêu thích”.</p>'+item('featured','Xem sản phẩm nổi bật'))
 if(key==='featured')return show('Sản phẩm nổi bật',products.map(([name],j)=>item('p'+j,name)).join(''))
 if(key.startsWith('save:')){
  const code=key.slice(5)
  saved=saved.includes(code)?saved.filter(id=>id!==code):[...saved,code]
  try{localStorage.setItem('ptq.saved',JSON.stringify(saved))}catch{}
  update()
 }
}
dialog.addEventListener('close',()=>!dialog.open&&$('#content').replaceChildren())
const menu=$('#menu'), dropdown=$('#dropdown')
function hideDrop(){
 dropdown.hidden=true
 nav.querySelectorAll('[data-drop]').forEach(btn=>btn.setAttribute('aria-expanded','false'))
}
function closeNav(){
 hideDrop()
 nav.classList.remove('open')
 menu.setAttribute('aria-expanded','false')
}
function expand(btn){
 hideDrop()
 btn.setAttribute('aria-expanded','true')
 dropdown.innerHTML=directory[btn.dataset.drop].map(([id,title,img])=>id.startsWith('#')
  ? `<a href="/${id}">${icon(img)}${title}</a>`
  : actionLink(id,icon(img)+title)).join('')
 btn.after(dropdown)
 dropdown.hidden=false
}
const desktop=matchMedia('(min-width:951px) and (hover:hover)')
for(const btn of nav.querySelectorAll('[data-drop]')){
 btn.setAttribute('aria-controls','dropdown')
 btn.addEventListener('pointerenter',()=>{if(desktop.matches)expand(btn)})
}
nav.querySelectorAll('a').forEach(link=>link.addEventListener('pointerenter',()=>{if(desktop.matches)hideDrop()}))
nav.addEventListener('pointerleave',()=>{if(desktop.matches&&!dropdown.matches(':focus-within'))hideDrop()})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  if(!dropdown.hidden){
   nav.querySelector('[aria-expanded=true]').focus()
   hideDrop()
  }else closeNav()
 }
})
document.addEventListener('focusin',event=>{if(!nav.contains(event.target)&&event.target!==menu)closeNav()})
document.addEventListener('click',event=>{
 if(event.target.closest('#menu')){
  const open=nav.classList.toggle('open')
  menu.setAttribute('aria-expanded',String(open))
  hideDrop()
  return
 }
 const trigger=event.target.closest('[data-drop]')
 if(trigger){
  if(!desktop.matches&&trigger.getAttribute('aria-expanded')==='true')hideDrop()
  else expand(trigger)
  return
 }
 closeNav()
 const action=event.target.closest('[data-action]')
 if(action&&action.closest('.academy-menu'))return consult('Đăng ký đào tạo AI · '+$('main').dataset.subject)
 if(action)openPanel(action.dataset.action)
})

const motionPref=matchMedia('(prefers-reduced-motion: reduce)')
const root=document.documentElement
let override
try{override=localStorage.getItem('ptq.motion')}catch{}
function syncMotion(){
 const moving=override?override==='on':!motionPref.matches
 root.classList.toggle('still',!moving)
 root.classList.toggle('motion-on',moving)
 $('#motion').innerHTML=icon(moving?'pause':'play')+(moving?' Tạm dừng hiệu ứng':' Bật hiệu ứng')
}
$('#motion').onclick=()=>{
 override=root.classList.contains('still')?'on':'off'
 try{localStorage.setItem('ptq.motion',override)}catch{}
 syncMotion()
}
motionPref.addEventListener('change',syncMotion)
syncMotion()
function updateScroll(){root.classList.toggle('scrolled',scrollY>innerHeight*.78)}
window.addEventListener('scroll',updateScroll,{passive:true})
updateScroll()
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
$('form').onsubmit=event=>{
 event.preventDefault()
 const q=normalize($('input').value.trim())
 const index=new Map([...articles.map(([,title],i)=>['a'+i,title]),...lessons.map(([title],i)=>['l'+i,title]),...topics.map(t=>[t.id,t.title]),...products.map(([name],i)=>['p'+i,name]),...categories.map(([name],i)=>['c'+i,name]),...ecosystem.map(([name,,text],i)=>['e'+i,name+' · '+text])])
 const result=[...index].filter(([,name])=>normalize(name).includes(q)).map(([id,name])=>item(id,name)).join('')
 show('Kết quả tìm kiếm',result||'<p>Chưa tìm thấy sản phẩm. Thử từ khóa khác hoặc liên hệ Quang.</p>'+contact)
}

const academy=$('.academy-menu')
if(academy){
 const current=academy.querySelector('[aria-current]')
 academy.scrollLeft=current.offsetLeft-academy.offsetLeft-(academy.clientWidth-current.offsetWidth)/2
 for(const button of document.querySelectorAll('[data-copy-text]')){
  button.onclick=async()=>{
   const paragraph=button.previousElementSibling
   try{
    await navigator.clipboard.writeText(paragraph.textContent)
    button.textContent='Đã sao chép'
   }catch{
    window.getSelection().selectAllChildren(paragraph)
    button.textContent='Chọn Sao chép trên thiết bị'
   }
  }
 }
}

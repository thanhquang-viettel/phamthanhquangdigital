const $=selector=>document.querySelector(selector)
const icon=name=>`<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#i-${name}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const tile=(name,i)=>`<span class="icon ${['red','blue','yellow'][i%3]}">${icon(name)}</span>`
const photo=i=>`<span class="photo" style="--x:${i%2?99.7:.3}%;--ypos:${[.2,33.4,66.55,99.8][Math.floor(i/2)]}%"></span>`
const categories=[
 ['Di động và 5G','radio-tower','SIM di động|Gói data 5G|Chuyển mạng giữ số|Chuyển vùng quốc tế'],
 ['Internet và WiFi','globe','Internet cáp quang|WiFi Mesh|Kênh thuê riêng|Mạng nội bộ|Internet doanh nghiệp'],
 ['Camera','camera',''],['Truyền hình','square-play',''],
 ['Chuyển đổi số doanh nghiệp','briefcase-business','SInvoice|Viettel-CA|vContract|MySign|Bảo hiểm xã hội điện tử|Phần mềm quản lý bán hàng|Chứng từ điện tử|Văn phòng số|Quản lý nhân sự|Quản lý tài sản'],
 ['Hộ kinh doanh','store','Hóa đơn điện tử|Chữ ký số|Máy tính tiền|Quản lý bán hàng|Internet cửa hàng'],
 ['Chính quyền số','landmark','Một cửa điện tử|Văn phòng số'],
 ['Giáo dục','graduation-cap','Quản lý trường học|Học trực tuyến'],
 ['Y tế','square-plus','Hồ sơ sức khỏe điện tử'],
 ['Khu công nghiệp','factory','Hạ tầng mạng|Giám sát an ninh'],
 ['Cloud và Data Center','cloud','Máy chủ đám mây'],
 ['AI và công nghệ mới','cpu','Trợ lý AI|Tự động hóa quy trình']
]
const solutions=[
 [4,'Doanh nghiệp số','Hóa đơn, chữ ký số, hợp đồng điện tử, bảo hiểm xã hội.'],
 [1,'Kết nối tốc độ cao','Internet cáp quang, kênh thuê riêng, mạng nội bộ.'],
 [6,'Chính quyền số','Một cửa điện tử, văn phòng số, trợ lý ảo.'],
 [10,'Cloud và an toàn thông tin','Máy chủ, lưu trữ, giám sát an ninh mạng.']
]
const ecosystem=[
 ['DIGITAL','briefcase-business','Sản phẩm viễn thông, công nghệ và giải pháp chuyển đổi số của Viettel.'],
 ['AI','cpu','AI Agent, hệ điều hành AI cá nhân, AI bán hàng và tự động hóa.'],
 ['ACADEMY','book','Đào tạo AI thực chiến, quản trị, bán hàng và phát triển đội ngũ.'],
 ['CONSULTING','landmark','Tư vấn chuyển đổi số, quản trị, chiến lược công nghệ và tự động hóa.'],
 ['INSIGHTS','mail','Kiến thức, xu hướng công nghệ và kinh nghiệm thực tiễn.']
]
const products=[
 ['Hóa đơn điện tử Viettel (SInvoice)','421.000đ','Tiết kiệm chi phí in ấn, giấy mực, gửi hóa đơn','Giảm thủ tục hành chính, lưu trữ','Người mua nhận hóa đơn nhanh, tra cứu trực tuyến'],
 ['Chữ ký số Viettel-CA','1.792.000đ','Ký số bằng USB Token','Hỗ trợ kê khai thuế và bảo hiểm','Xác thực tài liệu điện tử'],
 ['vContract – Hợp đồng điện tử Viettel','73.600.000đ','Ký hợp đồng với khách hàng, đối tác','Quản lý và lưu trữ tài liệu tập trung','Theo dõi tiến độ ký hợp đồng'],
 ['MySign – Chữ ký số từ xa Viettel','Liên hệ báo giá','Ký ngay trên điện thoại, không cần USB','Đăng ký, kích hoạt trực tuyến','Tích hợp với hệ thống của doanh nghiệp']
]
const count=i=>categories[i][2]?categories[i][2].split('|').length+' sản phẩm':'Đang bổ sung'
$('.mini').innerHTML=[['Doanh nghiệp số','Hóa đơn · ký số · hợp đồng',4],['Chính quyền số','Một cửa điện tử',6],['AI · Cloud · 5G','Công nghệ mới',11]].map(([name,text,id],i)=>`<button data-action="c${id}">${tile(categories[id][1],i)}<span>${name}<small>${text}</small></span></button>`).join('')
$('#giai-phap').innerHTML=solutions.map(([id,name,text],i)=>`<button data-action="c${id}">${photo(i)}<span class="info"><small>${categories[id][0]}</small><b>${name}</b><p>${text}</p><span class="link">Xem ${count(id)} →</span></span></button>`).join('')
$('.eco').innerHTML=ecosystem.map(([name,img,text],i)=>`<button data-action="e${i}">${tile(img,i)}<b>PTQ ${name}</b><p>${text}</p><span class="link">Khám phá →</span></button>`).join('')
$('.cats').innerHTML=categories.map(([name,img],i)=>`<button data-action="c${i}">${tile(img,i)}<b>${name}</b><small>${count(i)}</small></button>`).join('')
const details=i=>products[i].slice(2).map(t=>'<p>'+t+'</p>').join('')
const price=i=>`<span class="price">${i===1?'Gói 12 tháng · ':''}Giá tham khảo<strong>${products[i][1]}</strong></span>`
const clips = new Map([[0,'SInvoice'], [2,'vContract'], [3,'MySign']])
const routes = [
 ['Chuyển đổi số doanh nghiệp','briefcase-business',[4,5,9]],
 ['Hạ tầng số và công nghệ mới','globe',[0,1,2,3,10,11]],
 ['Chuyển đổi số chính quyền','landmark',[6,7,8]]
]
const lessons = [
 ['AI cho bán hàng','bot','Tạo bộ câu trả lời cho khách hàng từ danh mục sản phẩm.',
  ['Tập hợp câu hỏi thực tế, loại bỏ thông tin cá nhân và dữ liệu nội bộ.',
   'Soạn hướng dẫn cho trợ lý để chỉ trả lời theo thông tin đã được kiểm duyệt.',
   'Kiểm thử câu hỏi về giá, so sánh gói và chuyển các trường hợp chưa rõ cho nhân viên.']],
 ['Tự động hóa công việc','workflow','Thiết kế quy trình tiếp nhận yêu cầu và nhắc việc cho đội ngũ.',
  ['Lập sơ đồ từ lúc nhận yêu cầu đến khi xác nhận hoàn tất.',
   'Thiết kế biểu mẫu, phân người phụ trách theo nhóm nhu cầu và đặt hạn phản hồi.',
   'Kiểm tra các trường hợp trùng yêu cầu, thiếu thông tin và quá hạn.']],
 ['Đào tạo AI cho đội ngũ','users','Thực hành tóm tắt tài liệu, lập kế hoạch và viết báo cáo.',
  ['Chọn một tài liệu mẫu đã được phép chia sẻ và xác định kết quả mong muốn.',
   'Tạo mẫu yêu cầu có mục tiêu, nguồn dữ liệu và định dạng rõ ràng.',
   'Đối chiếu kết quả với tài liệu gốc, kiểm tra số liệu và thống nhất quy trình duyệt.']]
]
const articles = [
 ['Chữ ký số','Chọn USB Token hay chữ ký số từ xa?','Cách chọn theo thiết bị, phần mềm và nơi làm việc của người ký.',
  ['Nếu bạn thường ký tại một máy tính cố định, hãy kiểm tra phần mềm kế toán có hỗ trợ USB Token đang dùng hay không. Thử ký và tra cứu lại một tài liệu mẫu trước khi chuyển quy trình.',
   'Khi phải ký ở nhiều địa điểm, chữ ký số từ xa giúp xác nhận trên điện thoại. Hãy kiểm tra hệ thống gửi tài liệu có hỗ trợ dịch vụ đó, người nhận có kiểm tra được chữ ký và đơn vị có quy trình xử lý khi mất máy.',
   'Khi so sánh chi phí, đối chiếu cùng thời hạn chứng thư, số lượt ký và phí thiết bị.'],[1,3]],
 ['Hóa đơn điện tử','Chuẩn bị gì trước khi dùng hóa đơn điện tử?','Ba việc cửa hàng có thể làm trước khi kết nối phần mềm bán hàng.',
  ['Đối chiếu tên, địa chỉ và mã số thuế với thông tin đăng ký. Hỏi đơn vị kế toán về loại hóa đơn và quy trình phát hành phù hợp.',
   'Thống kê số hóa đơn theo tháng, số điểm bán và các phần mềm đang dùng. Kiểm tra khả năng đồng bộ để tránh nhập cùng một giao dịch hai lần.',
   'Trong môi trường thử nghiệm, lập hóa đơn mẫu và kiểm tra từ bước thanh toán đến khi khách nhận đường dẫn tra cứu. Phân quyền cho từng người trước khi vận hành.'],[0]],
 ['Hợp đồng điện tử','Trước khi gửi hợp đồng cho đối tác','Kiểm tra người ký, phiên bản tài liệu và cách lưu hồ sơ.',
  ['So khớp thông tin người đại diện với hồ sơ của hai bên. Nếu ký theo ủy quyền, kiểm tra phạm vi và thời hạn của văn bản ủy quyền.',
   'Chốt nội dung và số lượng phụ lục. Kiểm tra địa chỉ nhận, thứ tự ký, vị trí từng chữ ký và thời hạn phản hồi.',
   'Khi hoàn tất, kiểm tra chữ ký trên tài liệu và lưu bản đã ký cùng lịch sử giao dịch vào thư mục có phân quyền.'],[2]]
]
const routeCard = ([title,img],i) => `<button data-action="r${i}">${tile(img,i)}<b>${title}<small>Giải pháp</small></b></button>`
$('.routes').innerHTML = routes.map(routeCard).join('')
$('.videos').innerHTML = Array.from(clips, ([id,name]) =>
 `<button data-action="v${id}">${photo(id+4).replace('</span>', '<span class="tag">'+icon('play')+'</span></span>')}<span class="info"><b>${name} · 3 bước thực hiện</b><small>00:21 · Xem video</small></span></button>`).join('')
$('.lessons').innerHTML = lessons.map(([title,img,text],i) =>
 `<button data-action="l${i}">${tile(img,i)}<b>${title}</b><p>${text}</p><span class="link">Xem nội dung →</span></button>`).join('')
$('.stories').innerHTML = articles.map(([tag,title,intro],i) =>
 `<button data-action="a${i}"><small>${tag}</small><b>${title}</b><p>${intro}</p><span class="link">Đọc bài viết →</span></button>`).join('')
function productPhoto(id){
 const badge = clips.has(id) ? '<span class="tag">'+icon('square-play')+' Có video</span>' : ''
 return photo(id+4).replace('</span>',badge+'</span>')
}
$('.products').innerHTML=products.map(([name],i)=>`<button data-action="p${i}">${productPhoto(i)}<span class="info"><b>${name}</b>${details(i)}${price(i)}</span></button>`).join('')

const dialog=$('dialog'),nav=$('nav')
let saved=[]
try{saved=JSON.parse(localStorage.getItem('ptq.saved')||'[]')}catch{}
function update(){$('.saved b').textContent=saved.length}
update()
function show(title,html){
 $('#content').innerHTML='<h2>'+title+'</h2>'+html
 if(!dialog.open)dialog.showModal()
 else $('.close').focus({preventScroll:true})
 dialog.scrollTop=0
}
const item=(key,text)=>`<button class="item" data-action="${key}">${text} →</button>`
const contact='<div class="row"><a class="btn red" href="tel:0989444486">Gọi 0989 444 486</a><a class="btn blue" href="https://zalo.me/0989444486" target="_blank" rel="noopener">Nhắn Zalo</a></div>'
const list=categories.map(([name],i)=>item('c'+i,name)).join('')
const topics=categories.flatMap(([name,,names],i)=>names?names.split('|').map((title,j)=>({title,id:i===4&&j<4?'p'+j:'t'+i+'-'+j})):[])
const guidance = [
 'Bạn cần dùng dữ liệu ở khu vực nào, trên thiết bị nào và khoảng bao nhiêu GB mỗi tháng? Nếu thường xuyên đi nước ngoài, hãy cho biết quốc gia và thời gian lưu trú.',
 'Hãy mô tả diện tích, số tầng, số thiết bị kết nối đồng thời và khu vực đang bị yếu sóng. Với đường truyền cho văn phòng, cần tính thêm nhu cầu họp video và sao lưu dữ liệu.',
 'Xác định vị trí lắp đặt, thời gian cần lưu hình và số người được cấp quyền xem.',
 'Cho biết loại tivi, số màn hình và nội dung thường xem để chọn hình thức kết nối.',
 'Hãy chuẩn bị số lượng giao dịch hàng tháng, số người sử dụng và tên phần mềm đang dùng để kiểm tra khả năng tích hợp.',
 'Cần biết số điểm bán, số giao dịch mỗi ngày và thiết bị thu ngân hiện có. Bạn có thể yêu cầu tư vấn đồng bộ dữ liệu bán hàng và hóa đơn.',
 'Xác định quy trình tiếp nhận, người phê duyệt và các hệ thống cần liên thông. Có thể bắt đầu bằng một nhóm thủ tục để đánh giá trước khi mở rộng.',
 'Cho biết quy mô lớp học, số giáo viên và học sinh, cùng nhu cầu quản lý hoặc giảng dạy từ xa. Chỉ cần thông tin tổng hợp.',
 'Nên khảo sát các phần mềm đang sử dụng và phân quyền truy cập theo vai trò. Không gửi thông tin bệnh nhân qua kênh tư vấn.',
 'Cần lập sơ đồ các khu vực, số điểm kết nối và yêu cầu dự phòng đường truyền trước khi khảo sát tại chỗ.',
 'Hãy ước tính dung lượng lưu trữ, số người truy cập cùng lúc và tần suất sao lưu. Nên xác định thời gian khôi phục chấp nhận được nếu dịch vụ bị gián đoạn.',
 'Chọn một công việc lặp lại, mô tả dữ liệu đầu vào và kết quả mong muốn. Dùng dữ liệu mẫu để đánh giá độ chính xác trước khi triển khai.'
]
function topicPanel(topic){
 const group=Number(topic.id.slice(1).split('-')[0])
 const related=topics.filter(t=>t.id.startsWith('t'+group+'-')&&t!==topic).slice(0,2)
 show(topic.title,`<p>${categories[group][0]}</p><b>Thông tin cần chuẩn bị</b>
  <p>${guidance[group]}</p>${item('q'+topic.id,'Tư vấn và báo giá')}
  ${related.length?'<p>Cùng nhóm sản phẩm</p>'+related.map(t=>item(t.id,t.title)).join(''):''}${contact}`)
}
function consult(topic=''){
 show('Đăng ký tư vấn',`<p>Điền nhu cầu để soạn tin cho Quang. Bạn sẽ xem lại và tự gửi tin qua Zalo.</p>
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
  show('Gửi yêu cầu qua Zalo',`<p>Sao chép nội dung, mở Zalo rồi dán vào cuộc trò chuyện và nhấn Gửi.</p>
   <textarea id="message" aria-label="Tin nhắn"></textarea>
   <div class="row"><button class="btn blue" id="copy">Sao chép</button><a class="btn red" href="https://zalo.me/0989444486" target="_blank" rel="noopener">Mở Zalo</a></div>
   <p role="status"></p>`)
  $('#message').value=msg
  $('#copy').onclick=async()=>{
   const status=$('dialog [role=status]')
   $('#message').select()
   try{await navigator.clipboard.writeText($('#message').value);status.textContent='Đã sao chép. Bạn có thể mở Zalo và gửi tin.'}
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
 const i=Number(key.slice(1))
 if(key==='close')return dialog.close()
 if(key==='contact'||key==='e3')return consult()
 if(key==='e2'||key==='e4'){
  dialog.close()
  location.hash=key==='e2'?'dao-tao':'goc-nhin'
  return
 }
 if(key==='help')return show('Bạn muốn làm gì?',
  item('c4','Phát hành hóa đơn hoặc ký hợp đồng')+item('c1','Lắp đặt Internet và WiFi')+
  item('c5','Số hóa cửa hàng')+item('e1','Ứng dụng AI')+item('solutions','Tìm giải pháp khác')+contact)
 if(key==='e1')return show('AI & Tự động hóa',lessons.map(([title],id)=>item('l'+id,title)).join('')+item('c11','Sản phẩm AI'))
 if(key==='solutions')return show('Giải pháp theo nhóm khách hàng',routes.map(([name],id)=>item('r'+id,name)).join(''))
 if(key[0]==='r')return show(routes[i][0],routes[i][2].map(id=>item('c'+id,categories[id][0])).join('')+contact)
 if(key[0]==='a' && Number.isInteger(i)){
  const [,title,,body,related]=articles[i]
  return show(title,body.map(text=>'<p>'+text+'</p>').join('')+related.map(id=>item('p'+id,products[id][0])).join(''))
 }
 if(key[0]==='l'){
  const [title,,text,steps]=lessons[i]
  return show(title,'<p>'+text+'</p><ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+'</ol>'+item('ql'+i,'Đăng ký tư vấn đào tạo'))
 }
 if(key[0]==='q'){
  if(key[1]==='t')return consult(topics.find(t=>t.id===key.slice(1)).title)
  const id=Number(key.slice(2))
  return consult(key[1]==='l'?lessons[id][0]:products[id][0])
 }
 if(key[0]==='v' && clips.has(i)){
  return show(products[i][0],`<video controls playsinline autoplay muted aria-label="${clips.get(i)}"><source src="media/${clips.get(i)}.mp4" type="video/mp4"></video>`+item('p'+i,'Chi tiết sản phẩm'))
 }
 if(key==='saved')return show('Sản phẩm yêu thích',saved.length?saved.map(id=>item('p'+id,products[id][0])).join(''):'<p>Mở một sản phẩm nổi bật và chọn “Lưu yêu thích”.</p>'+item('featured','Xem sản phẩm nổi bật'))
 if(key==='featured')return show('Sản phẩm nổi bật',products.map(([name],j)=>item('p'+j,name)).join(''))
 if(key==='all'||key==='e0')return show('Sản phẩm theo nhu cầu',list)
 if(key[0]==='c')return show(categories[i][0],(categories[i][2]?categories[i][2].split('|').map((name,j)=>item(i===4&&j<4?'p'+j:'t'+i+'-'+j,name)).join(''):'<p>Danh sách đang được bổ sung. Liên hệ để được tư vấn.</p>')+contact)
 if(key[0]==='t')return topicPanel(topics.find(t=>t.id===key))
 if(key[0]==='s'){
  saved=saved.includes(i)?saved.filter(id=>id!==i):[...saved,i]
  try{localStorage.setItem('ptq.saved',JSON.stringify(saved))}catch{}
  update()
 }
 show(products[i][0],photo(i+4)+details(i)+price(i)+(clips.has(i)?item('v'+i,'▷ Xem video hướng dẫn'):'')+item('qp'+i,'Đăng ký tư vấn')+item('s'+i,saved.includes(i)?'♥ Bỏ yêu thích':'♡ Lưu yêu thích')+contact)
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
  ? `<a href="${id}">${icon(img)}${title}</a>`
  : `<button data-action="${id}">${icon(img)}${title}</button>`).join('')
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

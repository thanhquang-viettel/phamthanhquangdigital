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
$('.products').innerHTML=products.map(([name],i)=>`<button data-action="p${i}">${photo(i+4)}<span class="info"><b>${name}</b>${details(i)}${price(i)}</span></button>`).join('')

const dialog=$('dialog'),nav=$('nav')
let saved=[]
try{saved=JSON.parse(localStorage.getItem('ptq.saved')||'[]')}catch{}
function update(){$('.saved b').textContent=saved.length}
update()
function show(title,html){
 $('#content').innerHTML='<h2>'+title+'</h2>'+html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
const item=(key,text)=>`<button class="item" data-action="${key}">${text} →</button>`
const contact='<div class="row"><a class="btn red" href="tel:0989444486">Gọi 0989 444 486</a><a class="btn blue" href="https://zalo.me/0989444486" target="_blank" rel="noopener">Nhắn Zalo</a></div>'
const list=categories.map(([name],i)=>item('c'+i,name)).join('')
const topics=categories.flatMap(([name,,names],i)=>names?names.split('|').map((title,j)=>({title,id:i===4&&j<4?'p'+j:'t'+i+'-'+j})):[])
function openPanel(key){
 const i=Number(key.slice(1))
 if(key==='close')return dialog.close()
 if(key==='contact'||key==='e3')return show('Đăng ký tư vấn','<p>Gọi hoặc gửi cho Quang tên, nhu cầu và thời gian thuận tiện để trao đổi qua Zalo.</p>'+contact)
 if(key==='saved')return show('Sản phẩm yêu thích',saved.length?saved.map(id=>item('p'+id,products[id][0])).join(''):'<p>Mở một sản phẩm nổi bật và chọn “Lưu yêu thích”.</p>'+item('featured','Xem sản phẩm nổi bật'))
 if(key==='featured')return show('Sản phẩm nổi bật',products.map(([name],j)=>item('p'+j,name)).join(''))
 if(key==='video')return show('Video hướng dẫn','<p>Chưa có video trên trang. Bạn có thể nhắn Quang qua Zalo để yêu cầu video hướng dẫn sử dụng sản phẩm.</p>'+contact)
 if(key==='all'||key==='e0')return show('Sản phẩm theo nhu cầu',list)
 if(key==='solutions')return show('Giải pháp',solutions.map(([id,name])=>item('c'+id,name)).join(''))
 if(key==='help')return show('Bạn cần tư vấn gì?',item('all','Tìm sản phẩm')+item('solutions','Chọn giải pháp')+item('contact','Trao đổi với Quang'))
 if(key==='e4')return show('Góc nhìn','<h3>Chọn cách ký số</h3><p>Nếu thường xuyên ký tài liệu khi di chuyển, bạn có thể cân nhắc chữ ký số từ xa. Nếu phần mềm kế toán đang dùng USB Token, hãy kiểm tra khả năng tích hợp trước khi chuyển đổi.</p>'+item('p1','Viettel-CA')+item('p3','MySign'))
 if(key[0]==='e')return show('PTQ '+ecosystem[i][0],'<p>'+ecosystem[i][2]+'</p>'+(i===1?item('c11','Giải pháp AI'):'')+contact)
 if(key[0]==='c')return show(categories[i][0],(categories[i][2]?categories[i][2].split('|').map((name,j)=>item(i===4&&j<4?'p'+j:'t'+i+'-'+j,name)).join(''):'<p>Danh sách đang được bổ sung. Liên hệ để được tư vấn.</p>')+contact)
 if(key[0]==='t')return show(topics.find(t=>t.id===key).title,'<p>Liên hệ Quang để trao đổi nhu cầu triển khai và nhận báo giá phù hợp.</p>'+contact)
 if(key[0]==='s'){
  saved=saved.includes(i)?saved.filter(id=>id!==i):[...saved,i]
  try{localStorage.setItem('ptq.saved',JSON.stringify(saved))}catch{}
  update()
 }
 show(products[i][0],photo(i+4)+details(i)+price(i)+item('s'+i,saved.includes(i)?'♥ Bỏ yêu thích':'♡ Lưu yêu thích')+contact)
}
document.addEventListener('click',event=>{
 const toggle=event.target.closest('#menu')&&!nav.classList.contains('open')
 nav.classList.toggle('open',!!toggle)
 $('#menu').setAttribute('aria-expanded',String(!!toggle))
 const action=event.target.closest('[data-action]')
 if(action)openPanel(action.dataset.action)
})
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
$('form').onsubmit=event=>{
 event.preventDefault()
 const q=normalize($('input').value.trim())
 const index=new Map([...topics.map(t=>[t.id,t.title]),...products.map(([name],i)=>['p'+i,name]),...categories.map(([name],i)=>['c'+i,name]),...ecosystem.map(([name,,text],i)=>['e'+i,name+' · '+text])])
 const result=[...index].filter(([,name])=>normalize(name).includes(q)).map(([id,name])=>item(id,name)).join('')
 show('Kết quả tìm kiếm',result||'<p>Chưa tìm thấy sản phẩm. Thử từ khóa khác hoặc liên hệ Quang.</p>'+contact)
}

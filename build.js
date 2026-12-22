const {academyMenu,academyPages}=require('./academy')
const fs=require('node:fs')
const {icon,tile,photo,categories,products,count,price,details,clips,routes,lessons,lessonCards,articles,topics,guidance,paths,actionLink}=require('./catalog')
const {internet,summaries}=require('./descriptions')
const template=fs.readFileSync('index.html','utf8')
const cube=template.match(/<g id="cube">.*?<\/g>/)[0]
const output='dist'
fs.mkdirSync(output,{recursive:true})
for(const file of ['index.html','app.js','catalog.js','style.css','fonts.css','logo.svg','nen-vuon.png','stage.svg','media','quang.png','catalog.png','internet.png','files']){
 fs.cpSync(file,output+'/'+file,{recursive:true})
}
const built=new Set()
function page(key,title,parents,html){
 const path=paths[key]
 if(!path||built.has(path))throw Error('Invalid or duplicate path '+key)
 built.add(path)
 const trail=[['/','Trang chủ'],...parents].map(([href,text])=>`<a href="${href}">${text}</a><span>›</span>`).join('')
 const body=`<main class="wrap inner" data-subject="${title}">
 <svg style="display:none" aria-hidden="true"><defs>${cube}</defs></svg>
 <div class="crumb" aria-label="Đường dẫn">${trail}<b>${title}</b></div>${html}</main>`
 const section=path.split('/')[1]
 const doc=template.replace(/<title>.*?<\/title>/,`<title>${title} | Phạm Thanh Quang Digital</title>`)
  .replace(/<main class="wrap">[\s\S]*?<\/main>/,()=>(section==="dao-tao"?academyMenu(key):"")+body)
  .replace('<body>',`<body data-section="${section}">`)
 fs.mkdirSync(output+path,{recursive:true})
 fs.writeFileSync(output+path+'index.html',doc)
}
const heading=(tag,title)=>`<div class="section-title"><label>${tag}</label><h1>${title}</h1></div>`
const consult='<div class="row"><button data-action="contact" class="btn red">Đăng ký tư vấn</button><a class="btn blue" href="tel:0989444486">'+icon('phone')+' 0989 444 486</a></div>'
const categoriesGrid=ids=>`<div class="grid cats">${ids.map(i=>actionLink('c'+i,tile(categories[i][1],i)+'<b>'+categories[i][0]+'</b><small>'+count(i)+'</small>')).join('')}</div>`
const catalog=[paths.all,'Sản phẩm']
page('all','Sản phẩm theo nhu cầu',[],heading('Danh mục','Sản phẩm theo nhu cầu')+categoriesGrid(categories.map((_,i)=>i)))

function nameOf(t){return t.id.startsWith('p')?products[t.position][0]:t.title}
function illustration(t){
 if(t.group===1)return `<div class="network-image network-${t.position}" role="img" aria-label="${t.title}"></div>`
 if(t.id.startsWith('p'))return photo(t.position+4)
 return '<div class="service-art">'+tile(categories[t.group][1],t.position)+'</div>'
}
function cards(items){
 return '<div class="grid listing">'+items.map(t=>{
  const summary=summaries[t.group][t.position]
  if(!summary)throw Error('Missing details for '+t.id)
  return actionLink(t.id,`${illustration(t)}<div class="info"><small>${categories[t.group][0]}</small><b>${nameOf(t)}</b><p>${summary}</p><span class="link">Xem chi tiết →</span></div>`)
 }).join('')+'</div>'
}
const networkFAQ=`<section class="faq"><h2>Câu hỏi thường gặp</h2>
<details><summary>Khi nào nên dùng WiFi Mesh?</summary><p>Nếu kết nối ổn định gần modem nhưng yếu ở phòng xa, bạn có thể cần thêm điểm phát. Nếu mạng chậm ngay cạnh modem, hãy kiểm tra đường truyền trước.</p></details>
<details><summary>Giá lắp đặt Internet phụ thuộc vào đâu?</summary><p>Giá phụ thuộc vào địa chỉ, hạ tầng, gói cước, thiết bị và thời hạn thanh toán. Khi nhận báo giá, hãy kiểm tra cả phí lắp đặt ban đầu và cước hàng tháng.</p></details>
<details><summary>Cần cung cấp gì để kiểm tra hạ tầng?</summary><p>Gửi địa chỉ lắp đặt, loại nhà hoặc văn phòng và số người dùng dự kiến qua Tammi theo số 0989 444 486.</p></details></section>`
categories.forEach(([title,img],i)=>{
 const items=topics.filter(t=>t.group===i)
 const banner=i===1?`<div class="network-banner"><div><label>Internet Viettel</label><h1>Internet và WiFi</h1><p>Cáp quang, WiFi Mesh và giải pháp kết nối cho gia đình, văn phòng và doanh nghiệp.</p></div></div>`:heading('Danh mục',title)
 const content=items.length?`<div class="list-title"><h2>Danh sách sản phẩm</h2><b>${count(i)}</b></div>${cards(items)}`:'<p class="paper">Danh sách sản phẩm đang được bổ sung. Liên hệ Quang để được tư vấn.</p>'
 const note=`<div class="survey"><p>${guidance[i]}</p><button class="btn red" data-action="contact">Nhận tư vấn</button></div>`
 page('c'+i,title,[catalog],banner+content+note+(i===1?networkFAQ:''))
 for(const t of items){
  const name=nameOf(t), j=t.position
  const featured=t.id.startsWith('p')
  const intro=i===1?internet[j][1]:summaries[i][j]
  const checklist=i===1?'<ul>'+internet[j][2].map(v=>'<li>'+v+'</li>').join('')+'</ul>':'<p>'+guidance[i]+'</p>'
  const video=featured&&clips.has(j)?`<button class="link" data-action="v${j}">${icon('square-play')} Xem video hướng dẫn</button>`:''
  const pricing=featured?details(j)+price(j):'<span class="price">Giá dịch vụ<strong>Liên hệ báo giá</strong></span>'
  const others=items.filter(other=>other!==t)
  page(t.id,name,[catalog,[paths['c'+i],title]],`<article class="paper detail"><div>${illustration(t)}${video}</div>
   <div><label>${title}</label><h1>${name}</h1><p>${intro}</p>${pricing}${consult}
   <button class="save" data-save="${t.id}" data-action="save:${t.id}">Lưu yêu thích</button></div></article>
   <section class="paper prep"><h2>Thông tin cần chuẩn bị</h2>${checklist}</section>
   ${others.length?'<h2>Sản phẩm cùng nhóm</h2>'+cards(others):actionLink('all','Xem toàn bộ danh mục →','link')}`)
 }
})
const collection=(entries,prefix)=>'<div class="grid routes">'+entries.map(([title,img],i)=>actionLink(prefix+i,tile(img,i)+'<b>'+title+'</b>')).join('')+'</div>'
page('solutions','Giải pháp',[],heading('PTQ Digital','Giải pháp theo nhóm khách hàng')+collection(routes,'r'))
routes.forEach(([title,,ids],i)=>page('r'+i,title,[[paths.solutions,'Giải pháp']],heading('Giải pháp',title)+categoriesGrid(ids)+consult))
page('e2','Đào tạo AI',[],heading('PTQ Academy','Đào tạo AI & Tự động hóa')+'<div class="grid lessons">'+lessonCards()+'</div>'+consult)
lessons.forEach(([title,,intro,steps],i)=>page('l'+i,title,[[paths.e2,'Đào tạo AI']],`<article class="paper reading">${heading('PTQ Academy',title)}<p>${intro}</p><h2>Nội dung thực hành</h2><ol>${steps.map(t=>'<li>'+t+'</li>').join('')}</ol>${consult}</article>`))
academyPages(page,heading,consult)
// Preserve bookmarks for the previous training URLs on static hosts.
for(const path of built){
 if(path!==paths.e2 && !lessons.some((_,i)=>path===paths['l'+i]))continue
 const old=output+path.replace(paths.e2,'/dao-tao-ai/')
 fs.mkdirSync(old,{recursive:true})
 fs.writeFileSync(old+'index.html',`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đào tạo AI</title><link rel="canonical" href="${path}"><meta http-equiv="refresh" content="0;url=${path}"><a href="${path}">Đào tạo AI</a></html>`)
}
page('e4','Góc nhìn',[],heading('Góc nhìn','Kiến thức chuyển đổi số')+collection(articles.map(([,title])=>[title,'book-open']),'a'))
articles.forEach(([tag,title,,body,related],i)=>page('a'+i,title,[[paths.e4,'Góc nhìn']],`<article class="paper reading">${heading(tag,title)}${body.map(t=>'<p>'+t+'</p>').join('')}<h2>Sản phẩm liên quan</h2>${related.map(id=>actionLink('p'+id,products[id][0]+' →','link')).join('')}</article>`))
for(const path of Object.values(paths))if(!built.has(path))throw Error('Missing '+path)
console.log('Generated',built.size,'pages plus homepage, including',topics.length,'products.')

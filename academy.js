const {lessons,lessonCards,paths}=require('./catalog')
const tabs=[
 ['e2','Tổng quan'],['lo-trinh-hoc','Lộ trình học'],['khoa-hoc','Khóa học'],
 ['slide-pdf','Slide PDF'],['prompt','Prompt'],['skill','Skill'],['template','Template'],
 ['cong-cu-ai','Công cụ AI'],['case-study','Case Study']
]
for(const [id] of tabs.slice(1))paths[id]=paths.e2+id+'/'

function academyMenu(key){
 const active=/^l\d+$/.test(key)?'khoa-hoc':key
 const links=tabs.map(([id,name])=>`<a href="${paths[id]}"${id===active?' aria-current="page"':''}>${name}</a>`)
 return `<div class="academy-bar"><div class="wrap academy-menu" role="navigation" aria-label="Đào tạo AI">${links.join('')}<button data-action="contact">Đăng ký</button></div></div>`
}
const material={
 'lo-trinh-hoc': [2,0,1,3].map((i,n)=>[`Bước ${n+1} · ${lessons[i][0]}`,lessons[i][2],paths['l'+i],'Vào bài học']),
 'slide-pdf':[['AI trong công việc','Bốn bài thực hành về tài liệu, bán hàng, tự động hóa và quản trị. Mỗi slide trình bày một bài tập theo ba bước.','/files/ai-thuc-hanh.pdf','Xem slide PDF']],
 prompt:[
 ['Soạn câu trả lời cho khách','Dựa vào [bảng giá] và [câu hỏi], hãy trả lời trong 80 từ. Nêu giá, thời hạn và điều kiện áp dụng. Nếu thiếu dữ liệu, hãy ghi rõ thông tin cần xác nhận.'],
 ['Tóm tắt cuộc họp','Từ [ghi chú đã ẩn tên], lập bảng gồm quyết định, việc cần làm, nhóm phụ trách và hạn hoàn thành. Ghi “Chưa xác định” ở ô còn thiếu.'],
 ['Kiểm tra báo cáo','Đối chiếu [bản thảo] với [bảng số liệu]. Liệt kê từng chênh lệch kèm dòng dữ liệu gốc. Không tự điền số liệu còn thiếu.']
 ],
 skill:[
 ['Đặt yêu cầu rõ ràng','Chọn một email mẫu. Viết lại yêu cầu theo bốn phần gồm người đọc, mục tiêu, dữ liệu được phép dùng và độ dài. So sánh hai bản trả lời.'],
 ['Kiểm chứng kết quả','Đánh dấu từng con số trong bản tóm tắt. Tìm dòng tương ứng trong tài liệu gốc và loại bỏ thông tin không có căn cứ.'],
 ['Bảo vệ dữ liệu','Thay tên, số điện thoại và mã khách hàng bằng ký hiệu trước khi thử nghiệm. Chỉ sử dụng tài liệu được phép chia sẻ.']
 ],
 template:[
 ['Kế hoạch tuần','Mục tiêu [ ] · Công việc [ ] · Người phụ trách [ ] · Thời hạn [ ] · Tiêu chí hoàn thành [ ]'],
 ['Phiếu tiếp nhận nhu cầu','Mã yêu cầu [ ] · Nhu cầu [ ] · Giải pháp dự kiến [ ] · Thông tin cần bổ sung [ ] · Hẹn phản hồi [ ]'],
 ['Báo cáo tiến độ','Kỳ báo cáo [ ] · Mục tiêu [ ] · Kết quả [ ] · Nguồn số liệu [ ] · Vướng mắc [ ] · Quyết định cần xin ý kiến [ ]']
 ],
 'cong-cu-ai':[
 ['ChatGPT','Soạn nội dung và thử các mẫu câu lệnh.','https://chatgpt.com/','Mở ChatGPT'],
 ['Gemini','Lập dàn ý và so sánh các phương án triển khai.','https://gemini.google.com/','Mở Gemini'],
 ['NotebookLM','Đặt câu hỏi và tra cứu theo bộ tài liệu được cung cấp.','https://notebooklm.google.com/','Mở NotebookLM']
 ],
 'case-study':[
 ['Tình huống giả định · Tư vấn WiFi','Khách muốn lắp WiFi cho nhà ba tầng nhưng chưa cho biết diện tích và số thiết bị. Nhân viên dùng AI soạn câu hỏi bổ sung trước khi đề xuất gói cước. Kiểm tra để câu trả lời không cam kết sai vùng phủ sóng.',paths.l0,'Thực hành bán hàng'],
 ['Tình huống giả định · Xử lý yêu cầu trùng','Một khách gửi cùng yêu cầu qua hai kênh. Nhóm đối chiếu mã yêu cầu, gộp bản ghi và giao cho một người phản hồi. Thử lại với hai yêu cầu khác nhau để tránh gộp nhầm.',paths.l1,'Thực hành tự động hóa']
 ]
}
function academyPages(page,heading,consult){
 for(const [id,name] of tabs.slice(1)){
  const cards=id==='khoa-hoc'?lessonCards():material[id].map(([title,text,href,cta])=>
   `<article class="paper"><h3>${title}</h3><p>${text}</p>${href?`<a class="link" href="${href}">${cta} →</a>`:['prompt','template'].includes(id)?'<button class="link" data-copy-text>Sao chép</button>':''}</article>`).join('')
  page(id,name,[[paths.e2,'Đào tạo AI']],heading('PTQ Academy',name)+`<div class="grid ${id==='khoa-hoc'?'lessons':'materials'}">${cards}</div>`+consult)
 }
}
module.exports={academyMenu,academyPages}

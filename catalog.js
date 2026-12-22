const icon=name=>`<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#i-${name}"/></svg>`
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
   'Đối chiếu kết quả với tài liệu gốc, kiểm tra số liệu và thống nhất quy trình duyệt.']],
 ['AI trong quản trị','briefcase-business','Từ báo cáo tuần, xác định việc chậm tiến độ và chuẩn bị nội dung họp điều hành.',
  ['Chuẩn bị bảng công việc mẫu gồm mục tiêu, kết quả thực tế, thời hạn và vướng mắc. Dùng tên nhóm thay cho tên nhân viên.',
   'Yêu cầu AI so sánh kết quả với mục tiêu, chỉ rõ dòng dữ liệu làm căn cứ và đánh dấu thông tin còn thiếu. Không suy đoán nguyên nhân chậm tiến độ.',
   'Đối chiếu các chênh lệch với bảng gốc. Chọn ba vấn đề cần quyết định trong cuộc họp và ghi lại người phụ trách cùng thời hạn sau khi thống nhất.']]
]
function lessonCards(){
 return lessons.map(([title,img,text],i)=>actionLink('l'+i,tile(img,i)+'<b>'+title+'</b><p>'+text+'</p><span class="link">Xem nội dung →</span>')).join('')
}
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
const topics=categories.flatMap(([name,,names],i)=>names?names.split('|').map((title,j)=>({title,group:i,position:j,id:i===4&&j<4?'p'+j:'t'+i+'-'+j})):[])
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

function slug(title){
 return title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
}
const paths = {
 all:'/san-pham/', solutions:'/giai-phap/', e0:'/san-pham/', e1:'/dao-tao/',
 e2:'/dao-tao/', e4:'/goc-nhin/'
}
categories.forEach(([name],i)=>paths['c'+i]=paths.all+slug(name)+'/')
topics.forEach(({group,title,id})=>paths[id]=paths['c'+group]+slug(title)+'/')
routes.forEach(([name],i)=>paths['r'+i]=paths.solutions+slug(name)+'/')
lessons.forEach(([name],i)=>paths['l'+i]=paths.e2+slug(name)+'/')
articles.forEach(([,name],i)=>paths['a'+i]=paths.e4+slug(name)+'/')

function actionLink(key,html,css=''){
 return paths[key]
  ? `<a class="${css}" href="${paths[key]}">${html}</a>`
  : `<button class="${css}" data-action="${key}">${html}</button>`
}
if(typeof module!=='undefined') module.exports={icon,tile,photo,categories,products,count,price,details,clips,routes,lessons,lessonCards,articles,topics,guidance,paths,actionLink}

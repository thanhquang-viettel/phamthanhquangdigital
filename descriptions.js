// Nội dung mô tả dịch vụ. Không suy đoán tốc độ, giá cước hoặc vùng phủ sóng.
const internet = [
 ['Kết nối Internet cho gia đình, học trực tuyến và giải trí.',
  'Dành cho nhà ở và căn hộ cần một đường truyền Internet cố định. Hãy tính cả thời điểm cả nhà cùng xem phim, học trực tuyến và gọi video.',
  ['Số người và thiết bị thường dùng cùng lúc','Vị trí đặt modem, số tầng và diện tích nhà','Địa chỉ cần kiểm tra hạ tầng cáp quang']],
 ['Mở rộng vùng phủ sóng WiFi cho nhà nhiều phòng, nhiều tầng.',
  'Các điểm phát phối hợp thành một mạng WiFi chung. Giải pháp này phù hợp khi mạng gần modem hoạt động tốt nhưng phòng xa hoặc tầng khác bị yếu sóng. Mesh không làm tăng tốc độ gói Internet.',
  ['Sơ đồ phòng, cầu thang và tường ngăn','Vị trí modem và các điểm sóng yếu','Khả năng kết nối các điểm phát bằng dây mạng']],
 ['Kết nối chuyên dụng giữa trụ sở, chi nhánh và trung tâm dữ liệu.',
  'Dành cho đơn vị cần kết nối các địa điểm hoặc sử dụng đường truyền Internet chuyên dụng. Băng thông, phương án dự phòng và mức hỗ trợ cần được xác nhận trong hợp đồng.',
  ['Địa chỉ hai đầu kết nối và số chi nhánh','Ứng dụng sử dụng đường truyền và lưu lượng giờ cao điểm','Yêu cầu về độ trễ, thời gian khôi phục và dự phòng']],
 ['Kết nối máy tính, máy in và thiết bị nội bộ trong văn phòng.',
  'Hệ thống LAN giúp các thiết bị nội bộ chia sẻ tài nguyên. Có thể phân tách mạng cho nhân viên, khách và camera theo nhu cầu sử dụng.',
  ['Mặt bằng và số ổ mạng cần lắp','Máy in, camera, điện thoại IP và thiết bị WiFi','Vị trí tủ mạng, tuyến cáp và thiết bị hiện có']],
 ['Đường truyền phục vụ văn phòng, cửa hàng và hội nghị trực tuyến.',
  'Phù hợp cho doanh nghiệp sử dụng phần mềm đám mây, họp trực tuyến hoặc kết nối nhiều máy cùng lúc. Cần kiểm tra nhu cầu tải lên, IP tĩnh và đường truyền dự phòng khi chọn gói.',
  ['Số nhân viên và thiết bị truy cập đồng thời','Nhu cầu họp video, sao lưu và truy cập từ xa','Thời gian hoạt động, yêu cầu IP và đường truyền dự phòng']]
]
const summaries = [
 ['Chọn SIM theo thiết bị, nhu cầu nghe gọi và sử dụng dữ liệu.','Chọn dung lượng theo mức sử dụng và vùng phủ sóng tại nơi bạn thường đến.','Giữ số thuê bao khi chuyển sang nhà mạng mới nếu đáp ứng điều kiện.','Chuẩn bị dịch vụ thoại và dữ liệu cho chuyến đi nước ngoài.'],
 internet.map(entry=>entry[0]),[],[],
 ['Lập, phát hành và lưu trữ hóa đơn điện tử.','Ký tài liệu và hồ sơ giao dịch bằng chứng thư số.','Gửi hợp đồng, theo dõi và lưu kết quả ký trực tuyến.','Xác nhận yêu cầu ký tài liệu trên điện thoại.','Lập hồ sơ, kê khai và theo dõi giao dịch bảo hiểm xã hội.','Quản lý đơn hàng, hàng tồn và doanh thu theo điểm bán.','Lập, gửi và tra cứu chứng từ trên môi trường số.','Luân chuyển văn bản, giao việc và theo dõi tiến độ xử lý.','Quản lý hồ sơ nhân viên, chấm công và các kỳ nghỉ.','Theo dõi bàn giao, kiểm kê và tình trạng sử dụng thiết bị.'],
 ['Phát hành và tra cứu hóa đơn cho từng giao dịch tại cửa hàng.','Ký hồ sơ điện tử phục vụ hoạt động kinh doanh.','Ghi nhận giao dịch tại quầy và kết nối phần mềm bán hàng.','Theo dõi doanh thu, hàng hóa và đơn hàng của cửa hàng.','Kết nối các thiết bị thu ngân, máy in và thanh toán tại điểm bán.'],
 ['Tiếp nhận, luân chuyển và theo dõi kết quả hồ sơ hành chính.','Quản lý văn bản đến, đi và quy trình trình ký của cơ quan.'],
 ['Quản lý lớp học và trao đổi thông tin với phụ huynh.','Tổ chức lớp học, chia sẻ học liệu và giao bài trực tuyến.'],
 ['Tổ chức dữ liệu sức khỏe và phân quyền truy cập hồ sơ.'],
 ['Kết nối khu vực sản xuất, nhà kho và văn phòng điều hành.','Theo dõi hình ảnh và bố trí điểm giám sát tại khu vực trọng yếu.'],
 ['Cấp tài nguyên máy chủ theo nhu cầu vận hành ứng dụng và lưu trữ.'],
 ['Hỗ trợ tra cứu tài liệu và trả lời câu hỏi theo dữ liệu được duyệt.','Kết nối các bước tiếp nhận, phân công và nhắc việc tự động.']
]
module.exports={internet,summaries}

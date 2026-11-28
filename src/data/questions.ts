import type { QuizQuestion } from "../types";

export const QUESTION_BANK: QuizQuestion[] = [
  // Chủ đề 1
  {
    id: "q1",
    topicId: "cd1",
    lessonId: "b1",
    difficulty: "Nhận biết",
    question: "Hiện thực lịch sử có đặc điểm cơ bản nào sau đây?",
    options: [
      "Tồn tại khách quan, duy nhất và không thể thay đổi",
      "Phụ thuộc hoàn toàn vào quan điểm của nhà sử học",
      "Có thể thay đổi theo từng giai đoạn nghiên cứu mới",
      "Chỉ tồn tại thông qua các bộ phim tài liệu lịch sử",
    ],
    correctIndex: 0,
    explanation:
      "Hiện thực lịch sử là những gì đã diễn ra trong quá khứ một cách khách quan, độc lập với ý muốn chủ quan của con người và chỉ có một phiên bản duy nhất.",
  },
  {
    id: "q2",
    topicId: "cd1",
    lessonId: "b1",
    difficulty: "Thông hiểu",
    question:
      "Vì sao cùng một sự kiện lịch sử nhưng nhận thức của các nhà sử học ở những thời kì khác nhau có thể khác nhau?",
    options: [
      "Vì hiện thực lịch sử tự biến đổi theo thời gian",
      "Vì mục đích tiếp cận, phương pháp và nguồn sử liệu thu thập được khác nhau",
      "Vì lịch sử được con người nhận thức luôn tồn tại trước hiện thực lịch sử",
      "Vì Sử học không có các nguyên tắc nghiên cứu chung",
    ],
    correctIndex: 1,
    explanation:
      "Lịch sử được con người nhận thức phụ thuộc vào điều kiện, góc nhìn, phương pháp nghiên cứu và lượng sử liệu mới được phát hiện qua từng thời kì.",
  },
  {
    id: "q3",
    topicId: "cd1",
    lessonId: "b1",
    difficulty: "Nhận biết",
    question: "Loại hình sử liệu nào sau đây thuộc nhóm sử liệu hiện vật?",
    options: [
      "Bộ Đại Việt sử ký toàn thư",
      "Trống đồng Ngọc Lũ và thành Cổ Loa",
      "Truyền thuyết Sơn Tinh – Thủy Tinh",
      "Bản ghi âm lời kêu gọi toàn quốc kháng chiến",
    ],
    correctIndex: 1,
    explanation:
      "Trống đồng Ngọc Lũ và thành Cổ Loa là những di tích, đồ vật do người xưa để lại nên thuộc nhóm sử liệu hiện vật.",
  },
  {
    id: "q4",
    topicId: "cd1",
    lessonId: "b2",
    difficulty: "Thông hiểu",
    question:
      "Hai câu thơ của Chủ tịch Hồ Chí Minh: 'Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam' nhấn mạnh vai trò nào của tri thức lịch sử?",
    options: [
      "Chỉ phục vụ cho các nhà nghiên cứu khảo cổ học",
      "Giúp con người hiểu rõ cội nguồn và bồi đắp bản sắc dân tộc",
      "Thay thế hoàn toàn các môn khoa học tự nhiên",
      "Giúp dự báo chính xác tuyệt đối thời tiết tương lai",
    ],
    correctIndex: 1,
    explanation:
      "Tri thức lịch sử giúp mỗi công dân hiểu về cội nguồn dân tộc, truyền thống dựng nước và giữ nước, từ đó nuôi dưỡng lòng yêu nước và trách nhiệm công dân.",
  },
  {
    id: "q5",
    topicId: "cd1",
    lessonId: "b2",
    difficulty: "Vận dụng",
    question:
      "Vì sao trong thế kỉ XXI, việc học tập và khám phá lịch sử cần được thực hiện suốt đời?",
    options: [
      "Vì các sự kiện cổ đại mỗi năm đều xảy ra lại một lần",
      "Vì tri thức lịch sử không ngừng được bổ sung từ phát hiện mới và giúp thích ứng với thế giới biến động",
      "Vì sách giáo khoa lịch sử chỉ viết về 10 năm gần đây",
      "Vì lịch sử chỉ có thể học sau khi đã tốt nghiệp đại học",
    ],
    correctIndex: 1,
    explanation:
      "Các phát hiện khảo cổ, tư liệu giải mật và góc nhìn liên ngành liên tục làm phong phú nhận thức lịch sử, đòi hỏi con người học tập suốt đời để mở mang tri thức.",
  },
  {
    id: "q6",
    topicId: "cd1",
    lessonId: "b1",
    difficulty: "Nhận biết",
    question: "Tác giả của bộ quốc sử đầu tiên 'Đại Việt sử ký' (năm 1272) là ai?",
    options: ["Ngô Sĩ Liên", "Lê Văn Hưu", "Phan Phu Tiên", "Nguyễn Trãi"],
    correctIndex: 1,
    explanation:
      "Năm 1272, nhà sử học Lê Văn Hưu đời Trần đã hoàn thành bộ Đại Việt sử ký gồm 30 quyển.",
  },

  // Chủ đề 2
  {
    id: "q7",
    topicId: "cd2",
    lessonId: "b3",
    difficulty: "Nhận biết",
    question:
      "Di sản nào sau đây của Việt Nam được UNESCO ghi danh là Di sản hỗn hợp Văn hóa và Thiên nhiên Thế giới?",
    options: [
      "Phố cổ Hội An",
      "Quần thể danh thắng Tràng An",
      "Thánh địa Mỹ Sơn",
      "Thành nhà Hồ",
    ],
    correctIndex: 1,
    explanation:
      "Năm 2014, Quần thể danh thắng Tràng An (Ninh Bình) trở thành Di sản hỗn hợp Văn hóa và Thiên nhiên đầu tiên ở Việt Nam và Đông Nam Á.",
  },
  {
    id: "q8",
    topicId: "cd2",
    lessonId: "b3",
    difficulty: "Thông hiểu",
    question:
      "Trong công tác bảo tồn và phát huy giá trị di sản văn hóa, Sử học giữ vai trò cốt lõi nào?",
    options: [
      "Cung cấp kinh phí xây dựng khách sạn xung quanh di tích",
      "Xác định niên đại, giá trị lịch sử – văn hóa làm cơ sở khoa học cho bảo tồn nguyên gốc",
      "Thay thế hoàn toàn công việc của các kiến trúc sư trùng tu",
      "Chỉ cấp phép cho khách du lịch nước ngoài tham quan",
    ],
    correctIndex: 1,
    explanation:
      "Sử học cung cấp căn cứ khoa học về nguồn gốc, giá trị và bối cảnh ra đời của di sản, giúp việc trùng tu tôn trọng yếu tố gốc và thuyết minh chính xác.",
  },
  {
    id: "q9",
    topicId: "cd2",
    lessonId: "b3",
    difficulty: "Thông hiểu",
    question:
      "Mối quan hệ giữa Sử học và ngành Du lịch được thể hiện chính xác nhất qua nhận định nào?",
    options: [
      "Du lịch làm mất đi toàn bộ giá trị khoa học của Sử học",
      "Sử học cung cấp tri thức xây dựng sản phẩm du lịch; du lịch quảng bá lịch sử và tạo nguồn lực bảo tồn",
      "Hai lĩnh vực hoạt động hoàn toàn tách biệt, không liên quan",
      "Chỉ có du lịch biển mới cần đến thông tin của Sử học",
    ],
    correctIndex: 1,
    explanation:
      "Sử học và Du lịch có mối quan hệ tương hỗ hai chiều: Sử học cung cấp nội dung, câu chuyện văn hóa; Du lịch biến di sản thành nguồn lực kinh tế phục vụ bảo tồn.",
  },
  {
    id: "q10",
    topicId: "cd2",
    lessonId: "b3",
    difficulty: "Vận dụng",
    question:
      "Hành động nào sau đây của học sinh góp phần thiết thực nhất vào việc bảo vệ di sản lịch sử – văn hóa tại địa phương?",
    options: [
      "Khắc tên mình lên bia đá cổ để lưu lại kỉ niệm tham quan",
      "Tìm hiểu lịch sử di tích, giữ gìn vệ sinh và giới thiệu đúng giá trị di sản trên mạng xã hội",
      "Tự ý sơn sửa lại các bức tượng cổ cho mới đẹp hơn",
      "Lấy hiện vật tại di tích mang về làm đồ lưu niệm",
    ],
    correctIndex: 1,
    explanation:
      "Bảo tồn di sản bền vững bắt đầu từ ý thức tôn trọng nguyên trạng, không xâm hại di tích và chủ động lan tỏa giá trị lịch sử đúng đắn.",
  },

  // Chủ đề 3
  {
    id: "q11",
    topicId: "cd3",
    lessonId: "b4",
    difficulty: "Nhận biết",
    question:
      "Các nền văn minh cổ đại phương Đông (Ai Cập, Lưỡng Hà, Ấn Độ, Trung Hoa) có điểm chung về điều kiện tự nhiên là đều hình thành ở đâu?",
    options: [
      "Trên các hòn đảo núi lửa giữa đại dương",
      "Lưu vực các con sông lớn có đất phù sa màu mỡ",
      "Vùng núi cao hiểm trở quanh năm băng tuyết",
      "Các thảo nguyên khô cằn xa nguồn nước ngọt",
    ],
    correctIndex: 1,
    explanation:
      "Cả 4 trung tâm văn minh lớn phương Đông đều gắn với các dòng sông lớn: sông Nin, Ti-grơ – Ơ-phơ-rát, Ấn – Hằng và Hoàng Hà – Trường Giang.",
  },
  {
    id: "q12",
    topicId: "cd3",
    lessonId: "b4",
    difficulty: "Nhận biết",
    question:
      "Phát minh toán học nổi bật nào của cư dân Ấn Độ cổ đại đã trở thành nền tảng cho hệ thống ghi số phổ biến nhất thế giới hiện nay?",
    options: [
      "Hệ đếm lấy 60 làm cơ sở",
      "Hệ chữ số Ả Rập gồm 10 chữ số và đặc biệt là số 0",
      "Hệ thống chữ số La Mã I, V, X",
      "Định lí về tam giác vuông đồng dạng",
    ],
    correctIndex: 1,
    explanation:
      "Người Ấn Độ cổ đại sáng tạo ra 10 chữ số (từ 0 đến 9), sau đó được người Ả Rập tiếp thu và truyền sang châu Âu nên thường gọi là chữ số Ả Rập.",
  },
  {
    id: "q13",
    topicId: "cd3",
    lessonId: "b4",
    difficulty: "Thông hiểu",
    question:
      "Tiêu chí nào giúp phân biệt rõ nhất khái niệm 'văn minh' với khái niệm 'văn hóa'?",
    options: [
      "Văn hóa chỉ tồn tại ở phương Tây, văn minh chỉ có ở phương Đông",
      "Văn minh gắn với trình độ phát triển cao khi đã có nhà nước, đô thị và chữ viết",
      "Văn minh xuất hiện trước khi loài người biết chế tác công cụ",
      "Văn hóa không bao gồm các giá trị vật chất",
    ],
    correctIndex: 1,
    explanation:
      "Văn hóa xuất hiện cùng con người, còn văn minh chỉ giai đoạn phát triển cao của văn hóa gắn với nhà nước, đô thị, chữ viết và tiến bộ khoa học kĩ thuật.",
  },
  {
    id: "q14",
    topicId: "cd3",
    lessonId: "b4",
    difficulty: "Nhận biết",
    question:
      "Tứ đại phát minh vĩ đại của văn minh Trung Hoa thời cổ – trung đại bao gồm những thành tựu nào?",
    options: [
      "Giấy, kĩ thuật in, thuốc súng, la bàn",
      "La bàn, động cơ hơi nước, giấy, kính thiên văn",
      "Chữ tượng hình, giấy, thuốc súng, đồng hồ mặt trời",
      "Kĩ thuật in, điện tín, la bàn, tơ lụa",
    ],
    correctIndex: 0,
    explanation:
      "Bốn phát minh kĩ thuật lớn của Trung Hoa có ảnh hưởng sâu rộng toàn cầu là kĩ thuật làm giấy, kĩ thuật in, thuốc súng và la bàn.",
  },
  {
    id: "q15",
    topicId: "cd3",
    lessonId: "b5",
    difficulty: "Nhận biết",
    question:
      "Công trình kiến trúc nào sau đây là biểu tượng tiêu biểu của nền văn minh La Mã cổ đại?",
    options: [
      "Đền Pác-tê-nông",
      "Đấu trường Cô-li-dê",
      "Kim tự tháp Kê-ốp",
      "Vườn treo Ba-bi-lon",
    ],
    correctIndex: 1,
    explanation:
      "Đấu trường Cô-li-dê (Colosseum) ở Rô-ma là công trình kiến trúc vĩ đại tiêu biểu cho kĩ thuật xây dựng vòm cuốn của người La Mã cổ đại.",
  },
  {
    id: "q16",
    topicId: "cd3",
    lessonId: "b5",
    difficulty: "Thông hiểu",
    question:
      "Vì sao kinh tế chủ đạo của văn minh Hy Lạp – La Mã cổ đại lại là thủ công nghiệp và thương mại đường biển thay vì nông nghiệp thuần túy?",
    options: [
      "Do người Hy Lạp – La Mã không biết sử dụng công cụ sắt",
      "Do địa hình nhiều đồi núi, đất đai ít phì nhiêu nhưng đường bờ biển khúc khuỷu giàu cảng tự nhiên",
      "Do khí hậu quanh năm đóng băng không thể trồng trọt",
      "Do luật pháp cấm cư dân trồng các loại cây lương thực",
    ],
    correctIndex: 1,
    explanation:
      "Bán đảo Ban-căng và I-ta-li-a có nhiều núi đá, đồng bằng nhỏ hẹp nhưng bờ biển dài, nhiều vũng vịnh kín gió thuận lợi cho hàng hải và giao thương.",
  },
  {
    id: "q17",
    topicId: "cd3",
    lessonId: "b5",
    difficulty: "Thông hiểu",
    question:
      "Tư tưởng cốt lõi xuyên suốt các tác phẩm văn học, nghệ thuật và triết học thời kì Phục hưng là gì?",
    options: [
      "Tuyệt đối hóa quyền lực của thần quyền trung đại",
      "Chủ nghĩa nhân văn, đề cao con người, lí trí và quyền sống tự do",
      "Khôi phục hoàn toàn chế độ chiếm hữu nô lệ",
      "Phủ nhận mọi giá trị của khoa học thực nghiệm",
    ],
    correctIndex: 1,
    explanation:
      "Phong trào Văn hóa Phục hưng giương cao ngọn cờ Chủ nghĩa nhân văn, giải phóng tư tưởng con người khỏi sự kìm kẹp của giáo hội phong kiến.",
  },
  {
    id: "q18",
    topicId: "cd3",
    lessonId: "b5",
    difficulty: "Vận dụng",
    question:
      "Việc Cô-péc-ních và Ga-li-lê đề xuất và bảo vệ thuyết Nhật tâm thời Phục hưng mang ý nghĩa quan trọng nào đối với nhân loại?",
    options: [
      "Chứng minh Trái Đất là trung tâm bất động của vũ trụ",
      "Mở đường cho tư duy khoa học thực nghiệm và đánh đổ quan niệm sai lầm kéo dài hàng thế kỉ",
      "Khởi đầu trực tiếp cho Cách mạng công nghiệp lần thứ tư",
      "Chấm dứt hoàn toàn hoạt động thương mại trên Địa Trung Hải",
    ],
    correctIndex: 1,
    explanation:
      "Thuyết Nhật tâm đặt nền móng cho thiên văn học hiện đại và khẳng định sức mạnh của quan sát thực nghiệm, suy luận khoa học.",
  },

  // Chủ đề 4
  {
    id: "q19",
    topicId: "cd4",
    lessonId: "b6",
    difficulty: "Nhận biết",
    question:
      "Cách mạng công nghiệp lần thứ nhất khởi phát đầu tiên tại quốc gia nào vào nửa sau thế kỉ XVIII?",
    options: ["Pháp", "Đức", "Anh", "Hoa Kì"],
    correctIndex: 2,
    explanation:
      "Nước Anh hội tụ đủ điều kiện về vốn, nhân công, tài nguyên than sắt, hệ thống thuộc địa và thể chế chính trị ổn định để khởi đầu Cách mạng công nghiệp lần 1.",
  },
  {
    id: "q20",
    topicId: "cd4",
    lessonId: "b6",
    difficulty: "Nhận biết",
    question:
      "Phát minh nào của Giêm Oát (1784) được xem là biểu tượng trung tâm của Cách mạng công nghiệp lần thứ nhất?",
    options: [
      "Động cơ đốt trong",
      "Động cơ hơi nước",
      "Bóng đèn sợi đốt",
      "Máy tính điện tử",
    ],
    correctIndex: 1,
    explanation:
      "Động cơ hơi nước do Giêm Oát hoàn thiện năm 1784 giúp giải phóng nhà máy khỏi sự phụ thuộc vào nguồn nước và thúc đẩy cơ khí hóa rộng khắp.",
  },
  {
    id: "q21",
    topicId: "cd4",
    lessonId: "b6",
    difficulty: "Thông hiểu",
    question:
      "Điểm mới nổi bật về nguồn năng lượng và phương thức sản xuất trong Cách mạng công nghiệp lần thứ hai so với lần thứ nhất là gì?",
    options: [
      "Chuyển từ sức kéo gia súc sang sức gió",
      "Chuyển sang sử dụng điện năng, động cơ đốt trong và sản xuất dây chuyền hàng loạt",
      "Chỉ tập trung vào ngành dệt thủ công",
      "Ứng dụng hoàn toàn trí tuệ nhân tạo và dữ liệu lớn",
    ],
    correctIndex: 1,
    explanation:
      "Cách mạng công nghiệp lần 2 gắn với điện khí hóa, dầu mỏ, thép, hóa chất và dây chuyền lắp ráp quy mô lớn.",
  },
  {
    id: "q22",
    topicId: "cd4",
    lessonId: "b6",
    difficulty: "Thông hiểu",
    question:
      "Về mặt xã hội, các cuộc cách mạng công nghiệp thời cận đại đã dẫn đến sự hình thành hai giai cấp cơ bản nào?",
    options: [
      "Chủ nô và nô lệ",
      "Địa chủ và nông nô",
      "Tư sản công nghiệp và vô sản công nghiệp",
      "Quý tộc tăng lữ và thương nhân",
    ],
    correctIndex: 2,
    explanation:
      "Quá trình công nghiệp hóa tư bản chủ nghĩa làm hình thành giai cấp tư sản nắm tư liệu sản xuất công nghiệp và giai cấp công nhân (vô sản) làm thuê.",
  },
  {
    id: "q23",
    topicId: "cd4",
    lessonId: "b7",
    difficulty: "Nhận biết",
    question:
      "Thành tựu công nghệ nào gắn liền với Cách mạng công nghiệp lần thứ ba (từ nửa sau thế kỉ XX)?",
    options: [
      "Máy kéo sợi Gien-ni",
      "Máy tính điện tử, chất bán dẫn và mạng Internet",
      "Đầu máy xe lửa chạy hơi nước",
      "Lò luyện kim Bét-xơ-me",
    ],
    correctIndex: 1,
    explanation:
      "Cách mạng công nghiệp lần thứ ba còn gọi là cuộc cách mạng khoa học – kĩ thuật hiện đại với trụ cột là máy tính điện tử, vi mạch, tự động hóa và Internet.",
  },
  {
    id: "q24",
    topicId: "cd4",
    lessonId: "b7",
    difficulty: "Thông hiểu",
    question:
      "Điểm khác biệt đặc trưng nhất của Cách mạng công nghiệp lần thứ tư (4.0) so với Cách mạng công nghiệp lần thứ ba là gì?",
    options: [
      "Sự xuất hiện lần đầu tiên của máy hơi nước",
      "Sự kết hợp sâu rộng giữa công nghệ số, vật lí và sinh học qua AI, IoT, Big Data",
      "Chỉ diễn ra trong lĩnh vực dệt may và đóng tàu",
      "Loại bỏ hoàn toàn vai trò của mạng viễn thông",
    ],
    correctIndex: 1,
    explanation:
      "Công nghiệp 4.0 không chỉ dừng ở tự động hóa điện tử mà tạo ra các hệ thống thông minh kết nối thế giới thực – số – sinh học thông qua AI, IoT và Dữ liệu lớn.",
  },
  {
    id: "q25",
    topicId: "cd4",
    lessonId: "b7",
    difficulty: "Vận dụng",
    question:
      "Thách thức lớn về văn hóa – xã hội mà học sinh cần chủ động ứng phó trong kỉ nguyên Cách mạng công nghiệp 4.0 là gì?",
    options: [
      "Từ bỏ việc học ngoại ngữ và kĩ năng số",
      "Nguy cơ lệ thuộc thiết bị số, tin giả và đòi hỏi phải không ngừng nâng cao năng lực tự học sáng tạo",
      "Quay trở lại sản xuất thủ công hoàn toàn",
      "Không cần quan tâm đến đạo đức và an toàn thông tin",
    ],
    correctIndex: 1,
    explanation:
      "Bên cạnh cơ hội tri thức mở, thời đại 4.0 đòi hỏi người trẻ có tư duy phản biện, làm chủ công nghệ, bảo vệ an ninh mạng và học tập thích ứng suốt đời.",
  },

  // Chủ đề 5
  {
    id: "q26",
    topicId: "cd5",
    lessonId: "b8",
    difficulty: "Nhận biết",
    question:
      "Nền tảng kinh tế chung tạo nên nét tương đồng văn hóa của các cư dân Đông Nam Á cổ đại là gì?",
    options: [
      "Kinh tế du mục trên thảo nguyên",
      "Nền nông nghiệp trồng lúa nước kết hợp giao thương biển",
      "Công nghiệp luyện thép hiện đại",
      "Khai thác dầu khí ngoài khơi",
    ],
    correctIndex: 1,
    explanation:
      "Điều kiện nhiệt đới gió mùa giàu mưa nắng đã hình thành nền văn minh nông nghiệp lúa nước cùng truyền thống hàng hải ở Đông Nam Á.",
  },
  {
    id: "q27",
    topicId: "cd5",
    lessonId: "b8",
    difficulty: "Nhận biết",
    question:
      "Quần thể kiến trúc đền tháp Bô-rô-bu-đua (Borobudur) nổi tiếng thuộc quốc gia Đông Nam Á nào?",
    options: ["Thái Lan", "Cam-pu-chia", "In-đô-nê-xi-a", "Mi-an-ma"],
    correctIndex: 2,
    explanation:
      "Đền Bô-rô-bu-đua trên đảo Gia-va (In-đô-nê-xi-a) là một trong những kì quan kiến trúc Phật giáo lớn nhất thế giới.",
  },
  {
    id: "q28",
    topicId: "cd5",
    lessonId: "b8",
    difficulty: "Thông hiểu",
    question:
      "Khi tiếp nhận các tôn giáo và chữ viết từ Ấn Độ, Trung Hoa, cư dân Đông Nam Á thời cổ – trung đại đã thể hiện thái độ ứng xử như thế nào?",
    options: [
      "Sao chép nguyên xi và xóa bỏ hoàn toàn tín ngưỡng bản địa",
      "Chủ động tiếp thu có chọn lọc, cải biến và dung hợp với văn hóa bản địa",
      "Tuyệt đối khước từ mọi luồng giao lưu văn hóa bên ngoài",
      "Chỉ cho phép tầng lớp thương nhân nước ngoài sử dụng",
    ],
    correctIndex: 1,
    explanation:
      "Cư dân Đông Nam Á sáng tạo ra chữ viết riêng (chữ Chăm, Khơ-me, Thái, Nôm) và dung hòa Phật giáo, Hin-đu giáo với tín ngưỡng thờ cúng tổ tiên bản địa.",
  },
  {
    id: "q29",
    topicId: "cd5",
    lessonId: "b8",
    difficulty: "Vận dụng",
    question:
      "Giá trị nào của văn minh Đông Nam Á thời kì cổ – trung đại vẫn đang góp phần gắn kết cộng đồng ASEAN ngày nay?",
    options: [
      "Tâm thức chung về văn minh lúa nước, truyền thống hòa hiếu và sự thống nhất trong đa dạng văn hóa",
      "Hệ thống đẳng cấp khắc nghiệt thời cổ đại",
      "Sự biệt lập hoàn toàn giữa các quốc gia ven biển",
      "Việc chỉ sử dụng một ngôn ngữ duy nhất trong khu vực",
    ],
    correctIndex: 0,
    explanation:
      "Nền tảng văn hóa tương đồng, lòng tôn trọng đa dạng và truyền thống giao lưu hòa bình là sợi dây lịch sử gắn kết các quốc gia Đông Nam Á.",
  },

  // Chủ đề 6
  {
    id: "q30",
    topicId: "cd6",
    lessonId: "b9",
    difficulty: "Nhận biết",
    question:
      "Nền văn hóa khảo cổ nào là cơ sở trực tiếp dẫn đến sự ra đời của nhà nước Văn Lang – Âu Lạc?",
    options: [
      "Văn hóa Óc Eo",
      "Văn hóa Sa Huỳnh",
      "Văn hóa Đông Sơn",
      "Văn hóa Hòa Bình",
    ],
    correctIndex: 2,
    explanation:
      "Văn hóa Đông Sơn (thế kỉ VII TCN – I SCN) với trình độ luyện kim đồng thau đỉnh cao là cơ sở hình thành nhà nước Văn Lang – Âu Lạc.",
  },
  {
    id: "q31",
    topicId: "cd6",
    lessonId: "b9",
    difficulty: "Nhận biết",
    question:
      "Kinh đô của nhà nước Âu Lạc dưới thời An Dương Vương được xây dựng tại đâu?",
    options: [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh, Hà Nội)",
      "Hoa Lư (Ninh Bình)",
      "Phú Xuân (Huế)",
    ],
    correctIndex: 1,
    explanation:
      "Thục Phán An Dương Vương cho xây dựng tòa thành Cổ Loa kiên cố làm kinh đô nước Âu Lạc.",
  },
  {
    id: "q32",
    topicId: "cd6",
    lessonId: "b9",
    difficulty: "Thông hiểu",
    question:
      "Những hoa văn khắc họa cảnh giã gạo, đua thuyền, chim Lạc trên mặt Trống đồng Đông Sơn phản ánh điều gì về đời sống cư dân Việt cổ?",
    options: [
      "Đời sống hoàn toàn dựa vào săn bắn du mục trên sa mạc",
      "Nền văn minh nông nghiệp lúa nước giàu bản sắc và tinh thần cộng đồng xóm làng",
      "Sự phụ thuộc hoàn toàn vào kĩ thuật đúc đồng của La Mã",
      "Cư dân thời Hùng Vương chưa biết làm nông nghiệp",
    ],
    correctIndex: 1,
    explanation:
      "Hoa văn trên trống đồng tái hiện sinh động sinh hoạt nông nghiệp lúa nước, lễ hội, tín ngưỡng và kĩ thuật chế tác tài hoa của người Việt cổ.",
  },
  {
    id: "q33",
    topicId: "cd6",
    lessonId: "b10",
    difficulty: "Nhận biết",
    question:
      "Di tích Thánh địa Mỹ Sơn (Quảng Nam) là công trình kiến trúc – tôn giáo tiêu biểu của nền văn minh nào?",
    options: [
      "Văn minh Văn Lang – Âu Lạc",
      "Văn minh Chăm-pa",
      "Văn minh Phù Nam",
      "Văn minh Phục hưng",
    ],
    correctIndex: 1,
    explanation:
      "Thánh địa Mỹ Sơn là quần thể đền tháp Hin-đu giáo quan trọng bậc nhất của vương quốc Chăm-pa cổ.",
  },
  {
    id: "q34",
    topicId: "cd6",
    lessonId: "b10",
    difficulty: "Thông hiểu",
    question:
      "Vì sao thương cảng Óc Eo của vương quốc Phù Nam giữ vị trí đặc biệt quan trọng trong những thế kỉ đầu Công nguyên?",
    options: [
      "Là nơi duy nhất sản xuất được động cơ hơi nước",
      "Là trung tâm giao thương hàng hải quốc tế nối liền Ấn Độ Dương và Thái Bình Dương",
      "Là kinh đô của triều đại nhà Lê sơ",
      "Là căn cứ quân sự trên vùng núi cao Tây Bắc",
    ],
    correctIndex: 1,
    explanation:
      "Khảo cổ học tại Óc Eo (An Giang) tìm thấy nhiều tiền vàng La Mã, đồ trang sức Ấn Độ và gương đồng Trung Hoa, chứng tỏ vai trò hải cảng quốc tế sầm uất của Phù Nam.",
  },
  {
    id: "q35",
    topicId: "cd6",
    lessonId: "b11",
    difficulty: "Nhận biết",
    question:
      "Sự kiện năm 1010 gắn liền với tên tuổi của vua Lý Thái Tổ (Lý Công Uẩn) là gì?",
    options: [
      "Ban hành Bộ luật Hồng Đức",
      "Ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư ra Thăng Long",
      "Xây dựng Thành nhà Hồ ở Thanh Hóa",
      "Khởi nghĩa Lam Sơn giành thắng lợi hoàn toàn",
    ],
    correctIndex: 1,
    explanation:
      "Năm 1010, Lý Công Uẩn ban Chiếu dời đô về thành Đại La và đổi tên thành Thăng Long, mở đầu thời kì phát triển rực rỡ của văn minh Đại Việt.",
  },
  {
    id: "q36",
    topicId: "cd6",
    lessonId: "b11",
    difficulty: "Nhận biết",
    question:
      "Câu nói nổi tiếng 'Hiền tài là nguyên khí của quốc gia' được Thân Nhân Trung khắc trên bia Tiến sĩ tại Văn Miếu vào triều đại nào?",
    options: ["Triều Lý", "Triều Trần", "Triều Lê sơ (vua Lê Thánh Tông)", "Triều Nguyễn"],
    correctIndex: 2,
    explanation:
      "Năm 1484, dưới triều vua Lê Thánh Tông (Lê sơ), Thân Nhân Trung soạn bài văn bia Tiến sĩ đầu tiên khẳng định trọng dụng hiền tài.",
  },
  {
    id: "q37",
    topicId: "cd6",
    lessonId: "b11",
    difficulty: "Thông hiểu",
    question:
      "Việc cha ông ta sáng tạo ra chữ Nôm trên cơ sở chữ Hán trong thời kì Đại Việt có ý nghĩa sâu sắc nhất là gì?",
    options: [
      "Chứng tỏ người Việt không còn sử dụng tiếng nói riêng",
      "Khẳng định ý thức tự tôn dân tộc, ghi lại tiếng Việt và tạo nên dòng văn học dân tộc đặc sắc",
      "Để phục vụ duy nhất cho việc giao thương với châu Âu",
      "Thay thế hoàn toàn chữ quốc ngữ hiện đại từ thế kỉ XI",
    ],
    correctIndex: 1,
    explanation:
      "Chữ Nôm là minh chứng hùng hồn cho tinh thần độc lập văn hóa, giúp lưu giữ tiếng nói, tư duy và kho tàng văn thơ đậm đà bản sắc Việt.",
  },
  {
    id: "q38",
    topicId: "cd6",
    lessonId: "b11",
    difficulty: "Vận dụng",
    question:
      "Điểm tiến bộ nhân văn nổi bật của Quốc triều hình luật (Luật Hồng Đức) thời Lê sơ so với nhiều bộ luật phong kiến đương thời là gì?",
    options: [
      "Xóa bỏ hoàn toàn quyền sở hữu ruộng đất tư nhân",
      "Có nhiều điều khoản bảo vệ quyền lợi của phụ nữ, trẻ em và người yếu thế",
      "Cho phép thương nhân nước ngoài tự do khai thác tài nguyên không cần phép",
      "Bỏ qua việc trừng trị các hành vi tham nhũng của quan lại",
    ],
    correctIndex: 1,
    explanation:
      "Luật Hồng Đức quy định quyền thừa kế tài sản bình đẳng cho con gái, bảo vệ phụ nữ khi chồng bỏ bê và nghiêm trị quan lại nhũng nhiễu.",
  },
  {
    id: "q39",
    topicId: "cd6",
    lessonId: "b11",
    difficulty: "Thông hiểu",
    question:
      "Ba nền văn minh cổ đại nào trên lãnh thổ Việt Nam đã góp phần tạo nên di sản văn hóa đa dạng của dân tộc Việt Nam trước thế kỉ X?",
    options: [
      "Văn Lang – Âu Lạc, Chăm-pa và Phù Nam",
      "Ai Cập, Lưỡng Hà và Ấn Độ",
      "Đại Việt, Chăm-pa và Hy Lạp",
      "Văn Lang – Âu Lạc, Trung Hoa và La Mã",
    ],
    correctIndex: 0,
    explanation:
      "Trước năm 1858, trên đất nước Việt Nam đã hình thành ba nền văn minh cổ (Văn Lang – Âu Lạc, Chăm-pa, Phù Nam) và văn minh Đại Việt.",
  },

  // Chủ đề 7
  {
    id: "q40",
    topicId: "cd7",
    lessonId: "b12",
    difficulty: "Nhận biết",
    question:
      "Cộng đồng các dân tộc Việt Nam hiện nay bao gồm 54 dân tộc thuộc mấy nhóm ngôn ngữ (ngữ hệ)?",
    options: ["3 ngữ hệ", "4 ngữ hệ", "5 ngữ hệ", "7 ngữ hệ"],
    correctIndex: 2,
    explanation:
      "54 dân tộc Việt Nam thuộc 5 ngữ hệ: Nam Á, Thái – Ka-đai, H'Mông – Miền, Nam Đảo và Hán – Tạng.",
  },
  {
    id: "q41",
    topicId: "cd7",
    lessonId: "b12",
    difficulty: "Nhận biết",
    question:
      "Di sản văn hóa nào gắn liền với đời sống tinh thần của các dân tộc vùng Tây Nguyên được UNESCO ghi danh năm 2005?",
    options: [
      "Dân ca Quan họ Bắc Ninh",
      "Không gian văn hóa Cồng chiêng Tây Nguyên",
      "Đờn ca tài tử Nam Bộ",
      "Nhã nhạc cung đình Huế",
    ],
    correctIndex: 1,
    explanation:
      "Không gian văn hóa Cồng chiêng Tây Nguyên gắn bó mật thiết với các dân tộc Gia Rai, Ê Đê, Ba Na, Xơ Đăng, Mnông...",
  },
  {
    id: "q42",
    topicId: "cd7",
    lessonId: "b12",
    difficulty: "Thông hiểu",
    question:
      "Nguyên tắc cốt lõi trong chính sách dân tộc của Đảng và Nhà nước Việt Nam là gì?",
    options: [
      "Đồng hóa văn hóa các dân tộc thiểu số thành một kiểu duy nhất",
      "Bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển",
      "Tách biệt hoàn toàn nơi cư trú giữa các dân tộc",
      "Chỉ tập trung đầu tư kinh tế ở các đô thị đồng bằng",
    ],
    correctIndex: 1,
    explanation:
      "Hiến pháp và đường lối của Đảng, Nhà nước khẳng định các dân tộc bình đẳng, đoàn kết, tôn trọng bản sắc và tương trợ nhau phát triển bền vững.",
  },
  {
    id: "q43",
    topicId: "cd7",
    lessonId: "b12",
    difficulty: "Vận dụng",
    question:
      "Theo em, vì sao khối đại đoàn kết 54 dân tộc lại có ý nghĩa sống còn đối với sự nghiệp xây dựng và bảo vệ Tổ quốc Việt Nam?",
    options: [
      "Vì tạo ra sức mạnh tổng hợp về kinh tế, quốc phòng, an ninh biên giới và giữ vững bản sắc văn hóa",
      "Vì giúp nước ta không cần phát triển giao thương quốc tế",
      "Vì chỉ có như vậy mới giảm được số lượng tỉnh thành",
      "Vì lịch sử Việt Nam chưa từng trải qua thử thách ngoại xâm",
    ],
    correctIndex: 0,
    explanation:
      "Đồng bào các dân tộc sinh sống đan xen ở mọi địa bàn chiến lược, đoàn kết tạo nên thế trận lòng dân vững chắc và kho tàng văn hóa phong phú.",
  },
  {
    id: "q44",
    topicId: "cd3",
    lessonId: "b4",
    difficulty: "Thông hiểu",
    question:
      "Bộ luật thành văn nổi tiếng nào của văn minh Lưỡng Hà cổ đại thể hiện tư tưởng quản lí xã hội bằng pháp luật từ rất sớm?",
    options: [
      "Luật Hồng Đức",
      "Bộ luật Ham-mu-ra-bi",
      "Luật Mười hai bảng",
      "Bộ luật Na-pô-lê-ông",
    ],
    correctIndex: 1,
    explanation:
      "Bộ luật Ham-mu-ra-bi (thế kỉ XVIII TCN) khắc trên bia đá ba-zan là bộ luật thành văn hoàn chỉnh tiêu biểu của Lưỡng Hà cổ đại.",
  },
  {
    id: "q45",
    topicId: "cd4",
    lessonId: "b6",
    difficulty: "Vận dụng",
    question:
      "Bài học lớn nhất mà các quốc gia đang phát triển có thể rút ra từ lịch sử bốn cuộc cách mạng công nghiệp là gì?",
    options: [
      "Đóng cửa biên giới để tránh ảnh hưởng của công nghệ mới",
      "Chủ động đầu tư giáo dục, khoa học công nghệ và bảo vệ môi trường để phát triển bền vững",
      "Chỉ nhập khẩu máy móc cũ từ thế kỉ XIX",
      "Ngừng đào tạo nguồn nhân lực chất lượng cao",
    ],
    correctIndex: 1,
    explanation:
      "Lịch sử chứng minh quốc gia nào nắm bắt kịp khoa học kĩ thuật, đầu tư cho con người và phát triển xanh sẽ bứt phá mạnh mẽ.",
  },
];

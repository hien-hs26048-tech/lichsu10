import type { Lesson, Topic } from "../types";

export const TOPICS: Topic[] = [
  {
    id: "cd1",
    number: 1,
    title: "Chủ đề 1: Lịch sử và Sử học",
    subtitle: "Khái niệm lịch sử, nhận thức lịch sử và phương pháp học tập",
    description:
      "Phân biệt hiện thực lịch sử với lịch sử được con người nhận thức; hiểu đối tượng, chức năng, nhiệm vụ và ý nghĩa của tri thức lịch sử.",
    lessonIds: ["b1", "b2"],
  },
  {
    id: "cd2",
    number: 2,
    title: "Chủ đề 2: Vai trò của Sử học",
    subtitle: "Sử học với bảo tồn di sản và phát triển du lịch bền vững",
    description:
      "Khám phá mối quan hệ hai chiều giữa Sử học với công tác bảo tồn di sản văn hóa, di sản thiên nhiên và ngành công nghiệp văn hóa – du lịch.",
    lessonIds: ["b3"],
  },
  {
    id: "cd3",
    number: 3,
    title: "Chủ đề 3: Một số nền văn minh thế giới thời kì cổ - trung đại",
    subtitle: "Văn minh phương Đông và phương Tây thời cổ - trung đại",
    description:
      "Hệ thống cơ sở hình thành và thành tựu tiêu biểu của văn minh Ai Cập, Lưỡng Hà, Ấn Độ, Trung Hoa, Hy Lạp – La Mã cổ đại và Văn minh Phục hưng.",
    lessonIds: ["b4", "b5"],
  },
  {
    id: "cd4",
    number: 4,
    title: "Chủ đề 4: Các cuộc cách mạng công nghiệp trong lịch sử thế giới",
    subtitle: "Từ động cơ hơi nước đến trí tuệ nhân tạo và chuyển đổi số",
    description:
      "So sánh bối cảnh, thành tựu cốt lõi và tác động kinh tế – xã hội – văn hóa của bốn cuộc cách mạng công nghiệp từ thế kỉ XVIII đến thế kỉ XXI.",
    lessonIds: ["b6", "b7"],
  },
  {
    id: "cd5",
    number: 5,
    title: "Chủ đề 5: Văn minh Đông Nam Á",
    subtitle: "Cơ sở hình thành, tiến trình phát triển và bản sắc khu vực",
    description:
      "Tìm hiểu quá trình giao lưu văn hóa bản địa với Ấn Độ, Trung Hoa và những thành tựu đặc sắc về chữ viết, văn học, kiến trúc, điêu khắc Đông Nam Á.",
    lessonIds: ["b8"],
  },
  {
    id: "cd6",
    number: 6,
    title: "Chủ đề 6: Một số nền văn minh trên đất nước Việt Nam (trước năm 1858)",
    subtitle: "Văn Lang – Âu Lạc, Chăm-pa, Phù Nam và Văn minh Đại Việt",
    description:
      "Khẳng định cội nguồn dân tộc qua ba nền văn minh cổ đại trên lãnh thổ Việt Nam và sự phát triển rực rỡ của văn minh Đại Việt thời phong kiến độc lập.",
    lessonIds: ["b9", "b10", "b11"],
  },
  {
    id: "cd7",
    number: 7,
    title: "Chủ đề 7: Cộng đồng các dân tộc Việt Nam",
    subtitle: "Đa dạng văn hóa 54 dân tộc và truyền thống đại đoàn kết",
    description:
      "Hiểu thành phần tộc người theo ngữ hệ, đời sống vật chất – tinh thần và chính sách đại đoàn kết các dân tộc trong lịch sử dựng nước, giữ nước.",
    lessonIds: ["b12"],
  },
];

export const LESSONS: Lesson[] = [
  {
    id: "b1",
    topicId: "cd1",
    number: 1,
    title: "Bài 1: Hiện thực lịch sử và lịch sử được con người nhận thức",
    period: "Lí luận Sử học cơ bản",
    durationMinutes: 15,
    objectives: [
      "Phân biệt được khái niệm hiện thực lịch sử và lịch sử được con người nhận thức.",
      "Giải thích được khái niệm Sử học, đối tượng nghiên cứu, chức năng và nhiệm vụ của Sử học.",
      "Hiểu các nguyên tắc cơ bản của Sử học: khách quan, trung thực, tiến bộ.",
    ],
    summarySections: [
      {
        heading: "1. Hiện thực lịch sử và lịch sử được con người nhận thức",
        content:
          "Lịch sử tồn tại dưới hai bình diện gắn bó nhưng không đồng nhất. Hiện thực lịch sử là toàn bộ những gì đã diễn ra trong quá khứ một cách khách quan, độc lập với ý muốn chủ quan của con người và chỉ có một phiên bản duy nhất, không thể thay đổi. Trong khi đó, lịch sử được con người nhận thức là những hiểu biết, sự tái hiện, ghi chép của con người về quá khứ dựa trên các nguồn sử liệu.",
        keyPoints: [
          "Hiện thực lịch sử: có trước, duy nhất, khách quan, không thể lặp lại.",
          "Nhận thức lịch sử: có sau, đa dạng (tùy góc nhìn, trình độ, nguồn tư liệu), có thể bổ sung và tiệm cận chân lí.",
          "Ví dụ: Trận Bạch Đằng năm 938 là hiện thực lịch sử duy nhất; các bộ chính sử và nghiên cứu hiện đại là lịch sử được nhận thức.",
        ],
      },
      {
        heading: "2. Đối tượng, chức năng và nhiệm vụ của Sử học",
        content:
          "Sử học là khoa học nghiên cứu về quá khứ của xã hội loài người. Đối tượng nghiên cứu của Sử học là toàn bộ quá trình phát sinh, phát triển của xã hội loài người trên mọi phương diện (kinh tế, chính trị, văn hóa, xã hội, quân sự...) từ khi con người xuất hiện đến nay.",
        keyPoints: [
          "Chức năng khoa học: khôi phục bức tranh quá khứ một cách chân thực, rút ra quy luật vận động.",
          "Chức năng xã hội: giáo dục truyền thống, tư tưởng, rút ra bài học kinh nghiệm cho hiện tại và tương lai.",
          "Nhiệm vụ: cung cấp tri thức khoa học về quá khứ và góp phần phục vụ cuộc sống hiện tại.",
        ],
      },
      {
        heading: "3. Các nguồn sử liệu và phương pháp cơ bản",
        content:
          "Để nhận thức lịch sử, nhà sử học phải dựa vào 4 loại sử liệu cơ bản: sử liệu lời nói – truyền khẩu, sử liệu hiện vật, sử liệu chữ viết và sử liệu hình ảnh – âm thanh. Việc thu thập, xử lí, phê phán và tổng hợp sử liệu tuân thủ nguyên tắc khách quan, trung thực và nhân văn.",
        keyPoints: [
          "Sử liệu hiện vật (trống đồng, bia đá, gốm sứ) phản ánh trực tiếp đời sống vật chất.",
          "Sử liệu chữ viết (châu bản, biên niên sử, văn khắc) ghi chép có hệ thống sự kiện và tư tưởng.",
          "Phương pháp lịch sử (trình tự thời gian) kết hợp phương pháp logic (bản chất, quy luật).",
        ],
      },
    ],
    timeline: [
      { year: "Thế kỉ V TCN", event: "Hê-rô-đốt (Hy Lạp) viết bộ Sử ký, được tôn vinh là 'Cha đẻ của Sử học phương Tây'." },
      { year: "Thế kỉ II–I TCN", event: "Tư Mã Thiên biên soạn bộ Sử ký đồ sộ tại Trung Hoa." },
      { year: "Năm 1272", event: "Lê Văn Hưu hoàn thành Đại Việt sử ký – bộ quốc sử đầu tiên của nước ta." },
    ],
    keyTerms: [
      {
        term: "Hiện thực lịch sử",
        definition: "Toàn bộ những gì đã diễn ra trong quá khứ, tồn tại khách quan, độc lập với ý thức con người.",
      },
      {
        term: "Sử liệu",
        definition: "Những dấu tích, tư liệu chứa đựng thông tin về quá khứ làm cơ sở để khôi phục lịch sử.",
      },
    ],
    primarySource: {
      quote: "Sử để ghi việc, mà việc hay hoặc dở đều dùng làm gương răn cho đời sau.",
      source: "Ngô Sĩ Liên – Đại Việt sử ký toàn thư",
    },
    studyTip:
      "Mẹo của Cô Ra: Khi làm trắc nghiệm phân biệt 'Hiện thực lịch sử' và 'Nhận thức lịch sử', hãy nhớ cụm từ khóa: Hiện thực = 'đã diễn ra, duy nhất, khách quan'; Nhận thức = 'hiểu biết, ghi chép, có thể khác nhau và bổ sung'.",
  },
  {
    id: "b2",
    topicId: "cd1",
    number: 2,
    title: "Bài 2: Tri thức lịch sử và cuộc sống",
    period: "Phương pháp & Học tập suốt đời",
    durationMinutes: 12,
    objectives: [
      "Nêu được vai trò và ý nghĩa của tri thức lịch sử đối với cá nhân và cộng đồng.",
      "Giải thích vì sao cần học tập và khám phá lịch sử suốt đời.",
      "Biết cách thu thập, xử lí thông tin sử học và kết nối lịch sử với đời sống hiện tại.",
    ],
    summarySections: [
      {
        heading: "1. Vai trò và ý nghĩa của tri thức lịch sử",
        content:
          "Tri thức lịch sử giúp con người hiểu rõ cội nguồn của bản thân, gia đình, dân tộc và nhân loại. Từ việc nhận thức quá khứ, mỗi người biết trân trọng thành quả của các thế hệ đi trước, bồi đắp lòng yêu nước, tinh thần nhân ái và bản lĩnh văn hóa trong bối cảnh toàn cầu hóa.",
        keyPoints: [
          "Hiểu cội nguồn và bản sắc dân tộc.",
          "Đúc kết bài học thành công và thất bại để ứng xử đúng đắn ở hiện tại.",
          "Phát triển tư duy phản biện, năng lực phân tích nguyên nhân – hệ quả.",
        ],
      },
      {
        heading: "2. Học tập và khám phá lịch sử suốt đời",
        content:
          "Tri thức lịch sử vô cùng rộng lớn và không ngừng được bổ sung bởi các phát hiện khảo cổ học, giải mã văn bản và công nghệ số. Học tập lịch sử không chỉ diễn ra trong nhà trường mà kéo dài suốt đời qua đọc sách, tham quan bảo tàng, di tích, xem phim tài liệu và trải nghiệm thực tế.",
        keyPoints: [
          "Lịch sử giúp dự báo xu hướng phát triển trong tương lai.",
          "Nhiều ngành nghề hiện đại (du lịch, truyền thông, ngoại giao, quản trị) đòi hỏi nền tảng tri thức lịch sử – văn hóa.",
        ],
      },
    ],
    timeline: [
      { year: "1942", event: "Chủ tịch Hồ Chí Minh viết tác phẩm 'Lịch sử nước ta' với câu mở đầu 'Dân ta phải biết sử ta'." },
      { year: "Thế kỉ XXI", event: "Số hóa bảo tàng 3D, bản đồ lịch sử GIS giúp tiếp cận di sản mọi lúc, mọi nơi." },
    ],
    keyTerms: [
      {
        term: "Tri thức lịch sử",
        definition: "Những hiểu biết có hệ thống của con người về quá khứ thông qua quá trình học tập và nghiên cứu.",
      },
      {
        term: "Học tập suốt đời",
        definition: "Quá trình chủ động cập nhật, khám phá tri thức lịch sử bằng nhiều hình thức ngoài lớp học.",
      },
    ],
    primarySource: {
      quote: "Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam.",
      source: "Hồ Chí Minh – Lịch sử nước ta (1942)",
    },
    studyTip:
      "Mẹo của Cô Ra: Học sử không phải học vẹt năm tháng, mà là đặt câu hỏi 'Vì sao sự kiện này xảy ra?' và 'Sự kiện ấy để lại bài học gì cho ngày nay?'.",
  },
  {
    id: "b3",
    topicId: "cd2",
    number: 3,
    title: "Bài 3: Sử học với công tác bảo tồn di sản và phát triển du lịch",
    period: "Ứng dụng Sử học trong thực tiễn",
    durationMinutes: 15,
    objectives: [
      "Trình bày được mối quan hệ giữa Sử học với công tác bảo tồn và phát huy giá trị di sản văn hóa, di sản thiên nhiên.",
      "Phân tích được vai trò của Sử học đối với sự phát triển ngành du lịch và công nghiệp văn hóa.",
      "Đề xuất hành động cụ thể của học sinh trong bảo vệ di sản địa phương.",
    ],
    summarySections: [
      {
        heading: "1. Sử học với công tác bảo tồn và phát huy giá trị di sản",
        content:
          "Di sản văn hóa (vật thể, phi vật thể) và di sản thiên nhiên là kết tinh lịch sử. Sử học cung cấp cơ sở khoa học để xác định niên đại, giá trị lịch sử – văn hóa – thẩm mĩ của di sản, làm căn cứ xây dựng hồ sơ trình UNESCO ghi danh và đề ra phương án trùng tu nguyên gốc.",
        keyPoints: [
          "Ngược lại, di sản là nguồn sử liệu trực quan quý giá giúp Sử học kiểm chứng và làm giàu tri thức.",
          "Bảo tồn di sản phải đảm bảo tính nguyên gốc, bền vững, tránh thương mại hóa làm sai lệch lịch sử.",
        ],
      },
      {
        heading: "2. Vai trò của lịch sử và văn hóa đối với phát triển du lịch",
        content:
          "Sử học tạo nên 'linh hồn' cho sản phẩm du lịch thông qua các câu chuyện lịch sử, tuyến điểm di tích, bảo tàng và lễ hội truyền thống. Ngược lại, doanh thu và sức lan tỏa từ du lịch tạo nguồn lực tài chính và động lực xã hội để bảo tồn di sản.",
        keyPoints: [
          "Du lịch văn hóa – lịch sử giúp quảng bá hình ảnh quốc gia (Hoàng thành Thăng Long, Cố đô Huế, Phố cổ Hội An, Vịnh Hạ Long).",
          "Sử học định hướng phát triển du lịch bền vững, tôn trọng bản sắc cộng đồng bản địa.",
        ],
      },
    ],
    timeline: [
      { year: "1993", event: "Quần thể di tích Cố đô Huế được UNESCO ghi danh là Di sản Văn hóa Thế giới đầu tiên của Việt Nam." },
      { year: "2010", event: "Khu trung tâm Hoàng thành Thăng Long – Hà Nội được UNESCO công nhận là Di sản Văn hóa Thế giới." },
      { year: "2014", event: "Quần thể danh thắng Tràng An (Ninh Bình) trở thành Di sản hỗn hợp Văn hóa và Thiên nhiên đầu tiên ở Đông Nam Á." },
    ],
    keyTerms: [
      {
        term: "Di sản văn hóa vật thể",
        definition: "Sản phẩm vật chất có giá trị lịch sử, văn hóa, khoa học như di tích, danh lam thắng cảnh, cổ vật, bảo vật quốc gia.",
      },
      {
        term: "Di sản văn hóa phi vật thể",
        definition: "Sản phẩm tinh thần gắn với cộng đồng như nhã nhạc cung đình, ca trù, đờn ca tài tử, tín ngưỡng thờ cúng Hùng Vương.",
      },
    ],
    primarySource: {
      quote: "Bảo tồn di sản văn hóa là giữ gìn kí ức của dân tộc để bước vào tương lai với bản sắc riêng.",
      source: "Tài liệu giáo dục Di sản văn hóa – Chương trình GDPT 2018",
    },
    studyTip:
      "Mẹo của Cô Ra: Nhớ mối quan hệ 'hai chiều' giữa Sử học và Di sản – Du lịch: Sử học cung cấp tri thức, giá trị khoa học để bảo tồn và thuyết minh; Di sản – Du lịch cung cấp tư liệu thực chứng và nguồn lực phát triển.",
  },
  {
    id: "b4",
    topicId: "cd3",
    number: 4,
    title: "Bài 4: Khái niệm văn minh & Một số nền văn minh phương Đông cổ - trung đại",
    period: "Khoảng thiên niên kỉ IV TCN – thế kỉ XIX",
    durationMinutes: 20,
    objectives: [
      "Phân biệt được khái niệm 'văn hóa' và 'văn minh'.",
      "Nêu được cơ sở hình thành và thành tựu tiêu biểu của văn minh Ai Cập, Lưỡng Hà, Ấn Độ và Trung Hoa thời cổ – trung đại.",
      "Đánh giá được giá trị trường tồn của văn minh phương Đông đối với nhân loại.",
    ],
    summarySections: [
      {
        heading: "1. Phân biệt Văn hóa và Văn minh",
        content:
          "Văn hóa là tổng thể những giá trị vật chất và tinh thần do con người sáng tạo ra trong lịch sử (xuất hiện cùng loài người). Văn minh là trạng thái tiến bộ cả về vật chất và tinh thần của xã hội loài người ở trình độ phát triển cao, gắn liền với sự ra đời của nhà nước, đô thị và chữ viết.",
        keyPoints: [
          "Văn hóa mang tính dân tộc, có bề dày lịch sử; văn minh mang tính quốc tế, trình độ phát triển cao.",
          "Các nền văn minh phương Đông cổ đại đều hình thành bên các lưu vực sông lớn (Nin, Ti-grơ & Ơ-phơ-rát, Ấn & Hằng, Hoàng Hà & Trường Giang).",
        ],
      },
      {
        heading: "2. Văn minh Ai Cập và Lưỡng Hà cổ đại",
        content:
          "Ai Cập phát triển bên sông Nin với nhà nước Pharaon tập quyền sớm, nổi bật với chữ tượng hình trên giấy papyrus, lịch 365 ngày, phép tính diện tích và kì quan Kim tự tháp. Lưỡng Hà bên hai sông Ti-grơ và Ơ-phơ-rát sáng tạo chữ hình nêm, hệ đếm cơ số 60 (đo giờ, độ góc), Bộ luật Ham-mu-ra-bi và Vườn treo Ba-bi-lon.",
        keyPoints: [
          "Ai Cập: Y học giải phẫu và kĩ thuật ướp xác phát triển vượt bậc.",
          "Lưỡng Hà: Luật Ham-mu-ra-bi là bộ luật thành văn cổ tiêu biểu nhất phương Đông cổ đại.",
        ],
      },
      {
        heading: "3. Văn minh Ấn Độ và Trung Hoa thời kì cổ - trung đại",
        content:
          "Ấn Độ là cái nôi của Hin-đu giáo và Phật giáo, sử thi Ma-ha-bha-ra-ta, Ra-ma-y-a-na, chữ Phạn và đặc biệt là hệ thống chữ số Ả Rập (gồm số 0). Trung Hoa nổi bật với Nho giáo, Đạo giáo, chữ viết giáp cốt, sử học Tư Mã Thiên, văn học Đường thi – tiểu thuyết Minh Thanh và Tứ đại phát minh (giấy, kĩ thuật in, thuốc súng, la bàn).",
        keyPoints: [
          "Ấn Độ ảnh hưởng sâu rộng tới văn hóa Đông Nam Á.",
          "Tứ đại phát minh của Trung Hoa thúc đẩy sự phát triển của khoa học – hàng hải thế giới.",
        ],
      },
    ],
    timeline: [
      { year: "Khoảng 3200 TCN", event: "Nhà nước Ai Cập cổ đại thống nhất, chữ tượng hình ra đời." },
      { year: "Thế kỉ XVIII TCN", event: "Vua Ham-mu-ra-bi ban hành bộ luật thành văn ở Lưỡng Hà." },
      { year: "Thế kỉ VI TCN", event: "Phật giáo ra đời tại Ấn Độ; Nho giáo (Khổng Tử) hình thành ở Trung Hoa." },
      { year: "Năm 105", event: "Thái Luân cải tiến kĩ thuật làm giấy ở Trung Hoa." },
    ],
    keyTerms: [
      {
        term: "Văn minh",
        definition: "Trình độ phát triển cao của văn hóa, gắn với sự xuất hiện của nhà nước, đô thị và chữ viết.",
      },
      {
        term: "Tứ đại phát minh",
        definition: "Bốn phát minh vĩ đại của Trung Hoa cổ trung đại: làm giấy, kĩ thuật in, thuốc súng và la bàn.",
      },
    ],
    primarySource: {
      quote: "Ai Cập là tặng phẩm của sông Nin.",
      source: "Hê-rô-đốt – Sử gia Hy Lạp cổ đại",
    },
    studyTip:
      "Mẹo của Cô Ra: Gắn mỗi nền văn minh phương Đông với một 'biểu tượng nhớ nhanh': Ai Cập = Sông Nin & Kim tự tháp; Lưỡng Hà = Chữ hình nêm & số 60; Ấn Độ = Số 0 & Phật giáo/Hin-đu giáo; Trung Hoa = Nho giáo & Tứ đại phát minh.",
  },
  {
    id: "b5",
    topicId: "cd3",
    number: 5,
    title: "Bài 5: Một số nền văn minh phương Tây thời kì cổ - trung đại",
    period: "Thiên niên kỉ I TCN – thế kỉ XVI",
    durationMinutes: 20,
    objectives: [
      "Phân tích được cơ sở hình thành và thành tựu tiêu biểu của văn minh Hy Lạp – La Mã cổ đại.",
      "Trình bày được bối cảnh, thành tựu và ý nghĩa của phong trào Văn hóa Phục hưng.",
      "So sánh điểm khác biệt cơ bản giữa văn minh phương Đông và phương Tây cổ đại.",
    ],
    summarySections: [
      {
        heading: "1. Văn minh Hy Lạp – La Mã cổ đại",
        content:
          "Hình thành trên bán đảo Ban-căng và I-ta-li-a bên bờ Địa Trung Hải với nhiều cảng biển thuận lợi cho thủ công nghiệp và thương mại đường biển. Thể chế dân chủ chủ nô ở A-ten và cộng hòa ở La Mã thúc đẩy tư duy công dân và tranh luận khoa học.",
        keyPoints: [
          "Chữ cái La-tinh (26 chữ cái) và hệ chữ số La Mã là nền tảng chữ viết phương Tây hiện đại.",
          "Triết học phát triển rực rỡ với hai trường phái duy vật và duy tâm (Xô-crát, Pla-tôn, A-ri-xtốt).",
          "Khoa học tự nhiên gắn với các định lí bất hủ: Ta-lét, Pi-ta-go, Ơ-clít, Ác-si-mét; kiến trúc Đền Pác-tê-nông, Đấu trường Cô-li-dê.",
        ],
      },
      {
        heading: "2. Văn minh thời Phục hưng (thế kỉ XIV – XVII)",
        content:
          "Khởi phát từ I-ta-li-a khi giai cấp tư sản mới trỗi dậy, mong muốn khôi phục tinh hoa văn hóa cổ đại Hy Lạp – La Mã và giải phóng con người khỏi sự trói buộc của thần học phong kiến trung đại.",
        keyPoints: [
          "Tư tưởng cốt lõi: Chủ nghĩa nhân văn (đề cao giá trị con người, lí trí và quyền sống tự do).",
          "Nghệ thuật – văn học: Lê-ô-na đơ Vanh-xi, Mi-ken-lăng-giơ, Uy-li-am Sếch-xpia, Đan-tê.",
          "Khoa học: Cô-péc-ních (thuyết Nhật tâm), Ga-li-lê, Bru-nô đặt nền móng cho khoa học thực nghiệm.",
        ],
      },
    ],
    timeline: [
      { year: "Thế kỉ VIII TCN", event: "Các thành bang Hy Lạp hình thành; Đại hội Ô-lim-pích đầu tiên (776 TCN)." },
      { year: "Thế kỉ V TCN", event: "Thời kì hoàng kim của nền dân chủ A-ten dưới thời Pê-ri-clét." },
      { year: "Thế kỉ XIV – XVI", event: "Phong trào Văn hóa Phục hưng bùng nổ ở I-ta-li-a rồi lan khắp Tây Âu." },
    ],
    keyTerms: [
      {
        term: "Thành bang (Polis)",
        definition: "Hình thức nhà nước nhỏ ở Hy Lạp cổ đại lấy một thành thị làm trung tâm, tiêu biểu là A-ten và Xpác.",
      },
      {
        term: "Chủ nghĩa nhân văn (Humanism)",
        definition: "Hệ tư tưởng thời Phục hưng đề cao phẩm giá, trí tuệ và tự do sáng tạo của con người.",
      },
    ],
    primarySource: {
      quote: "Con người là thước đo của vạn vật.",
      source: "Prô-ta-go – Triết gia Hy Lạp cổ đại",
    },
    studyTip:
      "Mẹo của Cô Ra: Phương Đông cổ đại gắn với nông nghiệp ven sông và nhà nước quân chủ chuyên chế; Phương Tây cổ đại gắn với thương mại biển Địa Trung Hải, thể chế dân chủ/cộng hòa và khoa học lí thuyết.",
  },
  {
    id: "b6",
    topicId: "cd4",
    number: 6,
    title: "Bài 6: Các cuộc cách mạng công nghiệp thời kì cận đại",
    period: "Nửa sau thế kỉ XVIII – đầu thế kỉ XX",
    durationMinutes: 18,
    objectives: [
      "Trình bày được bối cảnh, thành tựu tiêu biểu của Cách mạng công nghiệp lần thứ nhất và lần thứ hai.",
      "Phân tích được tác động kinh tế, xã hội, văn hóa của hai cuộc cách mạng này.",
    ],
    summarySections: [
      {
        heading: "1. Cách mạng công nghiệp lần thứ nhất (nửa sau TK XVIII – giữa TK XIX)",
        content:
          "Khởi phát từ nước Anh – quốc gia có nguồn vốn, nhân công, tài nguyên than sắt và thị trường thuộc địa rộng lớn. Đặc trưng cốt lõi là chuyển từ lao động thủ công sang cơ khí hóa chạy bằng sức nước và động cơ hơi nước.",
        keyPoints: [
          "1764: Giêm Ha-gri-vơ sáng chế máy kéo sợi Gien-ni.",
          "1784: Giêm Oát hoàn thiện động cơ hơi nước – biểu tượng của cuộc cách mạng.",
          "1814: Xti-phen-xơn chế tạo đầu máy xe lửa; Phun-tơn chế tạo tàu thủy chạy hơi nước.",
        ],
      },
      {
        heading: "2. Cách mạng công nghiệp lần thứ hai (nửa sau TK XIX – đầu TK XX)",
        content:
          "Diễn ra mạnh mẽ ở Anh, Pháp, Đức, Mĩ với đặc trưng chuyển sang điện khí hóa và sản xuất dây chuyền hàng loạt dựa trên sự gắn kết chặt chẽ giữa khoa học và kĩ thuật.",
        keyPoints: [
          "Phát minh về điện: Pha-ra-đây, Tô-mát Ê-đi-xơn (bóng đèn sợi đốt, nhà máy điện), N. Tét-xla.",
          "Động cơ đốt trong ra đời thúc đẩy ngành ô tô (Hen-ri Pho với dây chuyền lắp ráp), máy bay (anh em nhà Rai).",
          "Thông tin liên lạc: điện tín (Moóc-xơ), điện thoại (A.G. Ben), sóng vô tuyến.",
        ],
      },
      {
        heading: "3. Tác động kinh tế – xã hội",
        content:
          "Thúc đẩy quá trình công nghiệp hóa, đô thị hóa, gia tăng năng suất lao động vượt bậc; đồng thời hình thành hai giai cấp cơ bản của xã hội tư bản là tư sản công nghiệp và vô sản công nghiệp, đặt ra vấn đề ô nhiễm môi trường và cạnh tranh thuộc địa.",
        keyPoints: [
          "Chuyển dịch cơ cấu lao động từ nông nghiệp sang công nghiệp và dịch vụ.",
          "Thúc đẩy sự ra đời của chủ nghĩa xã hội khoa học và phong trào công nhân quốc tế.",
        ],
      },
    ],
    timeline: [
      { year: "1784", event: "Giêm Oát được cấp bằng sáng chế động cơ hơi nước vạn năng tại Anh." },
      { year: "1879", event: "Tô-mát Ê-đi-xơn phát minh bóng đèn sợi đốt thương mại." },
      { year: "1903", event: "Anh em nhà Rai thực hiện chuyến bay đầu tiên bằng máy bay có động cơ." },
      { year: "1913", event: "Hen-ri Pho áp dụng dây chuyền lắp ráp ô tô hàng loạt tại Mĩ." },
    ],
    keyTerms: [
      {
        term: "Cơ khí hóa",
        definition: "Thay thế lao động thủ công bằng máy móc chạy hơi nước (Cách mạng công nghiệp lần 1).",
      },
      {
        term: "Điện khí hóa",
        definition: "Sử dụng năng lượng điện và sản xuất hàng loạt trên dây chuyền (Cách mạng công nghiệp lần 2).",
      },
    ],
    primarySource: {
      quote: "Giai cấp tư sản, trong quá trình thống trị giai cấp chưa đầy một thế kỉ, đã tạo ra những lực lượng sản xuất nhiều hơn và đồ sộ hơn lực lượng sản xuất của tất cả các thế hệ trước kia gộp lại.",
      source: "C. Mác và Ph. Ăng-ghen – Tuyên ngôn của Đảng Cộng sản (1848)",
    },
    studyTip:
      "Mẹo của Cô Ra: Nhớ công thức 2 từ khóa cho thời cận đại: Lần 1 = 'Hơi nước & Cơ khí hóa' (khởi đầu ở Anh); Lần 2 = 'Điện khí hóa & Dây chuyền' (Mĩ, Đức bứt phá).",
  },
  {
    id: "b7",
    topicId: "cd4",
    number: 7,
    title: "Bài 7: Các cuộc cách mạng công nghiệp thời kì hiện đại",
    period: "Nửa sau thế kỉ XX – nay",
    durationMinutes: 18,
    objectives: [
      "Nêu được thành tựu tiêu biểu của Cách mạng công nghiệp lần thứ ba và lần thứ tư.",
      "Phân tích được tác động sâu sắc của chuyển đổi số và AI tới kinh tế, văn hóa, xã hội hiện đại.",
      "Xác định trách nhiệm thích ứng của học sinh trong kỉ nguyên số.",
    ],
    summarySections: [
      {
        heading: "1. Cách mạng công nghiệp lần thứ ba (từ thập niên 1940–1990)",
        content:
          "Khởi đầu ở Mĩ sau Chiến tranh thế giới thứ hai, gắn liền với tự động hóa, máy tính điện tử, chất bán dẫn, năng lượng mới, công nghệ sinh học và sự bùng nổ của mạng Internet toàn cầu.",
        keyPoints: [
          "1946: Máy tính điện tử ENIAC ra đời tại Mĩ.",
          "Phát minh chất bán dẫn, vi mạch tích hợp (IC) và máy tính cá nhân.",
          "Chinh phục vũ trụ (Liên Xô phóng Sputnik 1957, Mĩ đưa người lên Mặt Trăng 1969) và sự ra đời của Internet (WWW 1989).",
        ],
      },
      {
        heading: "2. Cách mạng công nghiệp lần thứ tư (từ đầu thế kỉ XXI)",
        content:
          "Đặc trưng bởi sự hội tụ của công nghệ số, công nghệ sinh học và vật lí thông qua Trí tuệ nhân tạo (AI), Internet vạn vật (IoT), Dữ liệu lớn (Big Data), Điện toán đám mây, In 3D và Tự động hóa thông minh.",
        keyPoints: [
          "Xóa nhòa ranh giới giữa thế giới thực, thế giới số và thế giới sinh học.",
          "Tạo ra kinh tế số, giáo dục thông minh, y học cá thể hóa nhưng cũng đặt ra thách thức về an ninh mạng, đạo đức AI và biến đổi thị trường lao động.",
        ],
      },
    ],
    timeline: [
      { year: "1946", event: "Máy tính điện tử đầu tiên ENIAC chính thức vận hành." },
      { year: "1969", event: "Mạng ARPANET – tiền thân của Internet – được kết nối; con người đặt chân lên Mặt Trăng." },
      { year: "1989–1991", event: "Tim Berners-Lee phát minh World Wide Web (WWW)." },
      { year: "2011–nay", event: "Khái niệm Công nghiệp 4.0 bùng nổ với AI, IoT và dữ liệu lớn." },
    ],
    keyTerms: [
      {
        term: "Tự động hóa & Tin học hóa",
        definition: "Đặc trưng cốt lõi của Cách mạng công nghiệp lần 3 nhờ máy tính, vi mạch và Internet.",
      },
      {
        term: "Trí tuệ nhân tạo (AI) & IoT",
        definition: "Hai trụ cột công nghệ trung tâm của Cách mạng công nghiệp lần 4.",
      },
    ],
    primarySource: {
      quote: "Cách mạng công nghiệp lần thứ tư đang làm thay đổi căn bản cách chúng ta sống, làm việc và tương tác với nhau với tốc độ theo cấp số nhân.",
      source: "Klaus Schwab – Diễn đàn Kinh tế Thế giới (WEF)",
    },
    studyTip:
      "Mẹo của Cô Ra: Phân biệt Lần 3 và Lần 4 rất dễ: Lần 3 là 'Máy tính – Internet – Tự động hóa'; Lần 4 là 'Thông minh hóa – AI – IoT – Kết nối thực và ảo'.",
  },
  {
    id: "b8",
    topicId: "cd5",
    number: 8,
    title: "Bài 8: Hành trình phát triển và thành tựu của văn minh Đông Nam Á",
    period: "Đầu Công nguyên – thế kỉ XIX",
    durationMinutes: 18,
    objectives: [
      "Trình bày được các giai đoạn phát triển của văn minh Đông Nam Á thời kì cổ – trung đại.",
      "Nêu được thành tựu tiêu biểu về tín ngưỡng, tôn giáo, chữ viết, văn học, kiến trúc và điêu khắc.",
      "Giải thích được tinh thần tiếp biến sáng tạo văn hóa của cư dân Đông Nam Á.",
    ],
    summarySections: [
      {
        heading: "1. Cơ sở hình thành và 3 giai đoạn phát triển",
        content:
          "Văn minh Đông Nam Á hình thành trên nền tảng văn hóa bản địa trồng lúa nước, khí hậu nhiệt đới gió mùa và vị trí 'ngã tư đường' hàng hải quốc tế. Trải qua 3 giai đoạn chính: từ đầu Công nguyên đến TK X (hình thành các quốc gia sơ kì như Phù Nam, Chăm-pa, Sri Vijaya); TK X–XV (thời kì phát triển rực rỡ của Đại Việt, Ăng-co, Pa-gan, Ma-gia-pa-hít); TK XVI–XIX (giao lưu phương Tây và chuyển biến trước xâm lược thực dân).",
        keyPoints: [
          "Cư dân bản địa tiếp thu có chọn lọc văn hóa Ấn Độ, Trung Hoa để làm giàu bản sắc riêng.",
          "Tín ngưỡng bản địa bền vững: thờ cúng tổ tiên, phồn thực, sùng bái tự nhiên.",
        ],
      },
      {
        heading: "2. Thành tựu văn hóa tiêu biểu",
        content:
          "Khu vực Đông Nam Á sở hữu hệ thống di sản kiến trúc – điêu khắc kì vĩ mang đậm dấu ấn Phật giáo, Hin-đu giáo kết hợp thẩm mĩ bản địa, cùng chữ viết riêng được sáng tạo từ chữ Phạn và chữ Hán.",
        keyPoints: [
          "Chữ viết: Chữ Chăm cổ, chữ Khơ-me cổ, chữ Thái, chữ Nôm (Việt Nam).",
          "Văn học: Sử thi Đam San (Việt Nam), Riêm Kê (Cam-pu-chia), Truyện Kiều (Nguyễn Du).",
          "Kiến trúc – điêu khắc: Quần thể Ăng-co Vát, Ăng-co Thom (Cam-pu-chia), Đền Bô-rô-bu-đua (In-đô-nê-xi-a), Thánh địa Mỹ Sơn (Việt Nam), Thạt Luổng (Lào).",
        ],
      },
    ],
    timeline: [
      { year: "Thế kỉ I – VII", event: "Sự ra đời của các vương quốc cổ như Phù Nam, Chăm-pa, Lâm Ấp." },
      { year: "Thế kỉ VIII – IX", event: "Xây dựng quần thể Phật giáo Bô-rô-bu-đua tại Gia-va (In-đô-nê-xi-a)." },
      { year: "Thế kỉ XII", event: "Vương triều Ăng-co xây dựng quần thể đền Ăng-co Vát." },
    ],
    keyTerms: [
      {
        term: "Tiếp biến văn hóa",
        definition: "Quá trình tiếp nhận yếu tố văn hóa ngoại sinh (Ấn Độ, Trung Hoa) đồng thời biến đổi cho phù hợp với bản sắc bản địa.",
      },
      {
        term: "Nông nghiệp lúa nước",
        definition: "Nền tảng kinh tế chung gắn kết cộng đồng các dân tộc Đông Nam Á cổ đại.",
      },
    ],
    primarySource: {
      quote: "Văn minh Đông Nam Á là sự thống nhất trong đa dạng, hài hòa giữa truyền thống bản địa và tinh hoa nhân loại.",
      source: "Giáo trình Lịch sử Văn minh Đông Nam Á",
    },
    studyTip:
      "Mẹo của Cô Ra: Nhớ 3 công trình kiến trúc kinh điển Đông Nam Á: Bô-rô-bu-đua (In-đô-nê-xi-a – Phật giáo), Ăng-co Vát (Cam-pu-chia – Hin-đu giáo rồi Phật giáo), Thánh địa Mỹ Sơn (Việt Nam – Hin-đu giáo).",
  },
  {
    id: "b9",
    topicId: "cd6",
    number: 9,
    title: "Bài 9: Văn minh Văn Lang – Âu Lạc",
    period: "Khoảng thế kỉ VII TCN – thế kỉ II TCN",
    durationMinutes: 18,
    objectives: [
      "Nêu được cơ sở hình thành văn minh Văn Lang – Âu Lạc.",
      "Trình bày các thành tựu tiêu biểu về tổ chức nhà nước, kinh tế, đời sống vật chất và tinh thần.",
      "Nhận thức giá trị cội nguồn và trách nhiệm gìn giữ bản sắc dân tộc.",
    ],
    summarySections: [
      {
        heading: "1. Cơ sở hình thành",
        content:
          "Hình thành trên lưu vực các dòng sông lớn ở Bắc Bộ và Bắc Trung Bộ (sông Hồng, sông Mã, sông Cả), gắn với kĩ thuật luyện kim đồng – sắt của văn hóa Đông Sơn và nhu cầu trị thủy, làm nông nghiệp lúa nước, chống giặc ngoại xâm.",
        keyPoints: [
          "Nhà nước Văn Lang (khoảng TK VII TCN) do Hùng Vương đứng đầu, kinh đô ở Phong Châu (Phú Thọ).",
          "Nhà nước Âu Lạc (208–179 TCN) do An Dương Vương lập nên, đóng đô ở Cổ Loa (Đông Anh, Hà Nội).",
        ],
      },
      {
        heading: "2. Thành tựu tiêu biểu",
        content:
          "Văn minh Văn Lang – Âu Lạc đặt nền móng vững chắc cho bản sắc văn hóa Việt Nam: tinh thần cộng đồng xóm làng, kĩ thuật đúc đồng đỉnh cao và nghệ thuật quân sự phòng thủ kiên cố.",
        keyPoints: [
          "Kinh tế: Nông nghiệp lúa nước dùng lưỡi cày đồng, kết hợp chăn nuôi, đánh cá, thủ công đúc đồng (Trống đồng Đông Sơn, Ngọc Lũ).",
          "Quân sự – kiến trúc: Thành Cổ Loa 3 vòng xoáy trôn ốc, lẫy nỏ liên châu (nỏ thần).",
          "Đời sống tinh thần: Tục thờ cúng tổ tiên, thờ các vị thần tự nhiên, lễ hội đua thuyền, tục ăn trầu, nhuộm răng đen, xăm mình.",
        ],
      },
    ],
    timeline: [
      { year: "Khoảng TK VII TCN", event: "Nhà nước Văn Lang ra đời trên cơ sở văn hóa Đông Sơn." },
      { year: "Năm 214–208 TCN", event: "Kháng chiến chống quân Tần thắng lợi; Thục Phán lập nước Âu Lạc." },
      { year: "Năm 179 TCN", event: "Âu Lạc rơi vào ách đô hộ của Triệu Đà, mở đầu thời kì Bắc thuộc." },
    ],
    keyTerms: [
      {
        term: "Trống đồng Đông Sơn",
        definition: "Biểu tượng quyền lực, tín ngưỡng và đỉnh cao kĩ thuật đúc đồng của cư dân Văn Lang – Âu Lạc.",
      },
      {
        term: "Thành Cổ Loa",
        definition: "Kinh đô của Âu Lạc, công trình quân sự – thành lũy cổ quy mô lớn nhất Việt Nam thời cổ đại.",
      },
    ],
    primarySource: {
      quote: "Các Vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước.",
      source: "Hồ Chí Minh – Lời căn dặn tại Đền Hùng (19/9/1954)",
    },
    studyTip:
      "Mẹo của Cô Ra: Văn minh Văn Lang – Âu Lạc chính là 'nền văn minh sông Hồng' với 2 di vật tiêu biểu nhất: Trống đồng Đông Sơn (Văn Lang) và Thành Cổ Loa (Âu Lạc).",
  },
  {
    id: "b10",
    topicId: "cd6",
    number: 10,
    title: "Bài 10: Văn minh Chăm-pa và Văn minh Phù Nam",
    period: "Thế kỉ I – thế kỉ XVII",
    durationMinutes: 16,
    objectives: [
      "Trình bày được cơ sở hình thành và thành tựu tiêu biểu của văn minh Chăm-pa và văn minh Phù Nam.",
      "Thấy được sự đa dạng, thống nhất của các nền văn minh cổ trên lãnh thổ Việt Nam.",
    ],
    summarySections: [
      {
        heading: "1. Văn minh Chăm-pa (TK II – TK XVII)",
        content:
          "Hình thành tại vùng duyên hải miền Trung trên cơ sở văn hóa Sa Huỳnh, tiếp thu ảnh hưởng văn minh Ấn Độ. Kinh tế kết hợp nông nghiệp, lâm thổ sản và thương mại biển qua các thương cảng như Đại Chiêm, Thị Nại.",
        keyPoints: [
          "Chữ viết: Sáng tạo chữ Chăm cổ dựa trên chữ Phạn.",
          "Kiến trúc – điêu khắc: Hệ thống tháp Chăm bằng gạch nung kết dính đặc biệt (Thánh địa Mỹ Sơn, Tháp Po Nagar, Tháp Dương Long).",
          "Lễ hội truyền thống đặc sắc như Lễ hội Ka-tê.",
        ],
      },
      {
        heading: "2. Văn minh Phù Nam (TK I – TK VII)",
        content:
          "Hình thành ở lưu vực hạ lưu sông Mê Kông (Nam Bộ) trên nền tảng văn hóa Óc Eo, phát triển rực rỡ nghề buôn bán đường biển quốc tế kết nối Ấn Độ Dương và Thái Bình Dương.",
        keyPoints: [
          "Cảng thị Óc Eo (An Giang) là trung tâm giao thương quốc tế sầm uất bậc nhất Đông Nam Á đầu Công nguyên.",
          "Kĩ thuật đào kênh thoát nước, chế tác đồ trang sức vàng tinh xảo, tượng Phật gỗ mù u và tượng thần Hin-đu giáo.",
        ],
      },
    ],
    timeline: [
      { year: "Thế kỉ I", event: "Vương quốc Phù Nam hình thành tại Nam Bộ Việt Nam ngày nay." },
      { year: "Năm 192", event: "Khu Liên lập nước Lâm Ấp (tiền thân của Chăm-pa) tại miền Trung." },
      { year: "Thế kỉ IV – XIII", event: "Thánh địa Mỹ Sơn liên tục được xây dựng và tôn tạo." },
    ],
    keyTerms: [
      {
        term: "Văn hóa Óc Eo",
        definition: "Nền văn hóa khảo cổ ở Nam Bộ, cơ sở vật chất của vương quốc Phù Nam cổ đại.",
      },
      {
        term: "Văn hóa Sa Huỳnh",
        definition: "Nền văn hóa tiền sử ở miền Trung, tiền đề bản địa của văn minh Chăm-pa.",
      },
    ],
    primarySource: {
      quote: "Óc Eo là một hải cảng quốc tế lớn, nơi gặp gỡ của thương nhân từ Trung Hoa, Ấn Độ và cả thế giới Địa Trung Hải.",
      source: "Kết quả khai quật khảo cổ học Nam Bộ",
    },
    studyTip:
      "Mẹo của Cô Ra: Nhớ cặp tương ứng 3 vùng văn minh cổ Việt Nam: Bắc Bộ (Đông Sơn -> Văn Lang-Âu Lạc), Trung Bộ (Sa Huỳnh -> Chăm-pa), Nam Bộ (Óc Eo -> Phù Nam).",
  },
  {
    id: "b11",
    topicId: "cd6",
    number: 11,
    title: "Bài 11: Văn minh Đại Việt",
    period: "Thế kỉ X – năm 1858",
    durationMinutes: 22,
    objectives: [
      "Giải thích được cơ sở hình thành và quá trình phát triển của văn minh Đại Việt.",
      "Hệ thống hóa các thành tựu tiêu biểu về chính trị, kinh tế, tư tưởng, giáo dục, văn học, nghệ thuật và khoa học kĩ thuật.",
      "Đánh giá vị trí, ý nghĩa của văn minh Đại Việt trong lịch sử dân tộc.",
    ],
    summarySections: [
      {
        heading: "1. Cơ sở hình thành và tiến trình phát triển",
        content:
          "Văn minh Đại Việt phát triển rực rỡ trong kỉ nguyên độc lập tự chủ từ Ngô – Đinh – Tiền Lê (TK X), thăng hoa qua các triều Lý – Trần – Hồ (TK XI–XIV), đạt đỉnh cao thời Lê sơ (TK XV) và tiếp tục mở rộng, biến đổi thời Mạc – Lê Trung Hưng – Tây Sơn – Nguyễn (TK XVI–1858).",
        keyPoints: [
          "Kế thừa truyền thống Văn Lang – Âu Lạc qua hơn 1000 năm đấu tranh chống Bắc thuộc.",
          "Tiếp thu có chọn lọc tinh hoa văn hóa Trung Hoa, Ấn Độ và phương Tây trên nền tảng tự chủ.",
        ],
      },
      {
        heading: "2. Thành tựu nổi bật của văn minh Đại Việt",
        content:
          "Trên mọi lĩnh vực, cha ông ta đã tạo dựng một nền văn minh vừa chuẩn mực về thể chế nhà nước, vừa đậm đà bản sắc nhân văn và tinh thần yêu nước.",
        keyPoints: [
          "Chính trị – luật pháp: Xây dựng bộ máy quân chủ trung ương tập quyền; ban hành Hình thư (Lý), Quốc triều hình luật/Luật Hồng Đức (Lê sơ), Hoàng Việt luật lệ (Nguyễn).",
          "Giáo dục – khoa cử: Văn Miếu (1070), Quốc Tử Giám (1076), bia Tiến sĩ (1484) với phương châm 'Hiền tài là nguyên khí của quốc gia'.",
          "Chữ viết & văn học: Sáng tạo chữ Nôm; văn học chữ Hán (Nam quốc sơn hà, Hịch tướng sĩ, Bình Ngô đại cáo) và văn học chữ Nôm đỉnh cao (Truyện Kiều, thơ Hồ Xuân Hương).",
          "Khoa học – nghệ thuật: Đại Việt sử ký toàn thư (Ngô Sĩ Liên), Đại thành toán pháp (Lương Thế Vinh), súng thần cơ (Hồ Nguyên Trừng), Hoàng thành Thăng Long, Thành nhà Hồ, chùa Một Cột, nhã nhạc cung đình.",
        ],
      },
    ],
    timeline: [
      { year: "1010", event: "Lý Công Uẩn dời đô từ Hoa Lư ra Thăng Long, mở ra kỉ nguyên phát triển rực rỡ." },
      { year: "1070–1076", event: "Xây dựng Văn Miếu và mở Quốc Tử Giám – trường đại học đầu tiên của nước ta." },
      { year: "1428", event: "Nguyễn Trãi viết Bình Ngô đại cáo – bản Tuyên ngôn Độc lập thứ hai của dân tộc." },
      { year: "1483", event: "Triều Lê Thánh Tông ban hành Bộ luật Hồng Đức tiến bộ." },
    ],
    keyTerms: [
      {
        term: "Quốc triều hình luật (Luật Hồng Đức)",
        definition: "Bộ luật tiêu biểu nhất thời phong kiến Việt Nam với nhiều điều khoản bảo vệ phụ nữ và chủ quyền quốc gia.",
      },
      {
        term: "Chữ Nôm",
        definition: "Chữ viết riêng do người Việt sáng tạo dựa trên chữ Hán để ghi lại tiếng nói và tâm hồn dân tộc.",
      },
    ],
    primarySource: {
      quote: "Hiền tài là nguyên khí của quốc gia, nguyên khí thịnh thì thế nước mạnh mà hưng thịnh, nguyên khí suy thì thế nước yếu mà thấp hèn.",
      source: "Thân Nhân Trung – Văn bia Tiến sĩ năm 1484 tại Văn Miếu Quốc Tử Giám",
    },
    studyTip:
      "Mẹo của Cô Ra: Khi phân tích Văn minh Đại Việt, luôn nhớ 3 điểm sáng đặc trưng: Tinh thần yêu nước độc lập, Ý thức tự tôn sáng tạo (chữ Nôm, Luật Hồng Đức) và Tính nhân văn dung hòa Tam giáo (Nho – Phật – Đạo).",
  },
  {
    id: "b12",
    topicId: "cd7",
    number: 12,
    title: "Bài 12: Cộng đồng các dân tộc Việt Nam & khối đại đoàn kết",
    period: "Từ truyền thống lịch sử đến hiện đại",
    durationMinutes: 16,
    objectives: [
      "Nêu được thành phần các dân tộc Việt Nam theo 5 nhóm ngôn ngữ (ngữ hệ).",
      "Trình bày được nét đẹp đời sống vật chất và tinh thần của cộng đồng các dân tộc Việt Nam.",
      "Giải thích được vai trò và chính sách dân tộc của Đảng, Nhà nước trong phát huy khối đại đoàn kết.",
    ],
    summarySections: [
      {
        heading: "1. Thành phần dân tộc và ngữ hệ",
        content:
          "Việt Nam là quốc gia đa dân tộc gồm 54 dân tộc anh em (Kinh chiếm khoảng 85,3% dân số; 53 dân tộc thiểu số chiếm khoảng 14,7%), thuộc 5 ngữ hệ lớn: Nam Á, Thái – Ka-đai, H'Mông – Miền, Nam Đảo và Hán – Tạng.",
        keyPoints: [
          "Cư dân phân bố đan xen trên khắp mọi miền từ đồng bằng, trung du đến miền núi, biên giới và hải đảo.",
          "Lịch sử dựng nước, trị thủy và chống ngoại xâm đã gắn kết 54 dân tộc thành một khối thống nhất.",
        ],
      },
      {
        heading: "2. Đời sống vật chất, tinh thần và chính sách đại đoàn kết",
        content:
          "Mỗi dân tộc có sắc thái riêng về nhà ở (nhà sàn, nhà trình tường, nhà rông), trang phục (áo dài, váy thổ cẩm), ẩm thực và lễ hội (Lồng Tồng, Cồng chiêng Tây Nguyên, Chôl Chnăm Thmây).",
        keyPoints: [
          "Nguyên tắc nhất quán của Đảng và Nhà nước: Bình đẳng, đoàn kết, tôn trọng và giúp nhau cùng phát triển.",
          "Chống mọi âm mưu chia rẽ khối đại đoàn kết dân tộc; ưu tiên phát triển kinh tế – giáo dục – bảo tồn văn hóa vùng đồng bào dân tộc thiểu số.",
        ],
      },
    ],
    timeline: [
      { year: "1946", event: "Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa khẳng định quyền bình đẳng giữa các dân tộc." },
      { year: "2005", event: "Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại." },
    ],
    keyTerms: [
      {
        term: "Ngữ hệ",
        definition: "Nhóm các ngôn ngữ có chung nguồn gốc lịch sử; Việt Nam có 54 dân tộc thuộc 5 ngữ hệ.",
      },
      {
        term: "Đại đoàn kết dân tộc",
        definition: "Truyền thống quý báu và đường lối chiến lược tạo nên sức mạnh trường tồn của dân tộc Việt Nam.",
      },
    ],
    primarySource: {
      quote: "Đồng bào Kinh hay Thổ, Mường hay Mán, Gia Rai hay Ê Đê... đều là con cháu Việt Nam, đều là anh em ruột thịt.",
      source: "Hồ Chí Minh – Thư gửi Đại hội các dân tộc thiểu số miền Nam tại Pleiku (19/4/1946)",
    },
    studyTip:
      "Mẹo của Cô Ra: Nhớ 3 cụm từ vàng về chính sách dân tộc của Việt Nam hiện nay: 'Bình đẳng – Đoàn kết – Tương trợ cùng phát triển'.",
  },
];

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((t) => t.id === topicId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

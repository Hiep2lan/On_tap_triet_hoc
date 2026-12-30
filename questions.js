// Dữ liệu Đề cương Ôn tập Trắc nghiệm Triết học Mác – Lênin (222 câu)
const QUIZ_DATA = {
  "chapters": [
    {
      "id": "ch1",
      "code": "Chương I",
      "title": "Khái luận về triết học và Triết học Mác – Lênin",
      "range": "Câu 1 – 40 (39 câu)",
      "lessons": [
        {
          "id": "ch1_b1",
          "title": "Bài 1",
          "subtitle": "Câu 1 – 20",
          "min": 1,
          "max": 20
        },
        {
          "id": "ch1_b2",
          "title": "Bài 2",
          "subtitle": "Câu 21 – 40",
          "min": 21,
          "max": 40
        }
      ]
    },
    {
      "id": "ch2",
      "code": "Chương II",
      "title": "Chủ nghĩa duy vật biện chứng",
      "range": "Câu 41 – 131 (91 câu)",
      "lessons": [
        {
          "id": "ch2_b1",
          "title": "Bài 1",
          "subtitle": "Câu 41 – 63",
          "min": 41,
          "max": 63
        },
        {
          "id": "ch2_b2",
          "title": "Bài 2",
          "subtitle": "Câu 64 – 86",
          "min": 64,
          "max": 86
        },
        {
          "id": "ch2_b3",
          "title": "Bài 3",
          "subtitle": "Câu 87 – 109",
          "min": 87,
          "max": 109
        },
        {
          "id": "ch2_b4",
          "title": "Bài 4",
          "subtitle": "Câu 110 – 131",
          "min": 110,
          "max": 131
        }
      ]
    },
    {
      "id": "ch3",
      "code": "Chương III",
      "title": "Chủ nghĩa duy vật lịch sử",
      "range": "Câu 132 – 223 (92 câu)",
      "lessons": [
        {
          "id": "ch3_b1",
          "title": "Bài 1",
          "subtitle": "Câu 132 – 154",
          "min": 132,
          "max": 154
        },
        {
          "id": "ch3_b2",
          "title": "Bài 2",
          "subtitle": "Câu 155 – 177",
          "min": 155,
          "max": 177
        },
        {
          "id": "ch3_b3",
          "title": "Bài 3",
          "subtitle": "Câu 178 – 200",
          "min": 178,
          "max": 200
        },
        {
          "id": "ch3_b4",
          "title": "Bài 4",
          "subtitle": "Câu 201 – 223",
          "min": 201,
          "max": 223
        }
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Mặt thứ hai của vấn đề cơ bản của triết học là:",
      "options": [
        "Bản thể luận",
        "Nhận thức luận",
        "Ý thức của con người biểu hiện bằng hành vi",
        "Bản chất của thế giới là nhận thức"
      ],
      "correct": 1
    },
    {
      "id": 2,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Hình thức đầu tiên của chủ nghĩa duy vật là:",
      "options": [
        "Chủ nghĩa duy vật siêu hình",
        "Chủ nghĩa duy vật mông muội",
        "Chủ nghĩa duy vật chất phác",
        "Chủ nghĩa duy vật biện chứng"
      ],
      "correct": 2
    },
    {
      "id": 3,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Trong lịch sử, chủ nghĩa duy vật đã trải qua mấy hình thức phát triển?",
      "options": [
        "Hai",
        "Ba",
        "Bốn",
        "Năm"
      ],
      "correct": 1
    },
    {
      "id": 4,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Triết học Mác - Lênin sử dụng phương pháp luận biện chứng nào?",
      "options": [
        "Biện chứng tự phát",
        "Biện chứng duy tâm",
        "Biện chứng duy vật",
        "Biện chứng siêu hình"
      ],
      "correct": 2
    },
    {
      "id": 5,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Triết học ra đời vào khoảng thời gian nào?",
      "options": [
        "Khoảng thế kỷ VI đến thế kỷ V tr.CN",
        "Khoảng thế kỷ VII đến thế kỷ V tr.CN",
        "Khoảng thế kỷ VIII đến thế kỷ VI tr.CN",
        "Khoảng thế kỷ IV đến thế kỷ VI tr.CN"
      ],
      "correct": 2
    },
    {
      "id": 6,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Theo quan điểm của triết học Mác - Lênin, đối tượng nghiên cứu của triết học là:",
      "options": [
        "Các quan hệ phổ biến và các quy luật chung nhất của xã hội loài người",
        "Các quan hệ phổ biến và các quy luật chung nhất của toàn bộ tự nhiên, xã hội và tư duy",
        "Các quan hệ phổ biến của toàn bộ tự nhiên, xã hội và tư duy",
        "Các quy luật chung nhất của toàn bộ tự nhiên, xã hội và tư duy"
      ],
      "correct": 1
    },
    {
      "id": 7,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Quan niệm \"triết học là khoa học của mọi khoa học\" được nảy sinh trong thời kỳ lịch sử nào?",
      "options": [
        "Thế kỷ XV - XVI",
        "Thế kỷ XV - XVII",
        "Thế kỷ XVI - XVII",
        "Thế kỷ XVI - XVIII"
      ],
      "correct": 1
    },
    {
      "id": 8,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Nguồn gốc lý luận ảnh hưởng trực tiếp đến sự ra đời của triết học Mác là:",
      "options": [
        "Triết học Hegel và Feuerbach",
        "Triết học chính trị Đức",
        "Triết học cổ điển Anh",
        "Triết học tự nhiên"
      ],
      "correct": 0
    },
    {
      "id": 9,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Phép biện chứng thời kỳ Cổ đại là:",
      "options": [
        "Duy tâm",
        "Ngây thơ, chất phác",
        "Duy vật, khoa học",
        "Chủ quan"
      ],
      "correct": 1
    },
    {
      "id": 10,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Phép biện chứng nào đã đẩy lùi được phép biện chứng Cổ đại, nhưng rồi chính nó lại bị phủ định bởi phép biện chứng Mác xít?",
      "options": [
        "Duy tâm",
        "Siêu hình",
        "Siêu hình, thần thoại",
        "Biện chứng duy vật"
      ],
      "correct": 1
    },
    {
      "id": 11,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Thứ tự bộ phận cấu thành chủ nghĩa Mác - Lênin là:",
      "options": [
        "Triết học Mác - Lênin, Kinh tế học chính trị Mác - Lênin và Chủ nghĩa xã hội khoa học",
        "Triết học Mác - Lênin, Kinh tế Mác - Lênin và Chủ nghĩa xã hội khoa học",
        "Triết học Mác - Lênin, Kinh tế học chính trị Mác - Lênin và Chủ nghĩa xã hội",
        "Triết học Mác - Lênin, Kinh tế học Mác - Lênin và Chủ nghĩa xã hội khoa học"
      ],
      "correct": 0
    },
    {
      "id": 12,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Triết học nào quan niệm sự vật là phức hợp của những cảm giác?",
      "options": [
        "Triết học duy vật siêu hình",
        "Triết học duy vật biện chứng",
        "Triết học duy tâm chủ quan",
        "Triết học duy tâm khách quan"
      ],
      "correct": 2
    },
    {
      "id": 13,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Hệ thống triết học nào coi cảm giác là hình ảnh chủ quan của thế giới khách quan?",
      "options": [
        "Triết học duy vật siêu hình",
        "Triết học duy vật biện chứng",
        "Triết học duy tâm chủ quan",
        "Triết học duy tâm khách quan"
      ],
      "correct": 1
    },
    {
      "id": 14,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Quan điểm của các nhà triết học duy vật khi giải quyết vấn đề cơ bản của triết học là:",
      "options": [
        "Vật chất có trước, ý thức có sau và vật chất quyết định ý thức",
        "Ý thức có trước, ý thức quyết định vật chất",
        "Vật chất có trước, ý thức có sau cho dù con người có nhận thức được thế giới hay không",
        "Vật chất có trước, ý thức có sau và ý thức quyết định vật chất"
      ],
      "correct": 0
    },
    {
      "id": 15,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Trình độ phát triển của thế giới quan trong lịch sử triết học là:",
      "options": [
        "Thế giới quan tôn giáo - Thế giới quan huyền thoại - Thế giới quan triết học",
        "Thế giới quan huyền thoại - Thế giới quan triết học - Thế giới quan tôn giáo",
        "Thế giới quan tôn giáo - Thế giới quan triết học - Thế giới quan huyền thoại",
        "Thế giới quan huyền thoại - Thế giới quan tôn giáo - Thế giới quan triết học"
      ],
      "correct": 3
    },
    {
      "id": 16,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Học thuyết triết học nào cho rằng: Ý thức của con người luôn phù hợp với bản thân sự vật, khẳng định con người về nguyên tắc có thể hiểu được bản chất của sự vật?",
      "options": [
        "Bất khả tri luận",
        "Khả tri luận",
        "Phương pháp luận",
        "Nhận thức luận"
      ],
      "correct": 1
    },
    {
      "id": 17,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Nhà triết học nào thế kỷ XVII - XVIII tự coi triết học của mình là một hệ thống nhận thức phổ biến, trong đó những ngành khoa học riêng biệt chỉ là những mắt khâu phụ thuộc vào triết học?",
      "options": [
        "Cantơ",
        "Feuerbach",
        "Hegel",
        "Spinoza"
      ],
      "correct": 2
    },
    {
      "id": 18,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Hạt nhân lý luận của thế giới quan là:",
      "options": [
        "Triết học",
        "Triết học duy vật",
        "Triết học Mác",
        "Triết học duy tâm"
      ],
      "correct": 0
    },
    {
      "id": 19,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Điều kiện lịch sử nào là cơ sở chủ yếu nhất cho sự ra đời triết học Mác?",
      "options": [
        "Những thất bại của giai cấp vô sản Pháp",
        "Thực tiễn cách mạng của giai cấp vô sản",
        "Phong trào rầm rộ của giai cấp vô sản thế giới",
        "Do sự phát triển mạnh mẽ của chủ nghĩa tư bản"
      ],
      "correct": 1
    },
    {
      "id": 20,
      "chapter": "ch1",
      "lesson": "ch1_b1",
      "question": "Phép biện chứng trong triết học của Hegel là:",
      "options": [
        "Duy tâm chủ quan",
        "Duy vật hiện đại",
        "Ngây thơ, chất phác",
        "Duy tâm khách quan"
      ],
      "correct": 3
    },
    {
      "id": 21,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Bước ngoặt cách mạng trong triết học của C.Mác và Ph. Ăngghen là nội dung:",
      "options": [
        "Vận dụng quan điểm duy vật vào nghiên cứu lịch sử",
        "Sáng tạo ra chủ nghĩa duy vật biện chứng",
        "Sáng tạo ra chủ nghĩa duy vật lịch sử",
        "Sáng tạo ra chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử"
      ],
      "correct": 2,
      "note": "Lưu ý đề gốc: Đáp án bảng gốc là C; nhiều đề chuẩn theo giáo trình chọn D. Bạn nên đối chiếu lại với giảng viên bộ môn."
    },
    {
      "id": 22,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Mác - Lênin cùng thực hiện hai chức năng cơ bản là \"chức năng phương pháp luận\" và chức năng:",
      "options": [
        "Nhận thức",
        "Chứng minh thực tiễn",
        "Đấu tranh với giai cấp phản cách mạng",
        "Thế giới quan"
      ],
      "correct": 3
    },
    {
      "id": 23,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Cổ đại ra đời ở cả Phương Đông và Phương Tây trong khoảng thời gian nào?",
      "options": [
        "Từ thế kỷ VII đến thế kỷ V tr.CN",
        "Từ thế kỷ VII đến thế kỷ VI tr.CN",
        "Từ thế kỷ VIII đến thế kỷ V tr.CN",
        "Từ thế kỷ VIII đến thế kỷ VI tr.CN"
      ],
      "correct": 3
    },
    {
      "id": 24,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học ra đời trong thời kỳ nào?",
      "options": [
        "Cổ đại",
        "Trung đại",
        "Cận đại",
        "Hiện đại"
      ],
      "correct": 0
    },
    {
      "id": 25,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Loại hình triết lý đầu tiên mà con người dùng để giải thích thế giới bí ẩn xung quanh là:",
      "options": [
        "Tư duy huyền thoại và tín ngưỡng nguyên thủy",
        "Tư duy huyền thoại và thần thoại",
        "Tư duy tín ngưỡng và nguyên thuỷ",
        "Tư duy tín ngưỡng và thần thoại"
      ],
      "correct": 0
    },
    {
      "id": 26,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Chủ nghĩa duy vật trong lịch sử đã trải qua những hình thức phát triển nào?",
      "options": [
        "Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình và chủ nghĩa duy vật",
        "Chủ nghĩa duy vật siêu hình và chủ nghĩa duy vật Phơ Bách, chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình và chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy vật Trung Quốc, chủ nghĩa duy vật Ấn Độ và chủ nghĩa duy vật Mác - Lênin"
      ],
      "correct": 2
    },
    {
      "id": 27,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Mác - Lênin xác định đối tượng nghiên cứu là những quy luật vận động, phát triển chung nhất của:",
      "options": [
        "Tự nhiên",
        "Xã hội",
        "Tư duy",
        "Tự nhiên, xã hội và tư duy"
      ],
      "correct": 3
    },
    {
      "id": 28,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Mác - Lênin ra đời có sự kế thừa trực tiếp từ thế giới quan duy vật của Feuerbach và:",
      "options": [
        "Phép biện chứng của Hegel",
        "Phép biện chứng duy tâm",
        "Phép biện chứng duy vật",
        "Phép biện chứng trước Mác"
      ],
      "correct": 0
    },
    {
      "id": 29,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Mác - Lênin ra đời có sự kế thừa trực tiếp từ phép biện chứng của Hegel và:",
      "options": [
        "Thế giới quan duy vật của Feuerbach",
        "Thế giới quan duy vật Cổ đại",
        "Thế giới quan duy vật thời kỳ Trung đại",
        "Thế giới quan duy vật trước Mác"
      ],
      "correct": 0
    },
    {
      "id": 30,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Quan điểm chiếm địa vị thống trị trong lịch sử triết học, là:",
      "options": [
        "Nhất nguyên luận",
        "Nhị nguyên luận",
        "Tam nguyên luận",
        "Tứ nguyên luận"
      ],
      "correct": 1,
      "note": "Lưu ý đề gốc: Đáp án bảng gốc là B; giáo trình thường nêu Nhất nguyên luận (A). Bạn nên đối chiếu lại với giảng viên bộ môn."
    },
    {
      "id": 31,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Đại biểu điển hình cho những nhà triết học bất khả tri là:",
      "options": [
        "Can tơ và Hegel",
        "Hegel và Feuerbach",
        "Hium và Cantơ",
        "Hium và Hêghen"
      ],
      "correct": 2
    },
    {
      "id": 32,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Nhà triết học nào thể hiện tham vọng \"khoa học của các khoa học\" trong học thuyết của mình là:",
      "options": [
        "Spinoza",
        "Hốpxơ",
        "Điđơrô",
        "Hegel"
      ],
      "correct": 3
    },
    {
      "id": 33,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Ai là tác giả của bộ \"Tư bản\"?",
      "options": [
        "V.I.Lênin",
        "Ph.Ăngghen",
        "C.Mác",
        "Hegel"
      ],
      "correct": 2
    },
    {
      "id": 34,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Ai đã xuất bản tập II và III của bộ \"Tư bản\" sau khi C.Mác mất?",
      "options": [
        "V.I.Lênin",
        "Ph.Ăngghen",
        "C.Mác",
        "Hegel"
      ],
      "correct": 1
    },
    {
      "id": 35,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "V.I.Lênin đã kế thừa và phát triển quan niệm của chủ nghĩa Mác về vật chất trong tác phẩm nào?",
      "options": [
        "\"Làm gì\"",
        "\"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\"",
        "\"Bút ký triết học\"",
        "\"Ba nguồn gốc và ba bộ phận cấu thành chủ nghĩa Mác\""
      ],
      "correct": 1
    },
    {
      "id": 36,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Để hiểu về điều kiện, tiền đề ra đời của triết học cần căn cứ vào:",
      "options": [
        "Nguồn gốc nhận thức và nguồn gốc xã hội",
        "Nguồn gốc nhận thức",
        "Nguồn gốc xã hội",
        "Nguồn gốc tự nhiên và nguồn gốc xã hội"
      ],
      "correct": 0
    },
    {
      "id": 38,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Triết học Hy Lạp cổ đại sử dụng thuật ngữ nào để mô tả sự truy tìm bản chất của con người, xã hội, vũ trụ và tư tưởng?",
      "options": [
        "Philosophia",
        "Trí",
        "Thông thái",
        "Dar'sana"
      ],
      "correct": 0
    },
    {
      "id": 39,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "V.I.Lênin đã khẳng định sự kế thừa và phát triển những tư tưởng biện chứng trong triết học của G.W.Ph.Hêghen (Hegel) qua tác phẩm nào?",
      "options": [
        "\"Làm gì\"",
        "\"Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán\"",
        "\"Bút ký triết học\"",
        "\"Ba nguồn gốc và ba bộ phận cấu thành chủ nghĩa Mác\""
      ],
      "correct": 2
    },
    {
      "id": 40,
      "chapter": "ch1",
      "lesson": "ch1_b2",
      "question": "Khẳng định nào sau đây là đúng?",
      "options": [
        "Phép biện chứng của Hegel là phép biện chứng duy vật",
        "Phép biện chứng của Hegel là phép biện chứng tự phát",
        "Phép biện chứng của Hegel là phép biện chứng duy tâm khách quan",
        "Phép biện chứng của Hegel là phép biện chứng tiên nghiệm chủ quan"
      ],
      "correct": 2
    },
    {
      "id": 41,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Nhà triết học nào cho nguyên tử và khoảng không là thực thể đầu tiên của thế giới và đó là lập trường triết học nào?",
      "options": [
        "Đê-mô-rít, chủ nghĩa duy vật tự phát.",
        "Hê-ra-clít, - chủ nghĩa duy vật tự phát",
        "Đê-mô-crít, chủ nghĩa duy tâm khách quan.",
        "A-ri-xtốt, - chủ nghĩa duy vật tự phát."
      ],
      "correct": 0
    },
    {
      "id": 42,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Điểm chung trong quan niệm về vật chất của các nhà triết học duy vật thời kỳ cổ đại là:",
      "options": [
        "Đồng nhất vật chất với những dạng tồn tại cụ thể",
        "Đồng nhất vật chất với điện tử",
        "Đồng nhất vật chất với khối lượng"
      ],
      "correct": 0
    },
    {
      "id": 43,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, tồn tại khách quan là:",
      "options": [
        "Tồn tại bên ngoài con người, độc lập với ý thức con người",
        "Sản phẩm của tư duy con người",
        "Tồn tại không thể nhận thức được",
        "Tồn tại phụ thuộc vào ý thức"
      ],
      "correct": 0
    },
    {
      "id": 44,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, thuộc tính cơ bản, phổ biến nhất của mọi dạng vật chất là:",
      "options": [
        "Tồn tại",
        "Tồn tại chủ quan",
        "Tồn tại khách quan",
        "Vừa tồn tại khách quan, vừa tồn tại chủ quan"
      ],
      "correct": 2
    },
    {
      "id": 45,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, thế giới thống nhất ở:",
      "options": [
        "Tính chủ quan",
        "Sự tồn tại",
        "Tính vật chất",
        "Tính phổ biến"
      ],
      "correct": 2
    },
    {
      "id": 46,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Đặc điểm chung của quan niệm duy vật về vật chất ở thời kỳ cổ đại là gì?",
      "options": [
        "Đồng nhất vật chất nói chung với nguyên tử.",
        "Đồng nhất vật chất nói chung với một dạng cụ thể hữu hình, cảm tính của vật chất.",
        "Đồng nhất vật chất với khối lượng.",
        "Đồng nhất vật chất với ý thức."
      ],
      "correct": 1
    },
    {
      "id": 47,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Điền từ đúng nhất vào chỗ trống: Theo chủ nghĩa duy vật biện chứng, vận động là thuộc tính.... của vật chất.",
      "options": [
        "riêng",
        "cố hữu",
        "đặc thù",
        "phổ biến"
      ],
      "correct": 1
    },
    {
      "id": 48,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Chọn phương án đúng nhất: Theo chủ nghĩa duy vật biện chứng, nguồn gốc của ý thức là...",
      "options": [
        "nguồn gốc tự nhiên và nguồn gốc nhận thức",
        "nguồn gốc tự nhiên và nguồn gốc xã hội",
        "nguồn gốc xã hội và nguồn gốc kinh tế",
        "nguồn gốc kinh tế và nguồn gốc văn hóa"
      ],
      "correct": 1
    },
    {
      "id": 49,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Quan điểm nào cho rằng, \"Óc tiết ra ý thức như gan tiết ra mật\"?",
      "options": [
        "Chủ nghĩa duy vật tầm thường",
        "Chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy tâm chủ quan"
      ],
      "correct": 0
    },
    {
      "id": 50,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, phản ánh là thuộc tính:",
      "options": [
        "Riêng có ở con người",
        "Chỉ có ở các cơ thể sống",
        "Riêng có ở vật chất vô cơ",
        "Phổ biến ở mọi tổ chức vật chất"
      ],
      "correct": 3
    },
    {
      "id": 51,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng: Các yếu tố cơ bản, trực tiếp tạo thành nguồn gốc xã hội của ý thức là:",
      "options": [
        "Lao động và ngôn ngữ",
        "Kinh tế và văn hóa",
        "Lao động trí óc và lao động chân tay",
        "Tri thức và ý chí"
      ],
      "correct": 0
    },
    {
      "id": 52,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Quan điểm nào cho rằng, ý thức là bản thể đầu tiên, tồn tại vĩnh viễn, là nguyên nhân sinh thành, chi phối sự tồn tại, biến đổi của toàn bộ thế giới vật chất...",
      "options": [
        "chủ nghĩa duy vật siêu hình",
        "chủ nghĩa duy vật biện chứng",
        "chủ nghĩa duy tâm",
        "chủ nghĩa hoài nghi"
      ],
      "correct": 2
    },
    {
      "id": 53,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, yếu tố nào đóng vai trò là nguồn gốc cơ bản, trực tiếp và quan trọng nhất quyết định sự ra đời và phát triển của ý thức?",
      "options": [
        "Mối quan hệ giữa con người với thế giới khách quan",
        "Bộ não người",
        "Lao động",
        "Ngôn ngữ"
      ],
      "correct": 2
    },
    {
      "id": 54,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Quan điểm nào cho rằng, ý thức là hình ảnh chủ quan của thế giới khách quan?",
      "options": [
        "Chủ nghĩa duy vật siêu hình",
        "Chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy vật chất phác"
      ],
      "correct": 1
    },
    {
      "id": 55,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, sự tác động trở lại của ý thức đối với vật chất được thực hiện thông qua:",
      "options": [
        "Suy nghĩ của con người",
        "Hoạt động nhận thức của con người",
        "Hoạt động thực tiễn của con người",
        "Hoạt động tinh thần"
      ],
      "correct": 2
    },
    {
      "id": 56,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo V.I.Lênin những phát minh của khoa học tự nhiên cuối thế kỷ XIX đầu thế kỷ XX đã làm tiêu tan cái gì?",
      "options": [
        "Tiêu tan vật chất nói chung.",
        "Tiêu tan dạng tồn tại cụ thể của vật chất.",
        "Tiêu tan giới hạn hiểu biết trước đây về vật chất, quan điểm siêu hình về vật chất.",
        "Ý thức tiêu tan"
      ],
      "correct": 2
    },
    {
      "id": 57,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Định nghĩa về vật chất của Lênin được nêu trong tác phẩm nào?",
      "options": [
        "Biện chứng của tự nhiên",
        "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán.",
        "Bút ký triết học",
        "Nhà nước và cách mạng."
      ],
      "correct": 1
    },
    {
      "id": 58,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Đâu là quan niệm về vật chất của triết học Mác - Lênin?",
      "options": [
        "Đồng nhất vật chất nói chung với một dạng cụ thể của vật chất.",
        "Không đồng nhất vật chất nói chung với dạng cụ thể của vật chất.",
        "Coi có vật chất chung tồn tại tách rời các dạng cụ thể của vật chất.",
        "Vật chất là nguyên tử"
      ],
      "correct": 1
    },
    {
      "id": 59,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Chọn phương án đúng nhất: Thêm cụm từ thích hợp vào câu sau để được định nghĩa về vật chất của Lênin: Vật chất là ......(1) dùng để chỉ .......(2).. được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác.",
      "options": [
        "1- Vật thể, 2- hoạt động",
        "1- Phạm trù triết học, 2- Thực tại khách quan.",
        "1- Phạm trù triết học, 2- Một vật thể",
        "1- Phạm trù triết học, 2- Nguyên tử"
      ],
      "correct": 1
    },
    {
      "id": 60,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo V.I. Lênin, ngoài thuộc tính tồn tại khách quan thì vật chất dưới những dạng tồn tại cụ thể của nó là cái có thể...",
      "options": [
        "Tồn tại trong cảm giác của con người",
        "Gây nên cảm giác ở con người",
        "Tồn tại độc lập với cảm giác của con người",
        "Tồn tại trong ý thức của con người"
      ],
      "correct": 1,
      "note": "Ghi chú: Câu này chưa được đánh dấu đáp án trong bản gốc, đã bổ sung đáp án chuẩn theo định nghĩa giáo trình và các câu trùng khớp trong đề."
    },
    {
      "id": 61,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Quan điểm sau đây thuộc trường phái triết học nào: cái gì cảm giác được là vật chất.",
      "options": [
        "Chủ nghĩa duy vật siêu hình.",
        "Chủ nghĩa duy vật biện chứng.",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy tâm chủ quan."
      ],
      "correct": 3
    },
    {
      "id": 62,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, một trong những biểu hiện tính năng động, sáng tạo của phản ánh ý thức là...",
      "options": [
        "Hình ảnh vật lý",
        "Là một hiện tượng xã hội",
        "Tạo ra những ý tưởng, giả thuyết, huyền thoại",
        "Sinh ra được vật chất"
      ],
      "correct": 2
    },
    {
      "id": 63,
      "chapter": "ch2",
      "lesson": "ch2_b1",
      "question": "Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức là...",
      "options": [
        "Sản phẩm của mọi dạng vật chất",
        "Một dạng vật chất đặc biệt",
        "Sự phản ánh của các lực lượng siêu tự nhiên",
        "Sự phản ánh năng động, sáng tạo thế giới khách quan vào bộ óc con người"
      ],
      "correct": 3
    },
    {
      "id": 64,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Hạn chế của chủ nghĩa duy vật chất phác là:",
      "options": [
        "Xem xét thế giới trong trạng thái biệt lập và tĩnh tại",
        "Xem xét thế giới trong mối liên hệ phổ biến và phát triển",
        "Không dựa trên cơ sở khoa học",
        "Dựa trên thành tựu của khoa học"
      ],
      "correct": 2
    },
    {
      "id": 65,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Hạn chế của chủ nghĩa duy vật siêu hình là:",
      "options": [
        "Xem xét thế giới trong trạng thái biệt lập và tĩnh tại",
        "Xem xét thế giới trong mối liên hệ phổ biến và phát triển",
        "Dựa trên cơ sở khoa học thực nghiệm",
        "Nguồn gốc của sự phát triển là ở bên trong sự vật"
      ],
      "correct": 0
    },
    {
      "id": 66,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chọn phương án đúng nhất: Theo C.Mác, ý thức \"chẳng qua chỉ là... được đem chuyển vào trong đầu óc con người và được cải biến đi trong đó.\"",
      "options": [
        "Vật chất",
        "Bộ não người",
        "Hình ảnh",
        "Vật thể"
      ],
      "correct": 0
    },
    {
      "id": 67,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, vận động và đứng im có mối quan hệ như thế nào?",
      "options": [
        "Vận động không bao hàm đứng im",
        "Vận động và đứng im là đồng nhất",
        "Đứng im bao hàm vận động",
        "Đứng im là trạng thái đặc biệt của vận động"
      ],
      "correct": 3
    },
    {
      "id": 68,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, phương thức tồn tại của vật chất là...",
      "options": [
        "Vận động",
        "Thời gian",
        "Không gian",
        "Không gian và thời gian"
      ],
      "correct": 0
    },
    {
      "id": 69,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Đâu là quan niệm của chủ nghĩa duy vật biện chứng về vận động.",
      "options": [
        "Có vật chất không vận động.",
        "Có vận động thuần tuý ngoài vật chất.",
        "Không có vận động thuần tuý ngoài vật chất.",
        "Vận động phụ thuộc vào cảm giác của con người"
      ],
      "correct": 2
    },
    {
      "id": 70,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Đâu là quan điểm của chủ nghĩa duy vật biện chứng về vận động?",
      "options": [
        "Vận động là sự tự thân vận động của vật chất, không được sáng tạo ra và không mất đi.",
        "Vận động là sự đẩy và hút của vật thể.",
        "Vận động được sáng tạo ra và có thể mất đi.",
        "Vận động phụ thuộc vào cảm giác của con người"
      ],
      "correct": 0
    },
    {
      "id": 71,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, mọi dạng cụ thể của vật chất đều tồn tại ở một vị trí nhất định, có quảng tính và tồn tại trong các mối tương quan nhất định với những dạng vật chất khác. Hình thức tồn tại đó gọi là:",
      "options": [
        "Vận động",
        "Không gian",
        "Đứng im",
        "Thời gian"
      ],
      "correct": 1
    },
    {
      "id": 72,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, thế giới thống nhất ở:",
      "options": [
        "Tính chủ quan",
        "Sự tồn tại",
        "Tính vật chất",
        "Tính phổ biến"
      ],
      "correct": 2
    },
    {
      "id": 73,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, yếu tố nào đóng vai trò là nguồn gốc cơ bản, trực tiếp và quan trọng nhất quyết định sự ra đời và phát triển của ý thức?",
      "options": [
        "Mối quan hệ giữa con người với thế giới khách quan",
        "Bộ não người",
        "Lao động",
        "Ngôn ngữ"
      ],
      "correct": 2
    },
    {
      "id": 74,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Trường phái triết học nào coi ý thức là hình ảnh chủ quan của thế giới khách quan?",
      "options": [
        "Chủ nghĩa duy vật biện chứng",
        "Chủ nghĩa duy tâm chủ quan",
        "Chủ nghĩa duy tâm khách quan",
        "Chủ nghĩa duy vật siêu hình"
      ],
      "correct": 0
    },
    {
      "id": 75,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Nhận định nào sau đây là SAI?",
      "options": [
        "Vật chất không chỉ có một dạng tồn tại là vật thể",
        "Vật thể không phải là vật chất",
        "Vật thể là dạng tồn tại cụ thể của vật chất",
        "Vật chất tồn tại thông qua những dạng cụ thể của nó"
      ],
      "correct": 1
    },
    {
      "id": 76,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chọn phương án đúng nhất: Theo chủ nghĩa duy vật biện chứng, đứng im là:",
      "options": [
        "Tuyệt đối",
        "Tương đối",
        "Vừa tuyệt đối, vừa tương đối",
        "Ý muốn của con người"
      ],
      "correct": 1
    },
    {
      "id": 77,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, ngôn ngữ là:",
      "options": [
        "Cái vỏ vật chất của tư duy",
        "Nội dung của ý thức",
        "Cơ quan vật chất sản sinh ra ý thức",
        "Do Thượng Đế ban cho con người"
      ],
      "correct": 0
    },
    {
      "id": 78,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chọn phương án đúng nhất: Từ quan điểm của chủ nghĩa duy vật biện chứng về mối quan hệ giữa vật chất và ý thức, trong mọi hoạt động nhận thức và thực tiễn cần phải:",
      "options": [
        "Phát huy tính năng động chủ quan",
        "Có quan điểm toàn diện",
        "Có quan điểm lịch sử - cụ thể",
        "Xuất phát từ thực tế khách quan, đồng thời phát huy tính năng động chủ quan"
      ],
      "correct": 3
    },
    {
      "id": 79,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chủ nghĩa duy vật chất phác có ưu điểm:",
      "options": [
        "Lấy bản thân giới tự nhiên để giải thích sự hình thành của giới tự nhiên",
        "Quy vật chất về một số dạng tồn tại cụ thể",
        "Quan điểm về giới tự nhiên dựa trên sự trực quan hoặc phỏng đoán",
        "Lấy ý thức quyết định vật chất"
      ],
      "correct": 0
    },
    {
      "id": 80,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo chủ nghĩa duy vật biện chứng, yếu tố tiên quyết về mặt xã hội cho sự hình thành ý thức là:",
      "options": [
        "Lao động",
        "Quan hệ xã hội",
        "Ngôn ngữ",
        "Tất cả các đáp án đều đúng"
      ],
      "correct": 0
    },
    {
      "id": 81,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo phép biện chứng duy vật, mối liên hệ phổ biến:",
      "options": [
        "Chỉ có trong lĩnh vực tự nhiên",
        "Chỉ có trong lĩnh vực xã hội",
        "Chỉ có trong lĩnh vực tư duy",
        "Có trong tự nhiên, trong xã hội và cả trong tư duy"
      ],
      "correct": 3
    },
    {
      "id": 82,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chọn phương án đúng nhất: Theo phép biện chứng duy vật:",
      "options": [
        "Phủ định biện chứng là sự phủ định cần có sự can thiệp của con người",
        "Phủ định biện chứng là sự tự phủ định, phủ định tạo tiền đề cho cái mới ra đời, cho sự phát triển tiếp theo của sự vật, hiện tượng",
        "Phủ định biện chứng mang tính khách quan vì đó là sự phủ định của bản thân sự vật và phương thức phủ định phụ thuộc vào ý muốn của con người",
        "Phủ định biện chứng chỉ diễn ra trong xã hội, còn trong tự nhiên và trong tư duy của con người không có phủ định"
      ],
      "correct": 1
    },
    {
      "id": 83,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo V.I. Lênin: Sự phát triển là một cuộc \"...\" giữa các mặt đối lập.",
      "options": [
        "Thống nhất",
        "Đấu tranh",
        "Thủ tiêu",
        "Điều hòa"
      ],
      "correct": 1
    },
    {
      "id": 84,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Phạm trù nào dùng để chỉ một sự vật, một hiện tượng nhất định?",
      "options": [
        "Cái đơn nhất",
        "Cái đặc thù",
        "Cái riêng",
        "Cái chung"
      ],
      "correct": 2
    },
    {
      "id": 85,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Chọn phương án đúng nhất: Sự đối lập giữa chủ nghĩa duy vật và chủ nghĩa duy tâm thể hiện rõ nhất khi:",
      "options": [
        "Giải quyết mặt thứ nhất vấn đề cơ bản của triết học",
        "Giải quyết mặt thứ hai vấn đề cơ bản của triết học",
        "Giải quyết cả hai mặt vấn đề cơ bản của triết học"
      ],
      "correct": 0
    },
    {
      "id": 86,
      "chapter": "ch2",
      "lesson": "ch2_b2",
      "question": "Theo phép biện chứng duy vật, mỗi sự vật, hiện tượng:",
      "options": [
        "Chỉ có một loại lượng và một loại chất",
        "Có nhiều loại lượng và một loại chất",
        "Có một loại lượng và nhiều loại chất",
        "Có nhiều loại lượng và nhiều loại chất"
      ],
      "correct": 2,
      "note": "Lưu ý đề gốc: Đáp án bảng gốc là C; giáo trình chuẩn thường nêu có nhiều loại lượng và nhiều loại chất (D). Bạn nên đối chiếu lại với giảng viên bộ môn."
    },
    {
      "id": 87,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Quy luật nào được V.I. Lênin gọi là hạt nhân của phép biện chứng duy vật?",
      "options": [
        "Quy luật chuyển hóa từ những sự thay đổi về lượng thành những thay đổi về chất và ngược lại",
        "Quy luật thống nhất và đấu tranh giữa các mặt đối lập",
        "Quy luật phủ định của phủ định",
        "Quy luật đấu tranh giai cấp"
      ],
      "correct": 1
    },
    {
      "id": 88,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật: \"Kết quả dùng để chỉ những... xuất hiện do sự tác động giữa các mặt, các yếu tố trong một sự vật, hiện tượng hoặc giữa các sự vật, hiện tượng.",
      "options": [
        "Biến động",
        "Biến đổi",
        "Biến thiên",
        "Biến cố"
      ],
      "correct": 1
    },
    {
      "id": 89,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật: Một nguyên nhân trong những điều kiện nhất định có thể:",
      "options": [
        "Luôn sinh ra một kết quả",
        "Luôn sinh ra nhiều kết quả",
        "Sinh ra một hoặc nhiều kết quả"
      ],
      "correct": 2
    },
    {
      "id": 90,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Quy luật nào của phép biện chứng duy vật làm rõ phương thức/cách thức chung của mọi sự vận động, phát triển trong tự nhiên, xã hội và tư duy?",
      "options": [
        "Quy luật thống nhất và đấu tranh giữa các mặt đối lập",
        "Quy luật chuyển hóa từ những sự thay đổi về lượng thành những thay đổi về chất và ngược lại",
        "Quy luật phủ định của phủ định",
        "Quy luật chọn lọc tự nhiên"
      ],
      "correct": 1
    },
    {
      "id": 91,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống: ........ là phạm trù dùng để chỉ sự biểu hiện ra bên ngoài của những mặt, những mối liên hệ của sự vật, hiện tượng trong những điều kiện xác định.",
      "options": [
        "Bản chất",
        "Ngẫu nhiên",
        "Tất nhiên",
        "Hiện tượng"
      ],
      "correct": 3
    },
    {
      "id": 92,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống: ........... là phạm trù dùng để chỉ cái chưa xuất hiện, chưa tồn tại trong thực tế nhưng sẽ xuất hiện và tồn tại thực sự khi có các điều kiện tương ứng.",
      "options": [
        "Tất nhiên",
        "Hiện thực",
        "Ngẫu nhiên",
        "Khả năng"
      ],
      "correct": 3
    },
    {
      "id": 93,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống:........ là phạm trù dùng để chỉ những cái đang tồn tại trong thực tế.",
      "options": [
        "Tất nhiên",
        "Hiện thực",
        "Thực tại",
        "Hiện thực khách quan"
      ],
      "correct": 1
    },
    {
      "id": 94,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Khái niệm chất dùng để chỉ tính quy định khách quan vốn có của sự vật, hiện tượng, là sự thống nhất hữu cơ các ... cấu thành nó, phân biệt nó với sự vật, hiện tượng.",
      "options": [
        "Thuộc tính",
        "Đặc tính",
        "Tính chất",
        "Sự vật"
      ],
      "correct": 0
    },
    {
      "id": 95,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật, các phạm trù được hình thành...",
      "options": [
        "Trong ý thức của con người",
        "Bên ngoài, độc lập với ý thức của con người",
        "Trong quá trình hoạt động nhận thức và thực tiễn của con người",
        "Từ ý muốn của Thượng Đế"
      ],
      "correct": 2
    },
    {
      "id": 96,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Khái niệm nào dùng để chỉ tính quy định khách quan vốn có của sự vật, hiện tượng về các phương diện: số lượng các yếu tố cấu thành, quy mô của sự tồn tại, tốc độ của quá trình vận động, phát triển của sự vật, hiện tượng?",
      "options": [
        "Mối liên hệ",
        "Vận động",
        "Lượng",
        "Chất"
      ],
      "correct": 2
    },
    {
      "id": 97,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Chọn phương án đúng nhất: Theo phép biện chứng duy vật, các sự vật, hiện tượng vận động, phát triển bằng cách:",
      "options": [
        "Chỉ cần thay đổi về lượng",
        "Chỉ cần thay đổi về chất",
        "Thay đổi về lượng đến điểm nút tất yếu dẫn đến sự chuyển hóa về chất",
        "Thống nhất của các mặt đối lập"
      ],
      "correct": 2
    },
    {
      "id": 98,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật, cái... chỉ tồn tại trong mối liên hệ với cái...",
      "options": [
        "Chung/Riêng",
        "Riêng/Chung",
        "Chung/Đơn nhất",
        "Đơn nhất/Riêng"
      ],
      "correct": 1
    },
    {
      "id": 99,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Khái niệm dùng để chỉ sự thay đổi về lượng đến một giới hạn nhất định sẽ tất yếu dẫn đến những thay đổi về chất được gọi là:",
      "options": [
        "Độ",
        "Điểm nút",
        "Bước nhảy",
        "Lượng"
      ],
      "correct": 1
    },
    {
      "id": 100,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống: Điểm nút là......... mà tại đó sự thay đổi về lượng đã đủ để dẫn tới sự thay đổi về chất của sự vật, hiện tượng, thời điểm mà tại đó bắt đầu xảy ra bước nhảy.",
      "options": [
        "giới hạn",
        "khoảng giới hạn",
        "điểm",
        "điểm giới hạn"
      ],
      "correct": 3
    },
    {
      "id": 101,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống: ........ là khái niệm dùng để chỉ những chuyển hóa về chất của sự vật, hiện tượng do những sự thay đổi về lượng trước đó gây ra.",
      "options": [
        "Vận động",
        "Phát triển",
        "Bước nhảy",
        "Điểm nút"
      ],
      "correct": 2
    },
    {
      "id": 102,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật, cái... và cái... có thể chuyển hóa cho nhau trong quá trình phát triển của sự vật, hiện tượng.",
      "options": [
        "Chung/Riêng",
        "Riêng/Chung",
        "Chung/Đơn nhất",
        "Đơn nhất/Riêng"
      ],
      "correct": 2
    },
    {
      "id": 103,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo phép biện chứng duy vật, cái riêng tồn tại:",
      "options": [
        "Trong mối liên hệ với cái chung",
        "Bên ngoài, độc lập với cái chung",
        "Trong cái chung",
        "Bên cạnh cái chung"
      ],
      "correct": 0
    },
    {
      "id": 104,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Theo nguyên lý về mối liên hệ phổ biến, mối liên hệ có mấy tính chất?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "correct": 1
    },
    {
      "id": 105,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Trong hoạt động nhận thức và thực tiễn, nếu không tích lũy về lượng để biến đổi về chất sẽ mắc phải sai lầm...",
      "options": [
        "tư tưởng nôn nóng, đốt cháy giai đoạn",
        "bảo thủ, trì trệ, ngại khó",
        "giáo điều, dập khuôn, máy móc",
        "kinh nghiệm chủ nghĩa"
      ],
      "correct": 0
    },
    {
      "id": 106,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Trong các hình thức của thực tiễn, hình thức nào giữ vai trò quan trọng nhất?",
      "options": [
        "Hoạt động sản xuất vật chất",
        "Hoạt động chính trị - xã hội",
        "Hoạt động thực nghiệm khoa học",
        "Hoạt động nghiên cứu khoa học"
      ],
      "correct": 0
    },
    {
      "id": 107,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Trong các hình thức sau đây, đâu là hình thức cơ bản của thực tiễn?",
      "options": [
        "Nghiên cứu khoa học",
        "Sản xuất vật chất",
        "Sáng tạo nghệ thuật",
        "Tâm lý, tình cảm"
      ],
      "correct": 1
    },
    {
      "id": 108,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống: ......... là sự tác động qua lại giữa các mặt, các khuynh hướng đối lập nằm trong chính mỗi sự vật, hiện tượng; có vai trò quy định trực tiếp quá trình vận động và phát triển của sự vật, hiện tượng.",
      "options": [
        "Mâu thuẫn chủ yếu",
        "Mâu thuẫn cơ bản",
        "Mâu thuẫn đối kháng",
        "Mâu thuẫn bên trong"
      ],
      "correct": 3
    },
    {
      "id": 109,
      "chapter": "ch2",
      "lesson": "ch2_b3",
      "question": "Điền vào chỗ trống:......... xuất hiện trong mối liên hệ giữa các sự vật, hiện tượng với nhau; tuy cũng ảnh hưởng đến sự tồn tại và phát triển của chúng nhưng phải thông qua mâu thuẫn bên trong mới phát huy tác dụng.",
      "options": [
        "Mâu thuẫn thứ yếu",
        "Mâu thuẫn không cơ bản",
        "Mâu thuẫn bên ngoài",
        "Mâu thuẫn không đối kháng"
      ],
      "correct": 2
    },
    {
      "id": 110,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Điền vào chỗ trống: ......... là mâu thuẫn giữa các giai cấp, tập đoàn người, lực lượng, xu hướng xã hội có lợi ích cơ bản đối lập nhau và không thể điều hòa được.",
      "options": [
        "Mâu thuẫn chủ yếu",
        "Mâu thuẫn cơ bản",
        "Mâu thuẫn bên trong",
        "Mâu thuẫn đối kháng"
      ],
      "correct": 3
    },
    {
      "id": 111,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Lựa chọn câu đúng nhất theo quan điểm DVBC:",
      "options": [
        "Phát triển là sự thay đổi thuần tuý về mặt số lượng hay khối lượng của sự vật hiện tượng",
        "Phát triển là sự thay đổi về vị trí của sự vật hiện tượng trong không gian, thời gian",
        "Phát triển không chỉ là sự thay đổi về lượng mà nó còn là sự thay đổi về chất của sự vật hiện tượng",
        "Phát triển chỉ có sự thay đổi về lượng"
      ],
      "correct": 2
    },
    {
      "id": 112,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Một sinh viên quan niệm: Vì nhà nghèo, cha mẹ đã phải nỗ lực chu cấp cho đi học đại học nên mình phải cố gắng rèn luyện, học giỏi, ra trường tìm được việc làm với mức thu nhập cao. Vận dụng cặp phạm trù nào của phép biện chứng duy vật để giải thích quan niệm trên?",
      "options": [
        "Cái riêng - cái chung",
        "Nguyên nhân - kết quả",
        "Bản chất - hiện tượng",
        "Tất nhiên - ngẫu nhiên"
      ],
      "correct": 1
    },
    {
      "id": 113,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Chọn phương án SAI: Phủ định biện chứng là sự phủ định...",
      "options": [
        "Có tính chất kế thừa",
        "Chấm dứt hoàn toàn quá trình phát triển",
        "Có tính tự thân",
        "Có tính khách quan, phổ biến"
      ],
      "correct": 1
    },
    {
      "id": 114,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Mối liên hệ của các sự vật hiện tượng là gì? Xác định câu trả lời đúng nhất.",
      "options": [
        "Là sự tác động lẫn nhau, chi phối, chuyển hoá lẫn nhau một cách khách quan, phổ biến, nhiều vẻ giữa các mặt, quá trình của sự vật, hiện tượng hoặc giữa các sự vật, hiện tượng",
        "Là sự thừa nhận rằng giữa các mặt của sự vật, hiện tượng và giữa các sự vật với nhau trong thực tế khách quan không có mối liên hệ nào cả",
        "Là sự tác động lẫn nhau, có tính khách quan, phổ biến, nhiều vẻ, không thể chuyển hoá cho nhau",
        "Là chỉ sự tác động của các yếu tố bên ngoài"
      ],
      "correct": 0
    },
    {
      "id": 115,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Chọn câu trả lời đúng: Chất của sự vật là:",
      "options": [
        "Những yếu tố tạo nên sự vật",
        "Thuộc tính không cơ bản",
        "Một thuộc tính duy nhất của sự vật",
        "Sự thống nhất hữu cơ của các thuộc tính"
      ],
      "correct": 3
    },
    {
      "id": 116,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Ph.Ăngghen viết: \"[...] là điều kiện cơ bản đầu tiên của toàn bộ đời sống loài người, và như thế đến một mức mà trên một ý nghĩa nào đó, chúng ta phải nói: [...] đã sáng tạo ra bản thân con người\". Hãy điền một từ vào chỗ trống để hoàn thiện câu trên.",
      "options": [
        "Lao động",
        "Vật chất",
        "Tự nhiên",
        "Sản xuất"
      ],
      "correct": 0
    },
    {
      "id": 117,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Trong \"Bút ký triết học\", V.I.Lênin viết: \"Nhận thức là sự tiến gần mãi mãi và vô tận của [.....] đến khách thể\". Hãy điền vào chỗ trống để hoàn thiện câu trên.",
      "options": [
        "Chủ thể",
        "Ý thức",
        "Tư duy",
        "Nhận thức"
      ],
      "correct": 0,
      "note": "Lưu ý đề gốc: Đáp án bảng gốc là A; trích dẫn chuẩn trong 'Bút ký triết học' là 'tư duy' (C). Bạn nên đối chiếu lại với giảng viên bộ môn."
    },
    {
      "id": 118,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Triết học Mác-Lênin cho rằng, thực tiễn là toàn bộ [...] có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo thế giới khách quan. Hãy điền vào chỗ trống để hoàn thiện quan điểm trên.",
      "options": [
        "Hoạt động vật chất và tinh thần",
        "Hoạt động vật chất",
        "Hoạt động tinh thần",
        "Mọi hoạt động"
      ],
      "correct": 1
    },
    {
      "id": 119,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Theo quan niệm của triết học Mác - Lênin, thực tiễn là:",
      "options": [
        "Toàn bộ hoạt động vật chất có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo thế giới khách quan",
        "Toàn bộ hoạt động tinh thần có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo thế giới khách quan",
        "Toàn bộ hoạt động vật chất và tinh thần có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo thế giới khách quan",
        "Thực tế"
      ],
      "correct": 0
    },
    {
      "id": 120,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Theo quan niệm của triết học Mác - Lênin, bản chất của nhận thức là:",
      "options": [
        "Sự phản ánh thế giới khách quan vào đầu óc của con người",
        "Sự phản ánh chủ động, tích cực, sáng tạo của chủ thể trước khách thể",
        "Sự tiến gần của tư duy đến khách thể",
        "Sự hồi tưởng của \"ý niệm tuyệt đối\""
      ],
      "correct": 1
    },
    {
      "id": 121,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Hình thức nào là hình thức đầu tiên của giai đoạn trực quan sinh động?",
      "options": [
        "Khái niệm",
        "Biểu tượng",
        "Cảm giác",
        "Tri giác"
      ],
      "correct": 2
    },
    {
      "id": 122,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Hình thức nào của tư duy trừu tượng là hình thức liên kết các khái niệm?",
      "options": [
        "Khái niệm",
        "Biểu tượng",
        "Cảm giác",
        "Phán đoán"
      ],
      "correct": 3
    },
    {
      "id": 123,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Hình thức nào là hình thức đầu tiên của giai đoạn tư duy trừu tượng?",
      "options": [
        "Khái niệm",
        "Biểu tượng",
        "Cảm giác",
        "Suy lý"
      ],
      "correct": 0
    },
    {
      "id": 124,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Xác định quan niệm sai về thực tiễn:",
      "options": [
        "Thực tiễn là nguồn gốc của nhận thức và qua thực tiễn bộc lộ thuộc tính bản chất của đối tượng",
        "Thực tiễn là động lực của nhận thức, nó đòi hỏi tư duy con người phải giải đáp những vấn đề đặt ra",
        "Thực tiễn là hoạt động vật chất và tinh thần của con người",
        "Thực tiễn là tiêu chuẩn của chân lý"
      ],
      "correct": 2
    },
    {
      "id": 125,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Chọn câu trả lời đúng nhất. Chân lý là:",
      "options": [
        "Tri thức đúng",
        "Tri thức phù hợp với thực tế",
        "Tri thức phù hợp với hiện thực",
        "Tri thức phù hợp với hiện thực và được thực tiễn kiểm nghiệm"
      ],
      "correct": 3
    },
    {
      "id": 126,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Chọn câu trả lời đúng: Trong các hình thức cơ bản của hoạt động thực tiễn, hình thức nào là quan trọng nhất?",
      "options": [
        "Sản xuất vật chất",
        "Chính trị - xã hội",
        "Thực nghiệm khoa học",
        "Cả A, B, C"
      ],
      "correct": 0
    },
    {
      "id": 127,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Điền vào chỗ trống: .... là kết quả của sự tác động trực tiếp của sự vật đồng thời lên nhiều giác quan của con người.",
      "options": [
        "Cảm giác",
        "Tri giác",
        "Biểu tượng",
        "Khái niệm"
      ],
      "correct": 1
    },
    {
      "id": 128,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Điền vào chỗ trống: .... phản ánh khái quát một hoặc một số thuộc tính chung có tính bản chất nào đó của một nhóm sự vật, hiện tượng được biểu thị bằng một từ hoặc một cụm từ.",
      "options": [
        "Biểu tượng",
        "Khái niệm",
        "Phán đoán",
        "Suy lý"
      ],
      "correct": 1
    },
    {
      "id": 129,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Quy luật phủ định của phủ định chỉ ra:",
      "options": [
        "Phương thức chung của mọi quá trình vận động và phát triển",
        "Nguồn gốc, động lực cơ bản của mọi quá trình vận động và phát triển",
        "Khuynh hướng cơ bản của mọi quá trình vận động và phát triển",
        "Tất cả các phương án đều sai"
      ],
      "correct": 2
    },
    {
      "id": 130,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Tục ngữ Việt Nam có câu: \"Năng nhặt chặt bị\", \"Góp gió thành bão\". Quan điểm trên vận dụng quy luật nào sau đây là phù hợp nhất:",
      "options": [
        "Quy luật chuyển hóa từ những sự thay đổi về lượng thành những thay đổi về chất và ngược lại",
        "Quy luật thống nhất và đấu tranh giữa các mặt đối lập",
        "Quy luật phủ định của phủ định",
        "Quy luật chọn lọc tự nhiên"
      ],
      "correct": 0
    },
    {
      "id": 131,
      "chapter": "ch2",
      "lesson": "ch2_b4",
      "question": "Theo phép biện chứng duy vật, cái... là cái toàn bộ, phong phú hơn cái...",
      "options": [
        "Chung/Riêng",
        "Riêng/Chung",
        "Chung/Đơn nhất",
        "Đơn nhất/Riêng"
      ],
      "correct": 1
    },
    {
      "id": 132,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Tiền đề xuất phát của quan điểm duy vật lịch sử là?",
      "options": [
        "Con người hiện thực",
        "Con người trừu tượng",
        "Con người hành động",
        "Con người tư duy"
      ],
      "correct": 0
    },
    {
      "id": 133,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Điền thêm từ để hoàn thiện nhận định sau đây và xác định đó là nhận định của ai? \"Điểm khác biệt căn bản giữa xã hội loài người với xã hội loài vật là ở chỗ: loài vật may mắn lắm chỉ hái lượm trong khi con người lại ....\"",
      "options": [
        "Biết sáng tạo/ Ph.Ăngghen",
        "Sản xuất/Ph.Ăngghen",
        "Tiến hành lao động/C.Mác",
        "Tư duy/V.I Lênin"
      ],
      "correct": 1
    },
    {
      "id": 134,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Chọn phương án đúng nhất: Xã hội có các loại hình sản xuất cơ bản là...",
      "options": [
        "Sản xuất ra của cải vật chất, tinh thần và văn hóa",
        "Sản xuất ra văn hóa, con người và đời sống tinh thần",
        "Sản xuất ra của cải vật chất, đời sống tinh thần và nghệ thuật",
        "Sản xuất ra của cải vật chất, tinh thần và con người"
      ],
      "correct": 3
    },
    {
      "id": 135,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "C. Mác đã viết: \"Cái cối xay quay bằng tay đưa lại xã hội có lãnh chúa phong kiến, cái cối xay chạy bằng hơi nước đưa lại xã hội có nhà tư bản công nghiệp\". Hãy cho biết câu nói trên phản ánh quan điểm nào?",
      "options": [
        "Vai trò quyết định của lực lượng sản xuất đối với quan hệ sản xuất",
        "Vai trò quyết định của quan hệ sản xuất đối với lực lượng sản xuất",
        "Lực lượng sản xuất và quan hệ sản xuất tồn tại độc lập",
        "Cơ sở hạ tầng quyết định kiến trúc thượng tầng"
      ],
      "correct": 0
    },
    {
      "id": 136,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Theo C.Mác, các nền kinh tế căn bản được phân biệt với nhau bởi?",
      "options": [
        "Mục đích của quá trình sản xuất ra của cải vật chất",
        "Mục đích xã hội của quá trình sản xuất ra của cải vật chất",
        "Mục đích tự nhiên của quá trình sản xuất ra của cải vật chất",
        "Phương thức sản xuất ra của cải vật chất."
      ],
      "correct": 3
    },
    {
      "id": 137,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Tiêu chuẩn quan trọng nhất để phân biệt các thời đại kinh tế là gì?",
      "options": [
        "Phương thức sản xuất",
        "Thể chế chính trị",
        "Hình thức nhà nước",
        "Hình thức tôn giáo."
      ],
      "correct": 0
    },
    {
      "id": 138,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Phương thức sản xuất là?",
      "options": [
        "Những cách thức mà con người sử dụng để tiến hành quá trình sản xuất của xã hội ở những giai đoạn lịch sử nhất định",
        "Sự thống nhất cơ sở hạ tầng và kiến trúc thượng tầng",
        "Cách thức con người tiến hành sản xuất qua các giai đoạn lịch sử",
        "Cách thức con người sản xuất ra của cải vật chất cho xã hội"
      ],
      "correct": 0,
      "note": "Ghi chú: Câu này chưa được đánh dấu đáp án trong bản gốc, đã bổ sung đáp án chuẩn theo định nghĩa giáo trình và các câu trùng khớp trong đề."
    },
    {
      "id": 139,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Trong các hình thức của sản xuất xã hội, hình thức nào là nền tảng?",
      "options": [
        "Sản xuất vật chất",
        "Sản xuất tinh thần",
        "Sản xuất ra bản thân con người",
        "Sản xuất ra tri thức."
      ],
      "correct": 0
    },
    {
      "id": 140,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Quan hệ sản xuất là?",
      "options": [
        "Mối quan hệ giữa con người với đối tượng lao động",
        "Mối quan hệ giữa con người với công cụ lao động",
        "Mối quan hệ giữa người với người trong quá trình sản xuất vật chất",
        "Mối quan hệ giữa con người với tư liệu sản xuất."
      ],
      "correct": 2
    },
    {
      "id": 141,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Sự biến đổi của quan hệ sản xuất do yếu tố nào quyết định nhất?",
      "options": [
        "Trình độ của lực lượng sản xuất",
        "Sự phong phú của đối tượng lao động",
        "Do công cụ hiện đại",
        "Trình độ của người lao động"
      ],
      "correct": 0
    },
    {
      "id": 142,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Quan hệ cơ bản nhất, đóng vai trò quyết định trong hệ thống quan hệ sản xuất là?",
      "options": [
        "Quan hệ tổ chức và quản lý sản xuất",
        "Quan hệ sở hữu về công cụ lao động",
        "Quan hệ phân phối",
        "Quan hệ sở hữu về tư liệu sản xuất."
      ],
      "correct": 3
    },
    {
      "id": 143,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Lực lượng sản xuất bao gồm các nhân tố nào?",
      "options": [
        "Người lao động và tư liệu sản xuất",
        "Người lao động và công cụ lao động",
        "Người lao động và tư liệu lao động",
        "Người lao động và đối tượng lao động."
      ],
      "correct": 0
    },
    {
      "id": 144,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Tư liệu sản xuất bao gồm?",
      "options": [
        "Con người và công cụ lao động",
        "Người lao động, công cụ lao động và đối tượng lao động",
        "Đối tượng lao động và tư liệu lao động",
        "Công cụ lao động và tư liệu lao động."
      ],
      "correct": 2
    },
    {
      "id": 145,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Trong mối quan hệ giữa lực lượng sản xuất và quan hệ sản xuất:",
      "options": [
        "Lực lượng sản xuất phụ thuộc vào quan hệ sản xuất",
        "Quan hệ sản xuất phụ thuộc vào trình độ phát triển của lực lượng sản xuất",
        "Quan hệ sản xuất và lực lượng sản xuất tồn tại tách rời với nhau",
        "Quan hệ sản xuất và lực lượng sản xuất đều hoàn toàn phụ thuộc vào nhà nước."
      ],
      "correct": 1
    },
    {
      "id": 146,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Cơ sở hạ tầng là?",
      "options": [
        "Toàn bộ quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội nhất định",
        "Toàn bộ quan hệ sản xuất của xã hội",
        "Toàn bộ quan hệ xã hội hợp thành cơ cấu kinh tế của một chế độ xã hội",
        "Toàn bộ quan hệ sản xuất hợp thành cơ cấu của xã hội"
      ],
      "correct": 0
    },
    {
      "id": 147,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Kiến trúc thượng tầng là?",
      "options": [
        "Toàn bộ những quan điểm chính trị, pháp quyền, đạo đức, triết học, tôn giáo, nghệ thuật... cùng với những thiết chế xã hội tương ứng như nhà nước, đảng phái, giáo hội, các đoàn thể xã hội... được hình thành trên một cơ sở hạ tầng nhất định",
        "Toàn bộ những quan điểm của xã hội",
        "Toàn bộ những thiết chế xã hội",
        "Hệ tư tưởng của giai cấp thống trị."
      ],
      "correct": 0
    },
    {
      "id": 148,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Về bản chất, theo Ph.Ăngghen nhà nước là...",
      "options": [
        "Công cụ quyền lực quản lý xã hội vì mục đích chung",
        "Một bộ máy của một giai cấp này dùng để trấn áp một giai cấp khác",
        "Công cụ quyền lực của mọi giai cấp trong xã hội",
        "Công cụ của mọi người."
      ],
      "correct": 1
    },
    {
      "id": 149,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Thực chất của quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là...",
      "options": [
        "Quan hệ giữa kinh tế và chính trị",
        "Quan hệ giữa đời sống vật chất và đời sống tinh thần",
        "Quan hệ giữa tồn tại xã hội và ý thức xã hội",
        "Quan hệ giữa vật chất và ý thức."
      ],
      "correct": 0
    },
    {
      "id": 150,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Tính chất phụ thuộc của kiến trúc thượng tầng vào cơ sở hạ tầng có nguyên nhân từ...",
      "options": [
        "Tính tất yếu của tồn tại xã hội đối với ý thức xã hội",
        "Kiến trúc thượng tầng nảy sinh trên cơ sở hạ tầng",
        "Tính tất yếu kinh tế đối với toàn bộ các lĩnh vực sinh hoạt của xã hội",
        "Kiến trúc thượng tầng là cái phản ánh cơ sở hạ tầng."
      ],
      "correct": 2
    },
    {
      "id": 151,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Nhân tố nào trong kiến trúc thượng tầng có tác động trực tiếp nhất và mạnh mẽ nhất tới cơ sở hạ tầng kinh tế của xã hội?",
      "options": [
        "Các chính đảng",
        "Nhà nước",
        "Các đoàn thể chính trị - xã hội",
        "Giáo hội."
      ],
      "correct": 1
    },
    {
      "id": 152,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Vai trò của kiến trúc thượng tầng đối với cơ sở hạ tầng?",
      "options": [
        "Kiến trúc thượng tầng quyết định cơ sở hạ tầng",
        "Kiến trúc thượng tầng chịu sự quyết định hoàn toàn của cơ sở hạ tầng",
        "Kiến trúc thượng tầng luôn có tác động tích cực đối với cơ sở hạ tầng",
        "Kiến trúc thượng tầng thường xuyên có vai trò tác động trở lại cơ sở hạ tầng của xã hội."
      ],
      "correct": 3
    },
    {
      "id": 153,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Chọn phương án đúng nhất: Các yếu tố cấu thành tồn tại xã hội bao gồm?",
      "options": [
        "Phương thức sản xuất và điều kiện tự nhiên - hoàn cảnh địa lý",
        "Phương thức sản xuất, điều kiện tự nhiên và dân cư",
        "Phương thức sản xuất, xã hội và dân cư",
        "Điều kiện tự nhiên - hoàn cảnh địa lý và dân cư."
      ],
      "correct": 1
    },
    {
      "id": 154,
      "chapter": "ch3",
      "lesson": "ch3_b1",
      "question": "Khái niệm ý thức xã hội dùng để chỉ?",
      "options": [
        "Phương diện sinh hoạt vật chất của xã hội",
        "Phương diện sinh hoạt tinh thần của một giai cấp",
        "Phương diện sinh hoạt tinh thần của xã hội, nảy sinh từ tồn tại xã hội và phản ánh tồn tại xã hội trong những giai đoạn phát triển nhất định",
        "Những đặc trưng về tâm lý, tính cách của một cộng đồng dân tộc."
      ],
      "correct": 2
    },
    {
      "id": 155,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Mối quan hệ giữa ý thức xã hội và ý thức cá nhân là biểu thị mối quan hệ giữa?",
      "options": [
        "Nội dung và hình thức",
        "Cái chung và cái riêng",
        "Bản chất và hiện tượng",
        "Nguyên nhân và kết quả."
      ],
      "correct": 1
    },
    {
      "id": 156,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Lựa chọn phương án đúng theo quan điểm triết học Mác - Lênin về đặc điểm tâm lý xã hội?",
      "options": [
        "Tâm lý xã hội là sự phản ánh trực tiếp và tự phát đối với hoàn cảnh sống của cộng đồng",
        "Tâm lý xã hội là sự phản ánh gián tiếp có tính tự phát thường ghi lại những mặt bề ngoài tồn tại xã hội",
        "Tâm lý xã hội mang tính phong phú và phức tạp, nhưng không tuân theo các quy luật tâm lý",
        "Tâm lý xã hội không có vai trò quan trọng trong ý thức xã hội."
      ],
      "correct": 0
    },
    {
      "id": 157,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Lựa chọn phương án đúng về vai trò của tồn tại xã hội trong quan hệ biện chứng với ý thức xã hội?",
      "options": [
        "Ý thức xã hội hoàn toàn phụ thuộc một cách thụ động vào tồn tại xã hội",
        "Tồn tại xã hội quyết định ý thức xã hội, song ý thức xã hội vẫn có tính độc lập tương đối của nó",
        "Khi tồn tại xã hội đã thay đổi thì toàn bộ các yếu tố cấu thành ý thức xã hội biến đổi ngay theo cùng tồn tại xã hội",
        "Tồn tại xã hội có vai trò quyết định đối với các hình thái ý thức xã hội một cách đơn giản trực tiếp không qua các khâu trung gian."
      ],
      "correct": 1
    },
    {
      "id": 158,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Lựa chọn phương án sai về tính độc lập tương đối của ý thức xã hội?",
      "options": [
        "Các loại hình thái ý thức xã hội tác động qua lại lẫn nhau trong quá trình phát triển",
        "Mọi hình thái ý thức xã hội luôn luôn lạc hậu hơn so với tồn tại xã hội",
        "Không thể giải thích một tư tưởng nào đó nếu chỉ dựa vào những quan hệ kinh tế hiện có mà không chú ý đến các giai đoạn phát triển tư tưởng đó",
        "Ý thức xã hội tác động trở lại tồn tại xã hội theo hai chiều hướng hoặc thúc đẩy hoặc kìm hãm."
      ],
      "correct": 1
    },
    {
      "id": 159,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Lựa chọn phương án đúng về tính độc lập tương đối của ý thức xã hội?",
      "options": [
        "Những tư tưởng khoa học tiên tiến có thể vượt trước sự phát triển của tồn tại xã hội nên có thể thoát ly tồn tại xã hội",
        "Tồn tại xã hội thay đổi nhưng có một số bộ phận của ý thức xã hội chưa thay đổi ngay cùng với tồn tại xã hội",
        "Các hình thái ý thức xã hội trong sự phát triển không thể tác động qua lại lẫn nhau",
        "Trong xã hội có giai cấp, tính chất kế thừa của ý thức xã hội không gắn liền với tính giai cấp của nó."
      ],
      "correct": 1
    },
    {
      "id": 160,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Chọn phương án đúng nhất: Đâu là cấu trúc của một hình thái kinh tế - xã hội?",
      "options": [
        "Lực lượng sản xuất và quan hệ sản xuất",
        "Lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng",
        "Cơ sở hạ tầng và kiến trúc thượng tầng",
        "Tồn tại xã hội và ý thức xã hội."
      ],
      "correct": 1
    },
    {
      "id": 161,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền thêm từ vào câu sau đây và xác định đó là luận điểm của ai? \"Sự phát triển của các hình thái kinh tế - xã hội là một quá trình...\".",
      "options": [
        "Lịch sử tất yếu theo quy luật/ V.I. Lênin",
        "Lịch sử đi lên/ Ph. Ăngghen",
        "Lịch sử - tự nhiên/ C. Mác",
        "Lịch sử của các dân tộc/ Hồ Chí Minh."
      ],
      "correct": 2
    },
    {
      "id": 162,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Khẳng định tính lịch sử - tự nhiên của sự phát triển các hình thái kinh tế - xã hội tức là khẳng định sự phát triển của xã hội...",
      "options": [
        "Hoàn toàn chỉ tuân theo quy luật khách quan của giới tự nhiên",
        "Duy nhất chỉ tuân theo quy luật khách quan của xã hội",
        "Hoàn toàn tuân theo quy luật khách quan của tự nhiên và xã hội",
        "Tuân theo quy luật khách quan nhưng đồng thời cũng chịu tác động của các nhân tố khác, trong đó có nhân tố thuộc về hoạt động chủ quan của con người."
      ],
      "correct": 3
    },
    {
      "id": 163,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Việc lật đổ một chế độ chính trị đã lỗi thời và thiết lập một chế độ chính trị tiến bộ hơn của giai cấp cách mạng được gọi là?",
      "options": [
        "Đảo chính",
        "Cách mạng xã hội",
        "Bạo loạn",
        "Cách mạng văn hóa."
      ],
      "correct": 1
    },
    {
      "id": 164,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Theo chủ nghĩa duy vật lịch sử, lịch sử loài người là một tiến trình nối tiếp nhau tuần tự từ thấp đến cao của các hình thái kinh tế - xã hội:",
      "options": [
        "Cộng sản nguyên thủy - Phong kiến - Chiếm hữu nô lệ - Tư bản chủ nghĩa - Cộng sản chủ nghĩa.",
        "Cộng sản nguyên thủy - Phong kiến - Tư bản chủ nghĩa - Chiếm hữu nô lệ - Cộng sản chủ nghĩa",
        "Cộng sản nguyên thủy - Chiếm hữu nô lệ - Phong kiến - Tư bản chủ nghĩa - Cộng sản chủ nghĩa.",
        "Cộng sản nguyên thủy - Tư bản chủ nghĩa - Chiếm hữu nô lệ - Phong kiến - Cộng sản chủ nghĩa."
      ],
      "correct": 2
    },
    {
      "id": 165,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Theo chủ nghĩa duy vật lịch sử, ba yếu tố cơ bản của hình thái kinh tế - xã hội tác động biện chứng, tạo thành các quy luật cơ bản chi phối sự vận động, phát triển của lịch sử xã hội là:",
      "options": [
        "lực lượng sản xuất; quan hệ sản xuất; kiến trúc thượng tầng",
        "tồn tại xã hội, ý thức xã hội, cơ sở hạ tầng",
        "cơ sở hạ tầng, kiến trúc thượng tầng, tồn tại xã hội",
        "lực lượng sản xuất, quan hệ sản xuất, tồn tại xã hội."
      ],
      "correct": 0
    },
    {
      "id": 166,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Theo C.Mác, trong tính hiện thực của nó, bản chất con người là?",
      "options": [
        "Tính thiện",
        "Tổng hòa những quan hệ xã hội",
        "Tính ác",
        "Tổng hòa các quan hệ kinh tế"
      ],
      "correct": 1
    },
    {
      "id": 167,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Cơ sở trực tiếp hình thành và phân chia giai cấp trong xã hội là do:",
      "options": [
        "Chiếm đoạt tư liệu sản xuất của công thành của riêng",
        "Chiến tranh của các bộ lạc",
        "Sản xuất ngày càng phát triển",
        "Của cải trong xã hội ngày càng nhiều."
      ],
      "correct": 0
    },
    {
      "id": 168,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Theo quan điểm của triết học Mác-Lênin, cơ sở để xác định sự khác nhau của các giai cấp trong một xã hội nhất định là gì?",
      "options": [
        "Giới tính",
        "Quan hệ sản xuất",
        "Nghề nghiệp",
        "Trình độ."
      ],
      "correct": 1
    },
    {
      "id": 169,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền từ thích hợp vào chỗ trống: Tiến trình phát triển của lịch sử loài người (sự thay thế lẫn nhau giữa các hình thái kinh tế - xã hội) là một quá trình ......",
      "options": [
        "xã hội - tự nhiên",
        "tự nhiên - xã hội",
        "lịch sử - xã hội",
        "lịch sử - tự nhiên."
      ],
      "correct": 3
    },
    {
      "id": 170,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền vào chỗ trống: Hình thái kinh tế - xã hội là phạm trù triết học dùng để chỉ xã hội ở một giai đoạn lịch sử nhất định, với một kiểu ........... đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của lực lượng sản xuất và một kiến trúc thượng tầng tương ứng được xây dựng trên những quan hệ sản xuất ấy.",
      "options": [
        "quan hệ sở hữu",
        "quan hệ tổ chức, quản lý",
        "quan hệ phân phối",
        "quan hệ sản xuất."
      ],
      "correct": 3
    },
    {
      "id": 171,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền vào chỗ trống: Hình thái kinh tế - xã hội là phạm trù triết học dùng để chỉ xã hội ở một giai đoạn lịch sử nhất định, với một kiểu .... đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của .... và một .... tương ứng được xây dựng trên những quan hệ sản xuất ấy.",
      "options": [
        "kiến trúc thượng tầng....cơ sở hạ tầng.... lực lượng sản xuất",
        "quan hệ sản xuất... lực lượng sản xuất....kiến trúc thượng tầng",
        "quan hệ sản xuất... lực lượng sản xuất...cơ sở hạ tầng",
        "lực lượng sản xuất ... quan hệ sản xuất ... kiến trúc thượng tầng."
      ],
      "correct": 1
    },
    {
      "id": 172,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền từ thích hợp vào chỗ trống: .........về tư liệu sản xuất là quan hệ giữa các tập đoàn người trong việc chiếm hữu, sử dụng các tư liệu sản xuất xã hội",
      "options": [
        "Quan hệ sở hữu",
        "Quan hệ quản lý",
        "Quan hệ phân phối",
        "Không có đáp án đúng."
      ],
      "correct": 0
    },
    {
      "id": 173,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Chọn phương án đúng nhất để điền từ thích hợp vào chỗ trống: Quan hệ sở hữu về ...... là quan hệ giữa các tập đoàn người trong việc chiếm hữu, sử dụng các tư liệu sản xuất xã hội",
      "options": [
        "Tư liệu sinh hoạt",
        "Tư liệu sản xuất",
        "Tư liệu tiêu dùng",
        "Không có đáp án đúng."
      ],
      "correct": 1
    },
    {
      "id": 174,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền cụm từ vào chỗ trống sau: Theo chủ nghĩa duy vật lịch sử, cơ sở hạ tầng là phương diện ... của xã hội.",
      "options": [
        "Kinh tế",
        "Chính trị",
        "Xã hội",
        "Văn hóa."
      ],
      "correct": 0
    },
    {
      "id": 175,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền cụm từ thích hợp vào chỗ trống sau: Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất là .............của sự vận động và phát triển xã hội.",
      "options": [
        "Quy luật cơ bản nhất",
        "Quy luật đặc thù",
        "Quy luật riêng",
        "Không có đáp án đúng."
      ],
      "correct": 0
    },
    {
      "id": 176,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền cụm từ thích hợp vào chỗ trống sau: Sự phù hợp giữa quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất đòi hỏi tất yếu thiết lập .......... về tư liệu sản xuất chủ yếu.",
      "options": [
        "chế độ tư hữu tư bản chủ nghĩa",
        "chế độ công hữu",
        "chế độ tư hữu",
        "không có đáp án đúng."
      ],
      "correct": 1
    },
    {
      "id": 177,
      "chapter": "ch3",
      "lesson": "ch3_b2",
      "question": "Điền cụm từ thích hợp vào chỗ trống sau: ............là toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó.",
      "options": [
        "Cơ sở hạ tầng",
        "Quan hệ sản xuất",
        "Lực lượng sản xuất",
        "Kiến trúc thượng tầng."
      ],
      "correct": 0
    },
    {
      "id": 178,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ thích hợp vào chỗ trống: ...............là tổng thể các giai cấp và mối quan hệ giữa các giai cấp tồn tại trong một giai đoạn lịch sử nhất định.",
      "options": [
        "Kết cấu kinh tế",
        "Kết cấu văn hóa",
        "Kết cấu xã hội - giai cấp",
        "Không có đáp án đúng."
      ],
      "correct": 2
    },
    {
      "id": 179,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ thích hợp vào những chỗ trống: Kết cấu xã hội - giai cấp là tổng thể các ..... và mối quan hệ giữa các ........ tồn tại trong một giai đoạn lịch sử nhất định.",
      "options": [
        "giai cấp/dân tộc",
        "thiết chế/giai cấp",
        "giai cấp/giai cấp",
        "Không có đáp án đúng."
      ],
      "correct": 2
    },
    {
      "id": 180,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Theo chủ nghĩa duy vật lịch sử, chủ thể chân chính sáng tạo ra lịch sử là:",
      "options": [
        "Cá nhân",
        "Lãnh tụ",
        "Quần chúng nhân dân",
        "Tất cả các phương án đều sai."
      ],
      "correct": 2
    },
    {
      "id": 181,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Theo chủ nghĩa duy vật lịch sử, nếu quan hệ sản xuất không phù hợp với trình độ phát triển của lực lượng sản xuất, thì...",
      "options": [
        "Thúc đẩy sự phát triển của lực lượng sản xuất",
        "Kìm hãm sự phát triển của lực lượng sản xuất",
        "Không làm thay đổi sự phát triển của lực lượng sản xuất",
        "Vừa thúc đẩy và vừa kìm hãm sự phát triển của lực lượng sản xuất."
      ],
      "correct": 1
    },
    {
      "id": 182,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ vào chỗ trống: Sản xuất vật chất là quá trình con người sử dụng........ tác động vào tự nhiên, cải biến các dạng vật chất của giới tự nhiên nhằm tạo ra của cải vật chất thỏa mãn nhu cầu tồn tại và phát triển của con người.",
      "options": [
        "Công cụ lao động",
        "Sức mạnh tinh thần",
        "Đối tượng lao động",
        "Năng suất lao động"
      ],
      "correct": 0
    },
    {
      "id": 183,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Sản xuất xã hội bao gồm:",
      "options": [
        "Sản xuất vật chất",
        "Sản xuất tinh thần",
        "Sản xuất ra bản thân con người",
        "Cả A, B, C"
      ],
      "correct": 3,
      "note": "Ghi chú: Câu này chưa được đánh dấu đáp án trong bản gốc, đã bổ sung đáp án chuẩn theo định nghĩa giáo trình và các câu trùng khớp trong đề."
    },
    {
      "id": 184,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Trong quan hệ sản xuất, quan hệ nào giữ vai trò quyết định?",
      "options": [
        "Quan hệ tổ chức, quản lý quá trình sản xuất",
        "Quan hệ sở hữu tư liệu sản xuất",
        "Quan hệ phân phối sản phẩm."
      ],
      "correct": 1
    },
    {
      "id": 185,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ vào chỗ trống: ... là tổng hợp các quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất vật chất.",
      "options": [
        "Kiến trúc thượng tầng",
        "Quan hệ sản xuất",
        "Lực lượng sản xuất",
        "Tư liệu sản xuất."
      ],
      "correct": 1
    },
    {
      "id": 186,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền thuật ngữ thích hợp vào chỗ trống: Lực lượng sản xuất là sự kết hợp giữa............... tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.",
      "options": [
        "người lao động với tư liệu sản xuất",
        "cơ sở hạ tầng và kiến trúc thượng tầng",
        "tồn tại xã hội và ý thức xã hội",
        "vật chất và ý thức."
      ],
      "correct": 0
    },
    {
      "id": 187,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ thích hợp vào chỗ trống: ........ là điều kiện vật chất cần thiết để tổ chức sản xuất, bao gồm tư liệu lao động và đối tượng lao động.",
      "options": [
        "Quan hệ lao động",
        "Tư liệu sản xuất",
        "Quan hệ sản xuất",
        "Tồn tại xã hội"
      ],
      "correct": 1,
      "note": "Ghi chú: Câu này chưa được đánh dấu đáp án trong bản gốc, đã bổ sung đáp án chuẩn theo định nghĩa giáo trình và các câu trùng khớp trong đề."
    },
    {
      "id": 188,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ thích hợp vào chỗ trống: ................. là những yếu tố vật chất của sản xuất mà lao động con người dùng tư liệu lao động tác động lên, nhằm biến đổi chúng cho phù hợp với mục đích sử dụng của con người.",
      "options": [
        "Đối tượng lao động",
        "Người lao động",
        "Công cụ lao động",
        "Không có phương án đúng."
      ],
      "correct": 0
    },
    {
      "id": 189,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền từ thích hợp vào chỗ trống: ...................là những phương tiện vật chất mà con người trực tiếp sử dụng để tác động vào đối tượng lao động nhằm biến đổi chúng nhằm tạo ra của cải vật chất phục vụ nhu cầu con người và xã hội.",
      "options": [
        "Quan hệ sản xuất",
        "Công cụ lao động",
        "Ý thức xã hội",
        "Kiến trúc thượng tầng."
      ],
      "correct": 1
    },
    {
      "id": 190,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Mâu thuẫn đối kháng giữa các giai cấp là do...",
      "options": [
        "Sự khác nhau về tư tưởng, lối sống",
        "Sự đối lập về lợi ích cơ bản - lợi ích kinh tế",
        "Sự khác nhau giữa giàu và nghèo",
        "Sự khác nhau về mức thu nhập."
      ],
      "correct": 1
    },
    {
      "id": 191,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Vai trò của đấu tranh giai cấp trong lịch sử nhân loại?",
      "options": [
        "Là động lực cơ bản của sự phát triển xã hội.",
        "Là một động lực quan trọng của sự phát triển xã hội trong các xã hội có giai cấp",
        "Thay thế các hình thái kinh tế - xã hội từ cao đến thấp",
        "Lật đổ ách thống trị của giai cấp thống trị."
      ],
      "correct": 1
    },
    {
      "id": 192,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Khái niệm nào sau đây được dùng để chỉ một cộng đồng người ổn định được hình thành trong lịch sử trong một lãnh thổ nhất định, có chung mối liên hệ về kinh tế, ngôn ngữ và một nền văn hóa?",
      "options": [
        "Bộ lạc",
        "Dân tộc",
        "Quốc gia",
        "Bộ tộc."
      ],
      "correct": 1
    },
    {
      "id": 193,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Theo chủ nghĩa duy vật lịch sử, sự phân chia giai cấp có nguồn gốc trực tiếp từ:",
      "options": [
        "Chế độ chiếm hữu tư nhân về tư liệu sản xuất",
        "Chiến tranh",
        "Thần Linh, Thượng Đế",
        "Sự khác biệt về trí tuệ."
      ],
      "correct": 0
    },
    {
      "id": 194,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Chọn phương án đúng nhất để điền từ thích hợp vào chỗ trống: .........là quan hệ giữa các tập đoàn người trong việc tổ chức sản xuất và phân công lao động.",
      "options": [
        "Quan hệ sở hữu",
        "Quan hệ tổ chức, quản lý",
        "Quan hệ phân phối",
        "Không có phương án đúng."
      ],
      "correct": 1
    },
    {
      "id": 195,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Chọn phương án đúng nhất để điền từ thích hợp vào chỗ trống: ...............là quan hệ giữa các tập đoàn người trong việc phân phối sản phẩm lao động xã hội, nói lên cách thức và quy mô của cải vật chất mà các tập đoàn người được hưởng.",
      "options": [
        "Quan hệ về phân phối sản phẩm lao động",
        "Quan hệ tổ chức, quản lý",
        "Quan hệ phân phối",
        "Không có phương án đúng."
      ],
      "correct": 0
    },
    {
      "id": 196,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Chọn phương án SAI: Theo chủ nghĩa duy vật lịch sử, nhà nước...",
      "options": [
        "Ra đời cùng sự xuất hiện của con người",
        "Là sản phẩm và biểu hiện của những mâu thuẫn đối kháng giai cấp không thể điều hòa được",
        "Xuất hiện và tồn tại trong một giai đoạn phát triển nhất định của xã hội loài người",
        "Xuất hiện và tồn tại trong những xã hội có đối kháng giai cấp"
      ],
      "correct": 0
    },
    {
      "id": 197,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền cụm từ thích hợp vào chỗ trống sau: Lực lượng sản xuất là tổng hợp các yếu tố ... và ... tạo thành sức mạnh thực tiễn cải biến giới tự nhiên theo nhu cầu sinh tồn, phát triển của con người.",
      "options": [
        "Người lao động/công cụ lao động",
        "Vật chất/tinh thần",
        "Vật chất/khoa học",
        "Năng suất lao động/khoa học"
      ],
      "correct": 1
    },
    {
      "id": 198,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Theo chủ nghĩa duy vật lịch sử, cách mạng xã hội giữ vai trò là một trong những ... của sự phát triển xã hội.",
      "options": [
        "Hình thức, động lực",
        "Phương thức, động lực",
        "Phương hướng, động lực",
        "Mục tiêu, động lực."
      ],
      "correct": 1
    },
    {
      "id": 199,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền cụm từ đúng nhất: Theo nghĩa hẹp, ... là việc lật đổ một chế độ chính trị đã lỗi thời và thiết lập một chế độ chính trị tiến bộ hơn của giai cấp cách mạng.",
      "options": [
        "Cách mạng xã hội",
        "Cách mạng khoa học và công nghệ",
        "Đấu tranh giai cấp",
        "Cách mạng nông nghiệp."
      ],
      "correct": 0
    },
    {
      "id": 200,
      "chapter": "ch3",
      "lesson": "ch3_b3",
      "question": "Điền cụm từ thích hợp vào chỗ trống sau: Trong cơ sở hạ tầng, quan hệ sản xuất .............. đặc trưng cho cơ sở hạ tầng của xã hội đó.",
      "options": [
        "tàn dư",
        "mầm mống (mới)",
        "thống trị",
        "không có phương án đúng."
      ],
      "correct": 2
    },
    {
      "id": 201,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án đúng nhất: Xuất phát từ cơ sở lý luận nào của chủ nghĩa Mác - Lênin, Đảng Cộng sản Việt Nam khẳng định: Việt Nam thực hiện quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa?",
      "options": [
        "Học thuyết giai cấp và đấu tranh giai cấp",
        "Lí luận về cách mạng xã hội",
        "Học thuyết hình thái kinh tế - xã hội",
        "Học thuyết giá trị."
      ],
      "correct": 2
    },
    {
      "id": 202,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền cụm từ đúng vào những chỗ trống sau: Khái niệm ý thức xã hội dùng để chỉ phương diện sinh hoạt tinh thần của xã hội, nảy sinh từ ....... và phản ánh .... trong những giai đoạn phát triển nhất định.",
      "options": [
        "tồn tại xã hội/ý thức xã hội",
        "lực lượng sản xuất/quan hệ sản xuất",
        "tồn tại xã hội/cơ sở hạ tầng",
        "tồn tại xã hội/tồn tại xã hội."
      ],
      "correct": 3
    },
    {
      "id": 203,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Nhà nước đầu tiên trong lịch sử là kiểu nhà nước nào?",
      "options": [
        "Nhà nước phong kiến",
        "Nhà nước chủ nô",
        "Nhà nước tư sản",
        "Nhà nước vô sản."
      ],
      "correct": 1
    },
    {
      "id": 204,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, nguyên nhân sâu xa của sự phát triển của các hình thái kinh tế - xã hội trong lịch sử là:",
      "options": [
        "Ý muốn chủ quan của con người",
        "Sự phát triển của quan hệ sản xuất",
        "Ý muốn của Thượng Đế",
        "Sự phát triển của lực lượng sản xuất."
      ],
      "correct": 3
    },
    {
      "id": 205,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền cụm từ đúng: Khái niệm ... là toàn bộ các hệ thống quan niệm, quan điểm xã hội như: chính trị, triết học, đạo đức, nghệ thuật, tôn giáo; là sự phản ánh gián tiếp và tự giác đối với tồn tại xã hội.",
      "options": [
        "ý thức xã hội thông thường",
        "tâm lý xã hội",
        "hệ tư tưởng",
        "tồn tại xã hội."
      ],
      "correct": 2
    },
    {
      "id": 206,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền cụm từ đúng vào chỗ trống: Cơ sở hạ tầng là toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành ........... của xã hội đó.",
      "options": [
        "cơ cấu kinh tế",
        "cơ cấu giai cấp",
        "cơ cấu xã hội",
        "cơ cấu chính trị."
      ],
      "correct": 0
    },
    {
      "id": 207,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Khái niệm ... dùng để chỉ toàn bộ hệ thống kết cấu các hình thái ý thức xã hội cùng với các thiết chế chính trị - xã hội tương ứng, được hình thành trên một cơ sở hạ tầng nhất định.",
      "options": [
        "cơ sở hạ tầng",
        "kiến trúc thượng tầng",
        "lực lượng sản xuất",
        "tồn tại xã hội."
      ],
      "correct": 1
    },
    {
      "id": 208,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, nguồn gốc, động lực cơ bản nhất của mọi quá trình vận động, phát triển xã hội là:",
      "options": [
        "Sự phát triển của quan hệ sản xuất",
        "Sự phát triển của nhà nước",
        "Sự phát triển của lực lượng sản xuất",
        "Sự phát triển của văn hoá."
      ],
      "correct": 2
    },
    {
      "id": 209,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo Ph. Ăngghen, điểm khác nhau căn bản, phân biệt loài người với loài vật là:",
      "options": [
        "Ý thức",
        "Ngôn ngữ",
        "Văn hóa",
        "Sản xuất."
      ],
      "correct": 3
    },
    {
      "id": 210,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền từ thích hợp vào chỗ trống: Những biến đổi căn bản của ..... sớm hay muộn sẽ dẫn đến sự biến đổi căn bản trong kiến trúc thượng tầng.",
      "options": [
        "Cơ sở hạ tầng",
        "Kiến trúc thượng tầng",
        "Lực lượng sản xuất",
        "Tồn tại xã hội."
      ],
      "correct": 0
    },
    {
      "id": 211,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, giữa lực lượng sản xuất và quan hệ sản xuất thì...",
      "options": [
        "Quan hệ sản xuất quyết định lực lượng sản xuất",
        "Lực lượng sản xuất và quan hệ sản xuất tồn tại biệt lập, tách rời",
        "Lực lượng sản xuất tồn tại bên cạnh quan hệ sản xuất",
        "Lực lượng sản xuất quyết định quan hệ sản xuất và quan hệ sản xuất có tác động trở lại đối với lực lượng sản xuất."
      ],
      "correct": 3
    },
    {
      "id": 212,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, yếu tố cơ bản nhất của tồn tại xã hội là... ?",
      "options": [
        "Phương thức sản xuất vật chất",
        "Điều kiện tự nhiên - hoàn cảnh địa lý",
        "Dân cư",
        "Phương thức sản xuất tinh thần."
      ],
      "correct": 0
    },
    {
      "id": 213,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án đúng nhất: Mục tiêu cuối cùng của đấu tranh giai cấp của giai cấp vô sản trong thời kì quá độ lên CNXH ở Việt Nam là [...].",
      "options": [
        "Xây dựng thành công CNXH",
        "Xây dựng cơ sở vật chất",
        "Thực hiện CNH, HĐH đất nước",
        "Xây dựng đất nước giàu mạnh."
      ],
      "correct": 0
    },
    {
      "id": 214,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền từ vào chỗ trống: Trong thời kỳ đổi mới đất nước, Đảng Cộng sản Việt Nam chủ trương đổi mới toàn diện cả ........",
      "options": [
        "kinh tế và chính trị",
        "văn hóa và xã hội",
        "giáo dục và văn hóa",
        "chính trị và văn hóa."
      ],
      "correct": 0
    },
    {
      "id": 215,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền từ thích hợp vào chỗ trống: Nguồn gốc sâu xa dẫn đến sự xuất hiện giai cấp là do sự phát triển của ......",
      "options": [
        "quan hệ sản xuất",
        "lực lượng sản xuất",
        "cơ sở hạ tầng",
        "kiến trúc thượng tầng."
      ],
      "correct": 0,
      "note": "Lưu ý đề gốc: Đáp án bảng gốc là A; theo giáo trình nguồn gốc sâu xa là sự phát triển của lực lượng sản xuất (B). Bạn nên đối chiếu lại với giảng viên bộ môn."
    },
    {
      "id": 216,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án trả lời đúng nhất điền vào chỗ trống sau: Nội dung của cuộc đấu tranh giai cấp trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay là thực hiện thắng lợi mục tiêu độc lập dân tộc và ................, xây dựng một xã hội dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
      "options": [
        "chủ nghĩa xã hội",
        "chủ nghĩa tư bản",
        "cách mạng công nghệ",
        "không có đáp án đúng."
      ],
      "correct": 0
    },
    {
      "id": 217,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án đúng nhất: Sự ra đời và tồn tại của Nhà nước nhằm...",
      "options": [
        "Điều hòa mâu thuẫn giai cấp",
        "Giải quyết mâu thuẫn giai cấp",
        "Bảo vệ lợi ích của mọi giai cấp trong xã hội",
        "Bảo vệ trật tự xã hội theo ý chí và lợi ích của giai cấp thống trị kinh tế."
      ],
      "correct": 3
    },
    {
      "id": 218,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, lực lượng sản xuất là biểu hiện của:",
      "options": [
        "Mối quan hệ giữa con người với con người trong quá trình sản xuất",
        "Mối quan hệ giữa con người với tự nhiên trong quá trình sản xuất",
        "Mối quan hệ giữa cá nhân với xã hội",
        "Mối quan hệ giữa cá nhân với tập thể."
      ],
      "correct": 1
    },
    {
      "id": 219,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án SAI, theo chủ nghĩa duy vật lịch sử:",
      "options": [
        "Cơ sở hạ tầng giữ vai trò quyết định đối với kiến trúc thượng tầng",
        "Kiến trúc thượng tầng có thể tác động trở lại cơ sở hạ tầng",
        "Mỗi kiến trúc thượng tầng có một cơ sở hạ tầng tương ứng",
        "Mỗi cơ sở hạ tầng có một kiến trúc thượng tầng tương ứng."
      ],
      "correct": 2
    },
    {
      "id": 220,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo chủ nghĩa duy vật lịch sử, yếu tố nào sau đây KHÔNG thuộc tồn tại xã hội?",
      "options": [
        "Điều kiện tự nhiên - hoàn cảnh địa lý",
        "Dân cư",
        "Hệ tư tưởng",
        "Phương thức sản xuất vật chất."
      ],
      "correct": 2
    },
    {
      "id": 221,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Theo quan niệm duy vật lịch sử: Nhà nước, về bản chất là công cụ thống trị của ....",
      "options": [
        "giai cấp thống trị",
        "giai cấp bị trị",
        "đội ngũ trí thức",
        "Một người."
      ],
      "correct": 0
    },
    {
      "id": 222,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Chọn phương án đúng nhất: Theo C. Mác và Ph. Ăngghen, đời sống ... của xã hội hình thành và phát triển trên cơ sở của đời sống ...",
      "options": [
        "tinh thần/Vật chất",
        "vật chất/Tinh thần",
        "kinh tế/Văn hóa",
        "vật chất/Ý thức."
      ],
      "correct": 0
    },
    {
      "id": 223,
      "chapter": "ch3",
      "lesson": "ch3_b4",
      "question": "Điền cụm từ đúng nhất vào chỗ trống: Khái niệm phương thức sản xuất dùng để chỉ những ... mà con người sử dụng để tiến hành quá trình sản xuất của xã hội ở những giai đoạn lịch sử nhất định.",
      "options": [
        "Cách thức",
        "Hình thức",
        "Công cụ sản xuất",
        "Năng lực"
      ],
      "correct": 0
    }
  ]
};

// Dữ liệu món ăn & tin tức. Sửa file này để thêm/bớt nội dung.
const IMG = "Images/";

const FOODS = [
  {
    id: 1, name: "Bowl tôm trứng ốp la", category: "Hải sản", kcal: 420,
    img: IMG + "125552615_783237679074198_1184664804834095282_n.jpg",
    desc: "Tôm xào tỏi mùi tây, cà chua nướng, xoài và trứng ốp la trên nền xà lách xoăn.",
    ingredients: ["Tôm", "Trứng gà", "Cà chua bi", "Xoài", "Xà lách xoăn", "Mùi tây"]
  },
  {
    id: 2, name: "Cơm gạo lứt cá & trứng luộc", category: "Gạo lứt", kcal: 480,
    img: IMG + "125405247_783237829074183_4804253286009905990_n.jpg",
    desc: "Gạo lứt đỏ ăn cùng cá xé xào cay, trứng luộc, dưa leo và cà pháo tím.",
    ingredients: ["Gạo lứt đỏ", "Cá xé", "Trứng luộc", "Dưa leo", "Cà pháo"]
  },
  {
    id: 3, name: "Ức gà sốt cam & ngô", category: "Ức gà", kcal: 390,
    img: IMG + "125273819_783237762407523_4050810593785493891_n.jpg",
    desc: "Ức gà áp chảo sốt cam, ăn kèm ngô ngọt, bắp non, cà rốt bào và xà lách.",
    ingredients: ["Ức gà", "Ngô ngọt", "Bắp non", "Cà rốt", "Cà chua bi", "Xà lách"]
  },
  {
    id: 4, name: "Salad ức gà xé", category: "Salad", kcal: 310,
    img: IMG + "125359553_783237625740870_7125055859767668357_n.jpg",
    desc: "Salad tươi giòn với ức gà xé, ngô, dưa leo, cà chua và rau mùi.",
    ingredients: ["Ức gà xé", "Xà lách", "Ngô", "Dưa leo", "Cà chua"]
  },
  {
    id: 5, name: "Bowl ức gà rong biển", category: "Ức gà", kcal: 410,
    img: IMG + "125212397_783237652407534_7933299859434088175_n.jpg",
    desc: "Ức gà thái hạt lựu, trứng cuộn, súp lơ, bông cải và rong biển rắc trên cùng.",
    ingredients: ["Ức gà", "Trứng cuộn", "Súp lơ", "Bông cải xanh", "Rong biển", "Cà rốt"]
  },
  {
    id: 6, name: "Cơm ức gà rau củ xào", category: "Cơm", kcal: 520,
    img: IMG + "food2.jpg",
    desc: "Cơm trắng với ức gà xào ớt chuông, bông cải, súp lơ, bắp non và ngô.",
    ingredients: ["Cơm trắng", "Ức gà", "Ớt chuông", "Bông cải", "Súp lơ", "Bắp non"]
  },
  {
    id: 7, name: "Ức gà, kiwi & cam", category: "Ức gà", kcal: 360,
    img: IMG + "125309661_783237582407541_5968434559580551248_n.jpg",
    desc: "Ức gà áp chảo rắc rong biển cùng bông cải, cà rốt, kiwi và cam hồng.",
    ingredients: ["Ức gà", "Rong biển", "Bông cải xanh", "Cà rốt", "Kiwi", "Cam"]
  },
  {
    id: 8, name: "Bowl khoai lang kimchi", category: "Kimchi", kcal: 440,
    img: IMG + "Food.jpg",
    desc: "Khoai lang luộc, ức gà, kimchi, rau luộc và kiwi — vừa no vừa dễ tiêu.",
    ingredients: ["Khoai lang", "Ức gà", "Kimchi", "Rau luộc", "Kiwi"]
  },
  {
    id: 9, name: "Salad khoai lang & kimchi", category: "Kimchi", kcal: 380,
    img: IMG + "125189449_783237715740861_4999217735216845974_n.jpg",
    desc: "Khoai lang, ức gà kimchi, dưa leo, cà chua bi và cải tím thái sợi.",
    ingredients: ["Khoai lang", "Kimchi", "Dưa leo", "Cà chua bi", "Cải tím", "Rau mầm"]
  },
  {
    id: 10, name: "Bowl rong biển cà chua", category: "Salad", kcal: 300,
    img: IMG + "125225093_783237865740846_5166812908376459426_n.jpg",
    desc: "Gà xé, cà chua, ngô, dưa leo, kimchi và rong biển rắc rau mùi.",
    ingredients: ["Gà xé", "Cà chua", "Ngô", "Dưa leo", "Kimchi", "Rong biển"]
  },
  {
    id: 11, name: "Bowl trứng cuộn kimchi", category: "Kimchi", kcal: 450,
    img: IMG + "125308157_783237535740879_3361990687035556090_n.jpg",
    desc: "Kimchi, gà xé, thịt bò, trứng ốp la, trứng cuộn rau củ và ớt chuông.",
    ingredients: ["Kimchi", "Gà xé", "Thịt bò", "Trứng", "Ớt chuông", "Bông cải"]
  },
  {
    id: 12, name: "Gà xào cà rốt cà chua", category: "Ức gà", kcal: 340,
    img: IMG + "125209675_783237805740852_4815440118268093782_n.jpg",
    desc: "Ức gà xào cà rốt, cà chua và rau mùi, dọn kèm rau rừng luộc.",
    ingredients: ["Ức gà", "Cà rốt", "Cà chua", "Rau mùi", "Rau luộc", "Chanh"]
  }
];

const NEWS = [
  {
    id: 1, category: "Dinh dưỡng", date: "2026-12-10", read: 4,
    title: "Ức gà: nguồn đạm nạc được yêu thích nhất của người ăn healthy",
    img: IMG + "125273819_783237762407523_4050810593785493891_n.jpg",
    summary: "Vì sao ức gà luôn có mặt trong thực đơn eat clean và cách chế biến để không bị khô.",
    body: [
      "Ức gà chứa nhiều protein, ít chất béo và rất dễ kết hợp với rau củ, ngũ cốc.",
      "Để thịt không bị khô, hãy ướp nhẹ với muối, tiêu, chút dầu ô liu rồi áp chảo lửa vừa, mỗi mặt 4–5 phút. Nghỉ thịt vài phút trước khi cắt.",
      "Bạn cũng có thể luộc rồi xé sợi để trộn salad — cách này rất tiện cho việc chuẩn bị cả tuần."
    ]
  },
  {
    id: 2, category: "Xu hướng", date: "2026-12-08", read: 3,
    title: "Kimchi tại nhà: món lên men tốt cho đường ruột",
    img: IMG + "125189449_783237715740861_4999217735216845974_n.jpg",
    summary: "Kimchi vừa giúp bữa ăn đậm vị vừa bổ sung lợi khuẩn. Một vài lưu ý khi ăn mỗi ngày.",
    body: [
      "Kimchi là thực phẩm lên men giàu lợi khuẩn, ít calo và tạo vị cay chua rất kích thích.",
      "Tuy nhiên kimchi khá mặn, hãy ăn một lượng vừa phải — khoảng 2–3 thìa mỗi bữa — và kết hợp với khoai lang, gà luộc hoặc cơm gạo lứt."
    ]
  },
  {
    id: 3, category: "Công thức", date: "2026-12-05", read: 5,
    title: "Meal prep 1 giờ cho cả tuần ăn healthy",
    img: IMG + "125359553_783237625740870_7125055859767668357_n.jpg",
    summary: "Nấu một lần, ăn nhiều bữa: quy trình 4 bước giúp bạn tiết kiệm thời gian và giữ chế độ ăn đều đặn.",
    body: [
      "Bước 1: luộc hoặc nướng đạm (ức gà, trứng, cá). Bước 2: nấu một nồi gạo lứt hoặc khoai lang.",
      "Bước 3: rửa, cắt sẵn rau củ và bảo quản trong hộp kín. Bước 4: chia khẩu phần vào hộp, để sốt riêng để rau luôn giòn.",
      "Đồ ăn đã nấu chín nên dùng trong 3–4 ngày khi bảo quản trong tủ lạnh."
    ]
  },
  {
    id: 4, category: "Dinh dưỡng", date: "2026-12-02", read: 4,
    title: "Gạo lứt hay gạo trắng? Chọn sao cho đúng với mục tiêu của bạn",
    img: IMG + "125405247_783237829074183_4804253286009905990_n.jpg",
    summary: "Gạo lứt giàu chất xơ và no lâu hơn, nhưng gạo trắng vẫn có chỗ đứng trong thực đơn cân bằng.",
    body: [
      "Gạo lứt giữ lại lớp cám nên chứa nhiều chất xơ, vitamin nhóm B và khoáng chất hơn gạo trắng.",
      "Nếu bạn muốn no lâu và kiểm soát đường huyết, gạo lứt là lựa chọn tốt. Nếu hệ tiêu hóa nhạy cảm hoặc tập nặng cần nạp carb nhanh, gạo trắng vẫn ổn khi ăn đúng khẩu phần."
    ]
  },
  {
    id: 5, category: "Mẹo vặt", date: "2026-11-28", read: 2,
    title: "5 mẹo giữ rau luôn xanh giòn trong tủ lạnh",
    img: IMG + "125209675_783237805740852_4815440118268093782_n.jpg",
    summary: "Rau tươi lâu hơn chỉ nhờ vài thay đổi nhỏ trong cách rửa và bảo quản.",
    body: [
      "Rửa rau và để thật ráo nước trước khi cho vào hộp. Lót một lớp giấy thấm để hút ẩm.",
      "Không để rau cạnh trái cây chín như chuối, táo vì khí ethylene làm rau nhanh héo. Rau mùi và húng nên cắm cuống vào ly nước như cắm hoa."
    ]
  },
  {
    id: 6, category: "Xu hướng", date: "2026-11-25", read: 3,
    title: "Bowl meal: cách xây dựng một bữa ăn cân bằng trong một chiếc tô",
    img: IMG + "125212397_783237652407534_7933299859434088175_n.jpg",
    summary: "Công thức đơn giản: đạm + tinh bột tốt + nhiều rau + chút chất béo lành mạnh.",
    body: [
      "Một bowl cân bằng gồm khoảng 1/4 đạm, 1/4 tinh bột nguyên cám hoặc củ, và 1/2 là rau.",
      "Thêm một ít chất béo tốt như bơ, hạt hoặc dầu ô liu, cùng một loại sốt nhẹ để tăng hương vị."
    ]
  },
  {
    id: 7, category: "Công thức", date: "2026-11-20", read: 4,
    title: "Sốt cam cay ngọt cho ức gà — chỉ với 4 nguyên liệu",
    img: IMG + "125309661_783237582407541_5968434559580551248_n.jpg",
    summary: "Một loại sốt nhẹ, ít đường, hợp với gà, cá và cả rau củ nướng.",
    body: [
      "Trộn nước cam vắt, một chút tương ớt, tỏi băm và mật ong. Đun nhỏ lửa đến khi sệt nhẹ.",
      "Rưới lên ức gà vừa áp chảo xong hoặc dùng làm sốt chấm rau luộc."
    ]
  }
];

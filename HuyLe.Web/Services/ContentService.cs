using HuyLe.Web.Models;

namespace HuyLe.Web.Services;

/// <summary>Nguồn dữ liệu món ăn và tin tức (in-memory). Sửa file này để thêm/bớt nội dung.</summary>
public class ContentService
{
    private const string Img = "/Images/";

    public IReadOnlyList<Food> Foods { get; } = new List<Food>
    {
        new(1, "Bowl tôm trứng ốp la", "Hải sản", 420, Img + "125552615_783237679074198_1184664804834095282_n.jpg",
            "Tôm xào tỏi mùi tây, cà chua nướng, xoài và trứng ốp la trên nền xà lách xoăn.",
            ["Tôm", "Trứng gà", "Cà chua bi", "Xoài", "Xà lách xoăn", "Mùi tây"])
            { Popularity = 55 },
        new(2, "Cơm gạo lứt cá & trứng luộc", "Gạo lứt", 480, Img + "125405247_783237829074183_4804253286009905990_n.jpg",
            "Gạo lứt đỏ ăn cùng cá xé xào cay, trứng luộc, dưa leo và cà pháo tím.",
            ["Gạo lứt đỏ", "Cá xé", "Trứng luộc", "Dưa leo", "Cà pháo"])
            { Popularity = 92 },
        new(3, "Ức gà sốt cam & ngô", "Ức gà", 390, Img + "125273819_783237762407523_4050810593785493891_n.jpg",
            "Ức gà áp chảo sốt cam, ăn kèm ngô ngọt, bắp non, cà rốt bào và xà lách.",
            ["Ức gà", "Ngô ngọt", "Bắp non", "Cà rốt", "Cà chua bi", "Xà lách"])
            { Popularity = 78 },
        new(4, "Salad ức gà xé", "Salad", 310, Img + "125359553_783237625740870_7125055859767668357_n.jpg",
            "Salad tươi giòn với ức gà xé, ngô, dưa leo, cà chua và rau mùi.",
            ["Ức gà xé", "Xà lách", "Ngô", "Dưa leo", "Cà chua"])
            { Popularity = 40 },
        new(5, "Bowl ức gà rong biển", "Ức gà", 410, Img + "125212397_783237652407534_7933299859434088175_n.jpg",
            "Ức gà thái hạt lựu, trứng cuộn, súp lơ, bông cải và rong biển rắc trên cùng.",
            ["Ức gà", "Trứng cuộn", "Súp lơ", "Bông cải xanh", "Rong biển", "Cà rốt"])
            { Popularity = 85 },
        new(6, "Cơm ức gà rau củ xào", "Cơm", 520, Img + "food2.jpg",
            "Cơm trắng với ức gà xào ớt chuông, bông cải, súp lơ, bắp non và ngô.",
            ["Cơm trắng", "Ức gà", "Ớt chuông", "Bông cải", "Súp lơ", "Bắp non"])
            { Popularity = 66 },
        new(7, "Ức gà, kiwi & cam", "Ức gà", 360, Img + "125309661_783237582407541_5968434559580551248_n.jpg",
            "Ức gà áp chảo rắc rong biển cùng bông cải, cà rốt, kiwi và cam hồng.",
            ["Ức gà", "Rong biển", "Bông cải xanh", "Cà rốt", "Kiwi", "Cam"])
            { Popularity = 30 },
        new(8, "Bowl khoai lang kimchi", "Kimchi", 440, Img + "Food.jpg",
            "Khoai lang luộc, ức gà, kimchi, rau luộc và kiwi — vừa no vừa dễ tiêu.",
            ["Khoai lang", "Ức gà", "Kimchi", "Rau luộc", "Kiwi"])
            { Popularity = 97 },
        new(9, "Salad khoai lang & kimchi", "Kimchi", 380, Img + "125189449_783237715740861_4999217735216845974_n.jpg",
            "Khoai lang, ức gà kimchi, dưa leo, cà chua bi và cải tím thái sợi.",
            ["Khoai lang", "Kimchi", "Dưa leo", "Cà chua bi", "Cải tím", "Rau mầm"])
            { Popularity = 71 },
        new(10, "Bowl rong biển cà chua", "Salad", 300, Img + "125225093_783237865740846_5166812908376459426_n.jpg",
            "Gà xé, cà chua, ngô, dưa leo, kimchi và rong biển rắc rau mùi.",
            ["Gà xé", "Cà chua", "Ngô", "Dưa leo", "Kimchi", "Rong biển"])
            { Popularity = 48 },
        new(11, "Bowl trứng cuộn kimchi", "Kimchi", 450, Img + "125308157_783237535740879_3361990687035556090_n.jpg",
            "Kimchi, gà xé, thịt bò, trứng ốp la, trứng cuộn rau củ và ớt chuông.",
            ["Kimchi", "Gà xé", "Thịt bò", "Trứng", "Ớt chuông", "Bông cải"])
            { Popularity = 88 },
        new(12, "Gà xào cà rốt cà chua", "Ức gà", 340, Img + "125209675_783237805740852_4815440118268093782_n.jpg",
            "Ức gà xào cà rốt, cà chua và rau mùi, dọn kèm rau rừng luộc.",
            ["Ức gà", "Cà rốt", "Cà chua", "Rau mùi", "Rau luộc", "Chanh"])
            { Popularity = 60 },
    };

    public IReadOnlyList<Article> Articles { get; } = new List<Article>
    {
        new(1, "Ức gà: nguồn đạm nạc được yêu thích nhất của người ăn healthy", "Dinh dưỡng", new(2026, 12, 10), 4,
            Img + "125273819_783237762407523_4050810593785493891_n.jpg",
            "Vì sao ức gà luôn có mặt trong thực đơn eat clean và cách chế biến để không bị khô.",
            [
                "Ức gà chứa nhiều protein, ít chất béo và rất dễ kết hợp với rau củ, ngũ cốc.",
                "Để thịt không bị khô, hãy ướp nhẹ với muối, tiêu, chút dầu ô liu rồi áp chảo lửa vừa, mỗi mặt 4–5 phút. Nghỉ thịt vài phút trước khi cắt.",
                "Bạn cũng có thể luộc rồi xé sợi để trộn salad — cách này rất tiện cho việc chuẩn bị cả tuần."
            ]),
        new(2, "Kimchi tại nhà: món lên men tốt cho đường ruột", "Xu hướng", new(2026, 12, 8), 3,
            Img + "125189449_783237715740861_4999217735216845974_n.jpg",
            "Kimchi vừa giúp bữa ăn đậm vị vừa bổ sung lợi khuẩn. Một vài lưu ý khi ăn mỗi ngày.",
            [
                "Kimchi là thực phẩm lên men giàu lợi khuẩn, ít calo và tạo vị cay chua rất kích thích.",
                "Tuy nhiên kimchi khá mặn, hãy ăn một lượng vừa phải — khoảng 2–3 thìa mỗi bữa — và kết hợp với khoai lang, gà luộc hoặc cơm gạo lứt."
            ]),
        new(3, "Meal prep 1 giờ cho cả tuần ăn healthy", "Công thức", new(2026, 12, 5), 5,
            Img + "125359553_783237625740870_7125055859767668357_n.jpg",
            "Nấu một lần, ăn nhiều bữa: quy trình 4 bước giúp bạn tiết kiệm thời gian và giữ chế độ ăn đều đặn.",
            [
                "Bước 1: luộc hoặc nướng đạm (ức gà, trứng, cá). Bước 2: nấu một nồi gạo lứt hoặc khoai lang.",
                "Bước 3: rửa, cắt sẵn rau củ và bảo quản trong hộp kín. Bước 4: chia khẩu phần vào hộp, để sốt riêng để rau luôn giòn.",
                "Đồ ăn đã nấu chín nên dùng trong 3–4 ngày khi bảo quản trong tủ lạnh."
            ]),
        new(4, "Gạo lứt hay gạo trắng? Chọn sao cho đúng với mục tiêu của bạn", "Dinh dưỡng", new(2026, 12, 2), 4,
            Img + "125405247_783237829074183_4804253286009905990_n.jpg",
            "Gạo lứt giàu chất xơ và no lâu hơn, nhưng gạo trắng vẫn có chỗ đứng trong thực đơn cân bằng.",
            [
                "Gạo lứt giữ lại lớp cám nên chứa nhiều chất xơ, vitamin nhóm B và khoáng chất hơn gạo trắng.",
                "Nếu bạn muốn no lâu và kiểm soát đường huyết, gạo lứt là lựa chọn tốt. Nếu hệ tiêu hóa nhạy cảm hoặc tập nặng cần nạp carb nhanh, gạo trắng vẫn ổn khi ăn đúng khẩu phần."
            ]),
        new(5, "5 mẹo giữ rau luôn xanh giòn trong tủ lạnh", "Mẹo vặt", new(2026, 11, 28), 2,
            Img + "125209675_783237805740852_4815440118268093782_n.jpg",
            "Rau tươi lâu hơn chỉ nhờ vài thay đổi nhỏ trong cách rửa và bảo quản.",
            [
                "Rửa rau và để thật ráo nước trước khi cho vào hộp. Lót một lớp giấy thấm để hút ẩm.",
                "Không để rau cạnh trái cây chín như chuối, táo vì khí ethylene làm rau nhanh héo. Rau mùi và húng nên cắm cuống vào ly nước như cắm hoa."
            ]),
        new(6, "Bowl meal: cách xây dựng một bữa ăn cân bằng trong một chiếc tô", "Xu hướng", new(2026, 11, 25), 3,
            Img + "125212397_783237652407534_7933299859434088175_n.jpg",
            "Công thức đơn giản: đạm + tinh bột tốt + nhiều rau + chút chất béo lành mạnh.",
            [
                "Một bowl cân bằng gồm khoảng 1/4 đạm, 1/4 tinh bột nguyên cám hoặc củ, và 1/2 là rau.",
                "Thêm một ít chất béo tốt như bơ, hạt hoặc dầu ô liu, cùng một loại sốt nhẹ để tăng hương vị."
            ]),
        new(7, "Sốt cam cay ngọt cho ức gà — chỉ với 4 nguyên liệu", "Công thức", new(2026, 11, 20), 4,
            Img + "125309661_783237582407541_5968434559580551248_n.jpg",
            "Một loại sốt nhẹ, ít đường, hợp với gà, cá và cả rau củ nướng.",
            [
                "Trộn nước cam vắt, một chút tương ớt, tỏi băm và mật ong. Đun nhỏ lửa đến khi sệt nhẹ.",
                "Rưới lên ức gà vừa áp chảo xong hoặc dùng làm sốt chấm rau luộc."
            ]),
    };
}

namespace HuyLe.Web.Models;

public record Food(
    int Id,
    string Name,
    string Category,
    int Kcal,
    string Image,
    string Description,
    string[] Ingredients)
{
    /// <summary>Độ phổ biến (dùng cho sort_method = popular_first).</summary>
    public int Popularity { get; init; }
}

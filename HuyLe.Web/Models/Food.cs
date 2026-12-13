namespace HuyLe.Web.Models;

public record Food(
    int Id,
    string Name,
    string Category,
    int Kcal,
    string Image,
    string Description,
    string[] Ingredients);

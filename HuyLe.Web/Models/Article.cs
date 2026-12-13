namespace HuyLe.Web.Models;

public record Article(
    int Id,
    string Title,
    string Category,
    DateOnly Date,
    int ReadMinutes,
    string Image,
    string Summary,
    string[] Body);

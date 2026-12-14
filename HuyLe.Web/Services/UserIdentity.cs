namespace HuyLe.Web.Services;

/// <summary>Dùng chung cho mọi trang: xác định user ID và attributes gửi cho Optimizely.</summary>
public static class UserIdentity
{
    /// <summary>
    /// Ưu tiên ?uid=... (demo), nếu không thì lấy cookie "uid", nếu chưa có thì sinh ngẫu nhiên.
    /// ?uid=new để sinh ID mới. Trong ứng dụng thật hãy dùng ID tài khoản hoặc GUID.
    /// </summary>
    public static string GetOrCreate(HttpContext http)
    {
        var requested = http.Request.Query["uid"].ToString();
        string? userId = string.IsNullOrEmpty(requested)
            ? http.Request.Cookies["uid"]
            : (requested == "new" ? null : requested);

        if (userId is { Length: > 64 }) userId = userId[..64];

        var mustSaveCookie = !string.IsNullOrEmpty(requested) || string.IsNullOrEmpty(userId);
        if (string.IsNullOrEmpty(userId)) userId = Random.Shared.Next(1000, 9999).ToString();

        if (mustSaveCookie)
            http.Response.Cookies.Append("uid", userId,
                new CookieOptions { HttpOnly = true, MaxAge = TimeSpan.FromDays(365) });

        return userId;
    }

    /// <summary>Demo: /?country=VN&amp;logged_in=true. Tên và kiểu phải khớp attribute trong Optimizely.</summary>
    public static Dictionary<string, object> GetAttributes(HttpRequest request)
    {
        var attributes = new Dictionary<string, object>();
        var country = request.Query["country"].ToString();
        if (!string.IsNullOrWhiteSpace(country)) attributes["country"] = country;                 // string
        if (bool.TryParse(request.Query["logged_in"], out var loggedIn)) attributes["logged_in"] = loggedIn; // bool
        return attributes;
    }
}

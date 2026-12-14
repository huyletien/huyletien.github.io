using OptimizelySDK;
using OptimizelySDK.Entity;

namespace HuyLe.Web.Services;

public record FlagResult(
    string State,                       // NotConfigured | Error | Decided
    string Message,
    string UserId,
    string FlagKey,
    bool? Enabled = null,
    string? VariationKey = null,
    string? RuleKey = null,
    IDictionary<string, object?>? Variables = null,
    string[]? Reasons = null,
    IDictionary<string, object>? Attributes = null);

/// <summary>
/// Bọc Optimizely Feature Experimentation client (quickstart Step 1).
/// Đăng ký singleton: client chỉ nên tạo một lần cho cả ứng dụng.
/// </summary>
public sealed class FeatureFlagService : IDisposable
{
    private readonly Optimizely? _client;
    private readonly ILogger<FeatureFlagService> _log;

    public FeatureFlagService(IConfiguration config, ILogger<FeatureFlagService> log)
    {
        _log = log;
        var sdkKey = config["Optimizely:SdkKey"];
        if (string.IsNullOrWhiteSpace(sdkKey))
        {
            _log.LogWarning("Optimizely:SdkKey is not set; feature flags are disabled.");
            return;
        }

        var client = OptimizelyFactory.NewDefaultInstance(sdkKey);
        if (!client.IsValid)
        {
            _log.LogError("Optimizely client is invalid. Check the SDK key.");
            client.Dispose();
            return;
        }
        _client = client;
    }

    /// <param name="attributes">Thuộc tính người dùng (vd country, logged_in) để Optimizely so với Audience.</param>
    public FlagResult Decide(string userId, string flagKey, IDictionary<string, object>? attributes = null)
    {
        if (_client is null)
            return new FlagResult("NotConfigured",
                "Chưa có SDK key hoặc key không hợp lệ (Optimizely:SdkKey).", userId, flagKey, Attributes: attributes);

        var user = _client.CreateUserContext(userId, ToUserAttributes(attributes));
        var decision = user.Decide(flagKey);

        // Rỗng VariationKey nghĩa là lỗi nghiêm trọng (vd: flag chưa tồn tại)
        if (string.IsNullOrEmpty(decision.VariationKey))
            return new FlagResult("Error", "Decide không trả về variation — xem Reasons.",
                userId, flagKey, Reasons: decision.Reasons, Attributes: attributes);

        return new FlagResult("Decided", "OK", userId, flagKey,
            decision.Enabled, decision.VariationKey, decision.RuleKey,
            decision.Variables.ToDictionary(), decision.Reasons, attributes);
    }

    /// <summary>Gửi sự kiện (vd "purchase") để Optimizely tính metric cho A/B test.</summary>
    public bool TrackEvent(string userId, string eventName, IDictionary<string, object>? attributes = null)
    {
        if (_client is null) return false;
        var user = _client.CreateUserContext(userId, ToUserAttributes(attributes));
        user.TrackEvent(eventName);
        return true;
    }

    private static UserAttributes ToUserAttributes(IDictionary<string, object>? attributes)
    {
        var result = new UserAttributes();
        foreach (var (key, value) in attributes ?? new Dictionary<string, object>())
            result[key] = value;
        return result;
    }

    public void Dispose() => _client?.Dispose();
}

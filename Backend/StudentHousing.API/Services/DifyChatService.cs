using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

namespace StudentHousing.API.Services;

public class DifyChatService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    public DifyChatService(
        HttpClient httpClient,
        IConfiguration configuration)
    {
        _httpClient = httpClient;
        _configuration = configuration;
    }

    public async Task<DifyChatResult> SendMessageAsync(
        string message,
        string? conversationId = null)
    {
        var apiKey = _configuration["Dify:ApiKey"];

        if (string.IsNullOrWhiteSpace(apiKey))
            throw new InvalidOperationException("Dify API Key is missing.");

        var requestBody = new
        {
            inputs = new { },
            query = message,
            response_mode = "blocking",
            conversation_id = conversationId ?? "",
            user = "student-housing-user"
        };

        var json = JsonSerializer.Serialize(requestBody);

        using var request = new HttpRequestMessage(
            HttpMethod.Post,
            "https://api.dify.ai/v1/chat-messages");

        request.Headers.Authorization =
            new AuthenticationHeaderValue("Bearer", apiKey);

        request.Content = new StringContent(
            json,
            Encoding.UTF8,
            "application/json");

        using var response = await _httpClient.SendAsync(request);

        var responseContent =
            await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
            throw new HttpRequestException(
                $"Dify API Error: {(int)response.StatusCode} - {responseContent}");

        using var document = JsonDocument.Parse(responseContent);

        var answer = document.RootElement
            .GetProperty("answer")
            .GetString() ?? "";

        var newConversationId = document.RootElement
            .GetProperty("conversation_id")
            .GetString() ?? "";

        return new DifyChatResult
        {
            Answer = answer,
            ConversationId = newConversationId
        };
    }
}

public class DifyChatResult
{
    public string Answer { get; set; } = string.Empty;

    public string ConversationId { get; set; } = string.Empty;
}
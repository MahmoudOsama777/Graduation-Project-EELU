using Microsoft.AspNetCore.Mvc;
using StudentHousing.API.Services;

namespace StudentHousing.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly DifyChatService _difyChatService;

    public ChatController(DifyChatService difyChatService)
    {
        _difyChatService = difyChatService;
    }

    [HttpPost("send")]
    public async Task<IActionResult> SendMessage(
        [FromBody] ChatRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest(new
            {
                message = "Message cannot be empty."
            });
        }

        try
        {
            var result = await _difyChatService.SendMessageAsync(
                request.Message,
                request.ConversationId
            );

            return Ok(new
            {
                answer = result.Answer,
                conversationId = result.ConversationId
            });
        }
        catch (HttpRequestException ex)
        {
            return StatusCode(502, new
            {
                message = "Could not communicate with the chatbot.",
                error = ex.Message
            });
        }
    }
}

public class ChatRequest
{
    public string Message { get; set; } = string.Empty;

    public string? ConversationId { get; set; }
}
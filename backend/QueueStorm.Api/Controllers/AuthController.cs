using Microsoft.AspNetCore.Mvc;
using QueueStorm.Api.DTOs;
using QueueStorm.Api.Services;

namespace QueueStorm.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;
    private readonly SessionService _sessionService;

    public AuthController(AuthService authService, SessionService sessionService)
    {
        _authService = authService;
        _sessionService = sessionService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest req)
    {
        var (success, message, token) = await _authService.RegisterAsync(req);
        if (!success) return BadRequest(new { error = message });
        return Ok(new { message, token });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        var (success, message, token, name) = await _authService.LoginAsync(req);
        if (!success) return Unauthorized(new { error = message });
        return Ok(new { message, token, name });
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        var token = Request.Headers["X-Session-Token"].FirstOrDefault();
        if (!string.IsNullOrEmpty(token))
            await _sessionService.InvalidateSessionAsync(token);
        return Ok(new { message = "Logged out." });
    }
}
using QueueStorm.Api.Services;

namespace QueueStorm.Api.Middleware;

public class AuthMiddleware
{
    private readonly RequestDelegate _next;

    public AuthMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context, SessionService sessionService)
    {
        var path = context.Request.Path.Value ?? "";

        var publicPaths = new[] { "/health", "/analyze-ticket", "/api/auth/login", "/api/auth/register" };
        if (publicPaths.Any(p => path.Equals(p, StringComparison.OrdinalIgnoreCase)))
        {
            await _next(context);
            return;
        }

        var token = context.Request.Headers["X-Session-Token"].FirstOrDefault();
        if (string.IsNullOrEmpty(token))
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsJsonAsync(new { error = "No session token provided." });
            return;
        }

        var user = await sessionService.ValidateSessionAsync(token);
        if (user == null)
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsJsonAsync(new { error = "Invalid or expired session." });
            return;
        }

        context.Items["User"] = user;
        await _next(context);
    }
}
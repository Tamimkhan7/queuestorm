using Microsoft.EntityFrameworkCore;
using QueueStorm.Api.Data;
using QueueStorm.Api.DTOs;
using QueueStorm.Api.Models;

namespace QueueStorm.Api.Services;

public class AuthService
{
    private readonly AppDbContext _db;
    private readonly SessionService _sessionService;

    public AuthService(AppDbContext db, SessionService sessionService)
    {
        _db = db;
        _sessionService = sessionService;
    }

    public async Task<(bool success, string message, string? token)> RegisterAsync(RegisterRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Name) ||
            string.IsNullOrWhiteSpace(req.Email) ||
            string.IsNullOrWhiteSpace(req.Password))
            return (false, "All fields are required.", null);

        if (await _db.Users.AnyAsync(u => u.Email == req.Email))
            return (false, "Email already registered.", null);

        var user = new User
        {
            Name = req.Name.Trim(),
            Email = req.Email.Trim().ToLower(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password)
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var token = await _sessionService.CreateSessionAsync(user.Id);
        return (true, "Registered successfully.", token);
    }

    public async Task<(bool success, string message, string? token, string? name)> LoginAsync(LoginRequest req)
    {
        var user = await _db.Users
            .FirstOrDefaultAsync(u => u.Email == req.Email.Trim().ToLower());

        if (user == null || !BCrypt.Net.BCrypt.Verify(req.Password, user.PasswordHash))
            return (false, "Invalid email or password.", null, null);

        var token = await _sessionService.CreateSessionAsync(user.Id);
        return (true, "Login successful.", token, user.Name);
    }
}
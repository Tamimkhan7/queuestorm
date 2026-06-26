using Microsoft.EntityFrameworkCore;
using QueueStorm.Api.Data;
using QueueStorm.Api.Models;

namespace QueueStorm.Api.Services;

public class SessionService
{
    private readonly AppDbContext _db;

    public SessionService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<string> CreateSessionAsync(int userId)
    {
        // Deactivate old sessions
        var oldSessions = await _db.Sessions
            .Where(s => s.UserId == userId && s.IsActive)
            .ToListAsync();
        foreach (var s in oldSessions)
            s.IsActive = false;

        var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray()) +
                    Convert.ToBase64String(Guid.NewGuid().ToByteArray());

        var session = new Session
        {
            UserId = userId,
            Token = token,
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddHours(24),
            IsActive = true
        };

        _db.Sessions.Add(session);
        await _db.SaveChangesAsync();
        return token;
    }

    public async Task<User?> ValidateSessionAsync(string token)
    {
        var session = await _db.Sessions
            .Include(s => s.User)
            .FirstOrDefaultAsync(s =>
                s.Token == token &&
                s.IsActive &&
                s.ExpiresAt > DateTime.UtcNow);

        return session?.User;
    }

    public async Task InvalidateSessionAsync(string token)
    {
        var session = await _db.Sessions
            .FirstOrDefaultAsync(s => s.Token == token);
        if (session != null)
        {
            session.IsActive = false;
            await _db.SaveChangesAsync();
        }
    }
}
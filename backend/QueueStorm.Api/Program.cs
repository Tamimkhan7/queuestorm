using Microsoft.EntityFrameworkCore;
using QueueStorm.Api.Data;
using QueueStorm.Api.Middleware;
using QueueStorm.Api.Services;

var builder = WebApplication.CreateBuilder(args);


var connStr = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection")
    ?? throw new Exception("Connection string not configured.");

builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlServer(connStr));


builder.Services.AddScoped<SessionService>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddHttpClient<ClaudeService>();
builder.Services.AddScoped<ClaudeService>();


builder.Services.AddCors(opt =>
    opt.AddDefaultPolicy(p =>
        p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));

builder.Services.AddControllers();

var app = builder.Build();


using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

app.UseCors();
app.UseMiddleware<AuthMiddleware>();
app.MapControllers();

app.Run();
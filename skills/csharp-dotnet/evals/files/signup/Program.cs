using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IGreeter, SmtpGreeter>();
builder.Services.AddHostedService<OutboxPump>();

var app = builder.Build();

app.MapPost("/signups", (Signup signup, IGreeter greeter) =>
    TypedResults.Ok(greeter.Greet(signup.Name)));

app.Run();

public sealed record Signup([Required, MinLength(3)] string Name, [Range(1, 10)] int Seats);

public interface IGreeter { string Greet(string name); }

public sealed class SmtpGreeter : IGreeter { public string Greet(string name) => $"smtp:{name}"; }

public sealed class OutboxPump : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await Task.Delay(TimeSpan.FromHours(1), stoppingToken);
        throw new InvalidOperationException("broker unreachable");
    }
}

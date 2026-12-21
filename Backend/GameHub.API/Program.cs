using Microsoft.AspNetCore.Builder;
using GameHub.DAL.Data;
using Microsoft.EntityFrameworkCore;
using GameHub.DAL.Interfaces;
using GameHub.DAL.Repositories;
using GameHub.BLL.Interfaces;
using GameHub.BLL.Services;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<GameHubDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();


// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddScoped<IPlayerRepository, PlayerRepository>();

builder.Services.AddScoped<IPlayerService, PlayerService>();

builder.Services.AddScoped<IMatchRepository, MatchRepository>();

builder.Services.AddScoped<IMatchService, MatchService>();

builder.Services.AddScoped<IScoreRepository, ScoreRepository>();

builder.Services.AddScoped<IScoreService, ScoreService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    app.UseSwaggerUI(options =>
    {
        options.RoutePrefix = "swagger";

        options.SwaggerEndpoint(
            "/openapi/v1.json",
            "GameHub API V1");
    });
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

using backend_colegio.DataContext;
using backend_colegio.Services;
using backend_colegio.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var cs = builder.Configuration.GetConnectionString("Default");
builder.Services.AddDbContext<ColegioDbContext>(o => o.UseMySql(cs, ServerVersion.AutoDetect(cs)));
builder.Services.AddScoped<IMatricula, MatriculaService>();
builder.Services.AddScoped<INivel, NivelService>();
builder.Services.AddScoped<IAnio, AnioService>();
builder.Services.AddCors(o => o.AddPolicy("front", p => p
    .WithOrigins("http://localhost:4200")
    .AllowAnyHeader()
    .AllowAnyMethod()));

var app = builder.Build();

app.UseHttpsRedirection();
app.UseCors("front");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

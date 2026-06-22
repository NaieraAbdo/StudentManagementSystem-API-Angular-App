using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;
using StudentManagementAPI.Services;
using System.Text.Json.Serialization;

namespace StudentManagementAPI
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers()
                 .AddJsonOptions(options =>
                 {
                     options.JsonSerializerOptions.ReferenceHandler =
                         ReferenceHandler.IgnoreCycles;
                 });
            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

            //
            //builder.Services.AddOpenApi();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            builder.Services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(
                builder.Configuration.GetConnectionString("DefaultConnection")));

            builder.Services.AddScoped<StudentService>();
            builder.Services.AddScoped<DepartmentService>();
            builder.Services.AddScoped<CourseService>();
            builder.Services.AddScoped<StudentCourseService>();
            builder.Services.AddScoped<DegreeService>();

            //
            //builder.Services.AddCors(options =>
            //{
            //    options.AddPolicy("AllowAngular",
            //        policy =>
            //        {
            //            policy.AllowAnyOrigin()
            //                  .AllowAnyHeader()
            //                  .AllowAnyMethod();
            //        });
            //});
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AngularPolicy",
                    policy =>
                    {
                        policy.AllowAnyOrigin()
                              .AllowAnyHeader()
                              .AllowAnyMethod();
                    });
            });


            var app = builder.Build();

            //
            //app.UseCors("AllowAngular");

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                //
                //app.MapOpenApi();
                app.UseSwagger();
                app.UseSwaggerUI();
            }
            
            
            app.UseCors("AngularPolicy");


            app.UseHttpsRedirection();


            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}

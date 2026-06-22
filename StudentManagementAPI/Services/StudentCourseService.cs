using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;
using Microsoft.EntityFrameworkCore;


namespace StudentManagementAPI.Services
{
    public class StudentCourseService
    {
        private readonly AppDbContext _context;

        public StudentCourseService(AppDbContext context)
        {
            _context = context;
        }

        public async Task AssignCourses(AssignCoursesDto dto)
        {
            var oldCourses = await _context.StudentCourses
                .Where(sc => sc.StudentId == dto.StudentId)
                .ToListAsync();

            _context.StudentCourses.RemoveRange(oldCourses);

            foreach (var courseId in dto.CourseIds)
            {
                _context.StudentCourses.Add(new StudentCourse
                {
                    StudentId = dto.StudentId,
                    CourseId = courseId,
                    Grade = 0
                });
            }

            await _context.SaveChangesAsync();
        }

        public async Task<List<int>> GetStudentCourses(int studentId)
        {
            return await _context.StudentCourses
                .Where(sc => sc.StudentId == studentId)
                .Select(sc => sc.CourseId)
                .ToListAsync();
        }

        public async Task<List<StudentCoursesViewDto>> GetAllStudentsCourses()
        {
            return await _context.Students
                .Include(s => s.Department)
                .Include(s => s.StudentCourses)
                    .ThenInclude(sc => sc.Course)
                .Select(s => new StudentCoursesViewDto
                {
                    StudentName = s.Name,

                    DepartmentName = s.Department!.Name,

                    Courses = s.StudentCourses
                        .Select(sc => sc.Course!.Name)
                        .ToList()
                })
                .ToListAsync();
        }
    }
}

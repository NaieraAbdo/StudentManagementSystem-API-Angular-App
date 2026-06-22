using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using Microsoft.EntityFrameworkCore;


namespace StudentManagementAPI.Services
{
    public class DegreeService
    {
        private readonly AppDbContext _context;

        public DegreeService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<CourseDto>> GetCoursesByDepartment(int departmentId)
        {
            return await _context.Courses
                .Where(c => c.DepartmentId == departmentId)
                .Select(c => new CourseDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    DepartmentId = c.DepartmentId,
                    DepartmentName = c.Department!.Name
                })
                .ToListAsync();
        }

        public async Task<List<StudentGradeDto>> GetStudentsByCourse(int courseId)
        {
            return await _context.StudentCourses
                .Where(sc => sc.CourseId == courseId)
                .Select(sc => new StudentGradeDto
                {
                    StudentId = sc.StudentId,
                    StudentName = sc.Student!.Name,
                    Grade = sc.Grade
                })
                .ToListAsync();
        }

        public async Task SaveGrades(List<SaveGradesDto> grades)
        {
            foreach (var item in grades)
            {
                var studentCourse =
                    await _context.StudentCourses
                    .FirstOrDefaultAsync(sc =>
                        sc.StudentId == item.StudentId &&
                        sc.CourseId == item.CourseId);

                if (studentCourse != null)
                {
                    studentCourse.Grade = item.Grade;
                }
            }

            await _context.SaveChangesAsync();
        }
    }
}

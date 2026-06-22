using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Services
{
    public class CourseService
    {
        private readonly AppDbContext _context;

        public CourseService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<CourseDto>> GetAll()
        {
            return await _context.Courses
                .Include(c => c.Department)
                .Select(c => new CourseDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    DepartmentId = c.DepartmentId,
                    DepartmentName = c.Department!.Name
                })
                .ToListAsync();
        }

        public async Task<CourseDto?> GetById(int id)
        {
            return await _context.Courses
                .Include(c => c.Department)
                .Where(c => c.Id == id)
                .Select(c => new CourseDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    DepartmentId = c.DepartmentId,
                    DepartmentName = c.Department!.Name
                })
                .FirstOrDefaultAsync();
        }

        public async Task<Course> Add(Course course)
        {
            _context.Courses.Add(course);

            await _context.SaveChangesAsync();

            return course;
        }

        public async Task<bool> Update(int id, Course course)
        {
            var existingCourse =
                await _context.Courses.FindAsync(id);

            if (existingCourse == null)
                return false;

            existingCourse.Name = course.Name;
            existingCourse.DepartmentId = course.DepartmentId;

            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var course =
                await _context.Courses.FindAsync(id);

            if (course == null)
                return false;

            _context.Courses.Remove(course);

            await _context.SaveChangesAsync();

            return true;
        }
    }
}

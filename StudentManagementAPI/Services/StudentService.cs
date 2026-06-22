using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;
using StudentManagementAPI.Models;
using StudentManagementAPI.DTOs;

namespace StudentManagementAPI.Services
{
    public class StudentService
    {
        private readonly AppDbContext _context;

        public StudentService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<StudentDto>> GetAll()
        {
            return await _context.Students
                .Include(s => s.Department)
                .Select(s => new StudentDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Email = s.Email,
                    DepartmentId = s.DepartmentId,
                    DepartmentName = s.Department!.Name
                })
                .ToListAsync();
        }

        public async Task<StudentDto?> GetById(int id)
        {
            return await _context.Students
                .Include(s => s.Department)
                .Where(s => s.Id == id)
                .Select(s => new StudentDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Email = s.Email,
                    DepartmentId = s.DepartmentId,
                    DepartmentName = s.Department!.Name
                })
                .FirstOrDefaultAsync();
        }

        public async Task<Student> Add(Student student)
        {
            _context.Students.Add(student);
            await _context.SaveChangesAsync();

            return student;
        }

        public async Task<bool> Update(int id, Student student)
        {
            var existingStudent = await _context.Students.FindAsync(id);

            if (existingStudent == null)
                return false;

            existingStudent.Name = student.Name;
            existingStudent.Email = student.Email;
            existingStudent.DepartmentId = student.DepartmentId;

            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<bool> Delete(int id)
        {
            var student = await _context.Students.FindAsync(id);

            if (student == null)
                return false;

            _context.Students.Remove(student);

            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<List<MyGradeDto>> GetStudentGrades(int studentId)
        {
            return await _context.StudentCourses
                .Where(sc => sc.StudentId == studentId)
                .Select(sc => new MyGradeDto
                {
                    CourseName = sc.Course!.Name,
                    Grade = sc.Grade
                })
                .ToListAsync();
        }
    }
}

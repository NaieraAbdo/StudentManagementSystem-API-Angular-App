using Microsoft.AspNetCore.Mvc;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Services;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentCourseController : Controller
    {
        private readonly StudentCourseService _service;

        public StudentCourseController(
            StudentCourseService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> AssignCourses(
            AssignCoursesDto dto)
        {
            await _service.AssignCourses(dto);

            return Ok("Courses Assigned");
        }

        [HttpGet("{studentId}")]
        public async Task<IActionResult> GetStudentCourses(
            int studentId)
        {
            return Ok(
                await _service.GetStudentCourses(studentId));
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAllStudentsCourses()
        {
            return Ok(
                await _service.GetAllStudentsCourses()
            );
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Services;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DegreeController : Controller
    {
        private readonly DegreeService _service;

        public DegreeController(DegreeService service)
        {
            _service = service;
        }

        [HttpGet("department/{departmentId}/courses")]
        public async Task<IActionResult> GetCoursesByDepartment(
            int departmentId)
        {
            return Ok(
                await _service.GetCoursesByDepartment(departmentId));
        }

        [HttpGet("course/{courseId}/students")]
        public async Task<IActionResult> GetStudentsByCourse(
            int courseId)
        {
            return Ok(
                await _service.GetStudentsByCourse(courseId));
        }

        [HttpPut]
        public async Task<IActionResult> SaveGrades(
            List<SaveGradesDto> grades)
        {
            await _service.SaveGrades(grades);

            return NoContent();
        }
    }
}

namespace StudentManagementAPI.DTOs
{
    public class AssignCoursesDto
    {
        public int StudentId { get; set; }

        public List<int> CourseIds { get; set; } = new();
    }
}

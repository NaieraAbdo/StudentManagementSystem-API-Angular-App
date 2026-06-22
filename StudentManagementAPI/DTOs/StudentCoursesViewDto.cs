namespace StudentManagementAPI.DTOs
{
    public class StudentCoursesViewDto
    {
        public string StudentName { get; set; } = "";

        public string DepartmentName { get; set; } = "";

        public List<string> Courses { get; set; } = new();
    }
}

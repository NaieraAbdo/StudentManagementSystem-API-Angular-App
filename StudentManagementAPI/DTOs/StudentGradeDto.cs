namespace StudentManagementAPI.DTOs
{
    public class StudentGradeDto
    {
        public int StudentId { get; set; }

        public string StudentName { get; set; } = string.Empty;

        public double Grade { get; set; }
    }
}

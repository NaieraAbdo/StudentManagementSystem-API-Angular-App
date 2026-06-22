namespace StudentManagementAPI.DTOs
{
    public class SaveGradesDto
    {
        public int StudentId { get; set; }

        public int CourseId { get; set; }

        public double Grade { get; set; }
    }
}

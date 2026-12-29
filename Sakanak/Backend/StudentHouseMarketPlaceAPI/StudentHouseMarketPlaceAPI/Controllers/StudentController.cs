using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using StudentHouseMarketPlaceDataAccessLayer.Data;
using System.ComponentModel.DataAnnotations;

namespace StudentHouseMarketPlaceAPI.Controllers;

public record RegisterStudentRequest(
    [Required, StringLength(100)] string FullName,
    [Required, StringLength(100), RegularExpression(@"^[^\s@]+@[^\s@]+\.edu(\.eg)?$",
        ErrorMessage = "Use your university email (.edu or .edu.eg).")] string Email,
    [Required, RegularExpression(@"^\+201[0125][0-9]{8}$",
        ErrorMessage = "Enter a valid Egyptian mobile number.")] string Phone,
    [Required, StringLength(100, MinimumLength = 8)] string Password,
    DateTime Birthdate,
    [Required, RegularExpression("^(Male|Female)$")] string Gender,
    [Required, StringLength(100)] string University,
    [Required, StringLength(100)] string College,
    [Required, StringLength(50)] string Governorate);


[Route("api/Students")]
[ApiController]
public class StudentController : ControllerBase
{
    [HttpGet]
    public ActionResult<List<StudentDTO>> GetAllStudents()
    {
        return Ok(StudentData.GetAllStudentsData());
    }

    // GET api/Students/5
    [HttpGet("{id:int}", Name = "GetStudentById")]
    public ActionResult<StudentDTO> GetStudentById(int id)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        var student = StudentData.GetStudentByIdData(id);

        if (student == null)
            return NotFound($"Student with ID {id} was not found.");

        return Ok(student);
    }

    // POST api/Students/register
    [HttpPost("register")]
    public ActionResult Register(RegisterStudentRequest request)
    {
        if (request.Birthdate == default || request.Birthdate.Date > DateTime.Today.AddYears(-18))
            return BadRequest("You must be at least 18 years old.");

        // The hasher does not use the user object, only the password
        var passwordHash = new PasswordHasher<object>().HashPassword(request, request.Password);

        try
        {
            int studentId = StudentData.RegisterStudentData(
                request.FullName, request.Email, request.Phone, passwordHash,
                request.Birthdate, request.Gender, request.University,
                request.College, request.Governorate);

            return CreatedAtRoute("GetStudentById", new { id = studentId }, new { id = studentId });
        }
        catch (Exception ex) when (ex.Message.Contains("UQ_User_Email"))
        {
            return Conflict("This email is already registered.");
        }
        catch (Exception ex) when (ex.Message.Contains("UQ_User_Phone"))
        {
            return Conflict("This phone number is already registered.");
        }
    }

    // POST api/Students
    [HttpPost]
    public ActionResult<StudentDTO> AddStudent(StudentDTO student)
    {
        if (student.UserID < 1)
            return BadRequest("UserID is required.");

        var error = Validate(student);
        if (error != null)
            return BadRequest(error);

        try
        {
            student.Id = StudentData.AddStudentData(student);
        }
        catch (Exception ex) when (ex.Message.Contains("UQ_Student_User"))
        {
            return Conflict("This user already has a student profile.");
        }
        catch (Exception ex) when (ex.Message.Contains("FK_Student_User"))
        {
            return BadRequest($"User with ID {student.UserID} does not exist.");
        }

        return CreatedAtRoute("GetStudentById", new { id = student.Id }, student);
    }

    // PUT api/Students/5
    [HttpPut("{id:int}")]
    public ActionResult<StudentDTO> UpdateStudent(int id, StudentDTO student)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        var error = Validate(student);
        if (error != null)
            return BadRequest(error);

        var existing = StudentData.GetStudentByIdData(id);
        if (existing == null)
            return NotFound($"Student with ID {id} was not found.");

        student.Id = id;
        student.UserID = existing.UserID; // the linked user never changes

        if (!StudentData.UpdateStudentData(student))
            return StatusCode(StatusCodes.Status500InternalServerError, "Update failed.");

        return Ok(student);
    }

    // DELETE api/Students/5
    [HttpDelete("{id:int}")]
    public ActionResult DeleteStudent(int id)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        if (StudentData.GetStudentByIdData(id) == null)
            return NotFound($"Student with ID {id} was not found.");

        if (!StudentData.DeleteStudentData(id))
            return Conflict("Student could not be deleted. It may have related records.");

        return NoContent();
    }

    private static string? Validate(StudentDTO student)
    {
        if (student.Birthdate == default || student.Birthdate.Date >= DateTime.Today)
            return "Birthdate must be a date in the past.";

        if (string.IsNullOrWhiteSpace(student.Governorate) ||
            string.IsNullOrWhiteSpace(student.University) ||
            string.IsNullOrWhiteSpace(student.College))
            return "Governorate, University and College are required.";

        if (student.Gender != "Male" && student.Gender != "Female")
            return "Gender must be Male or Female.";

        if (student.Budget < 0 || student.MaxDistKM < 0)
            return "Budget and MaxDistKM cannot be negative.";

        return null;
    }
}

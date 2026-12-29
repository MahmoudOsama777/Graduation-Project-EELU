using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using StudentHouseMarketPlaceDataAccessLayer.Data;
using System.ComponentModel.DataAnnotations;

namespace StudentHouseMarketPlaceAPI.Controllers;

public record RegisterAdminRequest(
    [Required, StringLength(100)] string FullName,
    [Required, EmailAddress, StringLength(100)] string Email,
    [Required, RegularExpression(@"^\+201[0125][0-9]{8}$",
        ErrorMessage = "Enter a valid Egyptian mobile number.")] string Phone,
    [Required, StringLength(100, MinimumLength = 8)] string Password);

public record AddAdminRequest([Range(1, int.MaxValue)] int UserID);

[Route("api/Admins")]
[ApiController]
public class AdminController : ControllerBase
{
    // GET api/Admins
    [HttpGet]
    public ActionResult<List<AdminDTO>> GetAllAdmins() => Ok(AdminData.GetAllAdminsData());

    // GET api/Admins/5
    [HttpGet("{id:int}", Name = "GetAdminById")]
    public ActionResult<AdminDTO> GetAdminById(int id)
    {
        var admin = AdminData.GetAdminByIdData(id);
        return admin == null ? NotFound($"Admin with ID {id} was not found.") : Ok(admin);
    }

    // POST api/Admins/register
    [HttpPost("register")]
    public ActionResult Register(RegisterAdminRequest request)
    {
        var hash = new PasswordHasher<object>().HashPassword(request, request.Password);

        try
        {
            int id = AdminData.RegisterAdminData(request.FullName, request.Email, request.Phone, hash);
            return CreatedAtRoute("GetAdminById", new { id }, new { id });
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

    // POST api/Admins  (links an existing user whose role is Admin)
    [HttpPost]
    public ActionResult<AdminDTO> AddAdmin(AddAdminRequest request)
    {
        try
        {
            int id = AdminData.AddAdminData(request.UserID);
            return CreatedAtRoute("GetAdminById", new { id }, AdminData.GetAdminByIdData(id));
        }
        catch (Exception ex) when (ex.Message.Contains("USER_NOT_ADMIN"))
        {
            return BadRequest("The user does not exist or is not an Admin.");
        }
        catch (Exception ex) when (ex.Message.Contains("UQ_Admin_User"))
        {
            return Conflict("This user already has an admin profile.");
        }
    }

    // DELETE api/Admins/5
    [HttpDelete("{id:int}")]
    public ActionResult DeleteAdmin(int id)
    {
        try
        {
            return AdminData.DeleteAdminData(id) ? NoContent() : NotFound($"Admin with ID {id} was not found.");
        }
        catch (Exception ex) when (ex.Message.Contains("REFERENCE constraint"))
        {
            return Conflict("Admin has related records and cannot be deleted.");
        }
    }
}

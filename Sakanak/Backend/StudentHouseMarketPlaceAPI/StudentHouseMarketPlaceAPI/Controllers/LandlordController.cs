using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using StudentHouseMarketPlaceDataAccessLayer.Data;
using System.ComponentModel.DataAnnotations;

namespace StudentHouseMarketPlaceAPI.Controllers;

public record RegisterLandlordRequest(
    [Required, StringLength(100)] string FullName,
    [Required, EmailAddress, StringLength(100)] string Email,
    [Required, RegularExpression(@"^\+201[0125][0-9]{8}$",
        ErrorMessage = "Enter a valid Egyptian mobile number.")] string Phone,
    [Required, StringLength(100, MinimumLength = 8)] string Password,
    [StringLength(500)] string? VerificationInfo);

public record AddLandlordRequest(
    [Range(1, int.MaxValue)] int UserID,
    [StringLength(500)] string? VerificationInfo);

public record UpdateLandlordRequest([StringLength(500)] string? VerificationInfo);

public record AdminActionRequest([Range(1, int.MaxValue)] int AdminID);

[Route("api/Landlords")]
[ApiController]
public class LandlordController : ControllerBase
{
    // GET api/Landlords
    [HttpGet]
    public ActionResult<List<LandlordDTO>> GetAllLandlords() => Ok(LandlordData.GetAllLandlordsData());

    // GET api/Landlords/5
    [HttpGet("{id:int}", Name = "GetLandlordById")]
    public ActionResult<LandlordDTO> GetLandlordById(int id)
    {
        var landlord = LandlordData.GetLandlordByIdData(id);
        return landlord == null ? NotFoundLandlord(id) : Ok(landlord);
    }

    // POST api/Landlords/register
    [HttpPost("register")]
    public ActionResult Register(RegisterLandlordRequest request)
    {
        var hash = new PasswordHasher<object>().HashPassword(request, request.Password);

        try
        {
            int id = LandlordData.RegisterLandlordData(request.FullName, request.Email,
                request.Phone, hash, request.VerificationInfo);
            return CreatedAtRoute("GetLandlordById", new { id }, new { id });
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

    // POST api/Landlords  (links an existing user whose role is Landlord)
    [HttpPost]
    public ActionResult<LandlordDTO> AddLandlord(AddLandlordRequest request)
    {
        try
        {
            int id = LandlordData.AddLandlordData(request.UserID, request.VerificationInfo);
            return CreatedAtRoute("GetLandlordById", new { id }, LandlordData.GetLandlordByIdData(id));
        }
        catch (Exception ex) when (ex.Message.Contains("USER_NOT_LANDLORD"))
        {
            return BadRequest("The user does not exist or is not a Landlord.");
        }
        catch (Exception ex) when (ex.Message.Contains("UQ_Landlord_User"))
        {
            return Conflict("This user already has a landlord profile.");
        }
    }

    // PUT api/Landlords/5
    [HttpPut("{id:int}")]
    public ActionResult<LandlordDTO> UpdateLandlord(int id, UpdateLandlordRequest request)
    {
        if (!LandlordData.UpdateLandlordData(id, request.VerificationInfo))
            return NotFoundLandlord(id);

        return Ok(LandlordData.GetLandlordByIdData(id));
    }

    // PUT api/Landlords/5/verify
    [HttpPut("{id:int}/verify")]
    public ActionResult<LandlordDTO> Verify(int id, AdminActionRequest request)
    {
        if (AdminData.GetAdminByIdData(request.AdminID) == null)
            return BadRequest($"Admin with ID {request.AdminID} does not exist.");

        if (!LandlordData.VerifyLandlordData(id, request.AdminID))
            return NotFoundLandlord(id);

        return Ok(LandlordData.GetLandlordByIdData(id));
    }

    // PUT api/Landlords/5/ban
    [HttpPut("{id:int}/ban")]
    public ActionResult<LandlordDTO> Ban(int id, AdminActionRequest request)
    {
        if (AdminData.GetAdminByIdData(request.AdminID) == null)
            return BadRequest($"Admin with ID {request.AdminID} does not exist.");

        if (!LandlordData.SetLandlordBanData(id, true, request.AdminID))
            return NotFoundLandlord(id);

        return Ok(LandlordData.GetLandlordByIdData(id));
    }

    // PUT api/Landlords/5/unban
    [HttpPut("{id:int}/unban")]
    public ActionResult<LandlordDTO> Unban(int id)
    {
        if (!LandlordData.SetLandlordBanData(id, false, null))
            return NotFoundLandlord(id);

        return Ok(LandlordData.GetLandlordByIdData(id));
    }

    // DELETE api/Landlords/5
    [HttpDelete("{id:int}")]
    public ActionResult DeleteLandlord(int id)
    {
        try
        {
            return LandlordData.DeleteLandlordData(id) ? NoContent() : NotFoundLandlord(id);
        }
        catch (Exception ex) when (ex.Message.Contains("REFERENCE constraint"))
        {
            return Conflict("Landlord has related records and cannot be deleted.");
        }
    }

    private NotFoundObjectResult NotFoundLandlord(int id) => NotFound($"Landlord with ID {id} was not found.");
}

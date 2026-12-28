using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using StudentHouseMarketPlaceDataAccessLayer.Data;
using System.ComponentModel.DataAnnotations;

namespace ToDOListAPI.Controllers;

public record CreateUserRequest(
    [Required, StringLength(100)] string FullName,
    [Required, EmailAddress, StringLength(100)] string Email,
    [Required, StringLength(15)] string Phone,
    string? Picture,
    [Required, StringLength(100, MinimumLength = 8)] string Password,
    [Required, RegularExpression("^(Student|Landlord)$")] string Role);

public record UpdateUserRequest(
    [Required, StringLength(100)] string FullName,
    [Required, EmailAddress, StringLength(100)] string Email,
    [Required, StringLength(15)] string Phone,
    string? Picture);

public record LoginRequest(
    [Required, StringLength(100)] string Identifier,
    [Required, StringLength(100)] string Password);

[Route("api/Users")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly PasswordHasher<UserDTO> _hasher = new();

    // GET api/Users
    [HttpGet]
    public ActionResult<List<UserDTO>> GetAllUsers()
    {
        return Ok(UserData.GetAllUsersData());
    }

    // GET api/Users/5
    [HttpGet("{id:int}", Name = "GetUserById")]
    public ActionResult<UserDTO> GetUserById(int id)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        var user = UserData.GetUserByIdData(id);

        if (user == null)
            return NotFound($"User with ID {id} was not found.");

        return Ok(user);
    }

    // POST api/Users/login
    [HttpPost("login")]
    public ActionResult<UserDTO> Login(LoginRequest request)
    {
        var found = UserData.GetUserForLoginData(request.Identifier.Trim());

        // Same message for both cases, so nobody can tell which accounts exist
        if (found == null || !PasswordMatches(found.Value.User, found.Value.PasswordHash, request.Password))
            return Unauthorized("Wrong email, phone or password.");

        return Ok(found.Value.User);
    }

    private bool PasswordMatches(UserDTO user, string hash, string password)
    {
        try
        {
            return _hasher.VerifyHashedPassword(user, hash, password) != PasswordVerificationResult.Failed;
        }
        catch (FormatException) // the stored value is not a PasswordHasher hash
        {
            return false;
        }
    }

    // POST api/Users
    [HttpPost]
    public ActionResult<UserDTO> AddUser(CreateUserRequest request)
    {
        var user = new UserDTO(0, request.FullName, request.Email, request.Phone,
                               request.Picture, request.Role, default);

        try
        {
            user.Id = UserData.AddUserData(user, _hasher.HashPassword(user, request.Password));
        }
        catch (Exception ex) when (IsDuplicate(ex))
        {
            return Conflict("Email or phone is already used.");
        }

        // Read it back to get CreatedAt from the database
        var created = UserData.GetUserByIdData(user.Id);

        return CreatedAtRoute("GetUserById", new { id = user.Id }, created);
    }

    // PUT api/Users/5
    [HttpPut("{id:int}")]
    public ActionResult<UserDTO> UpdateUser(int id, UpdateUserRequest request)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        var user = UserData.GetUserByIdData(id);
        if (user == null)
            return NotFound($"User with ID {id} was not found.");

        user.FullName = request.FullName;
        user.Email = request.Email;
        user.Phone = request.Phone;
        user.Picture = request.Picture;

        try
        {
            if (!UserData.UpdateUserData(user))
                return NotFound($"User with ID {id} was not found.");
        }
        catch (Exception ex) when (IsDuplicate(ex))
        {
            return Conflict("Email or phone is already used.");
        }

        return Ok(user);
    }

    // DELETE api/Users/5
    [HttpDelete("{id:int}")]
    public ActionResult DeleteUser(int id)
    {
        if (id < 1)
            return BadRequest($"Invalid ID {id}.");

        if (UserData.GetUserByIdData(id) == null)
            return NotFound($"User with ID {id} was not found.");

        if (!UserData.DeleteUserData(id))
            return Conflict("User could not be deleted. It may have related records.");

        return NoContent();
    }

    private static bool IsDuplicate(Exception ex) =>
        ex.Message.Contains("UQ_User_Email") || ex.Message.Contains("UQ_User_Phone");

}

using Microsoft.Data.SqlClient;
using System.Data;

namespace StudentHouseMarketPlaceDataAccessLayer.Data;

public class UserDTO
{
    public UserDTO(int Id, string FullName, string Email, string Phone,
        string? Picture, string Role, DateTime CreatedAt)
    {
        this.Id = Id;
        this.FullName = FullName;
        this.Email = Email;
        this.Phone = Phone;
        this.Picture = Picture;
        this.Role = Role;
        this.CreatedAt = CreatedAt;
    }
    public int Id { get; set; }
    public string FullName { get; set; }
    public string Email { get; set; }
    public string Phone { get; set; }
    public string? Picture { get; set; }
    public string Role { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class UserData
{
    public static List<UserDTO> GetAllUsersData()
    {
        List<UserDTO> Users = new List<UserDTO>();
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_GetAllUsers";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;

                    connection.Open();

                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            Users.Add(MapUser(reader));
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }

        return Users;
    }

    public static UserDTO? GetUserByIdData(int userid)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_GetUserById";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@UserID", userid);

                    connection.Open();

                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        return reader.Read() ? MapUser(reader) : null;
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
    }

    public static (UserDTO User, string PasswordHash)? GetUserForLoginData(string identifier)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_GetUserForLogin";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@Identifier", identifier);

                    connection.Open();

                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        if (!reader.Read())
                            return null;

                        return (MapUser(reader), reader.GetString(reader.GetOrdinal("PasswordHash")));
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
    }

    public static int AddUserData(UserDTO user, string passwordHash)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_AddUser";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@FullName", user.FullName);
                    command.Parameters.AddWithValue("@Email", user.Email);
                    command.Parameters.AddWithValue("@Phone", user.Phone);
                    command.Parameters.AddWithValue("@Picture", (object?)user.Picture ?? DBNull.Value);
                    command.Parameters.AddWithValue("@PasswordHash", passwordHash);
                    command.Parameters.AddWithValue("@Role", user.Role);

                    var outputIdParam = new SqlParameter("@UserID", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    command.Parameters.Add(outputIdParam);

                    connection.Open();
                    command.ExecuteNonQuery();

                    return (int)outputIdParam.Value;
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
    }

    public static bool UpdateUserData(UserDTO user)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_UpdateUser";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@UserID", user.Id);
                    command.Parameters.AddWithValue("@FullName", user.FullName);
                    command.Parameters.AddWithValue("@Email", user.Email);
                    command.Parameters.AddWithValue("@Phone", user.Phone);
                    command.Parameters.AddWithValue("@Picture", (object?)user.Picture ?? DBNull.Value);

                    connection.Open();

                    return command.ExecuteNonQuery() > 0;
                }
            }
            catch (Exception ex)
            {
                // Thrown so the controller can detect a duplicate email or phone
                throw new Exception(ex.Message);
            }
        }
    }

    public static bool DeleteUserData(int userid)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_DeleteUser";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@UserID", userid);

                    connection.Open();

                    return command.ExecuteNonQuery() > 0;
                }
            }
            catch (Exception)
            {
                return false;
            }
        }
    }

    private static UserDTO MapUser(SqlDataReader reader)
    {
        return new UserDTO(
            reader.GetInt32(reader.GetOrdinal("UserID")),
            reader.GetString(reader.GetOrdinal("FullName")),
            reader.GetString(reader.GetOrdinal("Email")),
            reader.GetString(reader.GetOrdinal("Phone")),
            reader["Picture"] as string,
            reader.GetString(reader.GetOrdinal("Role")),
            reader.GetDateTime(reader.GetOrdinal("CreatedAt")));
    }
}
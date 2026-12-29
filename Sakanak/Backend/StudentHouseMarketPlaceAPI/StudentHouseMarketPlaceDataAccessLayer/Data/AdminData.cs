using Microsoft.Data.SqlClient;
using System.Data;

namespace StudentHouseMarketPlaceDataAccessLayer.Data;

public record AdminDTO(int Id, int UserID, string FullName, string Email, string Phone);

public class AdminData
{
    public static List<AdminDTO> GetAllAdminsData()
    {
        var admins = new List<AdminDTO>();
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_GetAllAdmins", connection) { CommandType = CommandType.StoredProcedure };
        connection.Open();

        using var reader = command.ExecuteReader();
        while (reader.Read())
            admins.Add(MapAdmin(reader));

        return admins;
    }

    public static AdminDTO? GetAdminByIdData(int adminId)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_GetAdminById", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@AdminID", adminId);
        connection.Open();

        using var reader = command.ExecuteReader();
        return reader.Read() ? MapAdmin(reader) : null;
    }

    public static int RegisterAdminData(string fullName, string email, string phone, string passwordHash)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_RegisterAdmin", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@FullName", fullName);
        command.Parameters.AddWithValue("@Email", email);
        command.Parameters.AddWithValue("@Phone", phone);
        command.Parameters.AddWithValue("@PasswordHash", passwordHash);
        var id = command.Parameters.Add("@AdminID", SqlDbType.Int);
        id.Direction = ParameterDirection.Output;

        connection.Open();
        command.ExecuteNonQuery();
        return (int)id.Value;
    }

    public static int AddAdminData(int userId)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_AddAdmin", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@UserID", userId);
        var id = command.Parameters.Add("@AdminID", SqlDbType.Int);
        id.Direction = ParameterDirection.Output;

        connection.Open();
        command.ExecuteNonQuery();
        return (int)id.Value;
    }

    public static bool DeleteAdminData(int adminId)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_DeleteAdmin", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@AdminID", adminId);
        connection.Open();
        return command.ExecuteNonQuery() > 0;
    }

    private static AdminDTO MapAdmin(SqlDataReader reader) => new(
        reader.GetInt32(reader.GetOrdinal("AdminID")),
        reader.GetInt32(reader.GetOrdinal("UserID")),
        reader.GetString(reader.GetOrdinal("FullName")),
        reader.GetString(reader.GetOrdinal("Email")),
        reader.GetString(reader.GetOrdinal("Phone")));
}

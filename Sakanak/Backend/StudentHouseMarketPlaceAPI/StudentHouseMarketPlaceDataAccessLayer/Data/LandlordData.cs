using Microsoft.Data.SqlClient;
using System.Data;

namespace StudentHouseMarketPlaceDataAccessLayer.Data;

public record LandlordDTO(int Id, int UserID, string FullName, string Email, string Phone,
    string? VerificationInfo, bool IsVerified, int? VerifiedByAdminID,
    bool IsBanned, int? BannedByAdminID, DateTime? BannedAt, decimal AverageRating);

public class LandlordData
{
    public static List<LandlordDTO> GetAllLandlordsData()
    {
        var landlords = new List<LandlordDTO>();
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_GetAllLandlords", connection) { CommandType = CommandType.StoredProcedure };
        connection.Open();

        using var reader = command.ExecuteReader();
        while (reader.Read())
            landlords.Add(MapLandlord(reader));

        return landlords;
    }

    public static LandlordDTO? GetLandlordByIdData(int landlordId)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_GetLandlordById", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@LandlordID", landlordId);
        connection.Open();

        using var reader = command.ExecuteReader();
        return reader.Read() ? MapLandlord(reader) : null;
    }

    public static int RegisterLandlordData(string fullName, string email, string phone,
        string passwordHash, string? verificationInfo)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_RegisterLandlord", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@FullName", fullName);
        command.Parameters.AddWithValue("@Email", email);
        command.Parameters.AddWithValue("@Phone", phone);
        command.Parameters.AddWithValue("@PasswordHash", passwordHash);
        command.Parameters.AddWithValue("@VerificationInfo", (object?)verificationInfo ?? DBNull.Value);
        var id = command.Parameters.Add("@LandlordID", SqlDbType.Int);
        id.Direction = ParameterDirection.Output;

        connection.Open();
        command.ExecuteNonQuery();
        return (int)id.Value;
    }

    public static int AddLandlordData(int userId, string? verificationInfo)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand("SP_AddLandlord", connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddWithValue("@UserID", userId);
        command.Parameters.AddWithValue("@VerificationInfo", (object?)verificationInfo ?? DBNull.Value);
        var id = command.Parameters.Add("@LandlordID", SqlDbType.Int);
        id.Direction = ParameterDirection.Output;

        connection.Open();
        command.ExecuteNonQuery();
        return (int)id.Value;
    }

    public static bool UpdateLandlordData(int landlordId, string? verificationInfo) =>
        Execute("SP_UpdateLandlord",
            new SqlParameter("@LandlordID", landlordId),
            new SqlParameter("@VerificationInfo", (object?)verificationInfo ?? DBNull.Value));

    public static bool VerifyLandlordData(int landlordId, int adminId) =>
        Execute("SP_VerifyLandlord",
            new SqlParameter("@LandlordID", landlordId),
            new SqlParameter("@AdminID", adminId));

    public static bool SetLandlordBanData(int landlordId, bool isBanned, int? adminId) =>
        Execute("SP_SetLandlordBan",
            new SqlParameter("@LandlordID", landlordId),
            new SqlParameter("@IsBanned", isBanned),
            new SqlParameter("@AdminID", (object?)adminId ?? DBNull.Value));

    public static bool DeleteLandlordData(int landlordId) =>
        Execute("SP_DeleteLandlord", new SqlParameter("@LandlordID", landlordId));

    private static bool Execute(string procedure, params SqlParameter[] parameters)
    {
        using var connection = new SqlConnection(DataAccessSettings.ConnectionString);
        using var command = new SqlCommand(procedure, connection) { CommandType = CommandType.StoredProcedure };
        command.Parameters.AddRange(parameters);
        connection.Open();
        return command.ExecuteNonQuery() > 0;
    }

    private static LandlordDTO MapLandlord(SqlDataReader reader) => new(
        reader.GetInt32(reader.GetOrdinal("LandlordID")),
        reader.GetInt32(reader.GetOrdinal("UserID")),
        reader.GetString(reader.GetOrdinal("FullName")),
        reader.GetString(reader.GetOrdinal("Email")),
        reader.GetString(reader.GetOrdinal("Phone")),
        reader["VerificationInfo"] as string,
        reader.GetBoolean(reader.GetOrdinal("IsVerified")),
        reader["VerifiedByAdminID"] as int?,
        reader.GetBoolean(reader.GetOrdinal("IsBanned")),
        reader["BannedByAdminID"] as int?,
        reader["BannedAt"] as DateTime?,
        reader["AverageRating"] as decimal? ?? 0);
}

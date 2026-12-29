using Microsoft.Data.SqlClient;
using System.Data;

namespace StudentHouseMarketPlaceDataAccessLayer.Data;

public class StudentDTO
{
    public StudentDTO(int Id, int UserID, DateTime Birthdate, string Governorate,
        string University, string College, decimal? Budget, string? PrefRoomType,
        decimal? MaxDistKM, string Gender)
    {
        this.Id = Id;
        this.UserID = UserID;
        this.Birthdate = Birthdate;
        this.Governorate = Governorate;
        this.University = University;
        this.College = College;
        this.Budget = Budget;
        this.PrefRoomType = PrefRoomType;
        this.MaxDistKM = MaxDistKM;
        this.Gender = Gender;
    }
    public int Id { get; set; }
    public int UserID { get; set; }
    public DateTime Birthdate { get; set; }
    public string Governorate { get; set; }
    public string University { get; set; }
    public string College { get; set; }
    public decimal? Budget { get; set; }
    public string? PrefRoomType { get; set; }
    public decimal? MaxDistKM { get; set; }
    public string Gender { get; set; }


}

public class StudentData
{
    public static List<StudentDTO> GetAllStudentsData()
    {
        List<StudentDTO> Students = new List<StudentDTO>();
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            connection.Open();
            string SP_Name = "SP_GetAllStudents";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;

                    using (SqlDataReader reader = command.ExecuteReader())


                        while (reader.Read())
                        {
                            Students.Add(new StudentDTO(
                            reader.GetInt32(reader.GetOrdinal("StudentID")),
                            reader.GetInt32(reader.GetOrdinal("UserID")),
                            reader.GetDateTime(reader.GetOrdinal("Birthdate")),
                            reader.GetString(reader.GetOrdinal("Governorate")),
                            reader.GetString(reader.GetOrdinal("University")),
                            reader.GetString(reader.GetOrdinal("College")),
                            reader["Budget"] as decimal?,
                            reader["PrefRoomType"] as string,
                            reader["MaxDistKM"] as decimal?,
                            reader.GetString(reader.GetOrdinal("Gender"))


                            ));
                        }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

        }


        return Students;
    }

    public static StudentDTO? GetStudentByIdData(int studentid)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_GetStudentById";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@StudentID", studentid);

                    connection.Open();

                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        if (reader.Read())
                        {
                            return new StudentDTO(
                            reader.GetInt32(reader.GetOrdinal("StudentID")),
                            reader.GetInt32(reader.GetOrdinal("UserID")),
                            reader.GetDateTime(reader.GetOrdinal("Birthdate")),
                            reader.GetString(reader.GetOrdinal("Governorate")),
                            reader.GetString(reader.GetOrdinal("University")),
                            reader.GetString(reader.GetOrdinal("College")),
                            reader["Budget"] as decimal?,
                            reader["PrefRoomType"] as string,
                            reader["MaxDistKM"] as decimal?,
                            reader.GetString(reader.GetOrdinal("Gender"))
                            );
                        }

                        return null;
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

        }
    }

    public static int RegisterStudentData(string fullName, string email, string phone,
        string passwordHash, DateTime birthdate, string gender, string university,
        string college, string governorate)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_RegisterStudent";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@FullName", fullName);
                    command.Parameters.AddWithValue("@Email", email);
                    command.Parameters.AddWithValue("@Phone", phone);
                    command.Parameters.AddWithValue("@PasswordHash", passwordHash);
                    command.Parameters.AddWithValue("@Birthdate", birthdate);
                    command.Parameters.AddWithValue("@Gender", gender);
                    command.Parameters.AddWithValue("@University", university);
                    command.Parameters.AddWithValue("@College", college);
                    command.Parameters.AddWithValue("@Governorate", governorate);

                    var outputIdParam = new SqlParameter("@StudentID", SqlDbType.Int)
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

    public static int AddStudentData(StudentDTO student)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_AddStudent";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@UserID", student.UserID);
                    command.Parameters.AddWithValue("@Birthdate", student.Birthdate);
                    command.Parameters.AddWithValue("@Governorate", student.Governorate);
                    command.Parameters.AddWithValue("@University", student.University);
                    command.Parameters.AddWithValue("@College", student.College);
                    command.Parameters.AddWithValue("@Budget", (object?)student.Budget ?? DBNull.Value);
                    command.Parameters.AddWithValue("@PrefRoomType", (object?)student.PrefRoomType ?? DBNull.Value);
                    command.Parameters.AddWithValue("@MaxDistKM", (object?)student.MaxDistKM ?? DBNull.Value);
                    command.Parameters.AddWithValue("@Gender", student.Gender);

                    var outputIdParam = new SqlParameter("@StudentID", SqlDbType.Int)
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

    public static bool UpdateStudentData(StudentDTO student)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_UpdateStudent";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@StudentID", student.Id);
                    command.Parameters.AddWithValue("@Birthdate", student.Birthdate);
                    command.Parameters.AddWithValue("@Governorate", student.Governorate);
                    command.Parameters.AddWithValue("@University", student.University);
                    command.Parameters.AddWithValue("@College", student.College);
                    command.Parameters.AddWithValue("@Budget", (object?)student.Budget ?? DBNull.Value);
                    command.Parameters.AddWithValue("@PrefRoomType", (object?)student.PrefRoomType ?? DBNull.Value);
                    command.Parameters.AddWithValue("@MaxDistKM", (object?)student.MaxDistKM ?? DBNull.Value);
                    command.Parameters.AddWithValue("@Gender", student.Gender);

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

    public static bool DeleteStudentData(int studentid)
    {
        using (SqlConnection connection = new SqlConnection(DataAccessSettings.ConnectionString))
        {
            string SP_Name = "SP_DeleteStudent";

            try
            {
                using (SqlCommand command = new SqlCommand(SP_Name, connection))
                {
                    command.CommandType = CommandType.StoredProcedure;
                    command.Parameters.AddWithValue("@StudentID", studentid);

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
}

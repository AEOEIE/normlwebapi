using normlwebapi.Models;
using normlwebapi.Models.DTO;

namespace normlwebapi.Repository
{
    public interface IUserRepository
    {
        Task<bool> IsUniqueUser(string email);
        Task<LoginResponseDTO> Login(LoginRequestDTO loginRequestDTO);
        Task<User> Register(RegistrationRequestDTO registrationRequestDTO);
        Task<UserDTO> GetUser(int userId);
    }
}

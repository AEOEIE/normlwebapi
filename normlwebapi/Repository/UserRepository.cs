using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using normlwebapi.Data;
using normlwebapi.Models;
using normlwebapi.Models.DTO;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using normlwebapi.Services;
using AutoMapper;

namespace normlwebapi.Repository
{
    public class UserRepository : IUserRepository
    {
        private readonly MyDbContext _db;
        private readonly IMapper _mapper;
        private readonly IHashing _hashing;
        private string secretKey;
        public UserRepository(MyDbContext db, IMapper mapper, IHashing hashing,
        IConfiguration configuration)
        {
            _db = db;
            _mapper = mapper;
            _hashing = hashing;
            secretKey = configuration.GetValue<string>("ApiSettings:Secret");
        }       
        public async Task<bool> IsUniqueUser(string email)
        {
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
            if (user == null)
            {
                return true;
            }        
            return false;
        }
        public async Task<LoginResponseDTO> Login(LoginRequestDTO loginRequestDTO)
        {
            var user = await _db.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Email == loginRequestDTO.Email
                && u.Password == _hashing.ComputeHashSha128(loginRequestDTO.Password));
            if (user == null)
            {
                return new LoginResponseDTO()
                {
                    Token = "",
                    User = null
                };
            }
            // Если пользователь найден, генерируем JWT токен
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(secretKey);
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new Claim[]
                {
                    new Claim(ClaimTypes.Name, user.Id.ToString()),
                    new Claim(ClaimTypes.Role, user.Role.RoleName),
                }),
                Expires = DateTime.UtcNow.AddDays(7),
                SigningCredentials = new(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            LoginResponseDTO loginResponseDTO = new LoginResponseDTO()
            {
                Token = tokenHandler.WriteToken(token),
                User = _mapper.Map<UserDTO>(user)
            };
            return loginResponseDTO;
        }
        public async Task<User> Register(RegistrationRequestDTO registrationRequestDTO)
        {
            User tempUser = _mapper.Map<User>(registrationRequestDTO);
            tempUser.Password = _hashing.ComputeHashSha128(registrationRequestDTO.Password);
            await _db.Users.AddAsync(tempUser);
            await _db.SaveChangesAsync();
            
            return tempUser;
        }
        public async Task<UserDTO> GetUser(int userId)
        {
            var user = await _db.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
                return null;

            return _mapper.Map<UserDTO>(user);
        }
    }
}

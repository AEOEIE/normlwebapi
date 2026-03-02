using System.ComponentModel.DataAnnotations;

namespace normlwebapi.Models.DTO
{
    public class ProductCharacteristicUpdateDTO
    {
        public int Id { get; set; }
        [Required]
        public string CharacteristicName { get; set; }
        [Required]
        public string CharacteristicValue { get; set; }
    }
}

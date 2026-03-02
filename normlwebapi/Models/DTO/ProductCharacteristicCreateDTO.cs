using System.ComponentModel.DataAnnotations;

namespace normlwebapi.Models.DTO
{
    public class ProductCharacteristicCreateDTO
    {
        [Required]
        public string CharacteristicName { get; set; }
        [Required]
        public string CharacteristicValue { get; set; }
    }
}

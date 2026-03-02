using normlwebapi.Models;

namespace normlwebapi.Repository
{
    public interface IProductCharacteristicRepository : IRepository<ProductCharacteristic>
    {
        Task<ProductCharacteristic> UpdateCharacteristicAsync(ProductCharacteristic characteristic);
    }
}

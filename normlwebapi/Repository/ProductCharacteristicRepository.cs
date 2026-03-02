using normlwebapi.Data;
using normlwebapi.Models;

namespace normlwebapi.Repository
{
    public class ProductCharacteristicRepository : Repository<ProductCharacteristic>, IProductCharacteristicRepository
    {
        private readonly MyDbContext _db;
        public ProductCharacteristicRepository(MyDbContext db) : base(db)
        {
            _db = db;
        }
        public async Task<ProductCharacteristic>
        UpdateCharacteristicAsync(ProductCharacteristic characteristic)
        {
            _db.ProductCharacteristics.Update(characteristic);
            await SaveAsync();
            // Перезагружаем с базы
            await _db.Entry(characteristic).ReloadAsync();
            return characteristic;
        }
    }
}

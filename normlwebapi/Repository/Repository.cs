using Microsoft.EntityFrameworkCore;
using normlwebapi.Data;
using System.Linq;
using System.Linq.Expressions;

namespace normlwebapi.Repository
{
    public class Repository<T> : IRepository<T> where T : class
    {
        private readonly MyDbContext _db;
        internal DbSet<T> dbSet;
        public Repository(MyDbContext db)
        {
            _db = db;
            this.dbSet = _db.Set<T>();
        }
        public async Task<T> CreateAsync(T entity)
        {
            await dbSet.AddAsync(entity);
            await SaveAsync();
            // Перезагружаем с базы
            await _db.Entry(entity).ReloadAsync();
            return entity;
        }
        public async Task<T> GetAsync(Expression<Func<T, bool>>? filter = null, bool
        tracked = true)
        {
            IQueryable<T> query = dbSet;
            if (!tracked)
            {
                query = query.AsNoTracking();
            }
            if (filter != null)
            {
                query = query.Where(filter);
            }
            return await query.FirstOrDefaultAsync();
        }
        public async Task<List<T>> GetAllAsync(Expression<Func<T, bool>>? filter = null)
        {
            IQueryable<T> query = dbSet;
            if (filter != null)
            {
                query = query.Where(filter);
            }
            return await query.ToListAsync();
        }
        public async Task RemoveAsync(T entity)
        {
            dbSet.Remove(entity);
            await SaveAsync();
        }
        public async Task SaveAsync()
        {
            await _db.SaveChangesAsync();
        }
    }
}

// Repository Pattern Implementation for Data Access Layer

import { db } from '../db';
import { eq, and, or, gte, lte, desc, asc, sql } from 'drizzle-orm';

// Generic Repository Interface
interface Repository<T> {
  findById(id: string | number): Promise<T | null>;
  findAll(limit?: number, offset?: number): Promise<T[]>;
  findByCondition(condition: any): Promise<T[]>;
  create(entity: Partial<T>): Promise<T>;
  update(id: string | number, entity: Partial<T>): Promise<T | null>;
  delete(id: string | number): Promise<boolean>;
  count(): Promise<number>;
}

// Base Repository Implementation
abstract class BaseRepository<T> implements Repository<T> {
  protected abstract table: any;
  protected abstract primaryKey: string;
  
  async findById(id: string | number): Promise<T | null> {
    try {
      const result = await db
        .select()
        .from(this.table)
        .where(eq(this.table[this.primaryKey], id))
        .limit(1);
      
      return result[0] as T || null;
    } catch (error) {
      console.error(`Error finding by id ${id}:`, error);
      return null;
    }
  }
  
  async findAll(limit: number = 100, offset: number = 0): Promise<T[]> {
    try {
      const result = await db
        .select()
        .from(this.table)
        .limit(limit)
        .offset(offset);
      
      return result as T[];
    } catch (error) {
      console.error('Error finding all:', error);
      return [];
    }
  }
  
  async findByCondition(condition: any): Promise<T[]> {
    try {
      const result = await db
        .select()
        .from(this.table)
        .where(condition);
      
      return result as T[];
    } catch (error) {
      console.error('Error finding by condition:', error);
      return [];
    }
  }
  
  async create(entity: Partial<T>): Promise<T> {
    try {
      const result = await db
        .insert(this.table)
        .values(entity)
        .returning();
      
      return result[0] as T;
    } catch (error) {
      console.error('Error creating entity:', error);
      throw error;
    }
  }
  
  async update(id: string | number, entity: Partial<T>): Promise<T | null> {
    try {
      const result = await db
        .update(this.table)
        .set(entity)
        .where(eq(this.table[this.primaryKey], id))
        .returning();
      
      return result[0] as T || null;
    } catch (error) {
      console.error(`Error updating id ${id}:`, error);
      return null;
    }
  }
  
  async delete(id: string | number): Promise<boolean> {
    try {
      await db
        .delete(this.table)
        .where(eq(this.table[this.primaryKey], id));
      
      return true;
    } catch (error) {
      console.error(`Error deleting id ${id}:`, error);
      return false;
    }
  }
  
  async count(): Promise<number> {
    try {
      const result = await db
        .select({ count: sql`count(*)` })
        .from(this.table);
      
      return Number(result[0]?.count || 0);
    } catch (error) {
      console.error('Error counting:', error);
      return 0;
    }
  }
}

// Specific Repository Implementations
import { products, users, categories, brands } from '@shared/schema';

export class ProductRepository extends BaseRepository<any> {
  protected table = products;
  protected primaryKey = 'id';
  
  // Custom methods specific to products
  async findByCategory(categoryId: string): Promise<any[]> {
    return this.findByCondition(eq(products.categoryId, categoryId));
  }
  
  async findByBrand(brandId: string): Promise<any[]> {
    return this.findByCondition(eq(products.brandId, brandId));
  }
  
  async findByPriceRange(min: number, max: number): Promise<any[]> {
    return this.findByCondition(
      and(
        gte(products.price, min),
        lte(products.price, max)
      )
    );
  }
  
  async findFeatured(limit: number = 10): Promise<any[]> {
    try {
      const result = await db
        .select()
        .from(products)
        .where(eq(products.isFeatured, true))
        .limit(limit)
        .orderBy(desc(products.createdAt));
      
      return result;
    } catch (error) {
      console.error('Error finding featured products:', error);
      return [];
    }
  }
  
  async search(query: string): Promise<any[]> {
    try {
      const result = await db
        .select()
        .from(products)
        .where(
          or(
            sql`${products.name} ILIKE ${`%${query}%`}`,
            sql`${products.description} ILIKE ${`%${query}%`}`
          )
        )
        .limit(50);
      
      return result;
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  }
}

export class UserRepository extends BaseRepository<any> {
  protected table = users;
  protected primaryKey = 'id';
  
  async findByEmail(email: string): Promise<any | null> {
    const results = await this.findByCondition(eq(users.email, email));
    return results[0] || null;
  }
  
  async findActive(): Promise<any[]> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    return this.findByCondition(
      gte(users.lastLoginAt, thirtyDaysAgo.toISOString())
    );
  }
  
  async updateLastLogin(userId: string): Promise<void> {
    await this.update(userId, {
      lastLoginAt: new Date().toISOString()
    });
  }
}

export class CategoryRepository extends BaseRepository<any> {
  protected table = categories;
  protected primaryKey = 'id';
  
  async findBySlug(slug: string): Promise<any | null> {
    const results = await this.findByCondition(eq(categories.slug, slug));
    return results[0] || null;
  }
  
  async findWithProductCount(): Promise<any[]> {
    try {
      const result = await db
        .select({
          ...categories,
          productCount: sql`count(${products.id})`.as('productCount')
        })
        .from(categories)
        .leftJoin(products, eq(products.categoryId, categories.id))
        .groupBy(categories.id);
      
      return result;
    } catch (error) {
      console.error('Error finding categories with count:', error);
      return [];
    }
  }
}

export class BrandRepository extends BaseRepository<any> {
  protected table = brands;
  protected primaryKey = 'id';
  
  async findBySlug(slug: string): Promise<any | null> {
    const results = await this.findByCondition(eq(brands.slug, slug));
    return results[0] || null;
  }
  
  async findPopular(limit: number = 10): Promise<any[]> {
    try {
      const result = await db
        .select({
          ...brands,
          productCount: sql`count(${products.id})`.as('productCount')
        })
        .from(brands)
        .leftJoin(products, eq(products.brandId, brands.id))
        .groupBy(brands.id)
        .orderBy(desc(sql`count(${products.id})`))
        .limit(limit);
      
      return result;
    } catch (error) {
      console.error('Error finding popular brands:', error);
      return [];
    }
  }
}

// Unit of Work Pattern for managing transactions
export class UnitOfWork {
  private repositories: Map<string, Repository<any>> = new Map();
  
  constructor() {
    this.repositories.set('products', new ProductRepository());
    this.repositories.set('users', new UserRepository());
    this.repositories.set('categories', new CategoryRepository());
    this.repositories.set('brands', new BrandRepository());
  }
  
  getRepository<T>(name: string): Repository<T> {
    const repo = this.repositories.get(name);
    if (!repo) {
      throw new Error(`Repository ${name} not found`);
    }
    return repo as Repository<T>;
  }
  
  async transaction<T>(work: () => Promise<T>): Promise<T> {
    // In a real implementation, this would wrap the work in a database transaction
    try {
      const result = await work();
      return result;
    } catch (error) {
      console.error('Transaction failed:', error);
      throw error;
    }
  }
}

// Repository Factory
export class RepositoryFactory {
  private static unitOfWork: UnitOfWork;
  
  static getUnitOfWork(): UnitOfWork {
    if (!RepositoryFactory.unitOfWork) {
      RepositoryFactory.unitOfWork = new UnitOfWork();
    }
    return RepositoryFactory.unitOfWork;
  }
  
  static getProductRepository(): ProductRepository {
    return RepositoryFactory.getUnitOfWork().getRepository('products') as ProductRepository;
  }
  
  static getUserRepository(): UserRepository {
    return RepositoryFactory.getUnitOfWork().getRepository('users') as UserRepository;
  }
  
  static getCategoryRepository(): CategoryRepository {
    return RepositoryFactory.getUnitOfWork().getRepository('categories') as CategoryRepository;
  }
  
  static getBrandRepository(): BrandRepository {
    return RepositoryFactory.getUnitOfWork().getRepository('brands') as BrandRepository;
  }
}
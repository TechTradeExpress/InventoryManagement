# Catalog Module

The `catalog` module owns the product taxonomy: categories, brands, product families, and product variants.

## Responsibility

- Managing the hierarchical category tree
- Managing brands
- Managing product families (a product model, e.g. "ASUS ROG Strix RX 6700 XT")
- Managing category-scoped attribute definitions and typed attribute values
- Managing product variants (a specific SKU within a family with typed attributes)

The catalog describes **what kind of item something is**, not individual physical items. Physical items are owned by the `inventory` module.

## Domain Model

```
Category (tree)
  └── ProductFamily (brand + category)
        └── ProductVariant (SKU + attributes)
                └── InventoryItem (in inventory module)
```

## Layers

| Layer | Contents |
|---|---|
| `domain/` | `Category`, `Brand`, `ProductFamily`, `ProductVariant` interfaces; repository contracts |
| `application/` | Use cases: `ListCategoriesUseCase`, `CreateCategoryUseCase`, ... |
| `infrastructure/` | Prisma repository implementations |
| `api/` | `CatalogController`, request/response DTOs |

## API Routes (prefix: `/api/v1/catalog`)

| Method | Path | Description |
|---|---|---|
| GET | `/categories` | List categories (paginated) |
| POST | `/categories` | Create a category |
| GET | `/categories/:id` | Get a single category |
| PATCH | `/categories/:id` | Update a category |
| DELETE | `/categories/:id` | Delete a category |
| GET | `/brands` | List brands |
| POST | `/brands` | Create a brand |
| GET | `/product-families` | List product families |
| POST | `/product-families` | Create a product family |
| GET | `/product-variants` | List product variants |
| POST | `/product-variants` | Create a product variant |

## Inter-Module Dependencies

The catalog module **exports** `ListCategoriesUseCase` so that the `inventory` module can resolve category information when displaying items. The inventory module must not import catalog's infrastructure or domain repositories directly.

## Implementation Notes

- Attribute definitions belong to a `Category`, not to the catalog globally.
- Catalog attribute values are stored in typed columns plus `attributeOptionId` for `select` values.
- Slugs are unique and URL-safe. Validate format: `^[a-z0-9-]+$`.
- Category deletion should check for child categories and assigned inventory items before proceeding.

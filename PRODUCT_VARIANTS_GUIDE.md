# Product Variants System - Implementation Guide

## Overview

The product model has been redesigned to support **variants** (subcategories based on size/weight). This allows products like paints, enamel, putty, etc., to have multiple size options (50gm, 100gm, 200gm, 500gm, 1L, etc.) with individual pricing and stock levels.

---

## Backend Changes

### 1. Updated Product Model Schema

**Location:** `backend/modals/productModel.js`

#### New Fields Added:

```javascript
{
  brand: String,              // Product brand name (optional)
  variants: [                 // Array of product variants
    {
      size: String,           // e.g., "50gm", "100gm", "1L", "5L"
      price: Number,          // Price for this specific variant
      stock: Number,          // Stock available for this variant
      images: [],             // Variant-specific images (optional)
      isAvailable: Boolean    // Whether variant is available for purchase
    }
  ]
}
```

#### Helper Methods:

- `totalStock` - Calculates total stock across all variants
- `minPrice` - Gets minimum price from all variants
- `maxPrice` - Gets maximum price from all variants
- `isInStock()` - Checks if any variant is in stock
- `getAvailableVariants()` - Returns only available variants

#### Pre-save Hook:

Automatically updates the base `price` field to the minimum variant price and calculates total `stock` from all variants.

---

## Creating Products with Variants

### API Endpoint

**POST** `/api/v1/admin/createproduct`

### Request Body Example

#### Example 1: Paint with Multiple Sizes

```json
{
  "name": "Asian Paints Royale Premium Emulsion",
  "brand": "Asian Paints",
  "description": "Premium quality interior wall paint with excellent coverage and long-lasting finish",
  "category": "Paints",
  "variants": [
    {
      "size": "1L",
      "price": 450,
      "stock": 50,
      "isAvailable": true
    },
    {
      "size": "4L",
      "price": 1650,
      "stock": 30,
      "sku": "AP-RPE-4L",
      "isAvailable": true
    },
    {
      "size": "10L",
      "price": 3800,
      "stock": 15,
      "sku": "AP-RPE-10L",
      "isAvailable": true
    },
    {
      "size": "20L",
      "price": 7200,
      "stock": 8,
      "sku": "AP-RPE-20L",
      "isAvailable": true
    }
  ],
  "image": [...],  // Product images
  "trending": true,
  "featured": false
}
```

#### Example 2: Wood Polish with Weight Options

```json
{
  "name": "Pidilite Wood Polish - Dark Brown",
  "brand": "Pidilite",
  "description": "High-quality wood polish for furniture finishing",
  "category": "Wood Polish",
  "variants": [
    {
      "size": "250ml",
      "price": 180,
      "stock": 100,
      "sku": "PDL-WP-DB-250",
      "isAvailable": true
    },
    {
      "size": "500ml",
      "price": 320,
      "stock": 75,
      "sku": "PDL-WP-DB-500",
      "isAvailable": true
    },
    {
      "size": "1L",
      "price": 580,
      "stock": 40,
      "sku": "PDL-WP-DB-1L",
      "isAvailable": true
    }
  ],
  "image": [...],
  "featured": true
}
```

#### Example 3: Putty with Weight Variations

```json
{
  "name": "White Cement Wall Putty",
  "brand": "Birla",
  "description": "Premium wall putty for smooth wall finish before painting",
  "category": "Putty",
  "variants": [
    {
      "size": "5kg",
      "price": 250,
      "stock": 120,
      "sku": "BIRLA-PUTTY-5KG",
      "isAvailable": true
    },
    {
      "size": "20kg",
      "price": 890,
      "stock": 60,
      "sku": "BIRLA-PUTTY-20KG",
      "isAvailable": true
    },
    {
      "size": "40kg",
      "price": 1650,
      "stock": 25,
      "sku": "BIRLA-PUTTY-40KG",
      "isAvailable": true
    }
  ],
  "image": [...]
}
```

---

## Frontend Implementation

### 1. Product Card Display

**Location:** `Frontend1/src/components/Product.jsx`

**Features:**
- Shows price range if multiple variants exist (e.g., "₹450 - ₹7200")
- Displays number of available sizes
- Checks stock across all variants

**Example Display:**
```
Asian Paints Royale Premium
₹450 - ₹7200
4 sizes available
```

### 2. Product Details Page

**Location:** `Frontend1/src/pages/ProductDetails.jsx`

**Features:**
- Variant selector with buttons for each size
- Shows price for each variant
- Updates price and stock when variant is selected
- Disables out-of-stock variants
- Auto-selects first available variant on page load

**UI Components:**
- Variant selection buttons with size and price
- Dynamic price display based on selected variant
- Dynamic stock availability
- Add to cart with variant information

---

## Usage Examples

### Common Size/Weight Formats by Category

#### Paints & Enamel
- `1L`, `4L`, `10L`, `20L`
- `500ml`, `1L`, `2.5L`, `5L`

#### Putty & Cement
- `1kg`, `5kg`, `10kg`, `20kg`, `40kg`, `50kg`

#### Wood Polish & Stainer
- `100ml`, `250ml`, `500ml`, `1L`, `5L`

#### Primer
- `500ml`, `1L`, `4L`, `10L`, `20L`

#### Brushes & Rollers
- `1 inch`, `2 inch`, `3 inch`, `4 inch`
- `Small`, `Medium`, `Large`

#### Stencils
- `A4`, `A3`, `A2`, `Custom`

---

## Migration Strategy

### For Existing Products

**Option 1: Keep as-is (Backward Compatible)**
- Products without variants will continue to work
- Old products use the base `price` and `stock` fields

**Option 2: Convert to Variants**
- Add a single variant with the current price/stock
- Example:
```json
{
  "variants": [
    {
      "size": "Standard",
      "price": 500,
      "stock": 100,
      "isAvailable": true
    }
  ]
}
```

### Database Update Script (Optional)

```javascript
// MongoDB script to add default variant to existing products
db.products.updateMany(
  { variants: { $exists: false } },
  {
    $set: {
      variants: [
        {
          size: "Standard",
          price: "$price",
          stock: "$stock",
          isAvailable: true
        }
      ]
    }
  }
);
```

---

## API Response Structure

### Get Product Details

```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Asian Paints Royale Premium",
    "brand": "Asian Paints",
    "description": "Premium quality paint...",
    "category": "Paints",
    "price": 450,              // Minimum price from variants
    "stock": 103,              // Total stock from all variants
    "variants": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "size": "1L",
        "price": 450,
        "stock": 50,
        "sku": "AP-RPE-1L",
        "isAvailable": true
      },
      {
        "_id": "507f1f77bcf86cd799439013",
        "size": "4L",
        "price": 1650,
        "stock": 30,
        "sku": "AP-RPE-4L",
        "isAvailable": true
      },
      {
        "_id": "507f1f77bcf86cd799439014",
        "size": "10L",
        "price": 3800,
        "stock": 15,
        "sku": "AP-RPE-10L",
        "isAvailable": true
      },
      {
        "_id": "507f1f77bcf86cd799439015",
        "size": "20L",
        "price": 7200,
        "stock": 8,
        "sku": "AP-RPE-20L",
        "isAvailable": true
      }
    ],
    "image": [...],
    "trending": true,
    "featured": false
  }
}
```

---

## Cart Integration

When adding a product with variants to cart:

```javascript
// Cart item structure
{
  id: "507f1f77bcf86cd799439011",      // Product ID
  quantity: 2,
  variantId: "507f1f77bcf86cd799439012", // Selected variant ID
  size: "1L"                             // Selected size
}
```

**Note:** Cart implementation may need updates to store variant information.

---

## Best Practices

1. **Consistent Naming:** Use consistent size/weight formats within categories
2. **Pricing Strategy:** Ensure bulk sizes have better per-unit pricing
3. **Stock Management:** Keep variant stock updated to prevent overselling
4. **Images:** Add variant-specific images if appearance differs by size
5. **Availability:** Set `isAvailable: false` to hide variants without deleting them

---

## Testing

### Test Scenarios

1. ✅ Create product with multiple variants
2. ✅ Select different variants on product details page
3. ✅ Verify price updates when variant changes
4. ✅ Test stock availability per variant
5. ✅ Add variant product to cart
6. ✅ Display price range on product cards
7. ✅ Filter products by category (should work as before)
8. ✅ Test with products without variants (backward compatibility)

---

## Troubleshooting

### Issue: Variants not showing on frontend
**Solution:** Ensure the product has `variants` array in the database and each variant has required fields.

### Issue: Price not updating on variant selection
**Solution:** Check that `selectedVariant` state is being updated and `getCurrentPrice()` is being called.

### Issue: "Out of Stock" showing when variants have stock
**Solution:** Verify `isAvailable` is set to `true` and `stock > 0` for at least one variant.

---

## Future Enhancements

- [ ] Bulk variant import/export via CSV
- [ ] Variant-based discount rules
- [ ] Inventory alerts per variant
- [ ] Analytics by variant performance
- [ ] Color variants (additional to size)
- [ ] Variant comparison table on product page

---

## Support

For questions or issues, please refer to:
- Product Model: `backend/modals/productModel.js`
- Product Details: `Frontend1/src/pages/ProductDetails.jsx`
- Product Card: `Frontend1/src/components/Product.jsx`
- Product Controller: `backend/controller/productController.js`

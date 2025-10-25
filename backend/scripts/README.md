# Database Maintenance Scripts

## Fix Variant SKU Index

This script removes the problematic unique index on `variants.sku` that was causing duplicate key errors.

### When to Run

Run this script if you encounter the error:
```
E11000 duplicate key error collection: Paint.products index: variants.sku_1 dup key: { variants.sku: "" }
```

### How to Run

1. **Navigate to the scripts directory:**
   ```bash
   cd backend/scripts
   ```

2. **Run the script:**
   ```bash
   node fixVariantSkuIndex.js
   ```

3. **Expected Output:**
   ```
   Connected to MongoDB

   Current indexes:
   [
     { ... existing indexes ... }
   ]

   ✅ Successfully dropped variants.sku_1 index

   Indexes after cleanup:
   [
     { ... remaining indexes ... }
   ]

   ✅ Index cleanup complete!
   Database connection closed
   ```

### What It Does

- Connects to your MongoDB database
- Lists all current indexes on the `products` collection
- Drops the `variants.sku_1` index if it exists
- Confirms the cleanup was successful

### After Running

After running this script successfully:
- You can create products with variants without SKU values
- The duplicate key error will no longer occur
- You only need to run this script **once**

### Troubleshooting

**Error: "Cannot find module 'dotenv'"**
```bash
cd backend
npm install
```

**Error: "Connection failed"**
- Check that your MongoDB is running
- Verify `MONGO_URI` in your `.env` file is correct

**Message: "Index variants.sku_1 does not exist"**
- This is normal if the index was already removed or never created
- No action needed

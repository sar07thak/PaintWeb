// Script to remove the problematic unique index on variants.sku
// Run this script once to fix the duplicate key error

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const fixSkuIndex = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const db = mongoose.connection.db;
        const collection = db.collection('products');

        // List all indexes
        console.log('\nCurrent indexes:');
        const indexes = await collection.indexes();
        console.log(JSON.stringify(indexes, null, 2));

        // Drop the problematic index if it exists
        try {
            await collection.dropIndex('variants.sku_1');
            console.log('\n✅ Successfully dropped variants.sku_1 index');
        } catch (error) {
            if (error.code === 27) {
                console.log('\n⚠️  Index variants.sku_1 does not exist (already removed or never created)');
            } else {
                console.log('\n❌ Error dropping index:', error.message);
            }
        }

        // List indexes after dropping
        console.log('\nIndexes after cleanup:');
        const indexesAfter = await collection.indexes();
        console.log(JSON.stringify(indexesAfter, null, 2));

        console.log('\n✅ Index cleanup complete!');

        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

fixSkuIndex();

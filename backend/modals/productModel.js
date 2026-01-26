const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema({
    name: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    brand: {
        type: String,
        trim: true,
        default: ""
    },

    // Base price - can be the minimum price across variants for display
    price: {
        type: Number,
        require: [true, "Please enter product price"],
        maxLength: [7, "Price cannot exceed 7 digits"]
    },
    
    image: [
        {
            public_id: {
                type: String,
                required: true
            },
            url: {
                type: String,
                required: true
            }
        }
    ],

    category: {
        type: String,
        required: [true, "Please Enter product category"],
        enum: {
            values: ["Distemper", "Enamel", "Emulsion", "Putty", "Wood Polish", "Primer", "Roller", "Stencils", "Brushes", "Stainer", "Cement", "Plaster of Paris"],
            message: "Please select a valid category"
        }
    },

    variants: [
        {
            color: {
                name: {
                    type: String,
                    trim: true
                    // Example: "Dark Red", "Ocean Blue"
                },
                hex: {
                    type: String,
                    trim: true
                    // Example: "#8B0000", "#0077BE"
                }
            },
            size: {
                type: String,
                required: [true, "Please enter variant size/weight"],
                trim: true
                // Examples: "500gm", "1L", "4L", "10L", "20L"
            },
            price: {
                type: Number,
                required: [true, "Please enter variant price"],
                maxLength: [7, "Price cannot exceed 7 digits"]
            },
            mrp: {
                type: Number,
                maxLength: [7, "MRP cannot exceed 7 digits"]
                // Optional: Maximum Retail Price
            },
            discount: {
                type: Number,
                min: [0, "Discount cannot be negative"],
                max: [100, "Discount cannot exceed 100%"],
                default: 0
                // Optional: Discount percentage
            },
            stock: {
                type: Number,
                required: [true, "Please enter variant stock"],
                maxLength: [5, "Stock cannot exceed 5 digits"],
                default: 0
            },
            isAvailable: {
                type: Boolean,
                default: true
            }
        }
    ],

    // Legacy stock field - will be calculated from variants or set manually
    stock: {
        type: Number,
        default: 0
    },

    numofReviews: {
        type: Number,
        default: 0
    },

    reviews: [
        {

            user:{
                type:mongoose.Schema.ObjectId,
                ref:"user",
                required:true
            },
            name: {
                type: String,
                required: true
            },
            comment: {
                type: String,
                required: true
            }

        }
    ],
    user: {
        type: mongoose.Schema.ObjectId,
        ref: "user",
        required: true
    },
    trending: {
        type: Boolean,
        default: false
    },
    mostLiked: {
        type: Boolean,
        default: false
    },
    featured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})

// Virtual field to calculate total stock from all variants
productSchema.virtual('totalStock').get(function() {
    if (this.variants && this.variants.length > 0) {
        return this.variants.reduce((total, variant) => total + (variant.stock || 0), 0);
    }
    return this.stock;
});

// Virtual field to get the minimum price from variants
productSchema.virtual('minPrice').get(function() {
    if (this.variants && this.variants.length > 0) {
        const prices = this.variants.map(v => v.price).filter(p => p > 0);
        return prices.length > 0 ? Math.min(...prices) : this.price;
    }
    return this.price;
});

// Virtual field to get the maximum price from variants
productSchema.virtual('maxPrice').get(function() {
    if (this.variants && this.variants.length > 0) {
        const prices = this.variants.map(v => v.price).filter(p => p > 0);
        return prices.length > 0 ? Math.max(...prices) : this.price;
    }
    return this.price;
});

// Method to check if product is in stock
productSchema.methods.isInStock = function() {
    if (this.variants && this.variants.length > 0) {
        return this.variants.some(variant => variant.stock > 0 && variant.isAvailable);
    }
    return this.stock > 0;
};

// Method to get available variants
productSchema.methods.getAvailableVariants = function() {
    if (this.variants && this.variants.length > 0) {
        return this.variants.filter(variant => variant.isAvailable && variant.stock > 0);
    }
    return [];
};

// Pre-save hook to update base price to minimum variant price
productSchema.pre('save', function(next) {
    if (this.variants && this.variants.length > 0) {
        const prices = this.variants.map(v => v.price).filter(p => p > 0);
        if (prices.length > 0) {
            this.price = Math.min(...prices);
        }
        // Calculate total stock from variants ONLY if not manually updated
        // Check if this is a stock update (skip recalculation)
        if (!this._skipStockRecalculation) {
            this.stock = this.variants.reduce((total, variant) => total + (variant.stock || 0), 0);
        }
    }
    next();
});

const Product = mongoose.model("Product", productSchema);
module.exports = { Product };
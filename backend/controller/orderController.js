const { User } = require("../modals/userModel");
const { Product } = require("../modals/productModel");
const { Order } = require("../modals/orderModels");
const sendEmail = require("../utils/sendEmail");
const {
    customerOrderConfirmation,
    customerOrderConfirmationText,
    ownerOrderNotification,
    ownerOrderNotificationText
} = require("../utils/emailTemplates");


//create new order(admin)
const createNewOrder = async (req, res) => {
    const timestamp = new Date().toISOString();
    console.log(`\n${'='.repeat(60)}`);
    console.log(`[${timestamp}] NEW ORDER REQUEST RECEIVED`);
    console.log(`${'='.repeat(60)}`);

    try {
        const { shippingInfo, orderItems, itemPrice,
            taxPrice, shippingPrice, totalPrice } = req.body;

        // Log order details
        console.log(`[ORDER] User ID: ${req.user._id}`);
        console.log(`[ORDER] Items count: ${orderItems?.length || 0}`);
        console.log(`[ORDER] Total Price: ₹${totalPrice}`);
        console.log(`[ORDER] Shipping to: ${shippingInfo?.city}, ${shippingInfo?.state}, ${shippingInfo?.pincode}`);

        // Check stock availability before creating order
        console.log(`[STOCK] Checking stock availability...`);
        for (const item of orderItems) {
            const product = await Product.findById(item.product);
            if (!product) {
                console.log(`[STOCK ERROR] Product not found: ${item.name} (${item.product})`);
                return res.status(404).json({
                    success: false,
                    message: `Product ${item.name} not found`
                });
            }
            if (product.stock < item.quantity) {
                console.log(`[STOCK ERROR] Insufficient stock for ${item.name}: requested ${item.quantity}, available ${product.stock}`);
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${item.name}. Only ${product.stock} items available.`
                });
            }
            console.log(`[STOCK] ✓ ${item.name}: ${item.quantity} requested, ${product.stock} available`);
        }
        console.log(`[STOCK] All items in stock ✓`);

        // Create the order with COD payment info
        console.log(`[ORDER] Creating order in database...`);
        const order = await Order.create({
            shippingInfo,
            orderItems,
            paymentInfo: {
                id: "COD",
                status: "Cash on Delivery",
                method: "COD"
            },
            itemPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            user: req.user._id
        });

        console.log(`[ORDER] ✓ Order created successfully!`);
        console.log(`[ORDER] Order ID: ${order._id}`);
        console.log(`[ORDER] Payment Method: COD`);

        // Send response immediately - don't make user wait for emails
        console.log(`[RESPONSE] Sending success response to client...`);
        res.status(200).json({
            success: true,
            message: "Order Created Successfully",
            order
        });
        console.log(`[RESPONSE] ✓ Response sent to client`);

        // Do background tasks after response is sent
        setImmediate(async () => {
            console.log(`\n[BACKGROUND] Starting background tasks for order ${order._id}`);

            // Update stock
            try {
                console.log(`[STOCK UPDATE] Updating stock for ${orderItems.length} items...`);
                await Promise.all(orderItems.map(async (item) => {
                    console.log(`[STOCK UPDATE] Reducing stock for ${item.name} (${item.product}) by ${item.quantity}`);
                    await updateQuantity(item.product, item.quantity);
                }));
                console.log(`[STOCK UPDATE] ✓ Stock update completed`);
            } catch (stockError) {
                console.error(`[STOCK UPDATE ERROR] Failed to update stock:`, stockError.message);
            }

            // Send email confirmations (in background)
            console.log(`\n[EMAIL] Starting email notifications...`);
            console.log(`[EMAIL] Checking email configuration...`);
            console.log(`[EMAIL] GMAIL_USER: ${process.env.GMAIL_USER ? '✓ Set' : '✗ NOT SET'}`);
            console.log(`[EMAIL] GMAIL_APP_PASSWORD: ${process.env.GMAIL_APP_PASSWORD ? '✓ Set (' + process.env.GMAIL_APP_PASSWORD.length + ' chars)' : '✗ NOT SET'}`);
            console.log(`[EMAIL] OWNER_EMAIL: ${process.env.OWNER_EMAIL || 'NOT SET'}`);
            console.log(`[EMAIL] STORE_NAME: ${process.env.STORE_NAME || 'NOT SET'}`);

            try {
                const user = await User.findById(req.user._id);
                console.log(`[EMAIL] Customer details - Name: ${user.name}, Email: ${user.email}`);

                // Send email to Customer
                console.log(`[EMAIL] Sending order confirmation to customer: ${user.email}...`);
                await sendEmail({
                    email: user.email,
                    subject: `Order Confirmed! Your Order #${order._id} has been placed - ${process.env.STORE_NAME || 'TanmayEnterprises'}`,
                    message: customerOrderConfirmationText(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                    html: customerOrderConfirmation(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice)
                });
                console.log(`[EMAIL] ✓ Customer email sent successfully to: ${user.email}`);

                // Send email to Owner/Admin
                if (process.env.OWNER_EMAIL) {
                    console.log(`[EMAIL] Sending order notification to owner: ${process.env.OWNER_EMAIL}...`);
                    await sendEmail({
                        email: process.env.OWNER_EMAIL,
                        subject: `New Order #${order._id} - ₹${totalPrice.toFixed(2)} - ${user.name}`,
                        message: ownerOrderNotificationText(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                        html: ownerOrderNotification(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice)
                    });
                    console.log(`[EMAIL] ✓ Owner email sent successfully to: ${process.env.OWNER_EMAIL}`);
                } else {
                    console.log(`[EMAIL] ⚠ OWNER_EMAIL not set, skipping owner notification`);
                }

                console.log(`[EMAIL] ✓ All email notifications completed`);
            } catch (emailError) {
                console.error(`[EMAIL ERROR] Failed to send emails:`);
                console.error(`[EMAIL ERROR] Error name: ${emailError.name}`);
                console.error(`[EMAIL ERROR] Error message: ${emailError.message}`);
                console.error(`[EMAIL ERROR] Full error:`, emailError);
            }

            console.log(`\n[BACKGROUND] ✓ All background tasks completed for order ${order._id}`);
            console.log(`${'='.repeat(60)}\n`);
        });

    } catch (error) {
        console.error(`[ORDER ERROR] Failed to create order:`);
        console.error(`[ORDER ERROR] Error message: ${error.message}`);
        console.error(`[ORDER ERROR] Full error:`, error);
        res.status(500).json({
            success: false,
            message: error.message || "Order Creation Failed"
        })
    }
}
//get single order(admin)
const getSingleOrder = async (req, res) => {
    const order = await Order.findById(req.params.id).populate("user", "name email");

    if (!order) {
        res.status.json({
            success: false,
            message: "No order found"
        })
    }

    res.status(200).json({
        success: true,
        order
    })
}

//All my orders(user want to see their order)
const allMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    if (!orders) {
        res.status(404).json({
            success: false,
            message: "No order found"
        })
    }
    res.status(200).json({
        success: true,
        orders
    })
}

//All orders(admin)
const getAllOrders = async (req, res) => {

    const orders = await Order.find().sort({ createdAt: -1 });
    let totalAmount = 0;
    orders.forEach(order => {
        totalAmount += order.totalPrice;
    })


    if (!orders) {
        res.status(404).json({
            success: false,
            message: "No order found"
        })
    }

    res.status(200).json({
        success: true,
        orders,
        totalAmount
    })
}

//update order status
const updateOrderStatus = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
        return res.status(404).json({
            success: false,
            message: "No order found"
        })
    }
    if (order.orderStatus === "Delivered") {
        return res.status(200).json({
            success: true,
            message: "The order is already delivered"
        })
    }

    order.orderStatus = req.body.status;

    if (order.orderStatus === "Delivered") {
        // Stock is already updated when order was created
        // Just mark the delivery date
        order.deliveredAt = Date.now();
    }

    await order.save({ validateBeforeSave: false });

    return res.status(200).json({
        success: true,
        message:"Order status updated successfully",
        order
    })

}
//function for updating quantiy of product
async function updateQuantity(id, quantity) {
    try {
        const product = await Product.findById(id);
        if (!product) {
            console.error(`Product not found: ${id}`);
            throw new Error(`Product not found: ${id}`);
        }

        const oldStock = product.stock;

        // Check if product has variants
        if (product.variants && product.variants.length > 0) {
            console.log(`Product has ${product.variants.length} variants. Updating variant stocks...`);

            // Reduce stock from variants proportionally or from the first available variant
            let remainingQuantity = quantity;
            for (let variant of product.variants) {
                if (remainingQuantity <= 0) break;

                if (variant.stock > 0) {
                    const reduceBy = Math.min(variant.stock, remainingQuantity);
                    variant.stock -= reduceBy;
                    remainingQuantity -= reduceBy;
                    console.log(`  Variant stock reduced: ${variant.stock + reduceBy} -> ${variant.stock}`);
                }
            }

            // The pre-save hook will automatically recalculate total stock from variants
            await product.save();

            // Get updated product to see new stock
            const updatedProduct = await Product.findById(id);
            console.log(`Stock updated for product ${id}: ${oldStock} -> ${updatedProduct.stock} (reduced by ${quantity})`);
        } else {
            // No variants, update main stock directly
            product.stock = product.stock - quantity;

            // Set flag to skip stock recalculation in pre-save hook
            product._skipStockRecalculation = true;

            await product.save();
            console.log(`Stock updated for product ${id}: ${oldStock} -> ${product.stock} (reduced by ${quantity})`);
        }

        return product;
    } catch (error) {
        console.error(`Error updating stock for product ${id}:`, error);
        throw error;
    }
}


//deleting order
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "No order found"
            });
        }

        await Order.deleteOne({ _id: req.params.id });

        return res.status(200).json({
            success: true,
            message: "Order deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to delete order"
        });
    }
}


module.exports = { createNewOrder, getSingleOrder, allMyOrders, getAllOrders, updateOrderStatus, deleteOrder };
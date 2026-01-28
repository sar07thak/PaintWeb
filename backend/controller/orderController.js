const { User } = require("../modals/userModel");
const { Product } = require("../modals/productModel");
const { Order } = require("../modals/orderModels");
const sendEmail = require("../utils/sendEmail");
const generateInvoice = require("../utils/generateInvoice");
const {
    customerOrderConfirmation,
    customerOrderConfirmationText,
    ownerOrderNotification,
    ownerOrderNotificationText
} = require("../utils/emailTemplates");


//create new order(admin)
const createNewOrder = async (req, res) => {
    try {
        const { shippingInfo, orderItems, itemPrice,
            taxPrice, shippingPrice, totalPrice } = req.body;

        // Check stock availability before creating order
        for (const item of orderItems) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product ${item.name} not found`
                });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${item.name}. Only ${product.stock} items available.`
                });
            }
        }

        // Create the order with COD payment info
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

        console.log(`Order created: ${order._id}`);
        console.log(`Updating stock for ${orderItems.length} items...`);

        // Update stock immediately after order creation
        try {
            await Promise.all(orderItems.map(item => {
                console.log(`Reducing stock for product ${item.product} by ${item.quantity}`);
                return updateQuantity(item.product, item.quantity);
            }));
            console.log(`Stock update completed for order ${order._id}`);
        } catch (stockError) {
            console.error(`Error updating stock for order ${order._id}:`, stockError);
            // Order is created but stock update failed
            // You might want to handle this differently in production
        }

        // Send email confirmations with invoice
        try {
            // Get user details for email
            const user = await User.findById(req.user._id);

            // Generate PDF Invoice
            console.log('Generating invoice PDF...');
            const invoicePdf = await generateInvoice(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice);
            console.log('Invoice PDF generated successfully');

            const invoiceFilename = `Invoice-${order._id.toString().slice(-8)}.pdf`;

            // Send professional HTML email to Customer with Invoice attachment
            await sendEmail({
                email: user.email,
                subject: `Order Confirmed! Your Order #${order._id} has been placed - ${process.env.STORE_NAME || 'TanmayEnterprises'}`,
                message: customerOrderConfirmationText(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                html: customerOrderConfirmation(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                attachments: [
                    {
                        filename: invoiceFilename,
                        content: invoicePdf,
                        contentType: 'application/pdf'
                    }
                ]
            });
            console.log(`Order confirmation email with invoice sent to customer: ${user.email}`);

            // Send professional HTML email to Owner/Admin with Invoice attachment
            if (process.env.OWNER_EMAIL) {
                await sendEmail({
                    email: process.env.OWNER_EMAIL,
                    subject: `New Order #${order._id} - ₹${totalPrice.toFixed(2)} - ${user.name}`,
                    message: ownerOrderNotificationText(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                    html: ownerOrderNotification(order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice),
                    attachments: [
                        {
                            filename: invoiceFilename,
                            content: invoicePdf,
                            contentType: 'application/pdf'
                        }
                    ]
                });
                console.log(`Order notification email with invoice sent to owner: ${process.env.OWNER_EMAIL}`);
            } else {
                console.log('OWNER_EMAIL not configured, skipping owner notification');
            }

        } catch (emailError) {
            console.error('Error sending order confirmation emails:', emailError.message);
            // Don't fail the order if email fails - order is still created
        }

        res.status(200).json({
            success: true,
            message: "Order Created Successfully",
            order
        })
    } catch (error) {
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

            // Reload to get the updated stock
            await product.reload();
            console.log(`Stock updated for product ${id}: ${oldStock} -> ${product.stock} (reduced by ${quantity})`);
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
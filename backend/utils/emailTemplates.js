// Professional Email Templates for E-commerce

const getStoreName = () => process.env.STORE_NAME || 'TanmayEnterprises';
const getStoreEmail = () => process.env.GMAIL_USER || 'support@store.com';
const getStorePhone = () => process.env.STORE_PHONE || '+91 7522038498';
const getStoreAddress = () => process.env.STORE_ADDRESS || '';

// Common email styles
const emailStyles = `
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
    .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
    .header { padding: 30px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 28px; font-weight: 600; }
    .header p { color: #e8e8e8; margin: 10px 0 0 0; font-size: 14px; }
    .content { padding: 30px; }
    .greeting { font-size: 18px; color: #333; margin-bottom: 20px; }
    .success-badge { color: white; padding: 12px 24px; border-radius: 25px; display: inline-block; font-weight: 600; margin: 15px 0; }
    .info-box { background-color: #f8f9fa; border-radius: 10px; padding: 20px; margin: 20px 0; border-left: 4px solid #667eea; }
    .section-title { font-size: 16px; font-weight: 600; color: #333; margin: 25px 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #667eea; }
    .item-table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    .item-table th { background-color: #667eea; color: white; padding: 12px; text-align: left; font-size: 13px; }
    .item-table td { padding: 12px; border-bottom: 1px solid #eee; font-size: 14px; }
    .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #eee; }
    .detail-label { color: #666; width: 140px; font-size: 14px; }
    .detail-value { color: #333; font-weight: 500; font-size: 14px; }
    .price-summary { background-color: #f8f9fa; border-radius: 10px; padding: 20px; margin: 20px 0; }
    .price-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
    .price-row.total { border-top: 2px solid #667eea; margin-top: 10px; padding-top: 15px; font-size: 18px; font-weight: 700; color: #667eea; }
    .address-box { background-color: #fff; border: 1px solid #e0e0e0; border-radius: 10px; padding: 20px; margin: 15px 0; }
    .footer { background-color: #1f2937; color: #9ca3af; padding: 30px; text-align: center; }
    .footer h3 { color: #ffffff; margin: 0 0 15px 0; font-size: 18px; }
    .footer p { margin: 5px 0; font-size: 13px; }
    .divider { height: 1px; background-color: #e0e0e0; margin: 25px 0; }
    .note { background-color: #fef3c7; border-radius: 8px; padding: 15px; margin: 20px 0; font-size: 13px; color: #92400e; }
    .highlight-box { background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%); border-radius: 10px; padding: 20px; margin: 20px 0; }
  </style>
`;

// ==================== ORDER TEMPLATES ====================

// Customer Order Confirmation Email
const customerOrderConfirmation = (order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice) => {
  const storeName = getStoreName();
  const orderDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });

  const itemsHtml = orderItems.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #eee;">
        <strong>${item.name}</strong>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price.toFixed(2)}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right; font-weight: 600;">₹${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          <h1>🛒 ${storeName}</h1>
          <p>Thank you for your order!</p>
        </div>

        <div class="content">
          <p class="greeting">Dear <strong>${user.name}</strong>,</p>
          <p>We're thrilled to confirm that your order has been successfully placed! Our team is preparing your items for shipment.</p>

          <div style="text-align: center;">
            <span class="success-badge" style="background-color: #10b981;">✓ Order Confirmed</span>
          </div>

          <div class="info-box">
            <p style="margin: 5px 0;"><strong>Order Number:</strong> #${order._id}</p>
            <p style="margin: 5px 0;"><strong>Order Date:</strong> ${orderDate}</p>
          </div>

          <h3 class="section-title">📦 Order Details</h3>
          <table class="item-table">
            <thead>
              <tr>
                <th>Product</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="price-summary">
            <div class="price-row">
              <span>Subtotal</span>
              <span>₹${itemPrice.toFixed(2)}</span>
            </div>
            <div class="price-row">
              <span>Shipping</span>
              <span>${shippingPrice === 0 ? '<span style="color: #10b981; font-weight: 600;">FREE</span>' : '₹' + shippingPrice.toFixed(2)}</span>
            </div>
            <div class="price-row total">
              <span>Total Amount</span>
              <span>₹${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <h3 class="section-title">💳 Payment Method</h3>
          <div class="highlight-box">
            <p style="margin: 0;"><strong>💵 Cash on Delivery</strong></p>
            <p style="margin: 10px 0 0 0; font-size: 13px; color: #666;">Please keep ₹${totalPrice.toFixed(2)} ready at the time of delivery.</p>
          </div>

          <h3 class="section-title">📍 Shipping Address</h3>
          <div class="address-box">
            <p style="margin: 0;"><strong>${user.name}</strong></p>
            <p style="margin: 5px 0; color: #666;">${shippingInfo.address}</p>
            <p style="margin: 5px 0; color: #666;">${shippingInfo.city}, ${shippingInfo.country} - ${shippingInfo.pincode}</p>
            <p style="margin: 5px 0; color: #666;">📞 ${shippingInfo.phoneNo}</p>
          </div>

          <div class="divider"></div>

          <h3 class="section-title">📋 What's Next?</h3>
          <div style="font-size: 14px; color: #666; line-height: 1.8;">
            <p>1. Our team will process and pack your order carefully.</p>
            <p>2. You'll receive a notification once your order is shipped.</p>
            <p>3. Track your order status in your account dashboard.</p>
            <p>4. Pay the total amount to our delivery partner upon delivery.</p>
          </div>

          <div class="note">
            <strong>📌 Note:</strong> If you have any questions about your order, please don't hesitate to contact us!
          </div>
        </div>

        <div class="footer">
          <h3>${storeName}</h3>
          <p>📧 ${getStoreEmail()}</p>
          <p>📞 ${getStorePhone()}</p>
          ${getStoreAddress() ? `<p>📍 ${getStoreAddress()}</p>` : ''}
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #374151;">
            <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Owner Order Notification Email
const ownerOrderNotification = (order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice) => {
  const storeName = getStoreName();
  const orderDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
  const orderTime = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata'
  });

  const itemsHtml = orderItems.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #eee;"><strong>${item.name}</strong></td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price.toFixed(2)}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right; font-weight: 600;">₹${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
          <h1>🛒 New Order Received!</h1>
          <p>${storeName} - Admin Notification</p>
        </div>

        <div class="content">
          <div style="text-align: center; margin-bottom: 25px;">
            <span class="success-badge" style="background-color: #059669; font-size: 24px; padding: 15px 30px;">
              💰 ₹${totalPrice.toFixed(2)}
            </span>
          </div>

          <div class="info-box" style="border-left-color: #059669;">
            <p style="margin: 5px 0;"><strong>Order Number:</strong> #${order._id}</p>
            <p style="margin: 5px 0;"><strong>Order Date:</strong> ${orderDate} at ${orderTime}</p>
            <p style="margin: 5px 0;"><strong>Payment:</strong> Cash on Delivery</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #059669;">👤 Customer Information</h3>
          <div class="address-box">
            <table style="width: 100%; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #666; width: 100px;">Name:</td><td style="padding: 8px 0; font-weight: 600;">${user.name}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${user.email}" style="color: #059669;">${user.email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Phone:</td><td style="padding: 8px 0;"><a href="tel:${shippingInfo.phoneNo}" style="color: #059669;">${shippingInfo.phoneNo}</a></td></tr>
            </table>
          </div>

          <h3 class="section-title" style="border-bottom-color: #059669;">📍 Shipping Address</h3>
          <div class="address-box">
            <p style="margin: 0; line-height: 1.8;">
              <strong>${user.name}</strong><br>
              ${shippingInfo.address}<br>
              ${shippingInfo.city}, ${shippingInfo.country} - ${shippingInfo.pincode}<br>
              📞 ${shippingInfo.phoneNo}
            </p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #059669;">📦 Order Items (${orderItems.length})</h3>
          <table class="item-table">
            <thead>
              <tr style="background-color: #059669;">
                <th>Product</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="price-summary">
            <div class="price-row"><span>Subtotal</span><span>₹${itemPrice.toFixed(2)}</span></div>
            <div class="price-row"><span>Shipping</span><span>${shippingPrice === 0 ? 'FREE' : '₹' + shippingPrice.toFixed(2)}</span></div>
            <div class="price-row total" style="color: #059669;"><span>Total (COD)</span><span>₹${totalPrice.toFixed(2)}</span></div>
          </div>

          <div class="note" style="background-color: #d1fae5; color: #065f46;">
            <strong>⚡ Action Required:</strong> Please process this order and update the status in the admin dashboard.
          </div>
        </div>

        <div class="footer">
          <h3>${storeName} - Admin Panel</h3>
          <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Plain text fallbacks for orders
const customerOrderConfirmationText = (order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice) => {
  const storeName = getStoreName();
  const itemsList = orderItems.map(item => `  - ${item.name} x ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`).join('\n');

  return `
${storeName} - Order Confirmation
================================

Dear ${user.name},

Thank you for your order! Your order has been successfully placed.

ORDER DETAILS
-------------
Order Number: #${order._id}
Order Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

ITEMS ORDERED
-------------
${itemsList}

PRICE SUMMARY
-------------
Subtotal: ₹${itemPrice.toFixed(2)}
Shipping: ${shippingPrice === 0 ? 'FREE' : '₹' + shippingPrice.toFixed(2)}
Total: ₹${totalPrice.toFixed(2)}

PAYMENT METHOD: Cash on Delivery
Please keep ₹${totalPrice.toFixed(2)} ready at the time of delivery.

SHIPPING ADDRESS
----------------
${user.name}
${shippingInfo.address}
${shippingInfo.city}, ${shippingInfo.country} - ${shippingInfo.pincode}
Phone: ${shippingInfo.phoneNo}

Thank you for shopping with us!

Best regards,
${storeName}
📧 ${getStoreEmail()}
📞 ${getStorePhone()}
`;
};

const ownerOrderNotificationText = (order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice) => {
  const storeName = getStoreName();
  const itemsList = orderItems.map(item => `  - ${item.name} x ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`).join('\n');

  return `
🛒 NEW ORDER - ${storeName}
===========================

💰 TOTAL: ₹${totalPrice.toFixed(2)} (Cash on Delivery)

Order #${order._id}
Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

CUSTOMER
--------
Name: ${user.name}
Email: ${user.email}
Phone: ${shippingInfo.phoneNo}

SHIPPING ADDRESS
----------------
${shippingInfo.address}
${shippingInfo.city}, ${shippingInfo.country} - ${shippingInfo.pincode}

ITEMS (${orderItems.length})
-----------
${itemsList}

Subtotal: ₹${itemPrice.toFixed(2)}
Shipping: ${shippingPrice === 0 ? 'FREE' : '₹' + shippingPrice.toFixed(2)}
Total: ₹${totalPrice.toFixed(2)}

⚡ Please process this order.
`;
};


// ==================== SERVICE BOOKING TEMPLATES ====================

// Customer Service Booking Confirmation
const customerServiceConfirmation = (bookingData) => {
  const { name, email, phone, address, serviceType, serviceName, propertyType, area, preferredDate, message } = bookingData;
  const storeName = getStoreName();
  const bookingDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
          <h1>🎨 ${storeName}</h1>
          <p>Service Booking Confirmation</p>
        </div>

        <div class="content">
          <p class="greeting">Dear <strong>${name}</strong>,</p>
          <p>Thank you for choosing ${storeName}! We have received your service booking request and our team is excited to work with you.</p>

          <div style="text-align: center;">
            <span class="success-badge" style="background-color: #f59e0b;">🎨 Booking Received</span>
          </div>

          <div class="info-box" style="border-left-color: #f59e0b;">
            <p style="margin: 5px 0;"><strong>Booking Date:</strong> ${bookingDate}</p>
            <p style="margin: 5px 0;"><strong>Service:</strong> ${serviceName}</p>
            <p style="margin: 5px 0;"><strong>Reference:</strong> #SRV${Date.now().toString().slice(-8)}</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #f59e0b;">🔧 Service Details</h3>
          <div class="address-box">
            <table style="width: 100%; font-size: 14px;">
              <tr><td style="padding: 10px 0; color: #666; width: 150px;">Service Type:</td><td style="padding: 10px 0; font-weight: 600;">${serviceName}</td></tr>
              ${propertyType ? `<tr><td style="padding: 10px 0; color: #666;">Property Type:</td><td style="padding: 10px 0;">${propertyType}</td></tr>` : ''}
              ${area ? `<tr><td style="padding: 10px 0; color: #666;">Area:</td><td style="padding: 10px 0;">${area} sq. ft.</td></tr>` : ''}
              ${preferredDate ? `<tr><td style="padding: 10px 0; color: #666;">Preferred Date:</td><td style="padding: 10px 0;">${new Date(preferredDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td></tr>` : ''}
            </table>
          </div>

          ${address ? `
          <h3 class="section-title" style="border-bottom-color: #f59e0b;">📍 Service Location</h3>
          <div class="address-box">
            <p style="margin: 0; line-height: 1.8;">${address}</p>
          </div>
          ` : ''}

          ${message ? `
          <h3 class="section-title" style="border-bottom-color: #f59e0b;">📝 Your Requirements</h3>
          <div class="highlight-box" style="background: linear-gradient(135deg, #f59e0b15 0%, #d9770615 100%);">
            <p style="margin: 0; font-style: italic; color: #666;">"${message}"</p>
          </div>
          ` : ''}

          <h3 class="section-title" style="border-bottom-color: #f59e0b;">📋 What Happens Next?</h3>
          <div style="font-size: 14px; color: #666; line-height: 2;">
            <p>✅ <strong>Step 1:</strong> Our team will review your requirements</p>
            <p>📞 <strong>Step 2:</strong> We'll call you within 24 hours at <strong>${phone}</strong></p>
            <p>📋 <strong>Step 3:</strong> Site visit & detailed quotation</p>
            <p>🎨 <strong>Step 4:</strong> Begin your transformation!</p>
          </div>

          <div class="note" style="background-color: #fef3c7; color: #92400e;">
            <strong>💡 Tip:</strong> Keep your phone handy! Our expert will contact you soon to discuss your project in detail.
          </div>

          <h3 class="section-title" style="border-bottom-color: #f59e0b;">📞 Your Contact Details</h3>
          <div class="address-box">
            <p style="margin: 5px 0;">📧 ${email}</p>
            <p style="margin: 5px 0;">📞 ${phone}</p>
          </div>
        </div>

        <div class="footer">
          <h3>${storeName}</h3>
          <p>Your Trusted Painting Partner</p>
          <p>📧 ${getStoreEmail()}</p>
          <p>📞 ${getStorePhone()}</p>
          ${getStoreAddress() ? `<p>📍 ${getStoreAddress()}</p>` : ''}
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #374151;">
            <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Owner Service Booking Notification
const ownerServiceNotification = (bookingData) => {
  const { name, email, phone, address, serviceType, serviceName, propertyType, area, preferredDate, message } = bookingData;
  const storeName = getStoreName();
  const bookingDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
  const bookingTime = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);">
          <h1>🎨 New Service Booking!</h1>
          <p>${storeName} - Admin Notification</p>
        </div>

        <div class="content">
          <div style="text-align: center; margin-bottom: 25px;">
            <span class="success-badge" style="background-color: #8b5cf6; font-size: 20px; padding: 15px 30px;">
              🔧 ${serviceName}
            </span>
          </div>

          <div class="info-box" style="border-left-color: #8b5cf6;">
            <p style="margin: 5px 0;"><strong>Booking Date:</strong> ${bookingDate} at ${bookingTime}</p>
            <p style="margin: 5px 0;"><strong>Reference:</strong> #SRV${Date.now().toString().slice(-8)}</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #8b5cf6;">👤 Customer Information</h3>
          <div class="address-box">
            <table style="width: 100%; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #666; width: 100px;">Name:</td><td style="padding: 8px 0; font-weight: 600; font-size: 16px;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #8b5cf6;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Phone:</td><td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #8b5cf6; font-weight: 600; font-size: 16px;">${phone}</a></td></tr>
            </table>
          </div>

          <h3 class="section-title" style="border-bottom-color: #8b5cf6;">🔧 Service Requirements</h3>
          <div class="address-box">
            <table style="width: 100%; font-size: 14px;">
              <tr><td style="padding: 10px 0; color: #666; width: 150px;">Service Type:</td><td style="padding: 10px 0; font-weight: 600;">${serviceName}</td></tr>
              ${propertyType ? `<tr><td style="padding: 10px 0; color: #666;">Property Type:</td><td style="padding: 10px 0;">${propertyType}</td></tr>` : ''}
              ${area ? `<tr><td style="padding: 10px 0; color: #666;">Area:</td><td style="padding: 10px 0; font-weight: 600;">${area} sq. ft.</td></tr>` : ''}
              ${preferredDate ? `<tr><td style="padding: 10px 0; color: #666;">Preferred Date:</td><td style="padding: 10px 0;">${new Date(preferredDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td></tr>` : ''}
            </table>
          </div>

          ${address ? `
          <h3 class="section-title" style="border-bottom-color: #8b5cf6;">📍 Service Location</h3>
          <div class="address-box">
            <p style="margin: 0; line-height: 1.8; font-size: 14px;">${address}</p>
          </div>
          ` : ''}

          ${message ? `
          <h3 class="section-title" style="border-bottom-color: #8b5cf6;">💬 Customer Message</h3>
          <div class="highlight-box" style="background: linear-gradient(135deg, #8b5cf615 0%, #6d28d915 100%);">
            <p style="margin: 0; font-style: italic; color: #333; font-size: 14px;">"${message}"</p>
          </div>
          ` : ''}

          <div class="note" style="background-color: #ede9fe; color: #5b21b6;">
            <strong>⚡ Action Required:</strong> Contact the customer within 24 hours at <strong>${phone}</strong> to discuss requirements and schedule a site visit.
          </div>
        </div>

        <div class="footer">
          <h3>${storeName} - Admin Panel</h3>
          <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Plain text fallbacks for service booking
const customerServiceConfirmationText = (bookingData) => {
  const { name, email, phone, address, serviceName, propertyType, area, preferredDate, message } = bookingData;
  const storeName = getStoreName();

  return `
${storeName} - Service Booking Confirmation
==========================================

Dear ${name},

Thank you for booking our ${serviceName} service!

BOOKING DETAILS
---------------
Service: ${serviceName}
${propertyType ? `Property Type: ${propertyType}` : ''}
${area ? `Area: ${area} sq. ft.` : ''}
${preferredDate ? `Preferred Date: ${new Date(preferredDate).toLocaleDateString()}` : ''}
${address ? `Location: ${address}` : ''}
${message ? `Your Message: ${message}` : ''}

WHAT'S NEXT?
------------
1. Our team will review your requirements
2. We'll call you within 24 hours at ${phone}
3. Site visit & detailed quotation
4. Begin your transformation!

YOUR CONTACT DETAILS
--------------------
Email: ${email}
Phone: ${phone}

Thank you for choosing ${storeName}!

Best regards,
${storeName}
📧 ${getStoreEmail()}
📞 ${getStorePhone()}
${getStoreAddress() ? `📍 ${getStoreAddress()}` : ''}
`;
};

const ownerServiceNotificationText = (bookingData) => {
  const { name, email, phone, address, serviceName, propertyType, area, preferredDate, message } = bookingData;
  const storeName = getStoreName();

  return `
🎨 NEW SERVICE BOOKING - ${storeName}
=====================================

Service: ${serviceName}
Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

CUSTOMER DETAILS
----------------
Name: ${name}
Email: ${email}
Phone: ${phone}

SERVICE REQUIREMENTS
--------------------
Service Type: ${serviceName}
${propertyType ? `Property Type: ${propertyType}` : ''}
${area ? `Area: ${area} sq. ft.` : ''}
${preferredDate ? `Preferred Date: ${new Date(preferredDate).toLocaleDateString()}` : ''}
${address ? `Location: ${address}` : ''}

${message ? `CUSTOMER MESSAGE:\n${message}` : ''}

⚡ ACTION: Contact customer within 24 hours at ${phone}
`;
};


// ==================== CONTACT FORM TEMPLATES ====================

// Customer Contact Form Confirmation
const customerContactConfirmation = (contactData) => {
  const { name, email, message } = contactData;
  const storeName = getStoreName();
  const contactDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);">
          <h1>📬 ${storeName}</h1>
          <p>We've Received Your Message!</p>
        </div>

        <div class="content">
          <p class="greeting">Dear <strong>${name}</strong>,</p>
          <p>Thank you for reaching out to us! We have received your message and our team will get back to you as soon as possible.</p>

          <div style="text-align: center;">
            <span class="success-badge" style="background-color: #3b82f6;">✉️ Message Received</span>
          </div>

          <div class="info-box" style="border-left-color: #3b82f6;">
            <p style="margin: 5px 0;"><strong>Date:</strong> ${contactDate}</p>
            <p style="margin: 5px 0;"><strong>Reference:</strong> #CNT${Date.now().toString().slice(-8)}</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #3b82f6;">📝 Your Message</h3>
          <div class="highlight-box" style="background: linear-gradient(135deg, #3b82f615 0%, #1d4ed815 100%);">
            <p style="margin: 0; font-style: italic; color: #333; line-height: 1.8;">"${message}"</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #3b82f6;">⏱️ Response Time</h3>
          <div style="font-size: 14px; color: #666; line-height: 1.8;">
            <p>We typically respond within <strong>24 hours</strong> during business days.</p>
            <p>For urgent inquiries, feel free to call us directly at <strong>${getStorePhone()}</strong>.</p>
          </div>

          <div class="note" style="background-color: #dbeafe; color: #1e40af;">
            <strong>💡 In the meantime:</strong> Feel free to explore our services or check out our previous work on our website!
          </div>
        </div>

        <div class="footer">
          <h3>${storeName}</h3>
          <p>We're here to help!</p>
          <p>📧 ${getStoreEmail()}</p>
          <p>📞 ${getStorePhone()}</p>
          ${getStoreAddress() ? `<p>📍 ${getStoreAddress()}</p>` : ''}
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #374151;">
            <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Owner Contact Form Notification
const ownerContactNotification = (contactData) => {
  const { name, email, message } = contactData;
  const storeName = getStoreName();
  const contactDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
  const contactTime = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      ${emailStyles}
    </head>
    <body>
      <div class="container">
        <div class="header" style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%);">
          <h1>📬 New Contact Message!</h1>
          <p>${storeName} - Admin Notification</p>
        </div>

        <div class="content">
          <div class="info-box" style="border-left-color: #ec4899;">
            <p style="margin: 5px 0;"><strong>Received:</strong> ${contactDate} at ${contactTime}</p>
            <p style="margin: 5px 0;"><strong>Reference:</strong> #CNT${Date.now().toString().slice(-8)}</p>
          </div>

          <h3 class="section-title" style="border-bottom-color: #ec4899;">👤 Contact Details</h3>
          <div class="address-box">
            <table style="width: 100%; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #666; width: 80px;">Name:</td><td style="padding: 8px 0; font-weight: 600; font-size: 16px;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #ec4899;">${email}</a></td></tr>
            </table>
          </div>

          <h3 class="section-title" style="border-bottom-color: #ec4899;">💬 Message</h3>
          <div class="highlight-box" style="background: linear-gradient(135deg, #ec489915 0%, #be185d15 100%);">
            <p style="margin: 0; color: #333; line-height: 1.8; font-size: 14px;">${message}</p>
          </div>

          <div style="margin-top: 25px; text-align: center;">
            <a href="mailto:${email}?subject=Re: Your inquiry to ${storeName}" style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%); color: white; padding: 14px 30px; border-radius: 25px; text-decoration: none; display: inline-block; font-weight: 600;">
              📧 Reply to ${name}
            </a>
          </div>

          <div class="note" style="background-color: #fce7f3; color: #9d174d; margin-top: 25px;">
            <strong>⚡ Action Required:</strong> Please respond to this inquiry within 24 hours.
          </div>
        </div>

        <div class="footer">
          <h3>${storeName} - Admin Panel</h3>
          <p style="font-size: 12px;">© ${new Date().getFullYear()} ${storeName}. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Plain text fallbacks for contact form
const customerContactConfirmationText = (contactData) => {
  const { name, email, message } = contactData;
  const storeName = getStoreName();

  return `
${storeName} - Message Received
===============================

Dear ${name},

Thank you for contacting us! We have received your message.

YOUR MESSAGE
------------
"${message}"

RESPONSE TIME
-------------
We typically respond within 24 hours during business days.
For urgent inquiries, call us at ${getStorePhone()}.

Thank you for reaching out!

Best regards,
${storeName}
📧 ${getStoreEmail()}
📞 ${getStorePhone()}
${getStoreAddress() ? `📍 ${getStoreAddress()}` : ''}
`;
};

const ownerContactNotificationText = (contactData) => {
  const { name, email, message } = contactData;
  const storeName = getStoreName();

  return `
📬 NEW CONTACT MESSAGE - ${storeName}
=====================================

Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

FROM
----
Name: ${name}
Email: ${email}

MESSAGE
-------
${message}

⚡ Please respond within 24 hours.
Reply to: ${email}
`;
};


module.exports = {
  // Order templates
  customerOrderConfirmation,
  customerOrderConfirmationText,
  ownerOrderNotification,
  ownerOrderNotificationText,

  // Service booking templates
  customerServiceConfirmation,
  customerServiceConfirmationText,
  ownerServiceNotification,
  ownerServiceNotificationText,

  // Contact form templates
  customerContactConfirmation,
  customerContactConfirmationText,
  ownerContactNotification,
  ownerContactNotificationText
};

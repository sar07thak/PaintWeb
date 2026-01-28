const PDFDocument = require('pdfkit');

const generateInvoice = (order, user, orderItems, shippingInfo, itemPrice, shippingPrice, totalPrice) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const buffers = [];

            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                const pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });
            doc.on('error', reject);

            const storeName = process.env.STORE_NAME || 'TanmayEnterprises';
            const storeEmail = process.env.GMAIL_USER || '';
            const storePhone = process.env.STORE_PHONE || '';
            const storeAddress = process.env.STORE_ADDRESS || '';

            const invoiceNumber = `INV-${Date.now().toString().slice(-8)}`;
            const orderDate = new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Colors
            const primaryColor = '#667eea';
            const darkColor = '#1f2937';
            const grayColor = '#6b7280';
            const lightGray = '#f3f4f6';

            // Header Background
            doc.rect(0, 0, doc.page.width, 120).fill(primaryColor);

            // Company Name
            doc.fillColor('#ffffff')
               .fontSize(28)
               .font('Helvetica-Bold')
               .text(storeName, 50, 40);

            // Invoice Title
            doc.fontSize(12)
               .font('Helvetica')
               .text('TAX INVOICE', 50, 75);

            // Invoice Details (Right Side)
            doc.fontSize(10)
               .text(`Invoice: ${invoiceNumber}`, 400, 40, { align: 'right' })
               .text(`Date: ${orderDate}`, 400, 55, { align: 'right' })
               .text(`Order: #${order._id.toString().slice(-8)}`, 400, 70, { align: 'right' });

            // Reset position
            let yPos = 140;

            // Company & Customer Info Section
            doc.fillColor(darkColor);

            // From Section
            doc.fontSize(10)
               .font('Helvetica-Bold')
               .fillColor(primaryColor)
               .text('FROM:', 50, yPos);

            doc.font('Helvetica')
               .fillColor(darkColor)
               .fontSize(10)
               .text(storeName, 50, yPos + 15)
               .fillColor(grayColor)
               .fontSize(9);

            if (storeAddress) doc.text(storeAddress, 50, yPos + 30, { width: 200 });
            if (storeEmail) doc.text(`Email: ${storeEmail}`, 50, yPos + 55);
            if (storePhone) doc.text(`Phone: ${storePhone}`, 50, yPos + 68);

            // To Section
            doc.fontSize(10)
               .font('Helvetica-Bold')
               .fillColor(primaryColor)
               .text('BILL TO:', 350, yPos);

            doc.font('Helvetica')
               .fillColor(darkColor)
               .fontSize(10)
               .text(user.name, 350, yPos + 15)
               .fillColor(grayColor)
               .fontSize(9)
               .text(shippingInfo.address, 350, yPos + 30, { width: 200 })
               .text(`${shippingInfo.city}, ${shippingInfo.country} - ${shippingInfo.pincode}`, 350, yPos + 55)
               .text(`Phone: ${shippingInfo.phoneNo}`, 350, yPos + 68)
               .text(`Email: ${user.email}`, 350, yPos + 81);

            yPos = 250;

            // Divider Line
            doc.moveTo(50, yPos).lineTo(545, yPos).strokeColor(lightGray).lineWidth(1).stroke();

            yPos += 20;

            // Table Header
            doc.rect(50, yPos, 495, 25).fill(primaryColor);

            doc.fillColor('#ffffff')
               .fontSize(9)
               .font('Helvetica-Bold')
               .text('ITEM', 60, yPos + 8)
               .text('QTY', 320, yPos + 8, { width: 50, align: 'center' })
               .text('PRICE', 380, yPos + 8, { width: 70, align: 'right' })
               .text('TOTAL', 460, yPos + 8, { width: 75, align: 'right' });

            yPos += 25;

            // Table Items
            doc.font('Helvetica').fillColor(darkColor);

            orderItems.forEach((item, index) => {
                const isEven = index % 2 === 0;
                if (isEven) {
                    doc.rect(50, yPos, 495, 25).fill('#f9fafb');
                }

                doc.fillColor(darkColor)
                   .fontSize(9)
                   .text(item.name, 60, yPos + 8, { width: 250 })
                   .text(item.quantity.toString(), 320, yPos + 8, { width: 50, align: 'center' })
                   .text(`₹${item.price.toFixed(2)}`, 380, yPos + 8, { width: 70, align: 'right' })
                   .font('Helvetica-Bold')
                   .text(`₹${(item.price * item.quantity).toFixed(2)}`, 460, yPos + 8, { width: 75, align: 'right' })
                   .font('Helvetica');

                yPos += 25;
            });

            // Table Border
            doc.rect(50, 270, 495, yPos - 270).strokeColor('#e5e7eb').lineWidth(1).stroke();

            yPos += 15;

            // Summary Section
            const summaryX = 350;
            const summaryWidth = 195;

            // Subtotal
            doc.fontSize(9)
               .fillColor(grayColor)
               .text('Subtotal:', summaryX, yPos)
               .fillColor(darkColor)
               .text(`₹${itemPrice.toFixed(2)}`, summaryX + 80, yPos, { width: summaryWidth - 80, align: 'right' });

            yPos += 18;

            // Shipping
            doc.fillColor(grayColor)
               .text('Shipping:', summaryX, yPos)
               .fillColor(shippingPrice === 0 ? '#10b981' : darkColor)
               .text(shippingPrice === 0 ? 'FREE' : `₹${shippingPrice.toFixed(2)}`, summaryX + 80, yPos, { width: summaryWidth - 80, align: 'right' });

            yPos += 18;

            // Tax
            doc.fillColor(grayColor)
               .text('Tax:', summaryX, yPos)
               .fillColor(darkColor)
               .text('Included', summaryX + 80, yPos, { width: summaryWidth - 80, align: 'right' });

            yPos += 25;

            // Total Box
            doc.rect(summaryX - 10, yPos - 5, summaryWidth + 20, 35).fill(primaryColor);

            doc.fillColor('#ffffff')
               .fontSize(11)
               .font('Helvetica-Bold')
               .text('TOTAL AMOUNT', summaryX, yPos + 5)
               .fontSize(14)
               .text(`₹${totalPrice.toFixed(2)}`, summaryX + 80, yPos + 3, { width: summaryWidth - 80, align: 'right' });

            yPos += 50;

            // Payment Method
            doc.fillColor(darkColor)
               .fontSize(10)
               .font('Helvetica-Bold')
               .text('Payment Method:', 50, yPos);

            doc.font('Helvetica')
               .fillColor(grayColor)
               .fontSize(9)
               .text('Cash on Delivery (COD)', 150, yPos);

            yPos += 25;

            // Order Status
            doc.fillColor(darkColor)
               .fontSize(10)
               .font('Helvetica-Bold')
               .text('Order Status:', 50, yPos);

            doc.font('Helvetica')
               .fillColor('#f59e0b')
               .fontSize(9)
               .text('Processing', 150, yPos);

            // Footer
            const footerY = doc.page.height - 80;

            doc.moveTo(50, footerY - 20).lineTo(545, footerY - 20).strokeColor(lightGray).lineWidth(1).stroke();

            doc.fillColor(grayColor)
               .fontSize(8)
               .font('Helvetica')
               .text('Thank you for your business!', 50, footerY, { align: 'center', width: 495 })
               .text(`This is a computer-generated invoice and does not require a signature.`, 50, footerY + 12, { align: 'center', width: 495 })
               .text(`For any queries, contact us at ${storeEmail} | ${storePhone}`, 50, footerY + 24, { align: 'center', width: 495 });

            doc.end();

        } catch (error) {
            reject(error);
        }
    });
};

module.exports = generateInvoice;

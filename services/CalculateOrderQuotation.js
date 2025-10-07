const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

async function calculateQuotation(items, { shippingMethod, couponCode }) {
  try {
    // Fetch product details for all items
    // const productIds = items.map(i => i._id);

    // $in ginamit yan para check at kunin yung document na merong productIds. Useful sa pag fetch multiple data using multiple independent id
    // const products = await Product.find({ _id: { $in: productIds } }, 'name price');

    // Merge product details into items
    const detailedItems = await Promise.all(items.map(async item => {
      const product = await Product.findById(item.product._id, 'name price');

      if (!product){
        Promise.reject();
        throw new Error(`Product not found: ${item.product._id}`)
      };

      return {
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        subtotal: product.price * item.quantity
      };
    }));

    // Subtotal
    let subtotal = detailedItems.reduce((sum, item) => sum + item.subtotal, 0);

    // Coupon handling
    let discount = 0;
    let isCouponValid = false;

    if (couponCode) {
      const coupon = await Coupon.findOne({
        code: couponCode,
        isActive: true,
        expiryDate: { $gte: new Date() }
      });

      if (coupon) {
        isCouponValid = true;
        discount = coupon.discountType === 'percentage'
          ? subtotal * (coupon.discountValue / 100)
          : coupon.discountValue;
      }
    }

    let tax = (subtotal - discount) * 0.12;

    // Shipping (placeholder — replace with courier API call or service)
    let shipping = "No shipping data yet";
    let shippingFee = 0;
    if (shippingMethod) {
      // TODO: integrate with shipping service
      shippingFee = 100; // flat rate example
    }

    // Final total
    let total = subtotal - discount + shippingFee + tax;

    

    return {
      items: detailedItems,
      subtotal,
      discount,
      tax,
      shipping,
      total,
      isCouponValid
    };

  } catch (error) {
    throw new Error(error);
  }
}

module.exports = { calculateQuotation };

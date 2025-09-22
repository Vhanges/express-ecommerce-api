const { calculateQuotation } =  require('../services/CalculateOrderQuotation');

exports.getOrderQuotation = async (req, res) => {
    try {

        const {items, shippingMethod, couponCode} = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "Cart Items is required and must contain items" });
        }

        if (!shippingMethod || typeof shippingMethod !== "string") {
            return res.status(400).json({ message: "Shipping method is required" });
        }

        const quotation = await calculateQuotation(items, {shippingMethod, couponCode});

        return res.status(200).json({message: "Order quoted successfully", quotation: quotation});

    } catch(err) {
        return res.status(500).json({
            message: 'An error occurred',
            error: err.message
        });   
    }
}
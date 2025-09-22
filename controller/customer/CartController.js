const Cart = require('../../models/Cart');
const Product = require('../../models/Product');

// Get all cart items
exports.getAllItems = async (req, res) => {
    const authenticatedUser = req.user;

    try {
        const cart = await Cart.findOne({ user: authenticatedUser.id, status: 'active'}).populate('items.product', 'name price');

        if(!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart Items is Empty" 
            });
        }

        return res.status(200).json({message: "Cart Items retrieved sucessfully", cart: cart})
    } catch(err) {
        return res.status(500).json({
            message: "An error occured",
            error: err.message
        })
    }
}
// Set new cart item
exports.setNewItem = async (req, res) => {
  const authenticatedUser = req.user;
  const cart = req.body;

  if (!cart.items || cart.items.length === 0) {
    return res.status(400).json({ message: 'No items provided' });
  }

  const productId = cart.items[0].product;
  const quantity = cart.items[0].quantity;

  try {
    const isCartAvailable = await Cart.exists({ user: authenticatedUser.id, status: 'active' });

    if (isCartAvailable) {
      const cart = await Cart.findOneAndUpdate(
        { user: authenticatedUser.id },
        {
          $push: {
            items: {
              product: productId,
              quantity: quantity
            }
          }
        },
        { new: true }
      );

      await cart.save();
    } else {
      const cart = await Cart.create({
        user: authenticatedUser.id,
        items: [{ product: productId, quantity: quantity }],
        status: 'active'
      });
      await cart.save();
    }

    return res.status(200).json({ message: 'Item added to cart' });

  } catch (err) {
    return res.status(500).json({
      message: 'An error occurred',
      error: err.message
    });
  }
};
   
// Delete cart item 
exports.deleteItem = async (req, res) => {
    const itemId = req.params.id;
    const authenticatedUser = req.user;

    if(!itemId) return res.status(400).json({message: "Cart Item Id is required"});

    try {

        const updatedCart = await Cart.findOneAndUpdate(
        { user: authenticatedUser.id, status: 'active' },
        {
            $pull: {
            items: { _id: itemId }
            }
        },
        { new: true }
        );
        

        if(!updatedCart) {
            return res.status(404).json({message: "Cart not found"});
        }

        await updatedCart.save();

        return res.status(200).json({message: "Cart Item deleted successfully", cart: updatedCart});

    } catch(err) {
        return res.status(500).json({
        message: 'An error occurred',
        error: err.message
        });   
    }

}
// Update cart item
exports.updateItem = async (req, res) => {
    const itemId = req.params.id;
    const authenticatedUser = req.user;
    const newQuantity = parseInt(req.body.newQuantity);

    if (isNaN(newQuantity) || newQuantity < 1) {
      return res.status(400).json({ message: 'Invalid quantity' });
    }

    if(!itemId) return res.status(400).json({message: "Cart Item Id is required"});

    try {

        const updatedCart = await Cart.findOneAndUpdate(
        { user: authenticatedUser.id, 'items._id': itemId },
        {
            $set: {
              'items.$.quantity': newQuantity
            }
        },
        { new: true }
        );

        if(!updatedCart) {
            return res.status(404).json({message: "Cart not found"});
        }

        await updatedCart.save();

        return res.status(200).json({message: "Cart Item updated successfully", cart: updatedCart});

    } catch(err) {
        return res.status(500).json({
        message: 'An error occurred',
        error: err.message
        });   
    }  
}
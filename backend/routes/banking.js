const express = require('express');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Apply auth middleware to all banking routes
router.use(authMiddleware);

// POST /api/banking/set-pin - Set or update user PIN
router.post('/set-pin', async (req, res) => {
  try {
    const { pin } = req.body;

    // Validate PIN
    if (!pin) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a PIN' 
      });
    }

    // Check if PIN is 4 digits
    if (!/^\d{4}$/.test(pin)) {
      return res.status(400).json({ 
        success: false, 
        message: 'PIN must be exactly 4 digits' 
      });
    }

    // Find user and update PIN
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    user.pin = pin;
    user.pinSet = true;
    await user.save();

    res.json({
      success: true,
      message: 'PIN set successfully'
    });
  } catch (error) {
    console.error('Set PIN error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error setting PIN', 
      error: error.message 
    });
  }
});

// GET /api/banking/pin-status - Check if user has set PIN
router.get('/pin-status', async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('pinSet');
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    res.json({
      success: true,
      pinSet: user.pinSet || false
    });
  } catch (error) {
    console.error('PIN status error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error checking PIN status', 
      error: error.message 
    });
  }
});

// POST /api/banking/verify-pin - Verify user PIN
router.post('/verify-pin', async (req, res) => {
  try {
    const { pin } = req.body;

    if (!pin) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide PIN' 
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    if (!user.pinSet) {
      return res.status(400).json({ 
        success: false, 
        message: 'PIN not set. Please set your PIN first.' 
      });
    }

    const isPinValid = await user.comparePin(pin);
    
    if (!isPinValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Incorrect PIN' 
      });
    }

    res.json({
      success: true,
      message: 'PIN verified successfully'
    });
  } catch (error) {
    console.error('Verify PIN error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error verifying PIN', 
      error: error.message 
    });
  }
});

// POST /api/banking/balance - Return current user balance (requires PIN)
router.post('/balance', async (req, res) => {
  try {
    const { pin } = req.body;

    // Validate PIN provided
    if (!pin) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide PIN to view balance' 
      });
    }

    const user = await User.findById(req.userId).select('balance username email pin pinSet');
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Check if PIN is set
    if (!user.pinSet) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please set your PIN first' 
      });
    }

    // Verify PIN
    const isPinValid = await user.comparePin(pin);
    if (!isPinValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Incorrect PIN' 
      });
    }

    res.json({
      success: true,
      balance: user.balance,
      username: user.username
    });
  } catch (error) {
    console.error('Balance fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching balance', 
      error: error.message 
    });
  }
});

// GET /api/banking/transactions - Return transaction history
router.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      transactions
    });
  } catch (error) {
    console.error('Transaction fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching transactions', 
      error: error.message 
    });
  }
});

// POST /api/banking/payment - Inter-user transfer (requires PIN)
// Note: Uses sequential saves instead of MongoDB transactions for local development compatibility
router.post('/payment', async (req, res) => {
  try {
    const { recipient, amount, description, pin } = req.body;

    // ============ 1. VALIDATE INPUT ============
    if (!recipient || !amount || !pin) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide recipient, amount, and PIN' 
      });
    }

    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid amount. Amount must be greater than 0' 
      });
    }

    // ============ 2. FIND SENDER (CURRENT USER) ============
    const sender = await User.findById(req.userId);
    if (!sender) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // ============ 3. VERIFY PIN ============
    if (!sender.pinSet) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please set your PIN first' 
      });
    }

    const isPinValid = await sender.comparePin(pin);
    if (!isPinValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Incorrect PIN. Payment denied.' 
      });
    }

    // ============ 4. CHECK SUFFICIENT BALANCE ============
    if (sender.balance < paymentAmount) {
      return res.status(400).json({ 
        success: false, 
        message: 'Insufficient balance' 
      });
    }

    // ============ 5. FIND RECIPIENT BY USERNAME OR EMAIL ============
    const recipientUser = await User.findOne({
      $or: [
        { username: recipient.toLowerCase() },
        { email: recipient.toLowerCase() }
      ]
    });

    if (!recipientUser) {
      return res.status(404).json({ 
        success: false, 
        message: 'Recipient not found. Please check the username or email.' 
      });
    }

    // ============ 6. PREVENT SELF-TRANSFER ============
    if (sender._id.toString() === recipientUser._id.toString()) {
      return res.status(400).json({ 
        success: false, 
        message: 'You cannot send money to yourself' 
      });
    }

    // ============ 7. UPDATE BALANCES ============
    // Deduct from sender
    sender.balance -= paymentAmount;
    await sender.save();

    // Add to recipient
    recipientUser.balance += paymentAmount;
    await recipientUser.save();

    // ============ 8. CREATE TRANSACTION RECORDS ============
    // Create debit transaction for sender
    const senderTransaction = new Transaction({
      userId: sender._id,
      type: 'debit',
      amount: paymentAmount,
      recipient: recipientUser.username,
      relatedUserId: recipientUser._id,
      description: description || `Sent to ${recipientUser.username}`,
      balanceAfter: sender.balance,
      status: 'success'
    });
    await senderTransaction.save();

    // Create credit transaction for recipient
    const recipientTransaction = new Transaction({
      userId: recipientUser._id,
      type: 'credit',
      amount: paymentAmount,
      recipient: recipientUser.username, // For consistency
      sender: sender.username,
      relatedUserId: sender._id,
      description: description || `Received from ${sender.username}`,
      balanceAfter: recipientUser.balance,
      status: 'success'
    });
    await recipientTransaction.save();

    // ============ 9. RETURN SUCCESS RESPONSE ============
    res.json({
      success: true,
      message: `Payment successful! ₹${paymentAmount.toFixed(2)} sent to ${recipientUser.username}`,
      transaction: {
        id: senderTransaction._id,
        type: senderTransaction.type,
        amount: senderTransaction.amount,
        recipient: senderTransaction.recipient,
        description: senderTransaction.description,
        balanceAfter: senderTransaction.balanceAfter,
        createdAt: senderTransaction.createdAt
      },
      newBalance: sender.balance,
      recipientUsername: recipientUser.username
    });
  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error processing payment. Please try again.', 
      error: error.message 
    });
  }
});

module.exports = router;

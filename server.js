const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const razorpayInstance = new Razorpay({
    key_id: 'rzp_test_SWXfONbsICzTZo', // Unga Test Key ID
    key_secret: 'dGVvPByYaSN4TrdFsxgmMHMm' // ⚠️ Unga Secret-a inga podunga
});

app.post('/create-order', async (req, res) => {
    try {
        // Frontend-la irunthu user type pandra amount inga varum!
        const userAmount = req.body.amount * 100; // Paise-kku maathurom

        const options = {
            amount: userAmount, 
            currency: "INR",
            receipt: "receipt_order_" + Date.now()
            // Error 500 vara koodathu nu 'transfers' ippo remove panniyachu. Test payment smooth-a pogum!
        };

        const order = await razorpayInstance.orders.create(options);
        
        res.status(200).json({ success: true, order: order });
    } catch (error) {
        console.error("Error details:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

const PORT = 3000;
app.listen(PORT, () => { console.log(`🚀 BILL-BY-YOU Backend server is running on port ${PORT}`); });
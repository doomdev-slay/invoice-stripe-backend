import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import cors from 'cors';

STRIPE_SECRET_KEY=sk_test_1234567890abcdef


dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors());
app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  try {
    const { amountCents, currency, invoiceNumber } = req.body;
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: currency.toLowerCase(),
          product_data: { name: `Faktura ${invoiceNumber}` },
          unit_amount: amountCents,
        },
        quantity: 1
      }],
      success_url: 'https://tvoje-domena.cz/success',
      cancel_url: 'https://tvoje-domena.cz/cancel',
    });
    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Server běží na http://localhost:5000'));

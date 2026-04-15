import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: "NeoSaaS Pro"
            },
            unit_amount: 999
          },
          quantity: 1
        }
      ],
      success_url: "https://your-domain.vercel.app",
      cancel_url: "https://your-domain.vercel.app"
    });

    res.json({ id: session.id });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
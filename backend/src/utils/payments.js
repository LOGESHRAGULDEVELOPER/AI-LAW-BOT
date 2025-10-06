async function createPaymentIntentStripe({ amount, currency, metadata }) {
  // Stubbed: simulate returning a client secret
  return { id: 'pi_stub', clientSecret: 'stub_secret' };
}

async function createOrderRazorpay({ amount, currency, metadata }) {
  // Stubbed: simulate returning an order id
  return { id: 'order_stub', amount, currency };
}

module.exports = {
  stripeAdapter: { createPaymentIntent: createPaymentIntentStripe },
  razorpayAdapter: { createOrder: createOrderRazorpay }
};

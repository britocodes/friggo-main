import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@19.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, user-agent"
};

// Preços dos planos - atualizar conforme necessário
const PLAN_PRICES: Record<string, string> = {
  basic: "price_1SxQCMH9gIP9tzTRnJX7vbWc",
  standard: "price_1SxQCcH9gIP9tzTRhSGp7AMi",
  premium: "price_1SxQE1H9gIP9tzTRpqAhJFyB"
};

const log = (step: string, details?: unknown) => {
  const timestamp = new Date().toISOString();
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[${timestamp}] CREATE-CHECKOUT: ${step}${d}`);
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders, status: 200 });
  }

  try {
    log("Function started", {
      method: req.method,
      url: req.url,
      origin: req.headers.get("origin")
    });

    // Validate environment variables
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const stripeSecretKey = Deno.env.get("STRIPE_SECRET_KEY");

    if (!supabaseUrl || !supabaseAnonKey || !stripeSecretKey) {
      throw new Error("Missing required environment variables");
    }

    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Parse request body
    let body;
    try {
      body = await req.json();
    } catch (e) {
      throw new Error("Invalid JSON in request body");
    }

    const plan: string = body.plan;
    if (!plan || !PLAN_PRICES[plan]) {
      throw new Error(
        `Invalid plan: ${plan}. Valid plans: ${Object.keys(PLAN_PRICES).join(
          ", "
        )}`
      );
    }

    log("Plan validated", { plan, priceId: PLAN_PRICES[plan] });

    // Validate authorization
    const authHeader = req.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("Missing or invalid Authorization header");
    }

    const token = authHeader.replace("Bearer ", "");

    // Get user from token
    const { data: userData, error: authError } = await supabase.auth.getUser(
      token
    );
    if (authError || !userData.user) {
      log("Auth error", { error: authError });
      throw new Error("Invalid authentication token");
    }

    if (!userData.user.email) {
      throw new Error("User email is required for Stripe checkout");
    }

    const user = userData.user;
    log("User authenticated", { userId: user.id, email: user.email });

    // Initialize Stripe
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2024-11-20.acacia"
    });

    // Create or get Stripe customer
    let customerId: string;
    try {
      const customers = await stripe.customers.list({
        email: user.email,
        limit: 1
      });

      if (customers.data.length > 0) {
        customerId = customers.data[0].id;
        log("Existing customer found", { customerId });

        // Update metadata if needed
        if (!customers.data[0].metadata?.user_id) {
          await stripe.customers.update(customerId, {
            metadata: { user_id: user.id }
          });
          log("Customer metadata updated");
        }
      } else {
        const newCustomer = await stripe.customers.create({
          email: user.email,
          metadata: { user_id: user.id }
        });
        customerId = newCustomer.id;
        log("New customer created", { customerId });
      }
    } catch (stripeError) {
      log("Stripe customer error", { error: String(stripeError) });
      throw new Error(
        `Failed to create/retrieve Stripe customer: ${String(stripeError)}`
      );
    }

    // Create checkout session
    try {
      const session = await stripe.checkout.sessions.create({
        customer: customerId,
        line_items: [
          {
            price: PLAN_PRICES[plan],
            quantity: 1
          }
        ],
        mode: "subscription",
        ui_mode: "hosted",
        automatic_payment_methods: {
          enabled: true
        },
        payment_method_types: ["card", "boleto", "pix"],
        return_url: `${
          req.headers.get("origin") || "https://friggo.app"
        }/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${
          req.headers.get("origin") || "https://friggo.app"
        }/checkout/cancel`,
        metadata: {
          user_id: user.id,
          plan: plan
        },
        locale: "pt-BR",
        billing_address_collection: "auto",
        phone_number_collection: {
          enabled: false
        }
      });

      log("Checkout session created", {
        sessionId: session.id,
        customerId: session.customer,
        hasClientSecret: !!session.client_secret
      });

      return new Response(
        JSON.stringify({
          clientSecret: session.client_secret,
          sessionId: session.id,
          customerId: customerId,
          url: session.url
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200
        }
      );
    } catch (stripeError) {
      log("Stripe session creation error", { error: String(stripeError) });
      throw new Error(
        `Failed to create checkout session: ${String(stripeError)}`
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const statusCode =
      error instanceof Error && message.includes("Invalid") ? 400 : 500;

    log("Function error", {
      message,
      statusCode,
      stack: error instanceof Error ? error.stack : undefined
    });

    return new Response(
      JSON.stringify({
        error: message,
        timestamp: new Date().toISOString()
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: statusCode
      }
    );
  }
});

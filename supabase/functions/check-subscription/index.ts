import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@19.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version"
};

// Product to plan mapping
const PRODUCT_TO_PLAN: Record<string, string> = {
  prod_TvGjUR1K3y7nq9: "basic",
  prod_TvGkB2Ky5LtIWy: "standard",
  prod_TvGlPvW4EcWRtS: "premium"
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[CHECK-SUBSCRIPTION] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header provided");
    logStep("Authorization header found");

    const token = authHeader.replace("Bearer ", "");
    logStep("Authenticating user with token");

    const { data: userData, error: userError } =
      await supabaseClient.auth.getUser(token);
    if (userError)
      throw new Error(`Authentication error: ${userError.message}`);
    const user = userData.user;
    if (!user?.email)
      throw new Error("User not authenticated or email not available");
    logStep("User authenticated", { userId: user.id, email: user.email });

    const stripe = new Stripe(stripeKey, { apiVersion: "2024-11-20" });
    const customers = await stripe.customers.list({
      email: user.email,
      limit: 1
    });

    if (customers.data.length === 0) {
      logStep("No customer found, returning free plan");
      return new Response(
        JSON.stringify({
          subscribed: false,
          plan: "free",
          subscription_end: null
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200
        }
      );
    }

    const customerId = customers.data[0].id;
    logStep("Found Stripe customer", { customerId });

    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "active",
      limit: 1
    });

    const hasActiveSub = subscriptions.data.length > 0;
    let plan = "free";
    let subscriptionEnd = null;

    if (hasActiveSub) {
      const subscription = subscriptions.data[0];
      subscriptionEnd = new Date(
        subscription.current_period_end * 1000
      ).toISOString();
      logStep("Active subscription found", {
        subscriptionId: subscription.id,
        endDate: subscriptionEnd
      });

      const productId = subscription.items.data[0].price.product as string;
      plan = PRODUCT_TO_PLAN[productId] || "basic";
      logStep("Determined subscription plan", { productId, plan });

      // Update the subscription in Supabase
      const planLimits: Record<
        string,
        {
          items_limit: number;
          recipes_per_day: number;
          shopping_list_limit: number;
          notification_change_days: number;
        }
      > = {
        basic: {
          items_limit: 20,
          recipes_per_day: 1,
          shopping_list_limit: 40,
          notification_change_days: 7
        },
        standard: {
          items_limit: 60,
          recipes_per_day: 3,
          shopping_list_limit: 90,
          notification_change_days: 2
        },
        premium: {
          items_limit: 9999,
          recipes_per_day: 9999,
          shopping_list_limit: 9999,
          notification_change_days: 0
        }
      };

      const limits = planLimits[plan] || planLimits.basic;

      await supabaseClient
        .from("subscriptions")
        .update({
          plan: plan,
          is_active: true,
          items_limit: limits.items_limit,
          recipes_per_day: limits.recipes_per_day,
          shopping_list_limit: limits.shopping_list_limit,
          notification_change_days: limits.notification_change_days,
          expires_at: subscriptionEnd
        })
        .eq("user_id", user.id);

      logStep("Updated subscription in database");
    } else {
      logStep("No active subscription found");

      // Reset to free plan
      await supabaseClient
        .from("subscriptions")
        .update({
          plan: "free",
          is_active: true,
          items_limit: 5,
          recipes_per_day: 1,
          shopping_list_limit: 20,
          notification_change_days: 7,
          expires_at: null
        })
        .eq("user_id", user.id);
    }

    return new Response(
      JSON.stringify({
        subscribed: hasActiveSub,
        plan: plan,
        subscription_end: subscriptionEnd
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200
      }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in check-subscription", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500
    });
  }
});

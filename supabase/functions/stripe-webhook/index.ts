import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@19.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

// Product to plan mapping (must match check-subscription)
const PRODUCT_TO_PLAN: Record<string, string> = {
  prod_TvGjUR1K3y7nq9: "basic",
  prod_TvGkB2Ky5LtIWy: "standard",
  prod_TvGlPvW4EcWRtS: "premium"
};

const PLAN_LIMITS: Record<
  string,
  {
    items_limit: number;
    recipes_per_day: number;
    shopping_list_limit: number;
    notification_change_days: number;
    price: number;
  }
> = {
  basic: {
    items_limit: 20,
    recipes_per_day: 1,
    shopping_list_limit: 40,
    notification_change_days: 7,
    price: 9.99
  },
  standard: {
    items_limit: 60,
    recipes_per_day: 3,
    shopping_list_limit: 90,
    notification_change_days: 2,
    price: 19.99
  },
  premium: {
    items_limit: 9999,
    recipes_per_day: 9999,
    shopping_list_limit: 9999,
    notification_change_days: 0,
    price: 39.99
  }
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[STRIPE-WEBHOOK] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Webhooks do Stripe são sempre POST
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");

  if (!stripeKey || !webhookSecret) {
    logStep("ERROR", {
      message: "Missing STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET"
    });
    return new Response("Server misconfigured", { status: 500 });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2024-11-20" });

  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    const body = await req.text();
    const sig = req.headers.get("stripe-signature");

    if (!sig) {
      logStep("ERROR", { message: "No stripe-signature header" });
      return new Response("No signature", { status: 400 });
    }

    // Verificar assinatura do webhook para garantir que veio do Stripe
    const event = await stripe.webhooks.constructEventAsync(
      body,
      sig,
      webhookSecret
    );
    logStep("Event received", { type: event.type, id: event.id });

    switch (event.type) {
      // ── Checkout concluído com sucesso ──
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.user_id;
        const customerId = session.customer as string;

        if (!userId) {
          logStep("WARN", {
            message: "No user_id in session metadata",
            sessionId: session.id
          });
          break;
        }

        logStep("Checkout completed", {
          userId,
          customerId,
          sessionId: session.id
        });

        // Buscar a assinatura recém-criada para extrair o plano
        if (session.subscription) {
          const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
          );
          const productId = subscription.items.data[0]?.price
            ?.product as string;
          const plan =
            PRODUCT_TO_PLAN[productId] || session.metadata?.plan || "basic";
          const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.basic;
          const expiresAt = new Date(
            subscription.current_period_end * 1000
          ).toISOString();

          logStep("Updating subscription in DB", { plan, expiresAt });

          await supabaseAdmin
            .from("subscriptions")
            .update({
              plan,
              price: limits.price,
              is_active: true,
              items_limit: limits.items_limit,
              recipes_per_day: limits.recipes_per_day,
              shopping_list_limit: limits.shopping_list_limit,
              notification_change_days: limits.notification_change_days,
              payment_provider: "stripe",
              payment_id: customerId,
              started_at: new Date().toISOString(),
              expires_at: expiresAt
            })
            .eq("user_id", userId);

          logStep("Subscription updated successfully");
        }
        break;
      }

      // ── Assinatura renovada com sucesso ──
      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = invoice.subscription as string;

        if (!subscriptionId) break;

        const subscription = await stripe.subscriptions.retrieve(
          subscriptionId
        );
        const customerId = subscription.customer as string;
        const customer = await stripe.customers.retrieve(customerId);

        if (!customer || customer.deleted) break;

        const email = (customer as Stripe.Customer).email;
        if (!email) break;

        // Encontrar o usuário pelo email
        const { data: users } = await supabaseAdmin.auth.admin.listUsers();
        const user = users?.users?.find((u) => u.email === email);

        if (!user) {
          logStep("WARN", { message: "User not found by email", email });
          break;
        }

        const productId = subscription.items.data[0]?.price?.product as string;
        const plan = PRODUCT_TO_PLAN[productId] || "basic";
        const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.basic;
        const expiresAt = new Date(
          subscription.current_period_end * 1000
        ).toISOString();

        logStep("Renewing subscription", { userId: user.id, plan, expiresAt });

        await supabaseAdmin
          .from("subscriptions")
          .update({
            plan,
            price: limits.price,
            is_active: true,
            items_limit: limits.items_limit,
            recipes_per_day: limits.recipes_per_day,
            shopping_list_limit: limits.shopping_list_limit,
            notification_change_days: limits.notification_change_days,
            expires_at: expiresAt
          })
          .eq("user_id", user.id);

        logStep("Subscription renewed successfully");
        break;
      }

      // ── Pagamento falhou ──
      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = invoice.subscription as string;

        if (!subscriptionId) break;

        const subscription = await stripe.subscriptions.retrieve(
          subscriptionId
        );
        const customerId = subscription.customer as string;
        const customer = await stripe.customers.retrieve(customerId);

        if (!customer || customer.deleted) break;

        const email = (customer as Stripe.Customer).email;
        if (!email) break;

        const { data: users } = await supabaseAdmin.auth.admin.listUsers();
        const user = users?.users?.find((u) => u.email === email);

        if (!user) break;

        logStep("Payment failed, downgrading user", { userId: user.id });

        // Não rebaixar imediatamente, apenas logar — o Stripe tentará novamente
        // Só rebaixar quando a assinatura for definitivamente cancelada
        break;
      }

      // ── Assinatura cancelada / expirada ──
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        const customer = await stripe.customers.retrieve(customerId);

        if (!customer || customer.deleted) break;

        const email = (customer as Stripe.Customer).email;
        if (!email) break;

        const { data: users } = await supabaseAdmin.auth.admin.listUsers();
        const user = users?.users?.find((u) => u.email === email);

        if (!user) break;

        logStep("Subscription cancelled, downgrading to free", {
          userId: user.id
        });

        await supabaseAdmin
          .from("subscriptions")
          .update({
            plan: "free",
            price: 0,
            is_active: true,
            items_limit: 5,
            recipes_per_day: 1,
            shopping_list_limit: 20,
            notification_change_days: 7,
            payment_provider: null,
            payment_id: null,
            expires_at: null
          })
          .eq("user_id", user.id);

        logStep("User downgraded to free plan");
        break;
      }

      default:
        logStep("Unhandled event type", { type: event.type });
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { "Content-Type": "application/json" },
      status: 200
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR processing webhook", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { "Content-Type": "application/json" },
      status: 400
    });
  }
});

// app/api/checkout/route.ts
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST() {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "brl",
            product_data: {
              name: "1 diária no domo",
              description:
                "A estrutura única do domo cria um ambiente amplo e intimista,permitindo uma conexão profunda com a paisagem ao redor.",
              images: [
                "https://www.warupiracaia.com.br/_next/image?url=%2Fbed-dome-1.png&w=1200&q=75",
              ],
            },
            unit_amount: 50000, // R$ 100,00
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("[CHECKOUT_ERROR]", err);
    return NextResponse.json(
      { error: "Falha ao criar sessão" },
      { status: 500 }
    );
  }
}

"use client";

import { Button } from "@/components/ui/button";

export function CheckoutButton() {
  const handleClick = async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      alert("Falha ao redirecionar para o checkout");
    }
  };

  return (
    <Button
      className="bg-[#B75151] hover:bg-red-700 font-semibold text-zinc-50 uppercase"
      onClick={handleClick}
    >
      Reserva direta (-5%)
    </Button>
  );
}

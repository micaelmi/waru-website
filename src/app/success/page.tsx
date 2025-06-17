// app/success/page.tsx
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex flex-col justify-center items-center p-6 min-h-[80vh] text-center">
      <CheckCircle className="mb-4 w-20 h-20 text-green-500" />
      <h1 className="mb-2 font-bold text-3xl">Pagamento confirmado!</h1>
      <p className="mb-6 max-w-md text-muted-foreground">
        Obrigado pela sua compra. Seu pagamento foi processado com sucesso e em
        breve você receberá a confirmação por e-mail.
      </p>
      <Link href="/">
        <Button>Voltar para o início</Button>
      </Link>
    </div>
  );
}

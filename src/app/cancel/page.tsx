// app/cancel/page.tsx
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="flex flex-col justify-center items-center p-6 min-h-[80vh] text-center">
      <XCircle className="mb-4 w-20 h-20 text-red-500" />
      <h1 className="mb-2 font-bold text-3xl">Pagamento cancelado</h1>
      <p className="mb-6 max-w-md text-muted-foreground">
        O pagamento não foi concluído. Caso tenha sido um erro, você pode tentar
        novamente.
      </p>
      <Link href="/">
        <Button variant="outline">Voltar para o início</Button>
      </Link>
    </div>
  );
}

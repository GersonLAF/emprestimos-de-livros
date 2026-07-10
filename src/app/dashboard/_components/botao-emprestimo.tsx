"use client"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { emprestarLivro } from "@/actions/livro"

const schema = z.object({ nomePessoa: z.string().min(3, "O nome é obrigatório!") })

type EmprestimoFormData = z.infer<typeof schema>

export function BotaoEmprestar({ livroId }: { livroId: string }) {
  const [open, setOpen] = useState(false)

  const { register, handleSubmit } = useForm<EmprestimoFormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: EmprestimoFormData) {
    await emprestarLivro(livroId, data.nomePessoa)
    toast.success("Livro emprestado com sucesso!")
    setOpen(false)
  }

  return (
    <>
      <Button variant="default" size="sm" onClick={() => setOpen(true)}>
        Emprestar
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Registrar Empréstimo</DialogTitle>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              {...register("nomePessoa")}
              placeholder="Nome de quem recebeu..."
            />
            <Button type="submit">Confirmar Empréstimo</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

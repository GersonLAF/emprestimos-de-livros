"use client"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cadastrarLivro, editarLivro } from "@/actions/livro"
import { PencilIcon } from "lucide-react"


const schema = z.object({
  titulo: z.string().min(3, "Deve ter no mínimo 3 caracteres"),
  autor: z.string().min(3, "Deve ter no mínimo 3 caracteres"),
  categoria: z.string().min(3, "Deve ter no mínimo 3 caracteres"),
  anoPublicacao: z.coerce.number().min(1000, "Ano inválido (Exemplo: 2026)."),
})

type LivroFormData = z.infer<typeof schema>

type Livro = {
  id: string
  titulo: string
  autor: string
  categoria: string
  anoPublicacao: number
}

export function BotaoLivroFormulario({ livro }: { livro?: Livro }) {
  const [open, setOpen] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: livro })

  async function onSubmit(data: LivroFormData) {
    try {
      if (livro) {
        await editarLivro(livro.id, data)
      } else {
        await cadastrarLivro(data)
        reset()
      }

      toast.success("Livro cadastrado/atualizado com sucesso.")
      setOpen(false)
    } catch {
      toast.error("Erro ao cadastrar/atualizar livro.")
    }
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        variant={livro ? "outline" : "default"}
        size={livro ? "icon" : "default"}
        title={livro ? "Editar livro" : "Novo Livro"}
      >
        {livro ? <PencilIcon className="h-4 w-4" /> : "Novo Livro"}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>{livro ? "Editar" : "Cadastrar"}</DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div>
              <Input {...register("titulo")} placeholder="Título" />
              {errors.titulo && (
                <p className="text-sm text-red-500">{errors.titulo.message}</p>
              )}
            </div>

            <div>
              <Input {...register("autor")} placeholder="Autor" />
              {errors.autor && (
                <p className="text-sm text-red-500">{errors.autor.message}</p>
              )}
            </div>

            <div>
              <Input {...register("categoria")} placeholder="Categoria" />
              {errors.categoria && (
                <p className="text-sm text-red-500">
                  {errors.categoria.message}
                </p>
              )}
            </div>

            <div>
              <Input
                {...register("anoPublicacao")}
                type="number"
                placeholder="Ano"
              />
              {errors.anoPublicacao && (
                <p className="text-sm text-red-500">
                  {errors.anoPublicacao.message}
                </p>
              )}
            </div>

            <Button type="submit">Salvar</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

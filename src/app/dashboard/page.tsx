import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { excluirLivro, devolverLivro } from "@/actions/livro"
import { BotaoLivroFormulario } from "./_components/botao-livro-form"
import { BotaoEmprestar } from "./_components/botao-emprestimo"
import { TrashIcon } from "lucide-react"

export default async function DashboardPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect("/login")
  }

  const livros = await prisma.livro.findMany({
    where: {
      usuarioId: userId,
    },
    include: {
      emprestimos: {
        where: {
          dataDevolucao: null,
        },
        take: 1,
      },
    },
    orderBy: {
      criadoEm: "desc",
    },
  })

  const livrosDisponiveis = livros.filter(
    (livro) => livro.status === "DISPONIVEL"
  )

  const livrosEmprestados = livros.filter(
    (livro) => livro.status === "EMPRESTADO"
  )

  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">MINHA BIBLIOTECA</h1>
        <BotaoLivroFormulario />
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">Livros disponíveis</h2>
          <p className="text-sm text-muted-foreground">
            Livros disponíveis para empréstimo
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="font-bold">
              <TableHead>Título</TableHead>
              <TableHead>Autor</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Ano</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {livrosDisponiveis.map((livro) => (
              <TableRow key={livro.id}>
                <TableCell>{livro.titulo}</TableCell>
                <TableCell>{livro.autor}</TableCell>
                <TableCell>{livro.categoria}</TableCell>
                <TableCell>{livro.anoPublicacao}</TableCell>
                <TableCell>
                  <Badge>{livro.status}</Badge>
                </TableCell>
                <TableCell className="space-x-2 text-right">
                  <BotaoEmprestar livroId={livro.id} />
                  <BotaoLivroFormulario livro={livro} />

                  <form
                    action={async () => {
                      "use server"
                      await excluirLivro(livro.id)
                    }}
                    className="inline"
                  >
                    <Button
                      variant="destructive"
                      size="sm"
                      type="submit"
                      title="Excluir livro"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}

            {livrosDisponiveis.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-muted-foreground"
                >
                  Nenhum livro disponível no momento.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">Livros emprestados</h2>
          <p className="text-sm text-muted-foreground">
            Livros que estão emprestados
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Autor</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Ano</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Emprestado para</TableHead>
              <TableHead>Data do empréstimo</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {livrosEmprestados.map((livro) => {
              const emprestimoAtual = livro.emprestimos[0]

              return (
                <TableRow key={livro.id}>
                  <TableCell>{livro.titulo}</TableCell>
                  <TableCell>{livro.autor}</TableCell>
                  <TableCell>{livro.categoria}</TableCell>
                  <TableCell>{livro.anoPublicacao}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{livro.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {emprestimoAtual?.nomePessoa ?? "Não informado"}
                  </TableCell>
                  <TableCell>
                    {emprestimoAtual
                      ? emprestimoAtual.dataEmprestimo.toLocaleDateString(
                          "pt-BR"
                        )
                      : "Não informado"}
                  </TableCell>
                  <TableCell className="space-x-2 text-right">
                    {emprestimoAtual && (
                      <form
                        action={async () => {
                          "use server"
                          await devolverLivro(livro.id, emprestimoAtual.id)
                        }}
                        className="inline"
                      >
                        <Button variant="outline" size="sm" type="submit">
                          Devolver
                        </Button>
                      </form>
                    )}

                    <form
                      action={async () => {
                        "use server"
                        await excluirLivro(livro.id)
                      }}
                      className="inline"
                    >
                      <Button
                        variant="destructive"
                        size="sm"
                        type="submit"
                        title="Excluir livro"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              )
            })}

            {livrosEmprestados.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center text-muted-foreground"
                >
                  Nenhum livro emprestado no momento.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

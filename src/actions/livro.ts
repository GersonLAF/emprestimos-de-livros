"use server"
import { prisma } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

type LivroData = {
  titulo: string
  autor: string
  categoria: string
  anoPublicacao: number
}

export async function cadastrarLivro(data: LivroData) {
  const { userId } = await auth()
  if (!userId) {
    return redirect("/login")
  }

  await prisma.livro.create({
    data: {
      titulo: data.titulo,
      autor: data.autor,
      categoria: data.categoria,
      anoPublicacao: data.anoPublicacao,
      usuarioId: userId,
    },
  })
  revalidatePath("/dashboard")
}

export async function editarLivro(id: string, data: LivroData) {
  const { userId } = await auth()

  if (!userId) {
    return redirect("/login")
  }

  await prisma.livro.update({
    where: { id, usuarioId: userId },
    data: {
      titulo: data.titulo,
      autor: data.autor,
      categoria: data.categoria,
      anoPublicacao: data.anoPublicacao,
    },
  })
  revalidatePath("/dashboard")
}

export async function excluirLivro(id: string) {
  const { userId } = await auth()

  if (!userId) {
    return redirect("/login")
  }

  await prisma.livro.delete({ where: { id, usuarioId: userId } })
  revalidatePath("/dashboard")
}

export async function emprestarLivro(livroId: string, nomePessoa: string) {
  const { userId } = await auth()

  if (!userId) {
    return redirect("/login")
  }

  await prisma.livro.update({
    where: { id: livroId, usuarioId: userId },
    data: { status: "EMPRESTADO", emprestimos: { create: { nomePessoa } } },
  })
  revalidatePath("/dashboard")
}

export async function devolverLivro(livroId: string, emprestimoId: string) {
  const { userId } = await auth()
  
  if (!userId) {
    return redirect("/login")
  }

  await prisma.livro.update({
    where: { id: livroId, usuarioId: userId },
    data: { status: "DISPONIVEL" },
  })

  await prisma.emprestimo.update({
    where: { id: emprestimoId },
    data: { dataDevolucao: new Date() },
  })

  revalidatePath("/dashboard")
}

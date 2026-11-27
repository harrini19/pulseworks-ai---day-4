import { z } from 'zod'

const externalTodosResponseSchema = z.object({
  todos: z.array(
    z.object({
      id: z.number().int().positive(),
      todo: z.string(),
      completed: z.boolean(),
      userId: z.number().int().positive(),
    })
  ),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().positive(),
})

export interface ExternalTodoStats {
  sampleSize: number
  completed: number
  pending: number
  totalAvailable: number
}

export async function fetchExternalTodoStats(
  signal: AbortSignal
): Promise<ExternalTodoStats> {
  const response = await fetch(
    'https://dummyjson.com/todos?limit=20&select=id,todo,completed,userId',
    {
      headers: { Accept: 'application/json' },
      signal,
    }
  )

  if (!response.ok) {
    throw new Error(`External API request failed (${response.status}).`)
  }

  const parsedResponse = externalTodosResponseSchema.safeParse(
    await response.json()
  )

  if (!parsedResponse.success) {
    throw new Error('External API returned an unexpected response.')
  }

  const completed = parsedResponse.data.todos.filter(
    (todo) => todo.completed
  ).length

  return {
    sampleSize: parsedResponse.data.todos.length,
    completed,
    pending: parsedResponse.data.todos.length - completed,
    totalAvailable: parsedResponse.data.total,
  }
}

// Middlewares são funções que recebem o request e response, podendo modificar
// ambos ou realizar ações antes de enviar a resposta final. Eles são muito
// úteis para organizar o código e reutilizar funcionalidades comuns, como
// parsing de JSON, autenticação, logging, etc.
export async function json(req, res) {
  const buffers = []

  for await (const chunk of req) {
    buffers.push(chunk)
  }

  try {
    req.body = JSON.parse(Buffer.concat(buffers).toString())
  } catch {
    req.body = null
  }

  res.setHeader("Content-Type", "application/json")
}

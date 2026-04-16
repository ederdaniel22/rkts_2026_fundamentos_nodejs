import http from "node:http"
import { Transform } from "node:stream"

class InverseNumberStream extends Transform {
  _transform(chunk, encoding, callback) {
    const transformed = Number(chunk.toString()) * -1 // Converte o buffer para string e multiplica por -1
    console.log(transformed)
    callback(null, Buffer.from(String(transformed))) // Passa o resultado para o próximo stream
  }
}

const server = http.createServer(async (req, res) => {
  const buffers = []

  for await (const chunk of req) {
    buffers.push(chunk) // Coleta os chunks de dados do request
  }

  const fullStreamContent = Buffer.concat(buffers).toString() // Concatena os chunks em um único buffer

  console.log(fullStreamContent)
  return res.end(fullStreamContent) // Envia o conteúdo completo do request de volta na resposta

  // return req.pipe(new InverseNumberStream()).pipe(res)
  // Conecta a entrada do request ao transform stream e depois à resposta
})

server.listen(3334)

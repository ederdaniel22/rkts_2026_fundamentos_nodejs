//process.stdin.pipe(process.stdout) // Pipe é um método que conecta a saída
// de um stream à entrada de outro stream
//.pipe(process.stderr) // Podemos conectar a saída de um stream a vários outros streams

import { Readable, Writable, Transform } from "stream"

class OneToHundredStream extends Readable {
  index = 1
  _read() {
    const i = this.index++

    setTimeout(() => {
      if (i > 100) {
        this.push(null) // Sinaliza que não há mais dados a serem lidos
      } else {
        const buf = Buffer.from(String(i)) // Converte o número para um buffer
        this.push(buf)
      }
    }, 1000)
  }
}

class InverseNumberStream extends Transform {
  _transform(chunk, encoding, callback) {
    const transformed = Number(chunk.toString()) * -1 // Converte o buffer para string e multiplica por -1
    callback(null, Buffer.from(String(transformed))) // Passa o resultado para o próximo stream
  }
}

class MultiplyByTenStream extends Writable {
  _write(chunk, encoding, callback) {
    console.log(Number(chunk.toString()) * 10)
    // Converte o buffer para string e multiplica por 10
    callback()
  }
}

/* Conecta a saída do stream à saída padrão do processo*/
new OneToHundredStream()
  .pipe(new InverseNumberStream())
  .pipe(new MultiplyByTenStream())

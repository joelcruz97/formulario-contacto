import { useState } from "react";

function App() {

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [exito, setExito] = useState(false);

  const manejarEnvio = () => {

    if (
      nombre.trim() === "" ||
      email.trim() === "" ||
      mensaje.trim() === ""
    ) {

      alert("Todos los campos son obligatorios");

      return;
    }

    setExito(true);

  };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-[500px]">

        <h1 className="text-3xl font-bold text-center mb-6">

          Formulario de Contacto

        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            className="w-full border p-3 rounded-lg h-32"
          />

          <button
            onClick={manejarEnvio}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
          >

            Enviar

          </button>

          {
            exito && (
              <p className="text-green-600 text-center font-bold">

                ¡Gracias por tu mensaje!

              </p>
            )
          }

        </div>

      </div>

    </div>
  );
}

export default App;

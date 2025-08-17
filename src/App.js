import Card from "./componentes/Card";

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Meu Projeto React + Bootstrap 🚀</h1>

      <div className="d-flex justify-content-center flex-wrap">
        <Card
          titulo="Primeiro Card"
          texto="Esse é um card de exemplo com Bootstrap."
        />
        <Card
          titulo="Segundo Card"
          texto="Você pode criar vários componentes."
        />
        <Card titulo="Terceiro Card" texto="Treine à vontade! 😎" />
      </div>
    </div>
  );
}

export default App;

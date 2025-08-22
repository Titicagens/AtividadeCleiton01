import "../assets/style/produtos.css";

function Produtos() {
  const produto = [
    {
      nome: "Arroz",
      valor: 10.0,
    },
  ];

  return (
    <section class="container">
      <h2>Carrinho</h2>
      {produto.map((x, y) => (
        <div className="Lista-Produtos" key={y}>
          <ul class="Lista-Produtos-Grid">
            <h3>Produto: {x.nome}</h3>

            <p>R$ {x.valor}</p>
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Produtos;

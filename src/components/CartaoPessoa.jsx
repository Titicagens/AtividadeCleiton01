import "../assets/style/cartaopessoa.css";

function CartaoPessoa() {
  const cartaopessoa = [
    {
      nome: "Maria",
      idade: 21,
      profissao: "Designer",
    },
  ];

  return (
    <section class="container-pessoa">
      <h2>Cartão</h2>
      {cartaopessoa.map((x, y) => (
        <div className="Lista-cartaoPessoa" key={y}>
          <ul class="Lista-cartaoPessoa-Grid">
            <h3>Meu nome é: {x.nome}</h3>
            <p>Minha idade é: {x.idade}</p>
            <p>Trabalho como: {x.profissao}</p>
          </ul>
        </div>
      ))}
    </section>
  );
}
export default CartaoPessoa;

export default function DomstrongDashboard() {
  const cards = [
    { title: 'Vendas Hoje', value: 'R$ 3.250' },
    { title: 'Lucro Hoje', value: 'R$ 1.120' },
    { title: 'Produtos Baixos', value: '12 itens' },
    { title: 'Caixa', value: 'ABERTO' },
  ];

  const menu = [
    'Nova Venda',
    'Estoque',
    'Clientes',
    'Financeiro',
    'Funcionários',
    'Relatórios',
    'Notificações',
    'Configurações',
  ];

  return (
    <div className="min-h-screen bg-black text-yellow-400 p-4">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">DOMSTRONG TABACARIA</h1>
          <p className="text-yellow-200">Sistema interno de gestão</p>
        </div>

        <div className="flex gap-2">
          <button className="bg-yellow-500 text-black px-5 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
            Nova Venda
          </button>
          <button className="border border-yellow-500 px-5 py-3 rounded-2xl font-bold hover:bg-yellow-500 hover:text-black transition">
            Fechar Caixa
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-zinc-900 border border-yellow-500 rounded-2xl p-5 shadow-xl"
          >
            <h2 className="text-sm text-yellow-200 mb-2">{card.title}</h2>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {menu.map((item) => (
          <button
            key={item}
            className="bg-zinc-900 border border-yellow-500 rounded-2xl p-6 text-center font-semibold hover:bg-yellow-500 hover:text-black transition"
          >
            {item}
          </button>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-yellow-500 rounded-2xl p-5">
          <h2 className="text-xl font-bold mb-4">Últimas Vendas</h2>

          <div className="space-y-3">
            <div className="flex justify-between border-b border-zinc-700 pb-2">
              <span>Essência Premium</span>
              <span>R$ 85</span>
            </div>

            <div className="flex justify-between border-b border-zinc-700 pb-2">
              <span>Pod Descartável</span>
              <span>R$ 120</span>
            </div>

            <div className="flex justify-between border-b border-zinc-700 pb-2">
              <span>Carvão Coco</span>
              <span>R$ 35</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-yellow-500 rounded-2xl p-5">
          <h2 className="text-xl font-bold mb-4">Alertas</h2>

          <div className="space-y-3">
            <div className="bg-red-950 border border-red-700 rounded-xl p-3 text-red-300">
              Produto com estoque baixo
            </div>

            <div className="bg-yellow-950 border border-yellow-700 rounded-xl p-3 text-yellow-300">
              Fechamento de caixa pendente
            </div>

            <div className="bg-green-950 border border-green-700 rounded-xl p-3 text-green-300">
              Backup automático realizado
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

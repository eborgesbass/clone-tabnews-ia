const nomes = ["EDUARDO", "ANDIRA", "MEG", "CHISPITA", "CLÉO"];

export default function Home() {
  return (
    <main>
      <ul>
        {nomes.map((nome) => (
          <li key={nome}>{nome}</li>
        ))}
      </ul>
    </main>
  );
}

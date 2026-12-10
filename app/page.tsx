import { prefetchDNS } from "react-dom";
import ConfettiLoader from "./confetti-loader";

export const revalidate = 3600;

async function getTotalContents(): Promise<number | null> {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    const parsed = total ? Number.parseInt(total, 10) : NaN;

    return Number.isNaN(parsed) ? null : parsed;
  } catch {
    return null;
  }
}

export default async function Home() {
  prefetchDNS("https://www.tabnews.com.br");

  const total = await getTotalContents();

  return (
    <main className="under-construction">
      <ConfettiLoader />
      <div className="content">
        <span className="badge">Em manutenção</span>
        <h1>
          Estamos nesse exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </h1>
        <p className="total">
          {total !== null ? (
            <>
              <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
              publicados no TabNews
            </>
          ) : (
            "Não foi possível carregar o total de conteúdos publicados."
          )}
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar o site oficial →
        </a>
      </div>
    </main>
  );
}

import Confetti from "./confetti";
import ThemeToggle from "./theme-toggle";

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 3600 } },
    );

    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    return total && Number.isFinite(Number(total)) ? Number(total) : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const contentCount = await getPublishedContentCount();

  return (
    <main className="construction-page">
      <Confetti />
      <section className="construction-card" aria-labelledby="page-title">
        <div className="card-header">
          <p className="eyebrow">TabNews · em construção</p>
          <ThemeToggle />
        </div>
        <h1 id="page-title">Estamos construindo o próximo capítulo.</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <div className="content-count" aria-live="polite">
          {contentCount === null ? (
            <p>Não foi possível carregar o total de conteúdos agora.</p>
          ) : (
            <p>
              <strong>{contentCount.toLocaleString("pt-BR")}</strong> conteúdos
              publicados no TabNews
            </p>
          )}
        </div>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Visite o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}

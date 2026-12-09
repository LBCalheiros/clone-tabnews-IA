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
      <ThemeToggle />
      <section className="construction-card" aria-labelledby="page-title">
        <p className="eyebrow">TabNews em construção</p>
        <h1 id="page-title">Estamos reconstruindo o TabNews.</h1>
        <p className="description">
          Esta plataforma reúne conteúdos técnicos diretos para quem trabalha
          com tecnologia. Enquanto o desenvolvimento avança, você pode ler as
          publicações na versão oficial.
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
          Visite o TabNews oficial
        </a>
      </section>
    </main>
  );
}

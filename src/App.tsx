import { Header, Footer } from './ui/shared';
import { useGuitars } from './hooks/useGuitars';
import { GuitarCard, GuitarCardSkeleton } from './ui/guitars';

const App = () => {
  const { guitars, loading } = useGuitars();

  return (
    <>
      <Header />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {loading && Array.from({ length: 6 }).map((_, i) => <GuitarCardSkeleton key={i} />)}
          {!loading && guitars.length === 0 && <p>No hay guitarras</p>}
          {guitars.map((guitar) => (
            <GuitarCard key={guitar.id} guitar={guitar} />
          ))}
        </div>
      </main>

      <Footer message="GuitarLA - Todos los derechos Reservados" />
    </>
  );
};

export default App;

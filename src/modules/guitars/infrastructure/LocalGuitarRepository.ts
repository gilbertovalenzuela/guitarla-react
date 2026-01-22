import { type Guitar, type GuitarRepository } from '../domain/Guitar';

export const createLocalGuitarRepository = (): GuitarRepository => ({
  async findAll(): Promise<Guitar[]> {
    // Simulamos un retraso de red para ver el estado de 'loading' (Tip de Frontend Masters)
    await new Promise((resolve) => setTimeout(resolve, 800));

    const response = await fetch(`${import.meta.env.VITE_API_URL}/db.json`); // Apunta a public/db.json

    if (!response.ok) {
      throw new Error('No se pudo cargar la base de datos local');
    }

    const data  = await response.json();
    console.log(data)
    return data.map((item: Guitar) => ({
      id: item.id,
      name: item.name,
      image: item.image,
      description: item.description,
      price: item.price,
    }));
  },

  // async search(query: string): Promise<Guitar[]> {
  //   const response = await fetch('/db.json');
  //   const data = await response.json();
  //
  //   return data.guitars.filter((g: Guitar) => g.name.toLowerCase().includes(query.toLowerCase()));
  // },
});

import { type Guitar, type GuitarRepository } from '../domain/Guitar';
import { type ApiGuitarResponse } from '../domain/ApiGuitarResponse';

export const createApiGuitarRepository = (): GuitarRepository => ({
  async findAll(): Promise<Guitar[]> {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/guitars`);
    if (!response.ok) throw new Error('Error al recuperar las guitarras');

    const { data } = await response.json() as ApiGuitarResponse;

    return data.map((item) => ({
      id: item.id,
      name: item.attributes.nombre,
      image: item.attributes.imagen.data.attributes.formats.medium.url,
      description: item.attributes.descripcion,
      price: item.attributes.precio,
    }));
  },
});
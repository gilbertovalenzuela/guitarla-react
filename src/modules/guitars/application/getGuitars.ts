import { type Guitar, type GuitarRepository } from '../domain/Guitar';

export async function getGuitars(repository: GuitarRepository): Promise<Guitar[]> {
  return await repository.findAll();
}

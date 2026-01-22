import { useEffect, useState } from 'react';
import { type Guitar } from '../modules/guitars/domain/Guitar';
import { createLocalGuitarRepository } from '../modules/guitars/infrastructure/LocalGuitarRepository';
import { getGuitars } from '../modules/guitars/application/getGuitars';

export const useGuitars = () => {
  const [guitars, setGuitars] = useState<Guitar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const repository = createLocalGuitarRepository();

    getGuitars(repository)
      .then(setGuitars)
      .finally(() => setLoading(false));
  }, []);

  return { guitars, loading };
};

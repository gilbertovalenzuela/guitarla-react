interface ApiGuitarAttributes {
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: {
    data: {
      attributes: {
        formats: {
          medium: {
            url: string;
          };
        };
      };
    };
  };
}

interface ApiGuitarItem {
  id: number;
  attributes: ApiGuitarAttributes;
}

export interface ApiGuitarResponse {
  data: ApiGuitarItem[];
}

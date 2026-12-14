/** Google corta el titulo hacia los 60-65 caracteres y ya muestra el nombre
 *  del sitio aparte, asi que la coletilla de marca solo se pone si cabe. */
export const MARCA = ' · Valentín Motors';
export const MAX_TITULO = 65;

export const conMarca = (titulo: string) =>
  (titulo + MARCA).length <= MAX_TITULO ? titulo + MARCA : titulo;

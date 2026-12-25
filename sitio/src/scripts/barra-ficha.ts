/**
 * Barra de contacto de las fichas en movil. Aparece al pasar la primera foto y
 * se va al llegar al formulario; con el aviso de cookies abierto la esconde el
 * CSS. Fuera de la vista lleva visibility: hidden, asi no recibe foco.
 */
export function iniciarBarraFicha(): void {
  const barra = document.querySelector<HTMLElement>('[data-barra-ficha]');
  const foto = document.querySelector('.hero--ficha .hero-parallax');
  const form = document.getElementById('contacto');
  if (!barra || !foto || !form) return;

  let pasadaLaFoto = false;
  let enElFormulario = false;
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.target === foto) pasadaLaFoto = !e.isIntersecting;
      // Por debajo del formulario (el pie) tampoco hace falta
      else enElFormulario = e.isIntersecting || e.boundingClientRect.top < 0;
    }
    barra.classList.toggle('visible', pasadaLaFoto && !enElFormulario);
  });
  io.observe(foto);
  io.observe(form);
}

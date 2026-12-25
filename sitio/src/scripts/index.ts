import { iniciarReveals } from './reveal.ts';
import { iniciarTitulares } from './titulares.ts';
import { iniciarCursor } from './cursor.ts';
import { iniciarFondos } from './fondos.ts';
import { iniciarGalerias } from './galeria.ts';
import { iniciarContadores } from './contador.ts';
import { iniciarMagneticos } from './magnetico.ts';
import { iniciarEventos } from './eventos.ts';
import { iniciarProgreso } from './progreso.ts';
import { iniciarCalculadoraIms } from './calculadora-ims.ts';
import { iniciarEvaluadorBoreScoring } from './evaluador-bore-scoring.ts';
import { iniciarTarifas } from './tarifas.ts';
import { iniciarMenu } from './menu.ts';
import { iniciarBarraFicha } from './barra-ficha.ts';

/**
 * Arranque unico del sitio. Cada modulo comprueba por su cuenta si tiene algo
 * que hacer, asi que una pagina sin galeria o sin hero no falla: en las fichas
 * actuales un querySelector vacio rompia el resto del script.
 */
function iniciar(): void {
  // Antes que los reveals: les quita el .reveal a los h1 que anima
  iniciarTitulares();
  iniciarReveals();
  iniciarCursor();
  iniciarFondos();
  iniciarGalerias();
  iniciarContadores();
  iniciarMagneticos();
  iniciarEventos();
  iniciarProgreso();
  iniciarCalculadoraIms();
  iniciarEvaluadorBoreScoring();
  iniciarTarifas();
  iniciarMenu();
  iniciarBarraFicha();
}

iniciar();
// Astro reutiliza el documento entre paginas con View Transitions
document.addEventListener('astro:after-swap', iniciar);

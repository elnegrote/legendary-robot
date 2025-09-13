import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapText = () => {
  // TODO: Implement gsap text animation

  useGSAP(() => {
    
  }, []);

  return (
    <main>
      <h1 id="text" className="opacity-0 translate-y-10">
        GsapText
      </h1>

      <p className="mt-5 text-gray-500 para">
        Podemos usar los mismos métodos como <code>gsap.to()</code>,
        <code>gsap.from()</code>, <code>gsap.fromTo()</code> y
        <code>gsap.timeline()</code> para animar texto de forma sencilla.
      </p>

      <p className="mt-5 text-gray-500 para">
        Con estos métodos es posible crear diferentes efectos de texto como{" "}
        <em>fade in</em> (aparecer), <em>fade out</em> (desaparecer),
        desplazamientos (<em>slide in</em>, <em>slide out</em>), rotaciones y
        muchos más.
      </p>

      <p className="mt-5 text-gray-500 para">
        En el ejemplo del código:
        <ul className="list-disc ml-6 mt-2">
          <li>
            <code>gsap.to('#text')</code> → anima el título para que pase de
            estar oculto (<code>opacity: 0</code>, <code>y: 10</code>) a visible
            y en su posición original.
          </li>
          <li>
            <code>gsap.fromTo('.para')</code> → anima los párrafos desde un
            estado inicial (<code>opacity: 0</code>, <code>y: 20</code>) hacia
            su estado visible, con un pequeño retraso (<code>delay: 1</code>) y
            en secuencia gracias a <code>stagger: 0.1</code>, lo que hace que
            aparezcan uno tras otro.
          </li>
        </ul>
      </p>

      <p className="mt-5 text-gray-500 para">
        Para animaciones de texto más avanzadas (como letras que aparecen una
        por una, textos que se escriben como máquina de escribir o efectos
        complejos), puedes explorar el plugin oficial{" "}
        <a
          href="https://greensock.com/docs/v3/Plugins/TextPlugin"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          TextPlugin
        </a>{" "}
        de GSAP o incluso otras librerías externas especializadas en animación
        de texto.
      </p>
    </main>
  );
};

export default GsapText;

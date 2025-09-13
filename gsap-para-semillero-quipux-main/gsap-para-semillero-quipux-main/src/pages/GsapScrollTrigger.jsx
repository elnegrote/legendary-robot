import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {
  const scrollRef = useRef();

  // TODO: Implement the gsap scroll trigger
  useGSAP(() => {
      // Tomamos los hijos dentro del div.
      const boxes = gsap.utils.toArray(scrollRef.current.children);
      
    },
    { scope: scrollRef }
  );

  return (
    <main>
      <h1>GsapScrollTrigger</h1>

      <p className="mt-5 text-gray-500">
        El plugin <code>ScrollTrigger</code> de GSAP te permite crear
        animaciones que se activan en función de la posición de scroll de la
        página.
      </p>

      <p className="mt-5 text-gray-500">
        Con <code>ScrollTrigger</code> puedes definir en qué punto del scroll
        comienza y termina una animación, hacer que las animaciones avancen
        suavemente mientras el usuario se desplaza (<code>scrub</code>), fijar
        elementos en pantalla (<code>pin</code>), o incluso disparar diferentes
        acciones en momentos específicos.
      </p>

      <p className="mt-5 text-gray-500">
        En el ejemplo del código se usan algunas propiedades clave:
        <ul className="list-disc ml-6 mt-2">
          <li>
            <strong>
              <code>trigger</code>
            </strong>
            : el elemento que dispara la animación al entrar en el área de
            scroll.
          </li>
          <li>
            <strong>
              <code>start</code>
            </strong>
            : define el punto en el que inicia la animación. Ejemplo:{" "}
            <code>"bottom bottom"</code> significa que la parte inferior del
            elemento toca la parte inferior del viewport.
          </li>
          <li>
            <strong>
              <code>end</code>
            </strong>
            : define dónde termina la animación. Ejemplo: <code>"top 20%"</code>{" "}
            significa que cuando la parte superior del elemento llegue al 20%
            del viewport, la animación finaliza.
          </li>
          <li>
            <strong>
              <code>scrub</code>
            </strong>
            : si está en <code>true</code>, la animación se sincroniza con el
            scroll, haciendo el efecto mucho más suave.
          </li>
          <li>
            <strong>
              <code>ease</code>
            </strong>
            : controla la aceleración del movimiento, en este caso{" "}
            <code>power1.inOut</code> para entradas y salidas más naturales.
          </li>
        </ul>
      </p>

      <p className="mt-5 text-gray-500">
        Además de estas opciones, puedes usar propiedades de transformación de
        GSAP como <code>x</code>, <code>rotation</code>, <code>scale</code> o
        <code>borderRadius</code> para definir qué pasará con tus elementos
        mientras se hace scroll.
      </p>

      <p className="mt-5 text-gray-500">
        Puedes leer más sobre el plugin{" "}
        <a
          href="https://gsap.com/docs/v3/Plugins/ScrollTrigger/"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          ScrollTrigger
        </a>{" "}
        en la documentación oficial de GSAP.
      </p>

      <div className="w-full h-[70vh] flex justify-center items-center flex-col">
        <p className="text-center text-gray-500">
          Desplázate hacia abajo para ver la animación
        </p>

        <svg
          className="animate-bounce mt-5"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="blue"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7 7 7-7" />
        </svg>
      </div>

      <div className="mt-20 w-full h-screen" ref={scrollRef}>
        <div
          id="scroll-pink"
          className="scroll-box w-20 h-20 rounded-lg bg-pink-500"
        />
        <div
          id="scroll-orange"
          className="scroll-box w-20 h-20 rounded-lg bg-orange-500"
        />
      </div>
    </main>
  );
};

export default GsapScrollTrigger;

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapStagger = () => {
  // TODO: Implement the gsap.stagger() method
  useGSAP(() => {
    
  }, []);

  return (
    <main>
      <h1>GsapStagger</h1>

      <p className="mt-5 text-gray-500">
        La función <code>stagger</code> en GSAP es una característica que te
        permite aplicar animaciones con un retraso progresivo (escalonado) a un
        grupo de elementos.
      </p>

      <p className="mt-5 text-gray-500">
        Con <code>stagger</code> puedes indicar cuánto tiempo de diferencia
        habrá entre cada animación, además de personalizar la duración, el
        easing e incluso la dirección en que se aplican. Esto te da la
        posibilidad de crear efectos muy llamativos, como apariciones en
        cascada, rotaciones una tras otra, o movimientos escalonados que
        recorren un grid completo.
      </p>

      <p className="mt-5 text-gray-500">
        El parámetro <code>grid</code> dentro de <code>stagger</code> te permite
        organizar los elementos como si estuvieran en una cuadrícula. Por
        ejemplo:
        <ul className="list-disc ml-6 mt-2">
          <li>
            <code>grid: [2, 1]</code> → los elementos se agrupan en 2 filas y 1
            columna.
          </li>
          <li>
            <code>grid: [3, 5]</code> → los elementos se distribuyen en 3 filas
            y 5 columnas.
          </li>
        </ul>
        Además, puedes definir el <code>axis</code> (<code>'x'</code> o{" "}
        <code>'y'</code>) para decidir en qué dirección aplicar el efecto, y
        usar <code>from</code> para controlar desde dónde comienza la animación
        (ejemplo: <code>'start'</code>,<code>'end'</code>, <code>'center'</code>
        ).
      </p>

      <p className="mt-5 text-gray-500">
        Puedes leer más sobre la característica{" "}
        <a
          href="https://gsap.com/resources/getting-started/Staggers"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          Gsap Stagger
        </a>{" "}
        en la documentación oficial de GSAP.
      </p>

      <div className="mt-20">
        <div className="flex gap-5">
          <div className="w-20 h-20 bg-indigo-200 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-300 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-400 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-500 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-600 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-700 rounded-lg stagger-box" />
          <div className="w-20 h-20 bg-indigo-800 rounded-lg stagger-box" />
        </div>
      </div>
    </main>
  );
};

export default GsapStagger;

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapFrom = () => {
  // TODO: Implement the gsap.from() method
  useGSAP(() => {}, []);

  return (
    <main>
      <h1>GsapFrom</h1>

      <p className="mt-5 text-gray-500">
        El método <code>gsap.from()</code> se utiliza cuando quieres animar un
        elemento desde un estado inicial que tú defines hasta su estado actual
        en la página.
      </p>

      <p className="mt-5 text-gray-500">
        Piensa en <code>gsap.from()</code> como una forma de decirle a GSAP:
        <em>
          “haz que este elemento aparezca como si viniera desde tal estado
          inicial”
        </em>
        . Por ejemplo, puedes hacer que un título aparezca desvanecido o
        desplazado desde abajo, y luego termine en su posición real con total
        visibilidad.
      </p>

      <p className="mt-5 text-gray-500">
        La diferencia con <code>gsap.to()</code> es importante:
        <code>gsap.from()</code> anima los elementos desde un estado definido
        hacia el estado actual, mientras que <code>gsap.to()</code> hace lo
        contrario, animando desde el estado actual hacia uno nuevo que le
        indiques.
      </p>

      <p className="mt-5 text-gray-500">
        Puedes leer más sobre el método{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.from()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.from()
        </a>{" "}
        en la documentación oficial de GSAP.
      </p>

      <div className="mt-20">
        <div id="green-box" className="w-20 h-20 bg-green-500 rounded-lg" />
      </div>
    </main>
  );
};

export default GsapFrom;

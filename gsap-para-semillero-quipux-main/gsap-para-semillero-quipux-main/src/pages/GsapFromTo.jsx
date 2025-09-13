import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapFromTo = () => {
  // TODO: Implement the gsap.fromTo() method
  useGSAP(() => {
    
  }, []);

  return (
    <main>
      <h1>GsapFromTo</h1>

      <p className="mt-5 text-gray-500">
        El método <code>gsap.fromTo()</code> se utiliza cuando quieres animar un
        elemento desde un estado inicial definido por ti hasta un estado final
        también definido por ti.
      </p>

      <p className="mt-5 text-gray-500">
        Es como tener el control total del “antes” y el “después” de la
        animación. A diferencia de <code>gsap.from()</code>, que parte de un
        estado inicial hacia el estado actual, o de <code>gsap.to()</code>, que
        parte del estado actual hacia uno nuevo, con <code>gsap.fromTo()</code>{" "}
        decides explícitamente ambos puntos: el estado inicial y el estado
        final.
      </p>

      <p className="mt-5 text-gray-500">
        Esto es muy útil cuando quieres animaciones más personalizadas y no
        depender de la posición o el estilo actual del elemento.
      </p>

      <p className="mt-5 text-gray-500">
        Puedes leer más sobre el método{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.fromTo()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.fromTo()
        </a>{" "}
        en la documentación oficial de GSAP.
      </p>

      <div className="mt-20">
        <div id="red-box" className="w-20 h-20 bg-red-500 rounded-lg" />
      </div>
    </main>
  );
};

export default GsapFromTo;

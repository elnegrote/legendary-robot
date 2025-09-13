import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTimeline = () => {
  // TODO: Implement the gsap timeline

  useGSAP(() => {
    
  }, []);

  return (
    <main>
      <h1>GsapTimeline</h1>

      <p className="mt-5 text-gray-500">
        El método <code>gsap.timeline()</code> se utiliza para crear una
        instancia de línea de tiempo (timeline) que te permite organizar y
        controlar múltiples animaciones de manera secuencial o simultánea.
      </p>

      <p className="mt-5 text-gray-500">
        A diferencia de los métodos <code>gsap.to()</code>,{" "}
        <code>gsap.from()</code>y <code>gsap.fromTo()</code>, que sirven para
        animar elementos de manera individual, <code>gsap.timeline()</code> te
        ofrece una estructura donde puedes encadenar varias animaciones,
        coordinarlas con mayor precisión y tener un mayor control sobre la
        sincronización.
      </p>

      <p className="mt-5 text-gray-500">
        En otras palabras: mientras los métodos básicos animan un único estado,
        <code>gsap.timeline()</code> funciona como un “organizador” de
        animaciones, ideal cuando necesitas crear transiciones más complejas o
        secuencias completas de animación.
      </p>

      <p className="mt-5 text-gray-500">
        Puedes leer más sobre el método{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.timeline()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.timeline()
        </a>{" "}
        en la documentación oficial de GSAP.
      </p>

      <div className="mt-20 space-y-10">
        <button
          onClick={() => {
            if (timeline.paused()) {
              timeline.play();
            } else {
              timeline.pause();
            }
          }}
        >
          Play/Pause
        </button>

        <div id="yellow-box" className="w-20 h-20 bg-yellow-500 rounded-lg" />
      </div>
    </main>
  );
};

export default GsapTimeline;

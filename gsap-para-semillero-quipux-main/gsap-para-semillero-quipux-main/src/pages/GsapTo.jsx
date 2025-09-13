import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const GsapTo = () => {
  // TODO: Implement the gsap.to() method
  useGSAP(() => {}, []);

  return (
    <main>
      <h1>GsapTo</h1>

      <p className="mt-5 text-gray-500">
        El método <code>gsap.to()</code> se utiliza para animar elementos desde
        su estado actual hacia un nuevo estado (to ={">"} hacía).
      </p>
      <p className="mt-5 text-gray-500">
        El método <code>gsap.to()</code> es similar al método{" "}
        <code>gsap.from()</code>, pero la diferencia es que{" "}
        <code>gsap.to()</code> anima los elementos desde su estado actual hacia
        un nuevo estado, mientras que <code>gsap.from()</code> anima los
        elementos desde un estado inicial definido hacia su estado actual.
      </p>

      <p className="mt-5 text-gray-500">
        Lee más sobre el método{" "}
        <a
          href="https://greensock.com/docs/v3/GSAP/gsap.to()"
          target="_blank"
          rel="noreferrer noopener nofollow"
        >
          gsap.to()
        </a>.
      </p>

      <div className="mt-20">
        <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg" />
      </div>
    </main>
  );
};

export default GsapTo;

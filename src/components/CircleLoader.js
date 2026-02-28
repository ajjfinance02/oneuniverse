export default function CircleLoader() {
  return (
    <div className="loaderBox">
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} className="dot-floating" style={{ "--i": i }} />
      ))}

      <style jsx>{`
        .loaderBox {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 2em;
          height: 80px;
          position: relative;
        }

        .dot-floating {
          --dot-count: 5;
          --radius: 18px;
          --angle: calc(360deg / var(--dot-count) * var(--i));

          position: absolute;
          top: 50%;
          left: 50%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background:rgb(239, 244, 247);
          transform-origin: -var(--radius) 0;
          transform: rotate(var(--angle)) translate(var(--radius)) rotate(0deg);
          animation: orbit 1.8s cubic-bezier(0.42, 0, 0.58, 1) infinite;
        }

        @keyframes orbit {
          0% {
            transform: rotate(var(--angle)) translate(var(--radius)) rotate(0deg);
          }

          /* Approaching bottom, start compressing spacing */
          40% {
            transform: rotate(calc(var(--angle) + 144deg)) translate(var(--radius)) rotate(-144deg);
          }

          /* Fully bunched at bottom (tight spacing) with slight pause */
          50% {
            transform: rotate(calc(var(--angle) + 180deg)) translate(var(--radius)) rotate(-180deg);
          }

          /* Expanding spacing while moving up */
          60% {
            transform: rotate(calc(var(--angle) + 216deg)) translate(var(--radius)) rotate(-216deg);
          }

          100% {
            transform: rotate(calc(var(--angle) + 360deg)) translate(var(--radius)) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
}
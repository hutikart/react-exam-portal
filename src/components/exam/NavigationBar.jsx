import React from "react";

export default function NavigationBar({ onPrev, onNext, onEnd, disablePrev, isLast }) {
  return (
    <div className="nav-bar">
      <button className="btn-grey" onClick={onPrev} disabled={disablePrev}>
        Prev
      </button>
      <button className="btn-green" onClick={onNext}>
        {isLast ? "Submit" : "Next"}
      </button>
      <button className="btn-red" onClick={onEnd}>
        End
      </button>
    </div>
  );
}

import { useState } from 'react';

export default function Counter() {
  const [counter, setCounter] = useState({
    firstNumber: 0,
    secondNumber: 0
  });

  const incrementFirstNumber = () => setCounter((prev) => ({
    ...prev,
    firstNumber: prev.firstNumber + 1,
  }))

  const incrementSecondNumber = () => setCounter((prev) => ({
    ...prev,
    secondNumber: prev.secondNumber + 1,
  }))

  const decrementFirstNumber = () => setCounter((prev) => ({
    ...prev,
    firstNumber: prev.firstNumber - 1
  }))

  const decrementSecondNumber = () => setCounter((prev) => ({
    ...prev,
    secondNumber: prev.secondNumber - 1
  }))

  const resetNumber = () => setCounter({
    firstNumber: 0,
    secondNumber: 0
  })

  const btnBase =
    'btn-nb flex-1 py-4 text-base font-black tracking-wider';

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="panel-nb nb-shadow-xl p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-center gap-4 mb-8 text-center">
            <div className="shrink-0">
              <h1 className="font-display text-3xl md:text-4xl font-black text-black mb-1 unwrap text-center">
                Counter
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative bg-amber-100 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 md:p-10 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 group text-center">
              <div className="absolute top-0 right-0 w-24 h-24  bg-indigo-400/30 -mr-4 -mt-4 group-hover:bg-indigo-400/50 transition-colors" />
              <h2 className="relative z-10 text-base md:text-lg font-black text-black mb-2 uppercase tracking-wider text-center">
                First Number
              </h2>
              <div className="relative z-10 mx-auto">
                <div className="text-4xl md:text-5xl font-black text-black mb-5 nb-inset">
                  {counter.firstNumber}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={incrementFirstNumber}
                    className={`${btnBase} p-3 bg-indigo-600 text-white active:bg-indigo-500`}
                  >
                    Increment First
                  </button>
                  <button
                    onClick={decrementFirstNumber}
                    className={`${btnBase} p-3 bg-rose-600 text-white active:bg-rose-500`}
                  >
                    Decrement First
                  </button>
                </div>
              </div>
            </div>

            <div className="relative bg-rose-100 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 md:p-10 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 group text-center">
              <div className="absolute top-0 right-0 w-24 h-24  bg-emerald-400/30 -mr-4 -mt-4 group-hover:bg-emerald-400/50 transition-colors" />
              <h2 className="relative z-10 text-base md:text-lg font-black text-black mb-2 uppercase tracking-wider text-center">
                Second Number
              </h2>
              <div className="relative z-10 mx-auto">
                <div className="text-4xl md:text-5xl font-black text-black mb-5 nb-inset">
                  {counter.secondNumber}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={incrementSecondNumber}
                    className={`${btnBase} p-3 bg-indigo-600 text-white active:bg-indigo-500`}
                  >
                    Increment Second
                  </button>
                  <button
                    onClick={decrementSecondNumber}
                    className={`${btnBase} p-3 bg-rose-600 text-white active:bg-rose-500`}
                  >
                    Decrement Second
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={resetNumber}
              className="btn-nb w-full sm:w-auto px-12 py-4 bg-violet-600 text-white active:bg-violet-500 text-base"
            >
              Reset Numbers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
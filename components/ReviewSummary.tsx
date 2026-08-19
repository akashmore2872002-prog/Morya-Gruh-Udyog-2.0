"use client";

interface Props {
  total: number;
}

export default function ReviewSummary({ total }: Props) {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-10">

      <h2 className="text-3xl font-bold text-[#7b1e1e]">
        Customer Reviews
      </h2>

      <div className="flex flex-col md:flex-row justify-between mt-8 gap-8">

        <div>

          <div className="text-6xl font-bold">
            5.0
          </div>

          <div className="text-yellow-500 text-3xl mt-2">
            ★★★★★
          </div>

          <p className="text-gray-500 mt-2">
            Based on {total} verified reviews
          </p>

        </div>

        <div className="flex-1 space-y-3">

          {[5,4,3,2,1].map((star)=>(
            <div
              key={star}
              className="flex items-center gap-3"
            >
              <span className="w-8">
                {star}★
              </span>

              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">

                <div
                  className={`h-full ${
                    star===5
                      ? "w-[95%]"
                      : star===4
                      ? "w-[5%]"
                      : "w-0"
                  } bg-yellow-500`}
                />

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}
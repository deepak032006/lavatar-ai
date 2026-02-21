export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "/ Month",
      description: "Ideal for individuals who need quick access to basic tools.",
      features: [
        "2 Videos",
        "10 Images",
        "10 Audio Clips",
        "10 Scripts",
        "10 AI-Generated Content",
        "Basic Image Editor",
        "Basic Video Editor",
      ],
      highlighted: false,
    },
    {
      name: "Premium",
      price: "$49",
      period: "/ Month",
      description:
        "Ideal for individuals who need advanced features and tools.",
      features: [
        "50 Videos",
        "128 Images",
        "25 Audio Clips",
        "75 Scripts",
        "80 AI-Generated Content",
        "Professional Image Editor",
        "Professional Video Editor",
      ],
      highlighted: true,
    },
    {
      name: "Pro",
      price: "$20",
      period: "/ Month",
      description: "Ideal for individuals who need quick access to basic tools.",
      features: [
        "20 Videos",
        "50 Images",
        "50 Audio Clips",
        "50 Scripts",
        "20 AI-Generated Content",
        "Advanced Image Editor",
        "Advanced Video Editor",
      ],
      highlighted: false,
      outlined: true,
    },
  ];

  return (
    
    <main className="min-h-screen  flex items-center justify-center p-6 ">
        
      <div className="max-w-6xl w-full grid md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`
              relative rounded-2xl p-8 transition-all duration-300
              ${
                plan.highlighted
                  ? "bg-[#2A0A3D] text-white shadow-2xl scale-105"
                  : "bg-white text-gray-800 shadow-lg"
              }
              ${
                plan.outlined
                  ? "border-2 border-dashed border-purple-400"
                  : ""
              }
            `}
          >
            
            <h3
              className={`text-lg font-semibold ${
                plan.highlighted ? "text-gray-200" : "text-gray-600"
              }`}
            >
              {plan.name}
            </h3>

            
            <p
              className={`mt-2 text-sm ${
                plan.highlighted ? "text-gray-300" : "text-gray-500"
              }`}
            >
              {plan.description}
            </p>

           
            <div className="mt-6 flex items-end gap-1">
              <span
                className={`text-4xl font-bold ${
                  plan.highlighted ? "text-emerald-400" : "text-emerald-500"
                }`}
              >
                {plan.price}
              </span>
              <span
                className={`text-sm ${
                  plan.highlighted ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {plan.period}
              </span>
            </div>

            
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold
                      ${
                        plan.highlighted
                          ? "bg-emerald-400 text-black"
                          : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    ✓
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-gray-200" : "text-gray-600"
                    }`}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

           
            <button
              className={`mt-8 w-full rounded-lg py-3 text-sm font-semibold transition
                ${
                  plan.highlighted
                    ? "bg-emerald-400 text-black hover:bg-emerald-500"
                    : "bg-gray-100 text-gray-800 hover:bg-emerald-500"
                }
              `}
            >
              Get started now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
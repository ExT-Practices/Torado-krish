import { Target, ClipboardList, House, KeyRound } from "lucide-react";

function StatsSection() {
  const stats = [
    {
      icon: Target,
      number: "40+",
      title: "Years Of Experience",
    },
    {
      icon: ClipboardList,
      number: "120K+",
      title: "Apartments Rent",
    },
    {
      icon: House,
      number: "540+",
      title: "Total Constructions",
    },
    {
      icon: KeyRound,
      number: "310+",
      title: "Apart Rooms",
    },
  ];

  return (
    <section className="w-full bg-[#f8f8f8] py-16">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-10">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className="flex items-center gap-8"
            >
              {/* Icon */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd7d7] to-[#fffafa]">
                <Icon
                  size={50}
                  strokeWidth={1.7}
                  className="text-[#ff6258]"
                />
              </div>

              {/* Text */}
              <div>
                <h2 className="text-[43px] font-bold leading-none text-[#101f42]">
                  {stat.number}
                </h2>

                <p className="mt-3 text-[20px] text-[#34415d]">
                  {stat.title}
                </p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default StatsSection;
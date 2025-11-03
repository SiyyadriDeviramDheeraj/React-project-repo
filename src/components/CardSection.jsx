import React from "react";

export default function CardSection() {
  const cards = [
    {
      title: "UI Design",
      desc: "Modern layouts and responsive elements",
      img: "https://source.unsplash.com/random/400x300/?ui,design",
    },
    {
      title: "React Development",
      desc: "Reusable components built with hooks",
      img: "https://source.unsplash.com/random/400x300/?react,code",
    },
    {
      title: "Deployment",
      desc: "Live hosting on Render with CI/CD",
      img: "https://source.unsplash.com/random/400x300/?server,hosting",
    },
  ];

  return (
    <section className="grid md:grid-cols-3 gap-6 p-8 bg-white">
      {cards.map((card, i) => (
        <div key={i} className="border rounded-lg shadow p-4">
          <img src={card.img} alt={card.title} className="rounded mb-3" />
          <h3 className="text-xl font-semibold">{card.title}</h3>
          <p>{card.desc}</p>
        </div>
      ))}
    </section>
  );
}

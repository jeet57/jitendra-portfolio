
const Architecture = () => {
  return (
    <section className="max-w-6xl mx-auto px-6">
       <h1 className="text-3xl font-bold mb-10">Architecture</h1>
      <p>This project uses a modular architecture:</p>
      <ul className="list-disc list-inside ml-4 mt-2">
        <li>`app/`: App bootstrap and core providers.</li>
        <li>`components/`: Reusable UI elements.</li>
        <li>`features/`: Domain-specific logic and data.</li>
        <li>`pages/`: Route components.</li>
        <li>`layouts/`: Shared layout structures.</li>
        <li>`hooks/`: Custom React hooks.</li>
        <li>`store/`: Redux store configuration.</li>
        <li>`styles/`: Global CSS and Tailwind setup.</li>
      </ul>
      <p className="mt-6 text-gray-600">
  This structure is designed for long-term scalability, enabling independent
  feature development, predictable state management, and improved
  maintainability in enterprise-grade applications.
</p>

    </section>
  );
};

export default Architecture;

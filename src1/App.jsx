function App() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Gerenciar Psicólogos</h3>
          <p className="text-gray-600">Crie, edite ou bloqueie profissionais</p>
        </div>

        <button
          data-slot="dialog-trigger"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-[oklch(1_0_0)] h-9 px-4 py-2 has-[>svg]:px-3 bg-[#018DAE] hover:bg-[#018DAE]/90"
          type="button"
          aria-haspopup="dialog"
          aria-expanded="false"
          aria-controls="radix-:r4j:"
          data-state="closed"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-plus w-4 h-4 mr-2 text-[oklch(1_0_0)]"
            aria-hidden="true"
          >
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
          <span className="text-[oklch(1_0_0)]">Novo Psicólogo</span>
        </button>
      </div>
    </>
  );
}

export default App;

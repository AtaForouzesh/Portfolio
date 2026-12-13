const FilterButton = ({ children, filter, isActive, onClick, className }) => {
  return (
    <button
      className={`${className} rounded-xl border px-4 py-2 text-sm font-bold tracking-wide whitespace-nowrap transition-[translate,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-1 hover:cursor-pointer ${isActive ? "bg-matrix-green text-pitch-black border-matrix-green hover:shadow-matrix-green hover:shadow-[0px_0px_16px_0px]" : "hover:shadow-matrix-green/50 bg-cyber-blue/20 border-cyber-blue/70 hover:bg-cyber-blue/30 hover:border-matrix-green hover:text-matrix-green text-gray-300 hover:shadow-[0px_0px_16px_0px,inset_0px_0px_2px_0px]"}`}
      type="button"
      onClick={() => {
        onClick(filter);
      }}
    >
      {children}
    </button>
  );
};

export default FilterButton;

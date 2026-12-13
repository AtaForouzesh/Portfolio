const LanguagesField = ({ children }) => {
  return (
    <div className="text-cyber-yellow border-cyber-blue/70 bg-pitch-black hover:border-matrix-green hover:text-matrix-green hover:shadow-matrix-green/50 rounded-md border px-3 py-1 text-xs font-medium capitalize transition-all duration-300 hover:shadow-[0px_0px_8px_0px]">
      {children}
    </div>
  );
};

export default LanguagesField;

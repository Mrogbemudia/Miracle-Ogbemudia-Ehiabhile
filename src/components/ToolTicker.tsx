type ToolTickerProps = {
  tools: string[];
};

function ToolTicker({ tools }: ToolTickerProps) {
  return (
    <div className="tool-ticker" aria-label="Tools and technologies">
      <div className="tool-ticker-track">
        <ul className="tool-ticker-set">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <ul className="tool-ticker-set" aria-hidden="true">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ToolTicker;

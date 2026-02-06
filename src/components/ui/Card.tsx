export const Card = ({ children, title }: { children: React.ReactNode, title?: string }) => (
  <div className="card shadow">
    {title && <h3 className="card-title">{title}</h3>}
    <div className="card-body">{children}</div>
  </div>
);
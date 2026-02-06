interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'secondary';
  loading?: boolean;
}

export const Button = ({ children, variant = 'primary', loading, ...props }: Props) => (
  <button className={`btn ${variant}`} disabled={loading} {...props}>
    {loading ? "Cargando..." : children}
  </button>
);
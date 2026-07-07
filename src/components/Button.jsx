import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const variants = {
  primary:
    'bg-primary text-white shadow-glow hover:bg-primary-600 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-ink dark:text-white border border-ink/15 dark:border-white/20 hover:border-primary/60 hover:text-primary dark:hover:text-accent hover:-translate-y-0.5',
  light:
    'bg-white text-ink-900 shadow-card hover:-translate-y-0.5 hover:shadow-lg',
};

const Button = forwardRef(function Button(
  { children, to, href, onClick, variant = 'primary', icon = true, className = '', type = 'button', ...rest },
  ref
) {
  const base = `group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-body transition-all duration-300 ease-out ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={base} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={base} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} onClick={onClick} className={base} {...rest}>
      {content}
    </button>
  );
});

export default Button;

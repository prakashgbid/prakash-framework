export interface ButtonProps {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children?: unknown;
}

export interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'search';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export interface StackProps {
  gap?: number;
  direction?: 'row' | 'column';
  children?: unknown;
}

export interface TextProps {
  as?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  children?: unknown;
}

// React component stubs — actual JSX implementations in Phase 3
export const Button = (_props: ButtonProps): null => {
  throw new Error('Not implemented — Phase 3 migration pending');
};

export const Input = (_props: InputProps): null => {
  throw new Error('Not implemented — Phase 3 migration pending');
};

export const Stack = (_props: StackProps): null => {
  throw new Error('Not implemented — Phase 3 migration pending');
};

export const Text = (_props: TextProps): null => {
  throw new Error('Not implemented — Phase 3 migration pending');
};

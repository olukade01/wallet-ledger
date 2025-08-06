import { CreditCard } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

export default function EmptyState({ title, description, icon: Icon = CreditCard }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <Icon size={48} className="mx-auto text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
} 
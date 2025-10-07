
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ClientCard({ client }: { client: { id: number; name: string; petName: string; policyType: string; mood: string; } }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-bold">{client.name}</h3>
      <p className="text-sm text-gray-600">{client.petName} • {client.policyType}</p>
      <p className="text-xs text-gray-500">Mood: {client.mood}</p>
      <Button asChild className="mt-4">
        <Link href={`/admin/users`}>View Profile</Link>
      </Button>
    </div>
  );
}

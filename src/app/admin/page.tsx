
import AdminSidebar from './layout';
import DashboardHeader from './components/admin-header';
import ClientCard from './components/client-card';

const clients = [
  { id: 1, name: 'John Doe', petName: 'Buddy', policyType: 'Premium', mood: 'Happy' },
  { id: 2, name: 'Jane Smith', petName: 'Lucy', policyType: 'Standard', mood: 'Anxious' },
  { id: 3, name: 'Mike Johnson', petName: 'Rocky', policyType: 'Basic', mood: 'Content' },
  { id: 4, name: 'Sarah Williams', petName: 'Daisy', policyType: 'Premium', mood: 'Playful' },
  { id: 5, name: 'David Brown', petName: 'Max', policyType: 'Standard', mood: 'Calm' },
  { id: 6, name: 'Emily Jones', petName: 'Sadie', policyType: 'Premium', mood: 'Excited' },
];

export default function Dashboard() {
  return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map(client => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      </div>
  );
}

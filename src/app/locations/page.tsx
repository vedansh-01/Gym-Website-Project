import { prisma } from '@/lib/prisma';
import LocationsClient from './LocationsClient';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function LocationsPage() {
  const session = await getServerSession(authOptions);
  
  const locations = await prisma.gymLocation.findMany({
    where: { active: true },
    orderBy: { city: 'asc' }
  });

  return <LocationsClient initialLocations={locations} session={session} />;
}

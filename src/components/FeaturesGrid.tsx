import { MapPin, Dumbbell, ShieldCheck, LineChart, Award, Coffee } from 'lucide-react';

const FEATURES = [
  {
    icon: <MapPin size={32} color="var(--primary-light)" />,
    title: 'All-India Access',
    description: 'Your membership works seamlessly across all 25+ FlexCore locations nationwide. Travel without missing a workout.'
  },
  {
    icon: <Dumbbell size={32} color="var(--accent-light)" />,
    title: 'World-Class Equipment',
    description: 'Train with industry-leading machinery, extensive free-weight zones, and dedicated CrossFit boxes.'
  },
  {
    icon: <Award size={32} color="var(--primary-light)" />,
    title: 'Certified Trainers',
    description: 'Get guidance from elite fitness professionals who tailor programs specifically to your body and goals.'
  },
  {
    icon: <LineChart size={32} color="var(--accent-light)" />,
    title: 'Progress Tracking',
    description: 'Log your workouts and track your body metrics directly through your member dashboard.'
  },
  {
    icon: <ShieldCheck size={32} color="var(--primary-light)" />,
    title: 'Safe & Clean Environment',
    description: 'Immaculate hygiene standards, secure lockers, and a supportive community atmosphere.'
  },
  {
    icon: <Coffee size={32} color="var(--accent-light)" />,
    title: 'Premium Amenities',
    description: 'Relax post-workout with our steam rooms, saunas, and protein juice bars available at select locations.'
  }
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-header">
          <div className="badge badge-primary" style={{ marginBottom: '16px' }}>Why FlexCore?</div>
          <h2>More Than Just a Gym</h2>
          <p>We provide a comprehensive fitness ecosystem designed to help you achieve your absolute best.</p>
        </div>

        <div className="grid-responsive-lg">
          {FEATURES.map((feature, i) => (
            <div key={i} className="card-glass" style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              padding: '32px'
            }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-subtle)'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: 'var(--text-xl)', marginTop: '8px' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

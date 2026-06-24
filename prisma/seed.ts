import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // --- Cleanup ---
  await prisma.workoutExercise.deleteMany();
  await prisma.workoutLog.deleteMany();
  await prisma.progressEntry.deleteMany();
  await prisma.fitnessGoal.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.workoutPlan.deleteMany();
  await prisma.gymLocation.deleteMany();
  await prisma.user.deleteMany();

  // --- 1. Plans ---
  const plans = await Promise.all([
    prisma.plan.create({
      data: {
        name: 'Silver',
        slug: 'silver',
        price: 999,
        duration: 1,
        tier: 'SILVER',
        description: 'Perfect for beginners starting their fitness journey.',
        features: JSON.stringify([
          'Access to home gym',
          'Basic workout plans',
          'Locker room access',
          'Free fitness assessment'
        ]),
        popular: false,
        active: true,
      },
    }),
    prisma.plan.create({
      data: {
        name: 'Gold',
        slug: 'gold',
        price: 1999,
        duration: 1,
        tier: 'GOLD',
        description: 'Our most popular plan for dedicated fitness enthusiasts.',
        features: JSON.stringify([
          'All-India gym access',
          'Unlimited group classes',
          'Advanced workout plans',
          'Sauna and steam room'
        ]),
        popular: true,
        active: true,
      },
    }),
    prisma.plan.create({
      data: {
        name: 'Platinum',
        slug: 'platinum',
        price: 3499,
        duration: 1,
        tier: 'PLATINUM',
        description: 'The ultimate VIP fitness experience.',
        features: JSON.stringify([
          'All-India gym access',
          '4 personal trainer sessions/month',
          'Customized nutrition plan',
          'Priority class booking',
          'Spa and recovery suite'
        ]),
        popular: false,
        active: true,
      },
    }),
  ]);
  console.log(`Created ${plans.length} plans.`);

  // --- 2. Gym Locations (25+) ---
  const cities = [
    { city: 'Mumbai', state: 'Maharashtra', locations: ['Bandra West', 'Andheri East', 'Powai', 'Lower Parel', 'Malad'] },
    { city: 'Delhi', state: 'Delhi', locations: ['Connaught Place', 'Vasant Kunj', 'Dwarka', 'South Extension'] },
    { city: 'Bengaluru', state: 'Karnataka', locations: ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Jayanagar'] },
    { city: 'Pune', state: 'Maharashtra', locations: ['Koregaon Park', 'Viman Nagar', 'Baner', 'Hinjewadi'] },
    { city: 'Hyderabad', state: 'Telangana', locations: ['Jubilee Hills', 'Banjara Hills', 'HITEC City'] },
    { city: 'Chennai', state: 'Tamil Nadu', locations: ['Anna Nagar', 'Adyar'] },
    { city: 'Ahmedabad', state: 'Gujarat', locations: ['Navrangpura', 'Satellite'] },
    { city: 'Kolkata', state: 'West Bengal', locations: ['Salt Lake', 'Park Street'] },
    { city: 'Gurugram', state: 'Haryana', locations: ['Cyber Hub', 'Golf Course Road'] }
  ];

  const amenitiesPool = [
    'Cardio Zone', 'Free Weights', 'CrossFit Box', 'Yoga Studio', 'Steam Room', 
    'Pool', 'Cafe', 'WiFi', 'Valet Parking', 'Locker', 'Boxing Ring', 'Juice Bar'
  ];

  const gymLocationsData = [];
  for (const c of cities) {
    for (const loc of c.locations) {
      // Pick 4-6 random amenities
      const shuffledAmenities = [...amenitiesPool].sort(() => 0.5 - Math.random());
      const selectedAmenities = shuffledAmenities.slice(0, 4 + Math.floor(Math.random() * 3));
      
      gymLocationsData.push({
        name: `FlexCore - ${loc}`,
        city: c.city,
        state: c.state,
        address: `${loc}, ${c.city}, ${c.state}`,
        phone: `+91-98${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
        email: `${loc.toLowerCase().replace(' ', '')}@flexcore.in`,
        lat: 20 + Math.random() * 10,
        lng: 70 + Math.random() * 15,
        amenities: JSON.stringify(selectedAmenities),
        timings: 'Mon-Sat: 5:00AM-11:00PM | Sun: 6:00AM-10:00PM',
        rating: 4.2 + (Math.random() * 0.8), // 4.2 to 5.0
        active: true,
        imageUrl: null,
      });
    }
  }

  const gymLocations = await Promise.all(
    gymLocationsData.map(data => prisma.gymLocation.create({ data }))
  );
  console.log(`Created ${gymLocations.length} gym locations.`);

  // --- 3. Exercises (20+) ---
  const exerciseData = [
    // Chest
    { name: 'Barbell Bench Press', slug: 'barbell-bench-press', muscleGroup: 'Chest', equipment: 'Barbell', difficulty: 'INTERMEDIATE', instructions: 'Lie on a flat bench. Grip the bar slightly wider than shoulder-width. Lower the bar to your mid-chest, then push it back up until your arms are fully extended.', tips: JSON.stringify(['Keep your feet flat on the floor', 'Retract your shoulder blades', 'Control the descent']) },
    { name: 'Incline Dumbbell Press', slug: 'incline-dumbbell-press', muscleGroup: 'Chest', equipment: 'Dumbbell', difficulty: 'INTERMEDIATE', instructions: 'Set a bench to a 30-45 degree incline. Press the dumbbells straight up over your chest, then lower them slowly until they are level with your chest.', tips: JSON.stringify(['Do not flare elbows too wide', 'Keep a slight arch in your lower back']) },
    { name: 'Push-up', slug: 'push-up', muscleGroup: 'Chest', equipment: 'Bodyweight', difficulty: 'BEGINNER', instructions: 'Start in a plank position. Lower your body until your chest nearly touches the floor. Push yourself back up.', tips: JSON.stringify(['Keep your core engaged', 'Don\'t let your hips sag']) },
    { name: 'Cable Crossover', slug: 'cable-crossover', muscleGroup: 'Chest', equipment: 'Cable', difficulty: 'INTERMEDIATE', instructions: 'Stand between two cable machines. Pull the handles forward and together in front of your chest. Slowly return to the starting position.', tips: JSON.stringify(['Maintain a slight bend in the elbows', 'Squeeze your chest at the peak of the movement']) },

    // Back
    { name: 'Pull-up', slug: 'pull-up', muscleGroup: 'Back', equipment: 'Pull-up Bar', difficulty: 'ADVANCED', instructions: 'Hang from a bar with an overhand grip. Pull yourself up until your chin clears the bar, then lower yourself slowly.', tips: JSON.stringify(['Initiate the pull with your lats', 'Avoid swinging']) },
    { name: 'Lat Pulldown', slug: 'lat-pulldown', muscleGroup: 'Back', equipment: 'Machine', difficulty: 'BEGINNER', instructions: 'Sit at a lat pulldown machine. Pull the wide bar down to your upper chest, squeezing your lats. Slowly release back up.', tips: JSON.stringify(['Keep your torso upright', 'Pull with your elbows, not your hands']) },
    { name: 'Barbell Row', slug: 'barbell-row', muscleGroup: 'Back', equipment: 'Barbell', difficulty: 'INTERMEDIATE', instructions: 'Hinge at the hips, keeping your back straight. Pull the barbell towards your lower chest/upper abdomen. Lower under control.', tips: JSON.stringify(['Keep your back completely flat', 'Squeeze your shoulder blades together at the top']) },
    { name: 'Seated Cable Row', slug: 'seated-cable-row', muscleGroup: 'Back', equipment: 'Cable', difficulty: 'BEGINNER', instructions: 'Sit at a low pulley machine. Keep your back straight and pull the handle to your abdomen. Slowly release.', tips: JSON.stringify(['Don\'t use momentum by leaning back excessively', 'Keep chest proud']) },

    // Shoulders
    { name: 'Overhead Press', slug: 'overhead-press', muscleGroup: 'Shoulders', equipment: 'Barbell', difficulty: 'INTERMEDIATE', instructions: 'Stand with the bar at shoulder height. Press the weight directly overhead until arms are fully extended. Lower under control.', tips: JSON.stringify(['Brace your core tightly', 'Don\'t arch your lower back excessively']) },
    { name: 'Lateral Raise', slug: 'lateral-raise', muscleGroup: 'Shoulders', equipment: 'Dumbbell', difficulty: 'BEGINNER', instructions: 'Stand holding dumbbells at your sides. Raise them out to the sides until they are parallel with the floor. Lower slowly.', tips: JSON.stringify(['Lead with your elbows', 'Keep a slight bend in your arms']) },
    { name: 'Front Raise', slug: 'front-raise', muscleGroup: 'Shoulders', equipment: 'Dumbbell', difficulty: 'BEGINNER', instructions: 'Hold dumbbells in front of your thighs. Raise them straight out in front of you to shoulder height. Lower slowly.', tips: JSON.stringify(['Avoid swinging your body', 'Use light, controlled weight']) },
    { name: 'Reverse Pec Deck', slug: 'reverse-pec-deck', muscleGroup: 'Shoulders', equipment: 'Machine', difficulty: 'BEGINNER', instructions: 'Sit facing the machine. Grab the handles and pull them back in a wide arc until they are in line with your body.', tips: JSON.stringify(['Focus on the rear deltoids', 'Keep your arms slightly bent']) },

    // Arms
    { name: 'Barbell Bicep Curl', slug: 'barbell-bicep-curl', muscleGroup: 'Arms', equipment: 'Barbell', difficulty: 'BEGINNER', instructions: 'Stand holding a barbell with an underhand grip. Curl the weight up towards your shoulders. Lower slowly.', tips: JSON.stringify(['Keep your elbows pinned to your sides', 'Avoid using your back to swing the weight']) },
    { name: 'Tricep Pushdown', slug: 'tricep-pushdown', muscleGroup: 'Arms', equipment: 'Cable', difficulty: 'BEGINNER', instructions: 'Attach a rope to a high pulley. Keep elbows tucked to your sides and press the rope down until your arms are straight.', tips: JSON.stringify(['Only move your forearms', 'Squeeze the triceps at the bottom']) },
    { name: 'Hammer Curl', slug: 'hammer-curl', muscleGroup: 'Arms', equipment: 'Dumbbell', difficulty: 'BEGINNER', instructions: 'Hold dumbbells with a neutral grip (palms facing in). Curl the weight up to your shoulders. Lower slowly.', tips: JSON.stringify(['Keep elbows stationary', 'Control the eccentric portion']) },
    { name: 'Overhead Tricep Extension', slug: 'overhead-tricep-extension', muscleGroup: 'Arms', equipment: 'Dumbbell', difficulty: 'INTERMEDIATE', instructions: 'Hold a dumbbell overhead with both hands. Lower it behind your head by bending your elbows, then press back up.', tips: JSON.stringify(['Keep elbows pointing towards the ceiling', 'Engage your core so you don\'t arch your back']) },

    // Legs
    { name: 'Barbell Back Squat', slug: 'barbell-back-squat', muscleGroup: 'Legs', equipment: 'Barbell', difficulty: 'ADVANCED', instructions: 'Rest a barbell on your upper back. Squat down by pushing your hips back and bending your knees. Stand back up.', tips: JSON.stringify(['Keep your chest up', 'Knees should track over your toes', 'Go as deep as your mobility allows comfortably']) },
    { name: 'Leg Press', slug: 'leg-press', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'BEGINNER', instructions: 'Sit in a leg press machine. Unrack the sled and lower it by bending your knees. Press back up to the starting position.', tips: JSON.stringify(['Don\'t lock your knees out completely at the top', 'Keep your lower back pressed against the pad']) },
    { name: 'Romanian Deadlift', slug: 'romanian-deadlift', muscleGroup: 'Legs', equipment: 'Barbell', difficulty: 'INTERMEDIATE', instructions: 'Hold a barbell with an overhand grip. Hinge at the hips, keeping your legs mostly straight, until you feel a stretch in your hamstrings. Stand back up.', tips: JSON.stringify(['Keep the bar very close to your legs', 'Maintain a neutral spine']) },
    { name: 'Walking Lunges', slug: 'walking-lunges', muscleGroup: 'Legs', equipment: 'Dumbbell', difficulty: 'INTERMEDIATE', instructions: 'Hold dumbbells at your sides. Step forward into a lunge, dropping your back knee close to the floor. Step through into the next lunge.', tips: JSON.stringify(['Keep your torso upright', 'Ensure your front knee doesn\'t collapse inward']) },
    { name: 'Leg Extension', slug: 'leg-extension', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'BEGINNER', instructions: 'Sit on the machine. Extend your legs fully, squeezing your quads at the top. Lower the weight slowly.', tips: JSON.stringify(['Don\'t use momentum', 'Adjust the pad to sit comfortably on your shins']) },
    { name: 'Leg Curl', slug: 'leg-curl', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'BEGINNER', instructions: 'Lie face down on the machine. Curl the pad up towards your glutes, squeezing your hamstrings. Lower slowly.', tips: JSON.stringify(['Keep your hips pressed against the bench', 'Control the weight on the way down']) },

    // Core
    { name: 'Plank', slug: 'plank', muscleGroup: 'Core', equipment: 'Bodyweight', difficulty: 'BEGINNER', instructions: 'Support your body on your forearms and toes, forming a straight line from your head to your heels. Hold this position.', tips: JSON.stringify(['Squeeze your glutes', 'Brace your abs like you are about to be punched', 'Don\'t let your hips sag']) },
    { name: 'Russian Twist', slug: 'russian-twist', muscleGroup: 'Core', equipment: 'Bodyweight', difficulty: 'INTERMEDIATE', instructions: 'Sit on the floor, lean back slightly, and lift your feet off the ground. Rotate your torso from side to side, touching the floor on each side.', tips: JSON.stringify(['Follow your hands with your eyes', 'Keep your core braced tightly']) },
    { name: 'Hanging Leg Raise', slug: 'hanging-leg-raise', muscleGroup: 'Core', equipment: 'Pull-up Bar', difficulty: 'ADVANCED', instructions: 'Hang from a pull-up bar. Keeping your legs straight, raise them until they are parallel to the floor (or higher). Lower slowly.', tips: JSON.stringify(['Avoid using momentum to swing', 'Use your abs to initiate the movement']) },

    // Full Body
    { name: 'Burpees', slug: 'burpees', muscleGroup: 'Full Body', equipment: 'Bodyweight', difficulty: 'INTERMEDIATE', instructions: 'Drop into a squat, kick your feet back into a plank, perform a push-up, jump your feet back to the squat position, and jump up explosively.', tips: JSON.stringify(['Pace yourself', 'Maintain good form even when fatigued']) },
    { name: 'Kettlebell Swing', slug: 'kettlebell-swing', muscleGroup: 'Full Body', equipment: 'Kettlebell', difficulty: 'INTERMEDIATE', instructions: 'Hinge at the hips, grabbing a kettlebell. Explosively drive your hips forward to swing the kettlebell up to chest height. Let it swing back between your legs.', tips: JSON.stringify(['This is a hip hinge, not a squat', 'Power comes from the glutes and hamstrings']) },
  ];

  const exercises = [];
  for (const data of exerciseData) {
    const ex = await prisma.exercise.create({ data });
    exercises.push(ex);
  }
  console.log(`Created ${exercises.length} exercises.`);

  // --- Helper to get exercise by slug ---
  const getEx = (slug: string) => exercises.find(e => e.slug === slug)!;

  // --- 4. Workout Plans (8+) ---
  const workoutPlansData = [
    {
      name: 'Full Body Blast', slug: 'full-body-blast', category: 'Strength', difficulty: 'INTERMEDIATE', duration: 60, calories: 500,
      description: 'A comprehensive full-body routine targeting all major muscle groups for overall strength and hypertrophy.',
      exercises: [
        { exerciseId: getEx('barbell-back-squat').id, sets: 4, reps: '8-10', restSeconds: 120, order: 1 },
        { exerciseId: getEx('barbell-bench-press').id, sets: 4, reps: '8-10', restSeconds: 120, order: 2 },
        { exerciseId: getEx('barbell-row').id, sets: 4, reps: '8-10', restSeconds: 120, order: 3 },
        { exerciseId: getEx('overhead-press').id, sets: 3, reps: '10-12', restSeconds: 90, order: 4 },
        { exerciseId: getEx('plank').id, sets: 3, reps: '60s', restSeconds: 60, order: 5 },
      ]
    },
    {
      name: 'Upper Body Power', slug: 'upper-body-power', category: 'Strength', difficulty: 'ADVANCED', duration: 55, calories: 450,
      description: 'Focus entirely on your upper body with heavy compound movements to build serious pressing and pulling power.',
      exercises: [
        { exerciseId: getEx('barbell-bench-press').id, sets: 5, reps: '5-8', restSeconds: 180, order: 1 },
        { exerciseId: getEx('pull-up').id, sets: 5, reps: 'To failure', restSeconds: 120, order: 2 },
        { exerciseId: getEx('overhead-press').id, sets: 4, reps: '8-10', restSeconds: 120, order: 3 },
        { exerciseId: getEx('seated-cable-row').id, sets: 4, reps: '10-12', restSeconds: 90, order: 4 },
        { exerciseId: getEx('barbell-bicep-curl').id, sets: 3, reps: '12-15', restSeconds: 60, order: 5 },
        { exerciseId: getEx('tricep-pushdown').id, sets: 3, reps: '12-15', restSeconds: 60, order: 6 },
      ]
    },
    {
      name: 'Leg Day Destroyer', slug: 'leg-day-destroyer', category: 'Strength', difficulty: 'ADVANCED', duration: 70, calories: 600,
      description: 'A brutal lower body session guaranteed to build massive legs and test your willpower.',
      exercises: [
        { exerciseId: getEx('barbell-back-squat').id, sets: 5, reps: '6-8', restSeconds: 180, order: 1 },
        { exerciseId: getEx('leg-press').id, sets: 4, reps: '10-12', restSeconds: 120, order: 2 },
        { exerciseId: getEx('romanian-deadlift').id, sets: 4, reps: '10-12', restSeconds: 120, order: 3 },
        { exerciseId: getEx('walking-lunges').id, sets: 3, reps: '20 steps', restSeconds: 90, order: 4 },
        { exerciseId: getEx('leg-extension').id, sets: 3, reps: '15-20', restSeconds: 60, order: 5 },
        { exerciseId: getEx('leg-curl').id, sets: 3, reps: '15-20', restSeconds: 60, order: 6 },
      ]
    },
    {
      name: 'Push Day', slug: 'push-day', category: 'Strength', difficulty: 'INTERMEDIATE', duration: 50, calories: 400,
      description: 'Target your chest, shoulders, and triceps with this push-focused workout.',
      exercises: [
        { exerciseId: getEx('barbell-bench-press').id, sets: 4, reps: '8-10', restSeconds: 120, order: 1 },
        { exerciseId: getEx('incline-dumbbell-press').id, sets: 3, reps: '10-12', restSeconds: 90, order: 2 },
        { exerciseId: getEx('overhead-press').id, sets: 4, reps: '8-10', restSeconds: 120, order: 3 },
        { exerciseId: getEx('lateral-raise').id, sets: 4, reps: '15-20', restSeconds: 60, order: 4 },
        { exerciseId: getEx('tricep-pushdown').id, sets: 3, reps: '12-15', restSeconds: 60, order: 5 },
        { exerciseId: getEx('overhead-tricep-extension').id, sets: 3, reps: '12-15', restSeconds: 60, order: 6 },
      ]
    },
    {
      name: 'Pull Day', slug: 'pull-day', category: 'Strength', difficulty: 'INTERMEDIATE', duration: 50, calories: 420,
      description: 'Focus on your back and biceps with this pull-oriented routine.',
      exercises: [
        { exerciseId: getEx('pull-up').id, sets: 4, reps: '8-12', restSeconds: 120, order: 1 },
        { exerciseId: getEx('barbell-row').id, sets: 4, reps: '8-10', restSeconds: 120, order: 2 },
        { exerciseId: getEx('lat-pulldown').id, sets: 3, reps: '10-12', restSeconds: 90, order: 3 },
        { exerciseId: getEx('reverse-pec-deck').id, sets: 3, reps: '15-20', restSeconds: 60, order: 4 },
        { exerciseId: getEx('barbell-bicep-curl').id, sets: 4, reps: '10-12', restSeconds: 90, order: 5 },
        { exerciseId: getEx('hammer-curl').id, sets: 3, reps: '12-15', restSeconds: 60, order: 6 },
      ]
    },
    {
      name: 'HIIT Fat Burner', slug: 'hiit-fat-burner', category: 'Cardio', difficulty: 'INTERMEDIATE', duration: 30, calories: 450,
      description: 'High-Intensity Interval Training to maximize calorie burn in minimum time.',
      exercises: [
        { exerciseId: getEx('burpees').id, sets: 5, reps: '45s work', restSeconds: 15, order: 1 },
        { exerciseId: getEx('kettlebell-swing').id, sets: 5, reps: '45s work', restSeconds: 15, order: 2 },
        { exerciseId: getEx('push-up').id, sets: 5, reps: '45s work', restSeconds: 15, order: 3 },
        { exerciseId: getEx('russian-twist').id, sets: 5, reps: '45s work', restSeconds: 15, order: 4 },
      ]
    },
    {
      name: 'Core Crusher', slug: 'core-crusher', category: 'Core', difficulty: 'INTERMEDIATE', duration: 20, calories: 150,
      description: 'A quick, intense routine designed to carve out your midsection.',
      exercises: [
        { exerciseId: getEx('hanging-leg-raise').id, sets: 4, reps: '10-15', restSeconds: 60, order: 1 },
        { exerciseId: getEx('russian-twist').id, sets: 4, reps: '20-30', restSeconds: 45, order: 2 },
        { exerciseId: getEx('plank').id, sets: 4, reps: '60s-90s', restSeconds: 45, order: 3 },
      ]
    },
    {
      name: 'Beginner Basics', slug: 'beginner-basics', category: 'Strength', difficulty: 'BEGINNER', duration: 45, calories: 300,
      description: 'A perfect starting point for fitness novices, focusing on form and foundational strength.',
      exercises: [
        { exerciseId: getEx('leg-press').id, sets: 3, reps: '12-15', restSeconds: 90, order: 1 },
        { exerciseId: getEx('lat-pulldown').id, sets: 3, reps: '12-15', restSeconds: 90, order: 2 },
        { exerciseId: getEx('push-up').id, sets: 3, reps: 'To failure', restSeconds: 90, order: 3 },
        { exerciseId: getEx('seated-cable-row').id, sets: 3, reps: '12-15', restSeconds: 90, order: 4 },
        { exerciseId: getEx('plank').id, sets: 3, reps: '30s-45s', restSeconds: 60, order: 5 },
      ]
    }
  ];

  for (const wpData of workoutPlansData) {
    const { exercises: exLinks, ...planDetails } = wpData;
    const plan = await prisma.workoutPlan.create({ data: planDetails });
    
    // Create links (SQLite doesn't support createMany)
    await Promise.all(
      exLinks.map(link => prisma.workoutExercise.create({
        data: {
          workoutPlanId: plan.id,
          exerciseId: link.exerciseId,
          sets: link.sets,
          reps: link.reps,
          restSeconds: link.restSeconds,
          order: link.order
        }
      }))
    );
  }
  console.log(`Created ${workoutPlansData.length} workout plans with mapped exercises.`);

  // --- 5. Admin User ---
  const hashedPassword = await bcrypt.hash('Admin@1234', 12);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@flexcore.in',
      password: hashedPassword,
      phone: '+91-9999999999',
      city: 'Mumbai',
      role: 'ADMIN',
    },
  });
  console.log(`Created admin user: ${admin.email}`);

  console.log('\nDatabase seeded successfully!');
  console.log('Admin credentials: admin@flexcore.in / Admin@1234');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
